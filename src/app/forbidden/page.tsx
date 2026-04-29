import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ForbiddenPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">403 - Access Denied</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        You do not have permission to view this page.
      </p>
      <Button
        asChild
        className="mt-6"
      >
        <Link href="/dashboard">Go to Dashboard</Link>
      </Button>
    </div>
  );
}
