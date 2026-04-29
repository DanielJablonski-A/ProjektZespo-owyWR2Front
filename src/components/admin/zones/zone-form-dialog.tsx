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
import type { Zone } from '@/types/zone';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { zoneFormSchema, type ZoneFormValues } from '@/lib/validators/zone';
import {
  useCreateZoneMutation,
  useFloorsQuery,
  useUpdateZoneMutation,
} from '@/features/admin/zones/queries';
import { useTeamsQuery } from '@/features/teams/queries';
import { useEffect } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface ZoneFormDialogProps {
  zone?: Zone;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ZoneFormDialog({ zone, isOpen, onOpenChange }: ZoneFormDialogProps) {
  const createZone = useCreateZoneMutation();
  const updateZone = useUpdateZoneMutation();
  const { data: floors } = useFloorsQuery();
  const { data: teams } = useTeamsQuery();

  const isEditing = !!zone;
  const isPending = createZone.isPending || updateZone.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<ZoneFormValues>({
    resolver: zodResolver(zoneFormSchema),
  });

  const selectedTeamIds = watch('allowedTeamIds', zone?.allowedTeamIds || []);

  useEffect(() => {
    if (isOpen) {
      if (zone) {
        reset(zone);
      } else {
        reset({ name: '', floorId: '', allowedTeamIds: [] });
      }
    }
  }, [zone, reset, isOpen]);

  const onSubmit = (values: ZoneFormValues) => {
    const mutation = isEditing
      ? updateZone.mutateAsync({ zoneId: zone.id, data: values })
      : createZone.mutateAsync(values);

    mutation.then(() => onOpenChange(false));
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? `Edit Zone: ${zone.name}` : 'Create New Zone'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details for this zone.'
              : 'Fill out the form to create a new zone.'}
          </DialogDescription>
        </DialogHeader>
        <form
          id="zone-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 py-4"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Zone Name</Label>
            <Input
              id="name"
              {...register('name')}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="floorId">Floor</Label>
            <Select
              onValueChange={value => setValue('floorId', value)}
              defaultValue={zone?.floorId}
              disabled={isEditing} // Prevent changing floor for existing zone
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
            <Label>Allowed Teams</Label>
            <p className="text-sm text-muted-foreground">
              Select which teams can book desks in this zone. If none are selected, it's open for
              everyone.
            </p>
            <div className="space-y-2 rounded-md border p-4">
              {teams?.map(team => (
                <div
                  key={team.id}
                  className="flex items-center space-x-2"
                >
                  <Checkbox
                    id={`team-${team.id}`}
                    checked={selectedTeamIds.includes(team.id)}
                    onCheckedChange={checked => {
                      const newTeamIds = checked
                        ? [...selectedTeamIds, team.id]
                        : selectedTeamIds.filter(id => id !== team.id);
                      setValue('allowedTeamIds', newTeamIds, { shouldValidate: true });
                    }}
                  />
                  <Label
                    htmlFor={`team-${team.id}`}
                    className="cursor-pointer"
                  >
                    {team.name}
                  </Label>
                </div>
              ))}
            </div>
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
            form="zone-form"
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
