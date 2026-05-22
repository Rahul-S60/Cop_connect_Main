
import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { DutyLocation } from '@/utils/geolocation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Import Leaflet CSS in a way that works better with Vite
import 'leaflet/dist/leaflet.css';

// Fix for Leaflet icon issue in bundlers
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapSelectorProps {
  selectedLocation: DutyLocation | null;
  onLocationSelect: (location: DutyLocation) => void;
  dutyLocations: DutyLocation[];
  onAddLocation?: (location: Omit<DutyLocation, 'id'>) => void;
  allowAddingLocations?: boolean;
}

interface LocationPickerProps {
  onLocationPicked: (lat: number, lng: number) => void;
}

// Component to recenter map when props change
const MapController = ({ center }: { center: L.LatLngExpression }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  
  return null;
};

const LocationPicker = ({ onLocationPicked }: LocationPickerProps) => {
  useMapEvents({
    click: (e) => {
      console.log('🖱️ Map click event fired at:', e.latlng.lat, e.latlng.lng);
      onLocationPicked(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export const MapSelector = ({ 
  selectedLocation, 
  onLocationSelect, 
  dutyLocations, 
  onAddLocation,
  allowAddingLocations = false 
}: MapSelectorProps) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([12.9716, 77.5946]); // Default to Bangalore
  const [pickedLocation, setPickedLocation] = useState<[number, number] | null>(null);
  const [radius, setRadius] = useState<number>(100);
  const [newLocationName, setNewLocationName] = useState<string>('');
  const [isAddingLocation, setIsAddingLocation] = useState<boolean>(false);

  // Fix for Leaflet icon issue in bundlers
  useEffect(() => {
    // @ts-ignore
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }, []);

  useEffect(() => {
    if (selectedLocation) {
      setMapCenter([selectedLocation.latitude, selectedLocation.longitude]);
      setPickedLocation([selectedLocation.latitude, selectedLocation.longitude]);
      setRadius(selectedLocation.radiusMeters);
    }
  }, [selectedLocation]);

  const handleLocationPicked = (lat: number, lng: number) => {
    console.log('🔴 Map click detected at:', lat, lng);
    setPickedLocation([lat, lng]);
    
    // Check if the picked location is close to an existing duty location
    const closeDutyLocation = dutyLocations.find(location => {
      const distance = calculateDistance(lat, lng, location.latitude, location.longitude);
      return distance < 100; // 100 meters threshold
    });
    
    if (closeDutyLocation) {
      console.log('✅ Close duty location found:', closeDutyLocation.name);
      console.log('📤 Calling onLocationSelect callback');
      onLocationSelect(closeDutyLocation);
      setIsAddingLocation(false);
    } else {
      console.log('⚠️ No close duty location found');
      // If we allow adding locations and no existing location is close, enable adding mode
      if (allowAddingLocations) {
        console.log('➕ Enabling add location mode');
        setIsAddingLocation(true);
        setNewLocationName('');
      } else {
        // Create a temporary location for selection (existing behavior)
        console.log('📍 Creating temporary location');
        const newLocation: DutyLocation = {
          id: 'temp-' + Date.now(),
          name: 'New Location',
          latitude: lat,
          longitude: lng,
          radiusMeters: radius
        };
        console.log('📍 Calling onLocationSelect callback with:', newLocation);
        console.log('📍 onLocationSelect type:', typeof onLocationSelect);
        console.log('📍 onLocationSelect function name:', onLocationSelect.name);
        console.log('📍 onLocationSelect toString:', onLocationSelect.toString().substring(0, 200));
        try {
          onLocationSelect(newLocation);
          console.log('✅ onLocationSelect callback executed successfully');
        } catch (error) {
          console.error('❌ Error calling onLocationSelect:', error);
        }
      }
    }
  };

  const handleAddNewLocation = () => {
    if (pickedLocation && newLocationName.trim() && onAddLocation) {
      const newLocation = {
        name: newLocationName.trim(),
        latitude: pickedLocation[0],
        longitude: pickedLocation[1],
        radiusMeters: radius
      };
      
      onAddLocation(newLocation);
      setIsAddingLocation(false);
      setNewLocationName('');
      setPickedLocation(null);
    }
  };

  const handleCancelAddLocation = () => {
    setIsAddingLocation(false);
    setNewLocationName('');
    setPickedLocation(null);
  };

  // Helper function to calculate distance between two points
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  return (
    <div className="space-y-4">
      <div className="w-full h-80 rounded-md overflow-hidden border border-gray-200">
        <MapContainer 
          className="h-full w-full"
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Map Controller to handle center changes */}
          <MapController center={mapCenter as L.LatLngExpression} />
          
          <LocationPicker onLocationPicked={handleLocationPicked} />
          
          {dutyLocations.map(location => (
            <div key={location.id}>
              <Marker 
                position={[location.latitude, location.longitude] as L.LatLngExpression}
                eventHandlers={{
                  click: () => onLocationSelect(location)
                }}
              />
              <Circle 
                center={[location.latitude, location.longitude] as L.LatLngExpression}
                radius={location.radiusMeters}
                pathOptions={{
                  color: selectedLocation?.id === location.id ? 'blue' : 'red',
                  fillColor: selectedLocation?.id === location.id ? 'blue' : 'red',
                  fillOpacity: 0.2
                }}
              />
            </div>
          ))}
          
          {pickedLocation && !dutyLocations.some(loc => 
            loc.latitude === pickedLocation[0] && loc.longitude === pickedLocation[1]
          ) && (
            <Circle 
              center={pickedLocation as L.LatLngExpression}
              radius={radius}
              pathOptions={{
                color: isAddingLocation ? 'orange' : 'green',
                fillColor: isAddingLocation ? 'orange' : 'green',
                fillOpacity: 0.2
              }}
            />
          )}
        </MapContainer>
      </div>

      {/* Add New Location Form */}
      {isAddingLocation && pickedLocation && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Duty Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="locationName">Location Name</Label>
              <Input
                id="locationName"
                value={newLocationName}
                onChange={(e) => setNewLocationName(e.target.value)}
                placeholder="Enter location name"
              />
            </div>
            <div>
              <Label htmlFor="radius">Radius (meters)</Label>
              <Input
                id="radius"
                type="number"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                min="50"
                max="1000"
              />
            </div>
            <div className="text-sm text-gray-600">
              <p>Coordinates: {pickedLocation[0].toFixed(6)}, {pickedLocation[1].toFixed(6)}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleAddNewLocation}
                disabled={!newLocationName.trim()}
                className="bg-police-primary hover:bg-police-primary/90"
              >
                Add Location
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCancelAddLocation}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
