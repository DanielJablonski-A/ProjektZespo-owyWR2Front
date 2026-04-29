'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { Desk } from '@/types/desk';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { deskFormSchema, type DeskFormValues } from '@/lib/validators/desk';
import { useCreateDeskMutation, useUpdateDeskMutation } from '@/features/admin/desks/queries';
import { useFloorsQuery, useZonesQuery } from '@/features/admin/zones/queries';
import { useEffect, useMemo } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DeskFormDialogProps {
  desk?: Desk;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const DEFAULT_DESK_GEOMETRY = {
  x: 0,
  y: 0,
  width: 50,
  height: 30,
  rotation: 0,
};

export function DeskFormDialog({ desk, isOpen, onOpenChange }: DeskFormDialogProps) {
  const createDesk = useCreateDeskMutation();
  const updateDesk = useUpdateDeskMutation();
  const { data: floors } = useFloorsQuery();
  const { data: allZones } = useZonesQuery();

  const isEditing = !!desk;
  const isPending = createDesk.isPending || updateDesk.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<DeskFormValues>({
    resolver: zodResolver(deskFormSchema),
  });

  const selectedFloorId = watch('floorId');

  const zonesForSelectedFloor = useMemo(() => {
    if (!selectedFloorId || !allZones) return [];
    return allZones.filter(z => z.floorId === selectedFloorId);
  }, [selectedFloorId, allZones]);

  useEffect(() => {
    if (isOpen) {
      if (desk) {
        reset(desk);
      } else {
        reset({ code: '', floorId: '', zoneId: '' });
      }
    }
  }, [desk, reset, isOpen]);

  // If selected floor changes and it invalidates selected zone, reset it
  useEffect(() => {
    if (zonesForSelectedFloor.length > 0) {
      const selectedZoneId = watch('zoneId');
      if (selectedZoneId && !zonesForSelectedFloor.some(z => z.id === selectedZoneId)) {
        setValue('zoneId', '');
      }
    }
  }, [zonesForSelectedFloor, watch, setValue]);

  const onSubmit = (values: DeskFormValues) => {
    if (isEditing) {
      updateDesk.mutate(
        { deskId: desk.id, data: values },
        { onSuccess: () => onOpenChange(false) },
      );
    } else {
      createDesk.mutate(
        { ...values, ...DEFAULT_DESK_GEOMETRY },
        { onSuccess: () => onOpenChange(false) },
      );
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? `Edit Desk: ${desk.code}` : 'Create New Desk'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details for this desk.'
              : 'Fill out the form to create a new desk.'}
          </DialogDescription>
        </DialogHeader>
        <form
          id="desk-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 py-4"
        >
          <div className="space-y-2">
            <Label htmlFor="code">Desk Code</Label>
            <Input
              id="code"
              {...register('code')}
            />
            {errors.code && <p className="text-sm text-destructive">{errors.code.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="floorId">Floor</Label>
            <Select
              onValueChange={value => setValue('floorId', value, { shouldValidate: true })}
              defaultValue={desk?.floorId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a floor" />
              </SelectTrigger>
              <SelectContent>
                {floors?.map(f => (
                  <SelectItem
                    key={f.id}
                    value={f.id}
                  >
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.floorId && (
              <p className="text-sm text-destructive">{errors.floorId.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="zoneId">Zone</Label>
            <Select
              onValueChange={value => setValue('zoneId', value, { shouldValidate: true })}
              value={watch('zoneId')}
              disabled={!selectedFloorId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a zone" />
              </SelectTrigger>
              <SelectContent>
                {zonesForSelectedFloor.map(z => (
                  <SelectItem
                    key={z.id}
                    value={z.id}
                  >
                    {z.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.zoneId && <p className="text-sm text-destructive">{errors.zoneId.message}</p>}
          </div>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="desk-form"
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
