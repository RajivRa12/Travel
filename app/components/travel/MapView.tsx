"use client";

interface Listing {
  id: string;
  name: string;
  location: string;
  lat?: number;
  lng?: number;
  image: string;
  price?: string;
  rating?: string;
  href: string;
}

interface MapViewProps {
  listings: Listing[];
}

export default function MapView({ listings }: MapViewProps) {
  // For now, we'll show a placeholder map
  // In production, integrate with Google Maps, Mapbox, or similar
  return (
    <div className="relative w-full h-[600px] bg-gray-200 rounded-lg overflow-hidden border-2 border-gray-300">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <p className="text-gray-600 font-medium">Map View</p>
          <p className="text-sm text-gray-500 mt-2">Map integration coming soon</p>
          <p className="text-xs text-gray-400 mt-1">{listings.length} locations available</p>
        </div>
      </div>
      
      {/* Map markers placeholder */}
      <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg border-2 border-gray-300">
        <p className="text-sm font-semibold text-gray-900">{listings.length} listings</p>
      </div>
    </div>
  );
}

