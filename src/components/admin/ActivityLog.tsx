
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Edit, Plus, Trash2 } from "lucide-react";

export const ActivityLog = () => {
  return (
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
  );
};
