'use client';

import { useState } from 'react';
import { DatePicker } from '@/components/shared/date-picker';
import { useOccupancyStatsQuery } from '@/features/admin/occupancy/queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export function OccupancyDashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { data: stats, isLoading, isError } = useOccupancyStatsQuery(date ?? new Date());

  if (isLoading) return <p>Loading statistics...</p>;
  if (isError) return <p>Failed to load statistics.</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <p>Showing stats for:</p>
        <DatePicker
          date={date}
          onDateChange={setDate}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Desks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats?.general.totalDesks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{stats?.general.availableDesks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Occupied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">{stats?.general.occupiedDesks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Blocked</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{stats?.general.blockedDesks}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Occupancy by Floor</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Floor</TableHead>
                  <TableHead>Occupied / Total</TableHead>
                  <TableHead>Occupancy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats?.byFloor.map(floor => (
                  <TableRow key={floor.id}>
                    <TableCell>{floor.name}</TableCell>
                    <TableCell>
                      {floor.reservations} / {floor.totalDesks}
                    </TableCell>
                    <TableCell>
                      {floor.totalDesks > 0
                        ? `${((floor.reservations / floor.totalDesks) * 100).toFixed(0)}%`
                        : 'N/A'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Occupancy by Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Zone</TableHead>
                  <TableHead>Occupied / Total</TableHead>
                  <TableHead>Occupancy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats?.byZone.map(zone => (
                  <TableRow key={zone.id}>
                    <TableCell>{zone.name}</TableCell>
                    <TableCell>
                      {zone.reservations} / {zone.totalDesks}
                    </TableCell>
                    <TableCell>
                      {zone.totalDesks > 0
                        ? `${((zone.reservations / zone.totalDesks) * 100).toFixed(0)}%`
                        : 'N/A'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
