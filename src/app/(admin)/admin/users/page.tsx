import { UsersList } from '@/components/admin/users/users-list';

export default function AdminUsersPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Manage Users</h1>
      </div>
      <UsersList />
    </div>
  );
}
