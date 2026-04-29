import { AuthGuard } from '@/features/auth/auth-guard';
import { AppHeader } from '@/components/shared/app-header';

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="relative flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1">{children}</main>
      </div>
    </AuthGuard>
  );
}
