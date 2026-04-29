import { TeamsList } from '@/components/admin/teams/teams-list';

export default function AdminTeamsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Teams</h1>
      </div>
      <TeamsList />
    </div>
  );
}
