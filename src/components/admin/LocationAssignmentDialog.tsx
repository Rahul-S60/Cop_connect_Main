import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { MapPin } from "lucide-react";
import { MapSelector } from "./MapSelector";
import { DutyLocation } from "@/utils/geolocation";
import type { Officer } from "@/types/officer";
import { Label } from "@/components/ui/label";

interface LocationAssignmentDialogProps {
  officers: Officer[];
  dutyLocations: DutyLocation[];
  onAssignLocation?: (officerId: string, location: DutyLocation) => void | Promise<void>;
}

export const LocationAssignmentDialog = ({ 
  officers, 
  dutyLocations, 
  onAssignLocation 
}: LocationAssignmentDialogProps) => {
  const { toast } = useToast();
  const [selectedOfficerId, setSelectedOfficerId] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<DutyLocation | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);

  // DIRECT CALLBACK WHEN MAP IS CLICKED
  const handleMapLocationSelect = async (location: DutyLocation) => {
    console.log('🆕🆕🆕 NEW SELF-CONTAINED COMPONENT - NO CALLBACK CHAIN');
    console.log('📍 MAP CLICKED - Location received:', location.name);
    console.log('   Latitude:', location.latitude);
    console.log('   Longitude:', location.longitude);
    console.log('   Selected Officer ID:', selectedOfficerId);
    
    setSelectedLocation(location);

    // If an officer is already selected, immediately assign
    if (selectedOfficerId) {
      console.log('👮 Officer ID present:', selectedOfficerId);
      console.log('✅ Proceeding with immediate API call (NO CALLBACK CHAIN)');
      
      setIsAssigning(true);
      try {
        console.log('🚀 DIRECT API CALL START');
        
        // DIRECT API CALL - NO CALLBACK PASSING THROUGH COMPONENTS
        const response = await fetch(`/api/officers/${selectedOfficerId}/assign-location`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ assignedLocation: location }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `API Error: ${response.status}`);
        }

        const result = await response.json();
        console.log('✅ API SUCCESS - Location saved to database:', result);

        toast({
          title: "Success",
          description: `Location assigned to ${officers.find(o => o.id === selectedOfficerId)?.name}`,
          variant: "default"
        });

        // Reset form and close dialog
        setSelectedOfficerId("");
        setSelectedLocation(null);
        setDialogOpen(false);
        
        // Call parent callback if provided
        if (onAssignLocation) {
          await onAssignLocation(selectedOfficerId, location);
        }
      } catch (error: any) {
        console.error('❌ API CALL FAILED:', error);
        toast({
          title: "Error",
          description: error.message || "Failed to assign location",
          variant: "destructive"
        });
      } finally {
        setIsAssigning(false);
      }
    } else {
      console.log('⚠️ NO OFFICER SELECTED');
      toast({
        title: "No Officer Selected",
        description: "Please select an officer first",
        variant: "destructive"
      });
    }
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button className="bg-police-primary hover:bg-police-primary/90">
          <MapPin className="h-4 w-4 mr-2" />
          Assign Location to Officer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>🗺️ Assign Location to Officer</DialogTitle>
          <DialogDescription>Select officer, then click map to assign location</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Officer Selection */}
          <div className="space-y-2">
            <Label>👮 Select Officer</Label>
            <Select value={selectedOfficerId} onValueChange={(value) => {
              console.log('👮 OFFICER SELECTED in dialog:', value);
              setSelectedOfficerId(value);
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Choose an officer..." />
              </SelectTrigger>
              <SelectContent>
                {officers.map((officer) => (
                  <SelectItem key={officer.id} value={officer.id}>
                    {officer.name} ({officer.badgeId})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedOfficerId && (
              <p className="text-sm text-green-600">✅ Officer selected: {officers.find(o => o.id === selectedOfficerId)?.name}</p>
            )}
          </div>

          {/* Map Section */}
          <div className="w-full">
            <Label className="text-base font-medium">📍 Click on Map to Select Location</Label>
            <div className="mt-2 border-2 border-dashed border-gray-200 rounded-lg p-4">
              <MapSelector 
                selectedLocation={selectedLocation}
                onLocationSelect={handleMapLocationSelect}
                dutyLocations={dutyLocations}
                allowAddingLocations={false}
              />
              <div className="mt-3 p-3 bg-blue-50 rounded-md text-sm">
                <p className="text-blue-700 mb-2">
                  <strong>📌 Instructions:</strong>
                </p>
                <ul className="text-blue-700 space-y-1 ml-4 list-disc">
                  <li>Select an officer from dropdown above</li>
                  <li>Click anywhere on the map to assign location</li>
                  <li>Location will be assigned immediately and dialog closes</li>
                </ul>
                {selectedLocation && (
                  <p className="text-green-700 mt-3">
                    ✅ Location: {selectedLocation.name} (Lat: {selectedLocation.latitude.toFixed(4)}, Lng: {selectedLocation.longitude.toFixed(4)})
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Status */}
          {isAssigning && (
            <div className="text-center text-sm text-amber-600 font-medium">
              ⏳ Assigning location...
            </div>
          )}

          {/* Close Button */}
          <div className="flex justify-end">
            <Button 
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={isAssigning}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
