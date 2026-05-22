
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, ListFilter, FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mockCaseFiles } from "@/utils/mockData";

const CasesSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [caseFiles, setCaseFiles] = useState(mockCaseFiles);
  
  const filteredCases = caseFiles.filter(caseFile => 
    caseFile.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseFile.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const openCases = filteredCases.filter(caseFile => 
    caseFile.status === 'open' || caseFile.status === 'in-progress'
  );
  
  const closedCases = filteredCases.filter(caseFile => 
    caseFile.status === 'closed'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Previous Cases</h1>
        <p className="text-muted-foreground">
          View and manage your case history
        </p>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Case Files</CardTitle>
              <CardDescription>
                All cases you've been assigned to
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Search cases..."
                className="pl-8 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all" className="relative">
                All
                <Badge className="ml-2 bg-gray-500 py-0 px-1.5 h-5 min-w-5 text-[10px]">
                  {filteredCases.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="open" className="relative">
                Open
                <Badge className="ml-2 bg-blue-500 py-0 px-1.5 h-5 min-w-5 text-[10px]">
                  {openCases.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="closed" className="relative">
                Closed
                <Badge className="ml-2 bg-green-500 py-0 px-1.5 h-5 min-w-5 text-[10px]">
                  {closedCases.length}
                </Badge>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="overflow-x-auto">
              <CaseTable cases={filteredCases} />
            </TabsContent>
            
            <TabsContent value="open" className="overflow-x-auto">
              <CaseTable cases={openCases} />
            </TabsContent>
            
            <TabsContent value="closed" className="overflow-x-auto">
              <CaseTable cases={closedCases} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {filteredCases.length > 0 && (
        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <CardTitle>Case Details</CardTitle>
            <CardDescription>
              Detailed information about the selected case
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">{filteredCases[0].title}</h3>
                <Badge 
                  className={
                    filteredCases[0].status === 'open' 
                      ? "bg-blue-500 mt-2" 
                      : filteredCases[0].status === 'in-progress' 
                      ? "bg-orange-500 mt-2" 
                      : "bg-green-500 mt-2"
                  }
                >
                  {filteredCases[0].status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-police-secondary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Timeline</p>
                    <p className="text-gray-700">Started: {new Date(filteredCases[0].startDate).toLocaleDateString()}</p>
                    {filteredCases[0].endDate && (
                      <p className="text-gray-700">Ended: {new Date(filteredCases[0].endDate).toLocaleDateString()}</p>
                    )}
                    {!filteredCases[0].endDate && (
                      <p className="text-gray-700">Duration: {
                        Math.ceil((new Date().getTime() - new Date(filteredCases[0].startDate).getTime()) / (1000 * 60 * 60 * 24))
                      } days</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-police-secondary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Description</p>
                    <p className="text-gray-700">{filteredCases[0].description}</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Case Activities</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Initial Report Filed</p>
                      <p className="text-sm text-gray-500">
                        {new Date(filteredCases[0].startDate).toLocaleDateString()} at 09:30 AM
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <AlertCircle className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Evidence Collection Completed</p>
                      <p className="text-sm text-gray-500">
                        {new Date(new Date(filteredCases[0].startDate).getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()} at 14:45 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

const CaseTable = ({ cases }: { cases: typeof mockCaseFiles }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Start Date</TableHead>
          <TableHead>End Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {cases.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-6 text-gray-500">
              No cases found
            </TableCell>
          </TableRow>
        ) : (
          cases.map((caseFile) => (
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
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default CasesSection;
