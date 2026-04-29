import { describe, it, expect } from 'vitest';
import { deskToNode } from './deskToNode';
import type { Desk } from '@/types/desk';
import type { DeskNodeData } from '@/features/office-map/types';

describe('deskToNode', () => {
  const baseDesk: Desk = {
    id: 'desk-1',
    code: 'D-01',
    floorId: 'floor-1',
    zoneId: 'zone-a',
    x: 100,
    y: 200,
    width: 50,
    height: 30,
    isBlocked: false,
  };

  const baseNodeData: Omit<DeskNodeData, 'desk'> = {
    status: 'available',
    zoneName: 'Zone A',
    floorName: 'Floor 1',
    canReserve: true,
    canEdit: false,
  };

  it('should correctly map a desk to a React Flow node', () => {
    const node = deskToNode(baseDesk, baseNodeData);
    expect(node).toEqual({
      id: 'desk-1',
      type: 'desk',
      position: { x: 100, y: 200 },
      data: {
        desk: baseDesk,
        ...baseNodeData,
      },
      draggable: false,
      width: 50,
      height: 30,
    });
  });

  it('should set draggable to true if canEdit is true', () => {
    const node = deskToNode(baseDesk, { ...baseNodeData, canEdit: true });
    expect(node.draggable).toBe(true);
  });

  it('should handle desk with 0 rotation', () => {
    const deskWithRotation: Desk = { ...baseDesk, rotation: 0 };
    const node = deskToNode(deskWithRotation, baseNodeData);
    expect(node.width).toBe(50);
    expect(node.height).toBe(30);
  });

  it('should handle desk with 90 degree rotation', () => {
    const deskWithRotation: Desk = { ...baseDesk, rotation: 90 };
    const node = deskToNode(deskWithRotation, baseNodeData);
    expect(node.width).toBe(30); // swapped
    expect(node.height).toBe(50); // swapped
  });

  it('should handle desk with 180 degree rotation', () => {
    const deskWithRotation: Desk = { ...baseDesk, rotation: 180 };
    const node = deskToNode(deskWithRotation, baseNodeData);
    expect(node.width).toBe(50);
    expect(node.height).toBe(30);
  });

  it('should handle desk with 270 degree rotation', () => {
    const deskWithRotation: Desk = { ...baseDesk, rotation: 270 };
    const node = deskToNode(deskWithRotation, baseNodeData);
    expect(node.width).toBe(30); // swapped
    expect(node.height).toBe(50); // swapped
  });

  it('should handle desk with undefined rotation', () => {
    const deskWithoutRotation: Desk = { ...baseDesk, rotation: undefined };
    const node = deskToNode(deskWithoutRotation, baseNodeData);
    expect(node.width).toBe(50);
    expect(node.height).toBe(30);
  });
});
