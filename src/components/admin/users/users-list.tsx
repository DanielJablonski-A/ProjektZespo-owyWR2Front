'use client';

import { useAdminUsersQuery } from '@/features/admin/users/queries';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { User } from '@/types/user';
import { UserFormDialog } from '@/components/admin/users/user-form-dialog';
import { Badge } from '@/components/ui/badge';
import { useEntityDialog } from '@/hooks/use-entity-dialog';

type EditableUser = User & { teams: string[] };

export function UsersList() {
  const { data: users, isLoading, isError } = useAdminUsersQuery();
  const {
    isFormOpen,
    entity: userToEdit,
    openToEdit,
    setIsFormOpen,
  } = useEntityDialog<EditableUser>();

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  if (isError) {
    return <p>Could not load users.</p>;
  }

  return (
    <>
      {!users || users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {users.map(user => (
            <Card key={user.id}>
              <CardHeader>
                <CardTitle>
                  {user.firstName} {user.lastName}
                </CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex gap-2">
                  <Badge variant="outline">{user.role}</Badge>
                  <Badge variant={user.isActive ? 'default' : 'destructive'}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <p className="text-sm">
                  Teams: {user.teams.length > 0 ? user.teams.join(', ') : 'None'}
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openToEdit(user)}
                >
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <UserFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        user={userToEdit}
      />
    </>
  );
}
