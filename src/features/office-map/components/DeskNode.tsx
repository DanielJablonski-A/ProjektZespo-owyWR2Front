import type { NodeProps } from '@xyflow/react';
import type { DeskNodeData } from '@/features/office-map/types';
import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const deskNodeVariants = cva(
  'flex items-center justify-center rounded-md border text-xs shadow-sm transition-colors',
  {
    variants: {
      status: {
        available: 'bg-background text-foreground hover:bg-accent',
        occupied:
          'bg-orange-100 border-orange-300 text-orange-800 dark:bg-orange-900/50 dark:border-orange-700 dark:text-orange-300',
        blocked:
          'bg-destructive/10 border-destructive/20 text-destructive cursor-not-allowed line-through',
        selected: 'bg-primary text-primary-foreground',
      },
    },
    defaultVariants: {
      status: 'available',
    },
  },
);

const capitalize = (s: string) => {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export function DeskNode({ data, selected }: NodeProps<DeskNodeData>) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(
                deskNodeVariants({ status: data.status }),
                selected && 'ring-2 ring-ring',
              )}
              style={{
                width: data.desk.width,
                height: data.desk.height,
                transform: `rotate(${data.desk.rotation ?? 0}deg)`,
              }}
            >
              <span className="font-medium">{data.desk.code}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <div className="space-y-1 p-1 text-sm">
              <p className="font-semibold">Desk: {data.desk.code}</p>
              <p>Status: {capitalize(data.status)}</p>
              <p>Zone: {data.zoneName}</p>
              {data.desk.isBlocked && data.desk.blockedReason && (
                <p className="text-destructive">Reason: {data.desk.blockedReason}</p>
              )}
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
