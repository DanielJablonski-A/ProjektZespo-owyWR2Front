'use client';

import { useAdminZonesQuery } from '@/features/admin/zones/queries';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Zone } from '@/types/zone';
import { ZoneFormDialog } from '@/components/admin/zones/zone-form-dialog';
import { useEntityDialog } from '@/hooks/use-entity-dialog';

export function ZonesList() {
  const { data: zones, isLoading, isError } = useAdminZonesQuery();
  const {
    isFormOpen,
    entity: zoneToEdit,
    openToEdit,
    openToCreate,
    setIsFormOpen,
  } = useEntityDialog<Zone>();

  if (isLoading) {
    return <p>Loading zones...</p>;
  }

  if (isError) {
    return <p>Could not load zones.</p>;
  }

  return (
    <>
      <div className="mb-4 text-right">
        <Button onClick={openToCreate}>Create Zone</Button>
      </div>
      {!zones || zones.length === 0 ? (
        <p>No zones found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {zones.map(zone => (
            <Card key={zone.id}>
              <CardHeader>
                <CardTitle>{zone.name}</CardTitle>
                <CardDescription>Floor: {zone.floorName}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium">
                  Allowed Teams:{' '}
                  <span className="text-muted-foreground">
                    {zone.allowedTeamNames.length > 0
                      ? zone.allowedTeamNames.join(', ')
                      : 'All'}
                  </span>
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openToEdit(zone)}
                >
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <ZoneFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        zone={zoneToEdit}
      />
    </>
  );
}
