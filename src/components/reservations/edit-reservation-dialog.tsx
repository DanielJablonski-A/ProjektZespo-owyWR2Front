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
import type { Reservation } from '@/types/reservation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  reservationFormSchema,
  type ReservationFormValues,
} from '@/lib/validators/reservation';
import { format, parseISO } from 'date-fns';
import { useUpdateReservationMutation } from '@/features/reservations/queries';
import { useEffect } from 'react';

interface EditReservationDialogProps {
  reservation: (Reservation & { desk?: { code?: string } }) | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function EditReservationDialog({
  reservation,
  isOpen,
  onOpenChange,
}: EditReservationDialogProps) {
  const updateReservation = useUpdateReservationMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationFormSchema),
  });

  useEffect(() => {
    if (reservation) {
      reset({
        startTime: reservation.startTime,
        endTime: reservation.endTime,
      });
    }
  }, [reservation, reset]);

  if (!reservation) return null;

  const onSubmit = (values: ReservationFormValues) => {
    updateReservation.mutate(
      {
        reservationId: reservation.id,
        data: {
          startTime: values.startTime,
          endTime: values.endTime,
        },
      },
      {
        onSuccess: () => {
          onOpenChange(false);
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
          <DialogTitle>Edit Reservation for Desk {reservation.desk?.code ?? 'N/A'}</DialogTitle>
          <DialogDescription>
            You are editing a reservation for {format(parseISO(reservation.date), 'PPP')}.
          </DialogDescription>
        </DialogHeader>
        <form
          id="edit-reservation-form"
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
            form="edit-reservation-form"
            disabled={updateReservation.isPending}
          >
            {updateReservation.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
