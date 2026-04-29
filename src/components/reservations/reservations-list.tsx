'use client';

import {
  useCancelReservationMutation,
  useUserReservationsQuery,
} from '@/features/reservations/queries';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { endOfDay, format, isPast, parseISO } from 'date-fns';
import { useState } from 'react';
import type { Reservation } from '@/types/reservation';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { EditReservationDialog } from './edit-reservation-dialog';

export function ReservationsList() {
  const { data: reservations, isLoading, isError } = useUserReservationsQuery();
  const cancelMutation = useCancelReservationMutation();
  const [toCancel, setToCancel] = useState<Reservation | null>(null);
  const [toEdit, setToEdit] = useState<Reservation | null>(null);

  if (isLoading) {
    return <p>Loading your reservations...</p>;
  }

  if (isError) {
    return <p>Could not load reservations.</p>;
  }

  if (!reservations || reservations.length === 0) {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle>No Reservations Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>You have not made any desk reservations yet.</p>
        </CardContent>
      </Card>
    );
  }

  const handleCancel = () => {
    if (toCancel) {
      cancelMutation.mutate(toCancel.id, {
        onSuccess: () => {
          setToCancel(null);
        },
      });
    }
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reservations.map(reservation => {
          const isCancellable =
            reservation.status === 'confirmed' && !isPast(endOfDay(parseISO(reservation.date)));

          return (
            <Card key={reservation.id}>
              <CardHeader>
                <CardTitle>Desk {reservation.desk?.code ?? 'N/A'}</CardTitle>
                <CardDescription>{format(parseISO(reservation.date), 'PPP')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p>
                  Time: {reservation.startTime} - {reservation.endTime}
                </p>
                <p className="flex items-center gap-2">
                  Status: <Badge variant={reservation.status === 'cancelled' ? 'destructive' : 'default'}>{reservation.status}</Badge>
                </p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setToEdit(reservation)}
                  disabled={!isCancellable}
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setToCancel(reservation)}
                  disabled={!isCancellable}
                >
                  Cancel Reservation
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      <ConfirmDialog
        isOpen={!!toCancel}
        onOpenChange={() => setToCancel(null)}
        onConfirm={handleCancel}
        title="Cancel Reservation"
        description="Are you sure you want to cancel this reservation? This action cannot be undone."
        isPending={cancelMutation.isPending}
      />
      <EditReservationDialog
        isOpen={!!toEdit}
        onOpenChange={() => setToEdit(null)}
        reservation={toEdit}
      />
    </>
  );
}
