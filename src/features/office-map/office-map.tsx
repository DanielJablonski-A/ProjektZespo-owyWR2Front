'use client';

import { useFloorsQuery, useMapDataQuery } from '@/features/office-map/queries';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/features/auth/store';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { OfficeMapView } from '@/features/office-map/office-map-view';
import { DatePicker } from '@/components/shared/date-picker';
import { format } from 'date-fns';
import { ReservationDialog } from '@/features/office-map/reservation-dialog';
import type { Desk } from '@/types/desk';
import { DeskRotationDialog } from '@/features/office-map/components/DeskRotationDialog';

export function OfficeMap() {
  const floorsQuery = useFloorsQuery();
  const [selectedFloorId, setSelectedFloorId] = useState<string | undefined>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [deskToReserve, setDeskToReserve] = useState<Desk | null>(null);
  const [deskToEditRotation, setDeskToEditRotation] = useState<Desk | null>(null);
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (!selectedFloorId && floorsQuery.data?.length) {
      setSelectedFloorId(floorsQuery.data[0].id);
    }
  }, [floorsQuery.data, selectedFloorId]);

  const dateString = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '';

  const { desks, zones, reservations, isLoading, isError } = useMapDataQuery(
    selectedFloorId!,
    dateString,
  );

  const handleDeskClick = (desk: Desk) => {
    setDeskToReserve(current => (current?.id === desk.id ? null : desk));
  };

  const handleDeskEditClick = (desk: Desk) => {
    if (isEditMode) {
      setDeskToEditRotation(desk);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Select
            value={selectedFloorId}
            onValueChange={setSelectedFloorId}
            disabled={floorsQuery.isLoading}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a floor" />
            </SelectTrigger>
            <SelectContent>
              {floorsQuery.data?.map(floor => (
                <SelectItem
                  key={floor.id}
                  value={floor.id}
                >
                  {floor.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DatePicker
            date={selectedDate}
            onDateChange={setSelectedDate}
          />

          {isAdmin && (
            <div className="ml-auto flex items-center space-x-2">
              <Checkbox
                id="edit-mode"
                checked={isEditMode}
                onCheckedChange={checked => setIsEditMode(checked === true)}
              />
              <Label htmlFor="edit-mode">Edit Mode</Label>
            </div>
          )}
        </div>

        <div>
          {isLoading && selectedFloorId && <p>Loading map...</p>}
          {isError && selectedFloorId && <p>Error loading map data.</p>}
          {!isLoading && !isError && selectedFloorId && (
            <OfficeMapView
              desks={desks}
              zones={zones}
              reservations={reservations}
              selectedDesk={deskToReserve}
              onDeskClick={handleDeskClick}
              onDeskEditClick={handleDeskEditClick}
              isEditMode={isEditMode}
            />
          )}
        </div>
      </div>
      <ReservationDialog
        desk={deskToReserve}
        date={selectedDate ?? new Date()}
        reservations={
          reservations.filter(r => r.deskId === deskToReserve?.id) ?? []
        }
        isOpen={!!deskToReserve}
        onOpenChange={isOpen => !isOpen && setDeskToReserve(null)}
      />
      <DeskRotationDialog
        desk={deskToEditRotation}
        isOpen={!!deskToEditRotation}
        onOpenChange={isOpen => !isOpen && setDeskToEditRotation(null)}
      />
    </>
  );
}
