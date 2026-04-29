'use client';

import { useAuthStore } from '@/features/auth/store';
import { users } from '@/lib/api/mock-db';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * A developer-only utility to quickly switch between mock users.
 * This component will not be rendered in production.
 */
export function UserSwitcher() {
  const { login, user, logout } = useAuthStore();

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card>
        <CardHeader>
          <CardTitle>User Switcher (Dev)</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {users.map(u => (
            <Button
              key={u.id}
              variant={user?.id === u.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => login({ email: u.email })}
              disabled={!u.isActive}
            >
              Login as {u.firstName} ({u.role})
            </Button>
          ))}
          <Button
            variant="destructive"
            size="sm"
            onClick={() => logout()}
            disabled={!user}
          >
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
