'use client';

import { useAuthStore } from '@/features/auth/store';
import { useIsMounted } from '@/hooks/use-is-mounted';
import { usePathname, useRouter } from 'next/navigation';
import type { UserRole } from '@/types/user';
import { useEffect } from 'react';

interface AuthGuardProps {
  children: React.ReactNode;
  role?: UserRole;
}

export function AuthGuard({ children, role }: AuthGuardProps) {
  const { isAuthenticated, user, isLoading } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const isMounted = useIsMounted();

  useEffect(() => {
    if (!isLoading && isMounted) {
      if (!isAuthenticated) {
        // Redirect to login page if not authenticated.
        router.push(`/login?redirect=${pathname}`);
        return;
      }

      // If a role is required and the user doesn't have it, redirect to forbidden page.
      if (role && user?.role !== role) {
        router.push('/forbidden');
      }
    }
  }, [isAuthenticated, isLoading, user, role, router, pathname, isMounted]);

  // While loading or before mounting, show nothing to avoid flicker
  if (isLoading || !isMounted) {
    return null; // Or a loading spinner
  }

  // If authenticated and has the correct role (or no role is required), render the children.
  if (isAuthenticated && (!role || user?.role === role)) {
    return <>{children}</>;
  }

  // Fallback to showing nothing if conditions are not met, as redirection is happening.
  return null;
}
