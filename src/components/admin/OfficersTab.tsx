
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import { OfficersTable } from "./OfficersTable";
import type { Officer } from "@/types/officer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";

interface OfficersTabProps {
  officers: Officer[];
  onAddOfficer: (officer: Omit<Officer, "id">) => void;
  onUpdateOfficer: (officer: Officer) => void;
}

type OfficerFormFields = {
  name: string;
  badgeId: string;
  rank: string;
  station: string;
  status: "active" | "inactive";
};

export const OfficersTab = ({ officers, onAddOfficer, onUpdateOfficer }: OfficersTabProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const credentialForm = useForm<OfficerFormFields>({
    defaultValues: {
      name: '',
      badgeId: '',
      rank: 'Police Officer',
      station: 'Central Police Station',
      status: 'active',
    }
  });

  const handleCreateUser = (data: OfficerFormFields) => {
    onAddOfficer(data);
    toast({
      title: "Officer Added",
      description: `Added officer: ${data.name}`,
    });
    credentialForm.reset();
  };

  const filteredOfficers = officers.filter(officer => 
    officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.badgeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.station.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Officer Management</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-police-primary hover:bg-police-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Officer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Officer Account</DialogTitle>
              <DialogDescription>Add a new police officer to the system</DialogDescription>
            </DialogHeader>
            <Form {...credentialForm}>
              <form onSubmit={credentialForm.handleSubmit(handleCreateUser)} className="space-y-4">
                <FormField
                  control={credentialForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={credentialForm.control}
                  name="badgeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Badge ID</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={credentialForm.control}
                  name="rank"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rank</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={credentialForm.control}
                  name="station"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Station</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={credentialForm.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <FormControl>
                        <select {...field} className="w-full p-2 border rounded-md">
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">Create Officer</Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="relative w-full">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="search"
          placeholder="Search officers..."
          className="pl-8 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <OfficersTable officers={filteredOfficers} onUpdateOfficer={onUpdateOfficer} />
      </div>
    </div>
  );
};
