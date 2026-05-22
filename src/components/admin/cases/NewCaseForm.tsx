
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Officer } from "@/types/officer";

export type NewCaseFormData = {
  title: string;
  description: string;
  officerId: string;
  status: 'open' | 'closed' | 'in-progress';
  startDate: string;
  endDate?: string;
};

interface NewCaseFormProps {
  officers: Officer[];
  onSubmit: (data: NewCaseFormData) => void;
}

export const NewCaseForm = ({ officers, onSubmit }: NewCaseFormProps) => {
  const form = useForm<NewCaseFormData>({
    defaultValues: {
      title: '',
      description: '',
      officerId: '',
      status: 'open',
      startDate: '',
      endDate: '',
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Case Title</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Enter case title" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Case Description</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="Enter case details" rows={3} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="officerId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Assign to Officer</FormLabel>
              <FormControl>
                <select 
                  {...field} 
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">Select an officer</option>
                  {officers.map(officer => (
                    <option key={officer.id || (officer as { _id?: string })._id || officer.badgeId || officer.name} value={officer.id}>
                      {officer.name}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Case Status</FormLabel>
              <FormControl>
                <select 
                  {...field} 
                  className="w-full p-2 border rounded-md"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="startDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Start Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="endDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>End Date (Leave empty for ongoing cases)</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full">Add Case</Button>
      </form>
    </Form>
  );
};
