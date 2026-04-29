'use client';

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type OnNodesChange,
  type OnNodeClick,
  type OnNodeDragStop,
} from '@xyflow/react';
import type { DeskNodeData } from '@/features/office-map/types';
import { DeskNode } from './DeskNode';
import { useMemo } from 'react';

interface OfficeMapCanvasProps {
  nodes: Node<DeskNodeData>[];
  onNodesChange: OnNodesChange;
  onNodeClick?: OnNodeClick<DeskNodeData>;
  onNodeDragStop?: OnNodeDragStop<DeskNodeData>;
  isEditMode: boolean;
}

const nodeTypes = {
  desk: DeskNode,
};

export function OfficeMapCanvas({
  nodes,
  onNodesChange,
  onNodeClick,
  onNodeDragStop,
  isEditMode,
}: OfficeMapCanvasProps) {
  const proOptions = useMemo(() => ({ hideAttribution: true }), []);

  return (
    <div className="h-[calc(100vh-12rem)] w-full rounded-lg border bg-gray-50/50">
      <ReactFlow
        nodes={nodes}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onNodeDragStop={onNodeDragStop}
        nodesDraggable={isEditMode}
        proOptions={proOptions}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
