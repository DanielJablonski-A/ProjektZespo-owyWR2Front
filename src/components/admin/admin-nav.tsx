'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/desks', label: 'Manage Desks' },
  { href: '/admin/zones', label: 'Manage Zones' },
  { href: '/admin/teams', label: 'Manage Teams' },
  { href: '/admin/users', label: 'Manage Users' },
  { href: '/admin/occupancy', label: 'Occupancy' },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r pr-6">
      <nav className="flex flex-col space-y-1">
        {navLinks.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium',
              pathname === link.href
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-accent hover:text-accent-foreground',
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
