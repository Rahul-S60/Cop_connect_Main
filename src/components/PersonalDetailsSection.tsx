
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAuthState } from "@/utils/auth";
import { getCurrentUser } from "@/utils/mongoAuth";
import { User, MapPin, Phone, Shield, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { User as UserType } from "@/types/auth";

const PersonalDetailsSection = () => {
  const { user: initialUser } = getAuthState();
  const [user, setUser] = useState<UserType | null>(initialUser || null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCurrentUser = async () => {
    try {
      setRefreshing(true);
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Error loading current user:', error);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const initLoad = async () => {
      try {
        setLoading(true);
        await loadCurrentUser();
      } finally {
        setLoading(false);
      }
    };

    if (initialUser) {
      initLoad();
    } else {
      setLoading(false);
    }
  }, [initialUser]);

  // Auto-refresh every 30 seconds to check for location updates
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    const enableAutoRefresh = () => {
      if (!interval && initialUser && !refreshing) {
        interval = setInterval(() => {
          if (!refreshing) {
            loadCurrentUser();
          }
        }, 30000); // 30 seconds - refresh frequently to show location updates
      }
    };

    // Enable auto-refresh to catch location assignments
    enableAutoRefresh();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [initialUser, refreshing]);

  if (!user) {
    return <div>Not logged in</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Personal Details</h1>
          <p className="text-muted-foreground">
            View and manage your personal information
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={loadCurrentUser}
          disabled={refreshing}
          title="Refresh to see latest updates"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>
              Your official details registered with the department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-24 h-24 rounded-full bg-police-secondary flex items-center justify-center text-white mb-4">
                {user.profileImage ? (
                  <img 
                    src={user.profileImage} 
                    alt={user.name} 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="h-12 w-12" />
                )}
                <Badge 
                  className="absolute bottom-0 right-0 bg-police-primary border-2 border-white text-[10px] py-1"
                >
                  {user.role === 'admin' ? 'ADMIN' : 'OFFICER'}
                </Badge>
              </div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <div className="text-sm text-gray-500 mt-1 mb-4">
                {user.role === 'admin' ? 'Administrator' : user.rank}
              </div>

              {user.role !== 'admin' && (
                <div className="flex items-center justify-center gap-1 bg-police-secondary/10 text-police-secondary px-3 py-1 rounded-full text-sm font-medium">
                  <Shield className="h-4 w-4" />
                  <span>Badge ID: {user.badgeId}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle>Contact Details</CardTitle>
            <CardDescription>
              How to reach you for official communication
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-4 mt-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-police-secondary mr-3 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-700">Station</p>
                  <p className="text-gray-600">{user.station || 'Central Police Station'}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-police-secondary mr-3 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-700">Contact</p>
                  <p className="text-gray-600">{user.contact || 'Not provided'}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Shield className="h-5 w-5 text-police-secondary mr-3 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-700">Department</p>
                  <p className="text-gray-600">
                    {user.role === 'admin' ? 'Administration' : 'Field Operations'}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {user.role !== 'admin' && user.assignedLocation && (
        <Card className="border-none shadow-md border-l-4 border-l-police-primary">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-police-primary" />
              Assigned Duty Location
            </CardTitle>
            <CardDescription>
              Your current assigned location for duty
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-police-primary/5 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-police-primary mb-3">
                  {user.assignedLocation.name}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Latitude</p>
                    <p className="text-gray-800">{user.assignedLocation.latitude.toFixed(6)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Longitude</p>
                    <p className="text-gray-800">{user.assignedLocation.longitude.toFixed(6)}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600 font-medium">Coverage Radius</p>
                    <p className="text-gray-800">{user.assignedLocation.radiusMeters} meters</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-1">
        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle>Emergency Contact</CardTitle>
            <CardDescription>
              In case of emergency, these contacts will be notified
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">Primary Contact</p>
                <p className="text-sm text-gray-500">Family Member</p>
              </div>
              <p className="text-gray-700">+91 9876543210</p>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">Secondary Contact</p>
                <p className="text-sm text-gray-500">Colleague</p>
              </div>
              <p className="text-gray-700">+91 8765432109</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PersonalDetailsSection;
