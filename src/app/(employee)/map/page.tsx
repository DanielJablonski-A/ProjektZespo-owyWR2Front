import { OfficeMap } from '@/features/office-map/office-map';

export default function MapPage() {
  return (
    <div className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Office Map</h1>
      </div>
      <OfficeMap />
    </div>
  );
}
