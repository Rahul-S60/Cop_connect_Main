
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, FileText, MapPin, DollarSign } from "lucide-react";

export const SystemStats = () => {
  return (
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
  );
};
