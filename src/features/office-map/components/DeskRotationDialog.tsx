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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Desk } from '@/types/desk';
import { useUpdateDeskMutation } from '@/features/admin/desks/queries';
import { useEffect, useState } from 'react';

interface DeskRotationDialogProps {
  desk: Desk | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function DeskRotationDialog({ desk, isOpen, onOpenChange }: DeskRotationDialogProps) {
  const updateDesk = useUpdateDeskMutation();
  const [rotation, setRotation] = useState(desk?.rotation ?? 0);

  useEffect(() => {
    if (desk) {
      setRotation(desk.rotation ?? 0);
    }
  }, [desk]);

  if (!desk) return null;

  const handleSave = () => {
    updateDesk.mutate(
      { deskId: desk.id, data: { rotation } },
      {
        onSuccess: () => onOpenChange(false),
      },
    );
  };

  const rotationOptions = [0, 90, 180, 270];

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Rotation for Desk {desk.code}</DialogTitle>
          <DialogDescription>Select a new rotation for the desk.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label
              htmlFor="rotation"
              className="text-right"
            >
              Rotation
            </Label>
            <Select
              value={String(rotation)}
              onValueChange={value => setRotation(Number(value))}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select rotation" />
              </SelectTrigger>
              <SelectContent>
                {rotationOptions.map(angle => (
                  <SelectItem
                    key={angle}
                    value={String(angle)}
                  >
                    {angle}°
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={updateDesk.isPending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={updateDesk.isPending}
          >
            {updateDesk.isPending ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
