import { OccupancyDashboard } from '@/components/admin/occupancy/occupancy-dashboard';

export default function AdminOccupancyPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Occupancy Dashboard</h1>
      </div>
      <OccupancyDashboard />
    </div>
  );
}
