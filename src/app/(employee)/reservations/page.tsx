import { ReservationsList } from '@/components/reservations/reservations-list';

export default function ReservationsPage() {
  return (
    <div className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Reservations</h1>
      </div>
      <ReservationsList />
    </div>
  );
}
