
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { createUserAccount, getAllUserAccounts } from "@/utils/mongoAuth";

interface UserAccount {
  _id?: string;
  id?: string;
  username: string;
  badgeId?: string;
  userId?: string;
  role: string;
  name: string;
  rank?: string;
  station?: string;
  contact?: string;
  status: string;
  createdAt?: string;
  created_at?: string;
}

interface CreateUserFormData {
  username: string;
  password: string;
  confirmPassword: string;
  userId: string;
  role: 'officer' | 'admin';
  name: string;
  rank: string;
  station: string;
  contact: string;
}

export const UserManagementTab = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const form = useForm<CreateUserFormData>({
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
      userId: '',
      name: '',
      role: 'officer',
      rank: 'Police Officer',
      station: 'Central Police Station',
      contact: '',
    }
  });

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUserAccounts();
      setUsers(data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load user accounts",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateUser = async (data: CreateUserFormData) => {
    if (data.password !== data.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive"
      });
      return;
    }

    // Check if username already exists in the list
    const existingUser = users.find(
      u => u.username?.toLowerCase() === data.username.toLowerCase()
    );
    if (existingUser) {
      toast({
        title: "Error",
        description: `Username "${data.username}" already exists`,
        variant: "destructive"
      });
      return;
    }

    // Check if badge ID already exists
    if (data.userId) {
      const existingBadge = users.find(u => u.badgeId === data.userId);
      if (existingBadge) {
        toast({
          title: "Error",
          description: `Badge ID "${data.userId}" already exists for ${existingBadge.name}`,
          variant: "destructive"
        });
        return;
      }
    }

    try {
      // User created successfully
      await createUserAccount({
        username: data.username,
        password: data.password,
        email: `${data.username}@police.gov`,
        role: data.role,
        name: data.name,
        badgeId: data.userId,
        rank: data.rank,
        station: data.station,
        contact: data.contact,
      });

      toast({
        title: "Success",
        description: `User account created for ${data.name}`,
      });

      form.reset();
      setIsDialogOpen(false);
      loadUsers();
    } catch (error: any) {
      console.error('Failed to create user:', error);
      const errorMessage = error.message || 'Failed to create user account';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    return (
      <Badge variant={status === 'active' ? 'default' : 'secondary'}>
        {status}
      </Badge>
    );
  };

  const getRoleBadge = (role: string) => {
    return (
      <Badge variant={role === 'admin' ? 'destructive' : 'outline'}>
        {role}
      </Badge>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <h3 className="text-lg font-medium">User Account Management</h3>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-police-primary hover:bg-police-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Create User Account
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New User Account</DialogTitle>
              <DialogDescription>Add a new user account to the system</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleCreateUser)} className="space-y-4 pr-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Officer Name" 
                          required 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="userId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Badge/User ID</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="AB1234" 
                          maxLength={6}
                          autoCapitalize="characters"
                          pattern="[A-Za-z]{2}\d{4}"
                          onChange={(event) => {
                            const raw = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
                            const letters = raw.replace(/[^A-Z]/g, "").slice(0, 2);
                            const digits = raw.replace(/[^0-9]/g, "").slice(0, 4);
                            field.onChange(`${letters}${digits}`);
                          }}
                          required 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Username</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="username" 
                          required 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Password</FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          {...field} 
                          placeholder="Password" 
                          required 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Confirm Password</FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          {...field} 
                          placeholder="Confirm Password" 
                          required 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="officer">Officer</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rank"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Rank</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Police Officer" 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="station"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Station</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Central Police Station" 
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Phone Number</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          maxLength={10}
                          pattern="\d{10}"
                          placeholder="9999999999"
                          onChange={(event) => {
                            const value = event.target.value.replace(/\D/g, "").slice(0, 10);
                            field.onChange(value);
                          }}
                          className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full bg-police-primary hover:bg-police-primary/90 text-white font-medium h-10 rounded-md">
                  Create Account
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Badge ID</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Rank</TableHead>
              <TableHead>Station</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-4">
                  Loading...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-4">
                  No user accounts found
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user._id || user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.userId || user.badgeId || '-'}</TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>{user.rank || '-'}</TableCell>
                  <TableCell>{user.station || '-'}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>{new Date(user.createdAt || user.created_at || '').toLocaleDateString()}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
