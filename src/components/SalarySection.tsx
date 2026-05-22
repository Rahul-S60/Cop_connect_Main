
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Calendar, AlertCircle } from "lucide-react";
import { mockSalaryRecords } from "@/utils/mockData";

const SalarySection = () => {
  // Calculate total earnings for the year
  const totalEarnings = mockSalaryRecords.reduce((total, record) => {
    return total + record.amount + (record.bonusAmount || 0) - (record.deductionAmount || 0);
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Salary Information</h1>
        <p className="text-muted-foreground">
          View your salary details and history
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Current Salary
            </CardTitle>
            <CardDescription>
              Monthly compensation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-2">
              <DollarSign className="h-4 w-4 text-police-secondary" />
              <span className="text-2xl font-bold">₹ 45,000</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Expected After Promotion
            </CardTitle>
            <CardDescription>
              Estimated increase
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-2xl font-bold">₹ 55,000</span>
              <span className="text-sm text-green-500">+22%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Earnings (Year)
            </CardTitle>
            <CardDescription>
              Including bonuses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-2">
              <Calendar className="h-4 w-4 text-police-secondary" />
              <span className="text-2xl font-bold">₹ {totalEarnings.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-2">
          <CardTitle>Salary History</CardTitle>
          <CardDescription>
            Record of your monthly payments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead>Base Salary</TableHead>
                  <TableHead>Bonus</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSalaryRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">
                      {record.month} {record.year}
                    </TableCell>
                    <TableCell>₹ {record.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      {record.bonusAmount 
                        ? <span className="text-green-600">+ ₹ {record.bonusAmount.toLocaleString()}</span>
                        : "-"
                      }
                    </TableCell>
                    <TableCell>
                      {record.deductionAmount 
                        ? <span className="text-red-600">- ₹ {record.deductionAmount.toLocaleString()}</span>
                        : "-"
                      }
                    </TableCell>
                    <TableCell className="font-medium">
                      ₹ {(record.amount + (record.bonusAmount || 0) - (record.deductionAmount || 0)).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge className={record.status === 'paid' ? "bg-green-500" : "bg-orange-500"}>
                        {record.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-2">
          <CardTitle>Salary Breakup</CardTitle>
          <CardDescription>
            Detailed breakdown of your monthly compensation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="h-5 w-5 text-police-secondary" />
              <p className="text-sm text-gray-600">
                Below is the detailed breakdown of your current salary structure. 
                This information is managed by the administrative department.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Basic Salary (70%)</span>
                <span>₹ 31,500</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">House Rent Allowance (15%)</span>
                <span>₹ 6,750</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Conveyance Allowance</span>
                <span>₹ 2,500</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Medical Allowance</span>
                <span>₹ 1,250</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Special Allowance</span>
                <span>₹ 3,000</span>
              </div>
              <div className="flex justify-between py-2 font-bold">
                <span>Total Gross Salary</span>
                <span>₹ 45,000</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-3">Deductions</h4>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Provident Fund (12% of Basic)</span>
                  <span className="text-red-600">- ₹ 3,780</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Professional Tax</span>
                  <span className="text-red-600">- ₹ 200</span>
                </div>
                <div className="flex justify-between py-2 font-bold">
                  <span>Total Deductions</span>
                  <span className="text-red-600">- ₹ 3,980</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between py-2 font-bold text-lg">
                <span>Net Salary</span>
                <span>₹ 41,020</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalarySection;
