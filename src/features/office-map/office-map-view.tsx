'use client';

import type { Desk } from '@/types/desk';
import type { Zone } from '@/types/zone';
import type { DeskStatus } from '@/types/desk-status';
import type { Reservation } from '@/types/reservation';
import { OfficeMapCanvas } from '@/features/office-map/components/OfficeMapCanvas';
import {
  useNodesState,
  type Node,
  type OnNodeClick,
  type OnNodeDragStop,
} from '@xyflow/react';
import { useEffect } from 'react';
import { useUpdateDeskPositionMutation } from '@/features/office-map/queries';
import type { DeskNodeData } from '@/features/office-map/types';
import { deskToNode } from '@/features/office-map/mappers/deskToNode';
import { useAuthStore } from '@/features/auth/store';
import { getDeskStatus } from '@/features/office-map/utils/deskStatus';
import { canReserveDesk } from '@/features/office-map/utils/canReserveDesk';

interface OfficeMapViewProps {
  desks: Desk[];
  zones: Zone[];
  reservations: Reservation[];
  selectedDesk: Desk | null;
  onDeskClick: (desk: Desk) => void;
  onDeskEditClick: (desk: Desk) => void;
  isEditMode: boolean;
}

export function OfficeMapView({
  desks,
  zones,
  reservations,
  selectedDesk,
  onDeskClick,
  onDeskEditClick,
  isEditMode,
}: OfficeMapViewProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<DeskNodeData>([]);
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';
  const updateDeskPosition = useUpdateDeskPositionMutation();

  useEffect(() => {
    const zoneMap = new Map(zones.map(z => [z.id, z.name]));
    const floorName = ''; // Placeholder, floor data is not available here yet

    const deskNodes: Node<DeskNodeData>[] = desks.map(desk => {
      const status = getDeskStatus(desk, reservations, selectedDesk);
      const canReserve = canReserveDesk(status, user, isEditMode);

      return deskToNode(desk, {
        status,
        zoneName: zoneMap.get(desk.zoneId) ?? 'N/A',
        floorName,
        canReserve,
        canEdit: user?.role === 'admin' && isEditMode,
      });
    });

    setNodes(deskNodes);
  }, [desks, zones, reservations, selectedDesk, setNodes, user, isEditMode]);

  const handleNodeClick: OnNodeClick<DeskNodeData> = (_event, node) => {
    // In employee mode, clicking an available desk should trigger reservation flow.
    if (!isEditMode && node.data.canReserve) {
      onDeskClick(node.data.desk);
    } else if (isEditMode) {
      onDeskEditClick(node.data.desk);
    }
  };

  const handleNodeDragStop: OnNodeDragStop<DeskNodeData> = (_event, node) => {
    if (!isEditMode) return;
    updateDeskPosition.mutate({
      deskId: node.id,
      x: node.position.x,
      y: node.position.y,
    });
  };

  return (
    <OfficeMapCanvas
      nodes={nodes}
      onNodesChange={onNodesChange}
      isEditMode={isEditMode}
      onNodeClick={handleNodeClick}
      onNodeDragStop={handleNodeDragStop}
    />
  );
}
