import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { 
  Users, MapPin, FileText, DollarSign, Plus, Edit, Trash2, CheckCircle, 
  XCircle, Search, Shield, User, Clock
} from "lucide-react";
import { mockAttendanceRecords, mockCaseFiles } from "@/utils/mockData";
import { mockDutyLocations } from "@/utils/geolocation";
import { useToast } from "@/components/ui/use-toast";

type UserCredentialFormData = {
  username: string;
  password: string;
  badgeId: string;
  rank: string;
  station: string;
};

type DutyAssignmentFormData = {
  officerId: string;
  locationId: string;
  startTime: string;
  endTime: string;
};

const AdminPanel = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const credentialForm = useForm<UserCredentialFormData>({
    defaultValues: {
      username: '',
      password: '',
      badgeId: '',
      rank: 'Police Constable',
      station: 'Central Police Station',
    }
  });
  const dutyForm = useForm<DutyAssignmentFormData>({
    defaultValues: {
      officerId: '',
      locationId: '',
      startTime: '',
      endTime: '',
    }
  });
  
  const mockOfficers = [
    {
      id: "1",
      name: "Raj Kumar",
      badgeId: "BD1001",
      rank: "Police Constable",
      station: "Central Police Station",
      status: "active"
    },
    {
      id: "2",
      name: "Priya Singh",
      badgeId: "BD1002",
      rank: "Traffic Police",
      station: "City Market Checkpoint",
      status: "active"
    },
    {
      id: "3",
      name: "Vijay Sharma",
      badgeId: "BD1003",
      rank: "Police Inspector",
      station: "Metro Station Security",
      status: "active"
    },
    {
      id: "4",
      name: "Meena Patel",
      badgeId: "BD1004",
      rank: "Police Constable",
      station: "Central Police Station",
      status: "active"
    },
    {
      id: "5",
      name: "Kiran Reddy",
      badgeId: "BD1005",
      rank: "Police Constable",
      station: "City Market Checkpoint",
      status: "inactive"
    }
  ];

  const [officers, setOfficers] = useState(mockOfficers);
  const [locations, setLocations] = useState(mockDutyLocations);
  const [cases, setCases] = useState(mockCaseFiles);
  const [attendances, setAttendances] = useState(mockAttendanceRecords);

  const filteredOfficers = officers.filter(officer => 
    officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.badgeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
    officer.station.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateUser = (data: UserCredentialFormData) => {
    toast({
      title: "User Created",
      description: `Created user with Badge ID: ${data.badgeId}`,
    });
  };

  const handleAssignDuty = (data: DutyAssignmentFormData) => {
    toast({
      title: "Duty Assigned",
      description: `Assigned duty to officer at ${data.locationId}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">
            Manage officers, duties, cases, and more
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-police-primary flex items-center justify-center">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-medium">Admin Access</p>
            <p className="text-xs text-gray-500">Full privileges</p>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Administration</CardTitle>
              <CardDescription>
                Manage all aspects of the police department
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-8 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="officers" className="space-y-4">
            <TabsList>
              <TabsTrigger value="officers" className="flex gap-2 items-center">
                <Users className="h-4 w-4" />
                Officers
              </TabsTrigger>
              <TabsTrigger value="locations" className="flex gap-2 items-center">
                <MapPin className="h-4 w-4" />
                Duty Locations
              </TabsTrigger>
              <TabsTrigger value="cases" className="flex gap-2 items-center">
                <FileText className="h-4 w-4" />
                Case Files
              </TabsTrigger>
              <TabsTrigger value="attendance" className="flex gap-2 items-center">
                <CheckCircle className="h-4 w-4" />
                Attendance
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="officers" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Officer Management</h3>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-police-primary hover:bg-police-primary/90">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Officer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Create New Officer Account</DialogTitle>
                      <DialogDescription>Add a new police officer to the system</DialogDescription>
                    </DialogHeader>
                    <Form {...credentialForm}>
                      <form onSubmit={credentialForm.handleSubmit(handleCreateUser)} className="space-y-4 pr-4">
                        <FormField
                          control={credentialForm.control}
                          name="username"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Username</FormLabel>
                              <FormControl>
                                <Input {...field} className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={credentialForm.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Password</FormLabel>
                              <FormControl>
                                <Input type="password" {...field} className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary" />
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
                              <FormLabel className="text-sm font-medium">Badge ID</FormLabel>
                              <FormControl>
                                <Input {...field} className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary" />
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
                              <FormLabel className="text-sm font-medium">Rank</FormLabel>
                              <FormControl>
                                <Input {...field} className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary" />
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
                              <FormLabel className="text-sm font-medium">Station</FormLabel>
                              <FormControl>
                                <Input {...field} className="h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-police-primary" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full bg-police-primary hover:bg-police-primary/90 text-white font-medium h-10 rounded-md">Create Officer</Button>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Badge ID</TableHead>
                      <TableHead>Rank</TableHead>
                      <TableHead>Station</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOfficers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-6 text-gray-500">
                          No officers found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredOfficers.map((officer) => (
                        <TableRow key={officer.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                                <User className="h-4 w-4 text-gray-600" />
                              </div>
                              <span className="font-medium">{officer.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>{officer.badgeId}</TableCell>
                          <TableCell>{officer.rank}</TableCell>
                          <TableCell>{officer.station}</TableCell>
                          <TableCell>
                            <Badge 
                              className={
                                officer.status === 'active' 
                                  ? "bg-green-500" 
                                  : "bg-red-500"
                              }
                            >
                              {officer.status.toUpperCase()}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="text-red-500">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            
            <TabsContent value="locations" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Duty Locations</h3>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-police-primary hover:bg-police-primary/90">
                      <Plus className="h-4 w-4 mr-2" />
                      Assign Duty
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Assign Duty Location</DialogTitle>
                      <DialogDescription>Select an officer and assign them to a duty location</DialogDescription>
                    </DialogHeader>
                    <Form {...dutyForm}>
                      <form onSubmit={dutyForm.handleSubmit(handleAssignDuty)} className="space-y-4">
                        <FormField
                          control={dutyForm.control}
                          name="officerId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Select Officer</FormLabel>
                              <FormControl>
                                <select 
                                  {...field} 
                                  className="w-full p-2 border rounded-md"
                                >
                                  {officers.map(officer => (
                                    <option key={officer.id} value={officer.id}>
                                      {officer.name} ({officer.badgeId})
                                    </option>
                                  ))}
                                </select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={dutyForm.control}
                          name="locationId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Select Location</FormLabel>
                              <FormControl>
                                <select 
                                  {...field} 
                                  className="w-full p-2 border rounded-md"
                                >
                                  {locations.map(location => (
                                    <option key={location.id} value={location.id}>
                                      {location.name}
                                    </option>
                                  ))}
                                </select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={dutyForm.control}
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
                          control={dutyForm.control}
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
                        <Button type="submit" className="w-full">Assign Duty</Button>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Location Name</TableHead>
                      <TableHead>Coordinates</TableHead>
                      <TableHead>Radius</TableHead>
                      <TableHead>Officers Assigned</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {locations.map((location) => (
                      <TableRow key={location.id}>
                        <TableCell className="font-medium">{location.name}</TableCell>
                        <TableCell>
                          {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                        </TableCell>
                        <TableCell>{location.radiusMeters}m</TableCell>
                        <TableCell>
                          <Badge className="bg-gray-500">
                            {Math.floor(Math.random() * 5) + 1}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-red-500">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            
            <TabsContent value="cases" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Case Management</h3>
                <Button className="bg-police-primary hover:bg-police-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Case
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Start Date</TableHead>
                      <TableHead>End Date</TableHead>
                      <TableHead>Assigned Officer</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cases.map((caseFile) => (
                      <TableRow key={caseFile.id}>
                        <TableCell className="font-medium">{caseFile.title}</TableCell>
                        <TableCell>
                          <Badge 
                            className={
                              caseFile.status === 'open' 
                                ? "bg-blue-500" 
                                : caseFile.status === 'in-progress' 
                                ? "bg-orange-500" 
                                : "bg-green-500"
                            }
                          >
                            {caseFile.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(caseFile.startDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {caseFile.endDate 
                            ? new Date(caseFile.endDate).toLocaleDateString() 
                            : <span className="text-gray-500">Ongoing</span>
                          }
                        </TableCell>
                        <TableCell>
                          {mockOfficers.find(o => o.id === caseFile.officerId)?.name || "Unassigned"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-red-500">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            
            <TabsContent value="attendance" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Attendance Records</h3>
                <Button className="bg-police-primary hover:bg-police-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Manual Record
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Officer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Verified</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendances.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">
                          {mockOfficers.find(o => o.id === record.officerId)?.name || "Unknown"}
                        </TableCell>
                        <TableCell>
                          {new Date(record.checkInTime).toLocaleDateString()}
                        </TableCell>
                        <TableCell>{record.dutyLocationName}</TableCell>
                        <TableCell>
                          {new Date(record.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </TableCell>
                        <TableCell>
                          {record.checkOutTime 
                            ? new Date(record.checkOutTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                            : "Active"}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            className={
                              record.status === 'present' 
                                ? "bg-green-500" 
                                : record.status === 'late' 
                                ? "bg-orange-500" 
                                : "bg-red-500"
                            }
                          >
                            {record.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {record.verified ? (
                            <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>
              Recent administrative actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <Edit className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Officer Updated</p>
                  <p className="text-sm text-gray-500">
                    Badge ID BD1001 information updated
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Today, 10:25 AM
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Plus className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">New Case Added</p>
                  <p className="text-sm text-gray-500">
                    Created case "Cyber Crime Investigation"
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Today, 09:15 AM
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                  <Trash2 className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium">Location Removed</p>
                  <p className="text-sm text-gray-500">
                    Deleted "Park Security Checkpoint"
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Yesterday, 04:30 PM
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>System Statistics</CardTitle>
            <CardDescription>
              Overview of department resources
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-police-secondary" />
                    <h4 className="font-medium">Active Officers</h4>
                  </div>
                  <p className="text-2xl font-bold">25</p>
                  <p className="text-sm text-gray-500">+3 this month</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-police-secondary" />
                    <h4 className="font-medium">Open Cases</h4>
                  </div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-sm text-gray-500">-2 this week</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-5 w-5 text-police-secondary" />
                    <h4 className="font-medium">Duty Locations</h4>
                  </div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-gray-500">No change</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-5 w-5 text-police-secondary" />
                    <h4 className="font-medium">Pending Salaries</h4>
                  </div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-sm text-gray-500">Due this week</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPanel;
