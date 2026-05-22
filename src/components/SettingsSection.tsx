import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getAuthState } from "@/utils/auth";

const SettingsSection = () => {
  const { user } = getAuthState();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-600">Manage your account and notification preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Basic profile information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="settings-name">Full Name</Label>
              <Input id="settings-name" value={user?.name || ""} readOnly placeholder="Not set" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settings-role">Role</Label>
              <Input id="settings-role" value={user?.role || ""} readOnly placeholder="Not set" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settings-badge">Badge ID</Label>
              <Input id="settings-badge" value={user?.badgeId || ""} readOnly placeholder="Not set" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settings-station">Station</Label>
              <Input id="settings-station" value={user?.station || ""} readOnly placeholder="Not set" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Choose how you want to receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="email-alerts"
                checked={emailAlerts}
                onCheckedChange={(checked) => setEmailAlerts(Boolean(checked))}
              />
              <Label htmlFor="email-alerts">Email alerts</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sms-alerts"
                checked={smsAlerts}
                onCheckedChange={(checked) => setSmsAlerts(Boolean(checked))}
              />
              <Label htmlFor="sms-alerts">SMS alerts</Label>
            </div>
            <Button className="w-full" type="button">
              Save Preferences
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsSection;
