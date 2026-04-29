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
import type { User } from '@/types/user';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userFormSchema, type UserFormValues } from '@/lib/validators/user';
import { useUpdateUserMutation } from '@/features/admin/users/queries';
import { useTeamsQuery } from '@/features/teams/queries';
import { useEffect } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface UserFormDialogProps {
  user?: User;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function UserFormDialog({ user, isOpen, onOpenChange }: UserFormDialogProps) {
  const updateUser = useUpdateUserMutation();
  const { data: teams } = useTeamsQuery();

  const isPending = updateUser.isPending;

  const {
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
  });

  const selectedTeamIds = watch('teamIds', user?.teamIds || []);

  useEffect(() => {
    if (isOpen) {
      if (user) {
        reset({
          role: user.role,
          isActive: user.isActive,
          teamIds: user.teamIds,
        });
      }
    }
  }, [user, reset, isOpen]);

  const onSubmit = (values: UserFormValues) => {
    if (!user) return;
    updateUser.mutate(
      { userId: user.id, data: values },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Edit User: {user?.firstName} {user?.lastName}
          </DialogTitle>
          <DialogDescription>Update the user's details and permissions.</DialogDescription>
        </DialogHeader>
        <form
          id="user-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 py-4"
        >
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select
              onValueChange={value => setValue('role', value as 'admin' | 'employee')}
              defaultValue={user?.role}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employee">Employee</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            {errors.role && <p className="text-sm text-destructive">{errors.role.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Teams</Label>
            <div className="space-y-2 rounded-md border p-4">
              {teams?.map(team => (
                <div
                  key={team.id}
                  className="flex items-center space-x-2"
                >
                  <Checkbox
                    id={`team-${team.id}`}
                    checked={selectedTeamIds.includes(team.id)}
                    onCheckedChange={checked => {
                      const newTeamIds = checked
                        ? [...selectedTeamIds, team.id]
                        : selectedTeamIds.filter(id => id !== team.id);
                      setValue('teamIds', newTeamIds, { shouldValidate: true });
                    }}
                  />
                  <Label
                    htmlFor={`team-${team.id}`}
                    className="cursor-pointer"
                  >
                    {team.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="isActive"
              checked={watch('isActive')}
              onCheckedChange={checked => setValue('isActive', !!checked)}
            />
            <Label
              htmlFor="isActive"
              className="cursor-pointer"
            >
              User is active
            </Label>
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
            form="user-form"
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
