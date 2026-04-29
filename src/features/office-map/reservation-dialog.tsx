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
import { useCreateReservationMutation } from '@/features/office-map/queries';
import { useAuthStore } from '@/features/auth/store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  reservationFormSchema,
  type ReservationFormValues,
} from '@/lib/validators/reservation';
import { format } from 'date-fns';
import { useMemo } from 'react';
import type { Reservation } from '@/types/reservation';

interface ReservationDialogProps {
  desk: Desk | null;
  date: Date;
  reservations: Reservation[];
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ReservationDialog({
  desk,
  date,
  reservations,
  isOpen,
  onOpenChange,
}: ReservationDialogProps) {
  const { user } = useAuthStore();
  const createReservation = useCreateReservationMutation();

  const defaultStartTime = useMemo(() => {
    // Logic to find first available slot, for now just 9:00
    return '09:00';
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationFormSchema),
    defaultValues: {
      startTime: defaultStartTime,
      endTime: '17:00',
    },
  });

  if (!desk) return null;

  const onSubmit = (values: ReservationFormValues) => {
    if (!user) {
      // should not happen if user can see the map
      return;
    }

    createReservation.mutate(
      {
        deskId: desk.id,
        floorId: desk.floorId, // for query invalidation
        userId: user.id,
        date: format(date, 'yyyy-MM-dd'),
        startTime: values.startTime,
        endTime: values.endTime,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
          reset();
        },
      },
    );
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reserve Desk {desk.code}</DialogTitle>
          <DialogDescription>
            You are reserving this desk for {format(date, 'PPP')}.
          </DialogDescription>
        </DialogHeader>
        <form
          id="reservation-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 py-4"
        >
          <div className="grid grid-cols-4 items-center gap-4">
            <Label
              htmlFor="startTime"
              className="text-right"
            >
              From
            </Label>
            <Input
              id="startTime"
              type="time"
              step="1800"
              {...register('startTime')}
              className="col-span-3"
            />
            {errors.startTime && (
              <p className="col-span-4 text-right text-sm text-destructive">
                {errors.startTime.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label
              htmlFor="endTime"
              className="text-right"
            >
              To
            </Label>
            <Input
              id="endTime"
              type="time"
              step="1800"
              {...register('endTime')}
              className="col-span-3"
            />
            {errors.endTime && (
              <p className="col-span-4 text-right text-sm text-destructive">
                {errors.endTime.message}
              </p>
            )}
          </div>
          {errors.root && (
            <p className="col-span-4 text-center text-sm text-destructive">
              {errors.root.message}
            </p>
          )}
        </form>
        <DialogFooter>
          <Button
            type="submit"
            form="reservation-form"
            disabled={createReservation.isPending}
          >
            {createReservation.isPending ? 'Reserving...' : 'Confirm Reservation'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
