'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UserMenu } from '@/components/shared/user-menu';
import { Globe } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store';

export function AppHeader() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link
            href="/dashboard"
            className="flex items-center space-x-2"
          >
            <Globe className="h-6 w-6" />
            <span className="inline-block font-bold">OfficeDesk</span>
          </Link>
          <nav className="hidden items-center space-x-6 md:flex">
            <Link
              href="/map"
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === '/map' ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              Map
            </Link>
            <Link
              href="/reservations"
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === '/reservations' ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              My Reservations
            </Link>

            {user?.role === 'admin' && (
              <Link
                href="/admin/dashboard"
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname.startsWith('/admin') ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                Admin Panel
              </Link>
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <UserMenu />
          </nav>
        </div>
      </div>
    </header>
  );
}
