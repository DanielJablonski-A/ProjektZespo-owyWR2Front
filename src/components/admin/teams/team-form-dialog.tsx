'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { Team } from '@/types/team';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { teamFormSchema, type TeamFormValues } from '@/lib/validators/team';
import {
  useCreateTeamMutation,
  useUpdateTeamMutation,
} from '@/features/admin/teams/queries';
import { useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';

interface TeamFormDialogProps {
  team?: Team;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function TeamFormDialog({ team, isOpen, onOpenChange }: TeamFormDialogProps) {
  const createTeam = useCreateTeamMutation();
  const updateTeam = useUpdateTeamMutation();

  const isEditing = !!team;
  const isPending = createTeam.isPending || updateTeam.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TeamFormValues>({
    resolver: zodResolver(teamFormSchema),
  });

  useEffect(() => {
    if (isOpen) {
      if (team) {
        reset(team);
      } else {
        reset({ name: '', description: '' });
      }
    }
  }, [team, reset, isOpen]);

  const onSubmit = (values: TeamFormValues) => {
    const mutation = isEditing
      ? updateTeam.mutateAsync({ teamId: team.id, data: values })
      : createTeam.mutateAsync(values);

    mutation.then(() => onOpenChange(false));
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? `Edit Team: ${team.name}` : 'Create New Team'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details for this team.'
              : 'Fill out the form to create a new team.'}
          </DialogDescription>
        </DialogHeader>
        <form
          id="team-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 py-4"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Team Name</Label>
            <Input
              id="name"
              {...register('name')}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register('description')}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="team-form"
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
