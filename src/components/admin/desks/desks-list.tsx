'use client';

import {
  useAdminDesksQuery,
  useDeleteDeskMutation,
  useUpdateDeskMutation,
} from '@/features/admin/desks/queries';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { Desk } from '@/types/desk';
import { BlockDeskDialog } from '@/components/admin/desks/block-desk-dialog';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { useEntityDialog } from '@/hooks/use-entity-dialog';
import { DeskFormDialog } from '@/components/admin/desks/desk-form-dialog';

export function DesksList() {
  const { data: desks, isLoading, isError } = useAdminDesksQuery();
  const updateDesk = useUpdateDeskMutation();
  const deleteDesk = useDeleteDeskMutation();
  const [deskToBlock, setDeskToBlock] = useState<Desk | null>(null);
  const [deskToUnblock, setDeskToUnblock] = useState<Desk | null>(null);
  const [deskToDelete, setDeskToDelete] = useState<Desk | null>(null);

  const {
    isFormOpen,
    entity: deskToEdit,
    openToEdit,
    openToCreate,
    setIsFormOpen,
  } = useEntityDialog<Desk>();

  if (isLoading) {
    return <p>Loading desks...</p>;
  }

  if (isError) {
    return <p>Could not load desks.</p>;
  }

  const handleBlockDesk = (reason: string) => {
    if (!deskToBlock) return;
    updateDesk.mutate(
      { deskId: deskToBlock.id, data: { isBlocked: true, blockedReason: reason } },
      { onSuccess: () => setDeskToBlock(null) },
    );
  };

  const handleUnblockDesk = () => {
    if (!deskToUnblock) return;
    updateDesk.mutate(
      { deskId: deskToUnblock.id, data: { isBlocked: false, blockedReason: '' } },
      { onSuccess: () => setDeskToUnblock(null) },
    );
  };

  const handleDeleteDesk = () => {
    if (!deskToDelete) return;
    deleteDesk.mutate(deskToDelete.id, { onSuccess: () => setDeskToDelete(null) });
  };

  return (
    <>
      <div className="mb-4 text-right">
        <Button onClick={openToCreate}>Create Desk</Button>
      </div>

      {!desks || desks.length === 0 ? (
        <p>No desks found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {desks.map(desk => (
            <Card key={desk.id}>
              <CardHeader>
                <CardTitle>Desk {desk.code}</CardTitle>
                <CardDescription>
                  {desk.floorName} / {desk.zoneName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant={desk.isBlocked ? 'destructive' : 'default'}>
                  {desk.isBlocked ? `Blocked: ${desk.blockedReason}` : 'Available'}
                </Badge>
              </CardContent>
              <CardFooter className="gap-2">
                {desk.isBlocked ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDeskToUnblock(desk)}
                  >
                    Unblock
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setDeskToBlock(desk)}
                  >
                    Block
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openToEdit(desk)}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => setDeskToDelete(desk)}
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <DeskFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        desk={deskToEdit}
      />

      <BlockDeskDialog
        isOpen={!!deskToBlock}
        onOpenChange={() => setDeskToBlock(null)}
        onConfirm={handleBlockDesk}
        isPending={updateDesk.isPending && !!deskToBlock}
        deskCode={deskToBlock?.code ?? ''}
      />

      <ConfirmDialog
        isOpen={!!deskToUnblock}
        onOpenChange={() => setDeskToUnblock(null)}
        onConfirm={handleUnblockDesk}
        title={`Unblock Desk ${deskToUnblock?.code}`}
        description="Are you sure you want to unblock this desk? It will become available for reservations."
        isPending={updateDesk.isPending && !!deskToUnblock}
      />

      <ConfirmDialog
        isOpen={!!deskToDelete}
        onOpenChange={() => setDeskToDelete(null)}
        onConfirm={handleDeleteDesk}
        title={`Delete Desk ${deskToDelete?.code}`}
        description="Are you sure you want to delete this desk? This action cannot be undone."
        isPending={deleteDesk.isPending}
      />
    </>
  );
}
