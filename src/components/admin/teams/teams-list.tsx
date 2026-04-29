'use client';

import { useAdminTeamsQuery } from '@/features/admin/teams/queries';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Team } from '@/types/team';
import { TeamFormDialog } from '@/components/admin/teams/team-form-dialog';
import { useEntityDialog } from '@/hooks/use-entity-dialog';

export function TeamsList() {
  const { data: teams, isLoading, isError } = useAdminTeamsQuery();
  const {
    isFormOpen,
    entity: teamToEdit,
    openToEdit,
    openToCreate,
    setIsFormOpen,
  } = useEntityDialog<Team>();

  if (isLoading) {
    return <p>Loading teams...</p>;
  }

  if (isError) {
    return <p>Could not load teams.</p>;
  }

  return (
    <>
      <div className="mb-4 text-right">
        <Button onClick={openToCreate}>Create Team</Button>
      </div>
      {!teams || teams.length === 0 ? (
        <p>No teams found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {teams.map(team => (
            <Card key={team.id}>
              <CardHeader>
                <CardTitle>{team.name}</CardTitle>
                <CardDescription>{team.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openToEdit(team)}
                >
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <TeamFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        team={teamToEdit}
      />
    </>
  );
}
