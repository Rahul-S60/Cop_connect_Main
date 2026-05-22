import { useEffect, useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { DutyLocation } from '@/utils/geolocation';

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

interface MapDisplayProps {
  dutyLocation: DutyLocation;
  userLocation?: { latitude: number; longitude: number } | null;
  isAtLocation: boolean;
}

// Component to recenter map when props change
const MapController = ({ center, zoom }: { center: L.LatLngExpression, zoom: number }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, map, zoom]);
  
  return null;
};

// Component to add a circle to the map
const CircleLayerComponent = ({ 
  center, 
  radius, 
  color, 
  fillColor, 
  fillOpacity 
}: { 
  center: L.LatLngExpression; 
  radius: number; 
  color: string; 
  fillColor: string; 
  fillOpacity: number;
}) => {
  const map = useMap();
  
  useEffect(() => {
    const circle = L.circle(center, {
      radius,
      color,
      fillColor,
      fillOpacity
    }).addTo(map);
    
    // Cleanup on unmount
    return () => {
      map.removeLayer(circle);
    };
  }, [map, center, radius, color, fillColor, fillOpacity]);
  
  return null;
};

// Custom marker component to handle icon props correctly
const CustomMarker = ({ 
  position, 
  icon, 
  children 
}: { 
  position: L.LatLngExpression; 
  icon?: L.Icon; 
  children?: React.ReactNode 
}) => {
  const map = useMap();
  
  const markerRef = useCallback(
    (node: L.Marker | null) => {
      if (node !== null) {
        if (icon) {
          node.setIcon(icon);
        }
      }
    },
    [icon]
  );
  
  return (
    <Marker position={position} ref={markerRef}>
      {children}
    </Marker>
  );
};

const MapDisplay = ({ dutyLocation, userLocation, isAtLocation }: MapDisplayProps) => {
  const [mapCenter, setMapCenter] = useState<L.LatLngExpression>(
    [dutyLocation.latitude, dutyLocation.longitude]
  );
  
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
    if (userLocation) {
      setMapCenter([userLocation.latitude, userLocation.longitude]);
    } else {
      setMapCenter([dutyLocation.latitude, dutyLocation.longitude]);
    }
  }, [userLocation, dutyLocation]);

  // Custom user location marker icon
  const userIcon = new L.Icon({
    iconUrl: 'https://cdn0.iconfinder.com/data/icons/small-n-flat/24/678111-map-marker-512.png',
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38],
  });

  return (
    <div className="w-full h-64 rounded-md overflow-hidden border border-gray-200">
      <MapContainer 
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Map Controller to handle center changes and zoom */}
        <MapController center={mapCenter} zoom={15} />
        
        {/* Duty Location Marker and Circle */}
        <Marker position={[dutyLocation.latitude, dutyLocation.longitude] as [number, number]}>
          <Popup>Duty Location: {dutyLocation.name}</Popup>
        </Marker>
        
        <CircleLayerComponent 
          center={[dutyLocation.latitude, dutyLocation.longitude]}
          radius={dutyLocation.radiusMeters}
          color="blue"
          fillColor="blue"
          fillOpacity={0.1}
        />
        
        {/* User Location Marker and Circle */}
        {userLocation && (
          <>
            <CustomMarker 
              position={[userLocation.latitude, userLocation.longitude] as [number, number]} 
              icon={userIcon}
            >
              <Popup>Your Location</Popup>
            </CustomMarker>
            
            <CircleLayerComponent 
              center={[userLocation.latitude, userLocation.longitude]}
              radius={10}
              color={isAtLocation ? 'green' : 'red'}
              fillColor={isAtLocation ? 'green' : 'red'}
              fillOpacity={0.2}
            />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default MapDisplay;
