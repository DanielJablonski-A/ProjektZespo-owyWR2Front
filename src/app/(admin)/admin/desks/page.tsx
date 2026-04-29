import { DesksList } from '@/components/admin/desks/desks-list';

export default function AdminDesksPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Desks</h1>
      </div>
      <DesksList />
    </div>
  );
}
