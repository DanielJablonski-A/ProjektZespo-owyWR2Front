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
import { useState } from 'react';

interface BlockDeskDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (reason: string) => void;
  isPending?: boolean;
  deskCode: string;
}

export function BlockDeskDialog({
  isOpen,
  onOpenChange,
  onConfirm,
  isPending,
  deskCode,
}: BlockDeskDialogProps) {
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    onConfirm(reason);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={isOpen => {
        if (!isOpen) setReason('');
        onOpenChange(isOpen);
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Block Desk {deskCode}</DialogTitle>
          <DialogDescription>
            Provide a reason for blocking this desk. This will be visible to users.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label
              htmlFor="reason"
              className="text-right"
            >
              Reason
            </Label>
            <Input
              id="reason"
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Broken monitor"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={isPending || !reason.trim()}
          >
            {isPending ? 'Blocking...' : 'Block Desk'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
