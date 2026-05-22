
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, User } from "lucide-react";
import { BiometricDataDialog } from "./BiometricDataDialog";
import { PasswordChangeDialog } from "./PasswordChangeDialog";
import { OfficerEditDialog } from "./OfficerEditDialog";
import type { Officer } from "@/types/officer";

interface OfficersTableProps {
  officers: Officer[];
  onUpdateOfficer?: (officer: Officer) => void;
}

export const OfficersTable = ({ officers, onUpdateOfficer }: OfficersTableProps) => {
  return (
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
        {officers.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center py-6 text-gray-500">
              No officers found
            </TableCell>
          </TableRow>
        ) : (
          officers.map((officer) => (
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
                  <BiometricDataDialog
                    officerId={officer.id}
                    officerName={officer.name}
                    currentData={officer.biometricData}
                  />
                  <PasswordChangeDialog
                    userId={officer.id}
                    userName={officer.name}
                    onUpdateOfficer={onUpdateOfficer}
                    officerRecord={officer}
                  />
                  <OfficerEditDialog
                    officer={officer}
                    onUpdateOfficer={onUpdateOfficer}
                  />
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
  );
};
