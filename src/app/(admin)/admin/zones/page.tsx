import { ZonesList } from '@/components/admin/zones/zones-list';

export default function AdminZonesPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Zones</h1>
      </div>
      <ZonesList />
    </div>
  );
}
