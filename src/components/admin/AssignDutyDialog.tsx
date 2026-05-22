
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useForm } from "react-hook-form";
import { Plus } from "lucide-react";
import { MapSelector } from "./MapSelector";
import { DutyLocation } from "@/utils/geolocation";
import { Textarea } from "@/components/ui/textarea";

type DutyAssignmentFormData = {
  officerId: string;
  locationId: string;
  locationName: string;
  locationNotes: string;
  startTime: string;
  endTime: string;
};

interface AssignDutyDialogProps {
  officers: {
    id: string;
    name: string;
    badgeId: string;
  }[];
  dutyLocations: DutyLocation[];
  onAssignDuty: (data: DutyAssignmentFormData, location: DutyLocation | null) => void;
}

export const AssignDutyDialog = ({ officers, dutyLocations, onAssignDuty }: AssignDutyDialogProps) => {
  const { toast } = useToast();
  const [selectedLocation, setSelectedLocation] = useState<DutyLocation | null>(null);
  const [isNewLocation, setIsNewLocation] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const form = useForm<DutyAssignmentFormData>({
    defaultValues: {
      officerId: "",
      locationId: "",
      locationName: "",
      locationNotes: "",
      startTime: "",
      endTime: ""
    }
  });

  const handleLocationSelect = (location: DutyLocation) => {
    setSelectedLocation(location);
    form.setValue("locationId", location.id);
    
    // If it's a temporary location (new)
    if (location.id.startsWith('temp-')) {
      setIsNewLocation(true);
      form.setValue("locationName", "");
    } else {
      setIsNewLocation(false);
      form.setValue("locationName", location.name);
    }
  };

  const handleSubmit = (data: DutyAssignmentFormData) => {
    // Check if mandatory fields are filled
    if (!data.officerId || (!data.locationId && !isNewLocation)) {
      toast({
        title: "Missing Information",
        description: "Please select both an officer and a location on the map",
        variant: "destructive"
      });
      return;
    }

    // Create a modified location object if it's a new location
    let locationToUse = selectedLocation;
    if (isNewLocation && selectedLocation) {
      locationToUse = {
        ...selectedLocation,
        name: data.locationName || "New Location"
      };
    }

    // Pass data to parent component
    onAssignDuty(data, locationToUse);
    form.reset();
    setSelectedLocation(null);
    setIsNewLocation(false);
    setDialogOpen(false);
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button className="bg-police-primary hover:bg-police-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Assign Duty
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Assign Duty Location</DialogTitle>
          <DialogDescription>Click on the map to select a location or choose an existing duty location</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Map Section - Made more prominent */}
            <div className="w-full">
              <FormLabel className="text-base font-medium">Select Location on Map</FormLabel>
              <div className="mt-2 border-2 border-dashed border-gray-200 rounded-lg p-4">
                <MapSelector 
                  selectedLocation={selectedLocation}
                  onLocationSelect={handleLocationSelect}
                  dutyLocations={dutyLocations}
                  allowAddingLocations={false}
                />
                <div className="mt-2 p-3 bg-blue-50 rounded-md">
                  <p className="text-sm text-blue-700">
                    <strong>Instructions:</strong> Click anywhere on the map to create a new duty location, 
                    or click on an existing marker to select that location.
                  </p>
                  {selectedLocation && (
                    <p className="text-sm text-green-700 mt-1">
                      ✓ Selected: {selectedLocation.name} 
                      ({selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)})
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Officer Selection */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="officerId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Officer</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose an officer to assign" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {officers.map((officer, index) => {
                            const optionValue =
                              officer.id ||
                              (officer as { _id?: string })._id ||
                              officer.badgeId ||
                              officer.name ||
                              `officer-${index}`;

                            return (
                              <SelectItem
                                key={optionValue}
                                value={optionValue}
                              >
                                {officer.name} ({officer.badgeId})
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {isNewLocation ? (
                  <FormField
                    control={form.control}
                    name="locationName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Location Name</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter location name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : (
                  <FormField
                    control={form.control}
                    name="locationId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Selected Location</FormLabel>
                        <FormControl>
                          <Input 
                            value={selectedLocation?.name || "Click on map to select location"} 
                            readOnly
                            className="bg-gray-50"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              {/* Additional Details */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="locationNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location Notes</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          placeholder="Add any notes about this duty location"
                          rows={3}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duty Start Time</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duty End Time</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1 bg-police-primary hover:bg-police-primary/90"
                disabled={!selectedLocation || !form.watch("officerId")}
              >
                Assign Duty
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setDialogOpen(false)}
                className="px-8"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
