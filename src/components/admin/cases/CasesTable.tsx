
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2 } from "lucide-react";
import type { CaseFile } from "@/utils/mockData";
import type { Officer } from "@/types/officer";

interface CasesTableProps {
  cases: CaseFile[];
  officers: Officer[];
}

export const CasesTable = ({ cases, officers }: CasesTableProps) => {
  return (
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
                {officers.find(o => o.id === caseFile.officerId)?.name || "Unassigned"}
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
  );
};
