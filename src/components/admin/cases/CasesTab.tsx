
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { mockCaseFiles } from "@/utils/mockData";
import { CasesTable } from "./CasesTable";
import { NewCaseForm, NewCaseFormData } from "./NewCaseForm";
import { getAllUserAccounts } from "@/utils/auth";
import type { Officer } from "@/types/officer";
import type { User } from "@/types/auth";

interface CasesTabProps {
  officers: Officer[];
}

export const CasesTab = ({ officers }: CasesTabProps) => {
  const { toast } = useToast();
  const [cases, setCases] = useState(mockCaseFiles);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("all");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const userAccounts = await getAllUserAccounts();
        const mappedUsers = userAccounts.map(account => ({
          id: account.user_id,
          name: account.name,
          role: account.role as 'officer' | 'admin',
          badgeId: account.user_id,
          rank: account.rank || undefined,
          station: account.station || undefined,
          contact: account.contact || undefined
        }));
        setUsers(mappedUsers);
      } catch (error) {
        console.error('Error loading users:', error);
        toast({
          title: "Error",
          description: "Failed to load users",
          variant: "destructive"
        });
      }
    };

    loadUsers();
  }, [toast]);

  const handleAddCase = (data: NewCaseFormData) => {
    const newCase = {
      id: (cases.length + 1).toString(),
      title: data.title,
      description: data.description,
      status: data.status,
      startDate: data.startDate,
      endDate: data.endDate || undefined,
      officerId: data.officerId
    };

    setCases([newCase, ...cases]);
    toast({
      title: "Case Added",
      description: `Added new case: ${data.title}`,
    });
  };

  // Filter cases based on selected user
  const filteredCases = selectedUserId === "all" 
    ? cases 
    : cases.filter(case_ => case_.officerId === selectedUserId);

  // Convert users to officers format for compatibility
  const officersFromUsers = users.map(user => ({
    id: user.id,
    name: user.name,
    badgeId: user.badgeId || user.id,
    rank: user.rank || "Officer",
    station: user.station || "Station 1",
    status: 'active' as const
  }));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-medium">Case Management</h3>
          <Select value={selectedUserId} onValueChange={setSelectedUserId}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by user" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              {users.map(user => (
                <SelectItem key={user.id || (user as { _id?: string })._id || user.badgeId || user.name} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-police-primary hover:bg-police-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Case
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Case</DialogTitle>
              <DialogDescription>Create a new case file for investigation</DialogDescription>
            </DialogHeader>
            <NewCaseForm officers={officersFromUsers} onSubmit={handleAddCase} />
          </DialogContent>
        </Dialog>
      </div>

      {selectedUserId !== "all" && (
        <div className="bg-blue-50 p-3 rounded-md">
          <p className="text-sm text-blue-700">
            Showing cases for: <strong>{users.find(u => u.id === selectedUserId)?.name}</strong>
          </p>
          <p className="text-xs text-blue-600">
            {filteredCases.length} case(s) found
          </p>
        </div>
      )}

      <CasesTable cases={filteredCases} officers={officersFromUsers} />
    </div>
  );
};
