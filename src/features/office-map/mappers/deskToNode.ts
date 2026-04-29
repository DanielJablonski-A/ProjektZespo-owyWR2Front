import type { Node } from '@xyflow/react';
import type { Desk } from '@/types/desk';
import type { DeskNodeData } from '@/features/office-map/types';

export function deskToNode(
  desk: Desk,
  data: Omit<DeskNodeData, 'desk'>,
): Node<DeskNodeData> {
  const rotation = desk.rotation ?? 0;
  const isSideways = rotation === 90 || rotation === 270;

  return {
    id: desk.id,
    type: 'desk',
    position: {
      x: desk.x,
      y: desk.y,
    },
    data: {
      desk,
      ...data,
    },
    draggable: data.canEdit,
    width: isSideways ? desk.height : desk.width,
    height: isSideways ? desk.width : desk.height,
  };
}
