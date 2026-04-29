import { AuthGuard } from '@/features/auth/auth-guard';
import { AppHeader } from '@/components/shared/app-header';
import { AdminNav } from '@/components/admin/admin-nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard role="admin">
      <div className="relative flex min-h-screen flex-col">
        <AppHeader />
        <div className="container flex flex-1 py-10">
          <AdminNav />
          <main className="flex-1 pl-6">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
