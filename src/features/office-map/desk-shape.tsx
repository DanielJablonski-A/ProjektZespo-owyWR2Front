import type { Desk } from '@/types/desk';
import { cn } from '@/lib/utils';
import type { DeskStatus } from '@/types/desk-status';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface DeskShapeProps {
  desk: Desk;
  status: DeskStatus;
  onClick?: (desk: Desk) => void;
}

const statusClasses: Record<DeskStatus, string> = {
  available: 'fill-green-200 stroke-green-500 hover:fill-green-300',
  occupied: 'fill-gray-400 stroke-gray-600 cursor-not-allowed',
  blocked: 'fill-red-200 stroke-red-500 cursor-not-allowed',
  selected: 'fill-blue-300 stroke-blue-600',
};

export function DeskShape({ desk, status, onClick }: DeskShapeProps) {
  const isClickable = status === 'available' || status === 'selected';

  const handleClick = () => {
    if (isClickable && onClick) {
      onClick(desk);
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <g
          className={cn(
            'transition-colors',
            statusClasses[status],
            isClickable && 'cursor-pointer',
          )}
          onClick={handleClick}
        >
          <rect
            x={desk.x}
            y={desk.y}
            width={desk.width}
            height={desk.height}
            rx={4}
            className="stroke-[2]"
          />
          <text
            x={desk.x + desk.width / 2}
            y={desk.y + desk.height / 2}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-gray-800 text-[10px] font-semibold"
          >
            {desk.code}
          </text>
        </g>
      </TooltipTrigger>
      <TooltipContent>
        <p>Desk: {desk.code}</p>
        <p>Status: {status}</p>
        {desk.isBlocked && <p>Reason: {desk.blockedReason}</p>}
      </TooltipContent>
    </Tooltip>
  );
}
