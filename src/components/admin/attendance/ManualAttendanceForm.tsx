
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Officer } from "@/types/officer";

export type ManualAttendanceFormData = {
  officerId: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
  location: string;
  status: string;
  verified: boolean;
};

interface ManualAttendanceFormProps {
  officers: Officer[];
  onSubmit: (data: ManualAttendanceFormData) => void;
}

export const ManualAttendanceForm = ({ officers, onSubmit }: ManualAttendanceFormProps) => {
  const form = useForm<ManualAttendanceFormData>({
    defaultValues: {
      officerId: '',
      date: '',
      checkInTime: '',
      checkOutTime: '',
      location: '',
      status: 'present',
      verified: false,
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="officerId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Select Officer</FormLabel>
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
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="checkInTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check In Time</FormLabel>
                <FormControl>
                  <Input type="time" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="checkOutTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check Out Time</FormLabel>
                <FormControl>
                  <Input type="time" {...field} placeholder="Leave empty if active" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duty Location</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Enter duty location" />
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
              <FormLabel>Attendance Status</FormLabel>
              <FormControl>
                <select 
                  {...field} 
                  className="w-full p-2 border rounded-md"
                >
                  <option value="present">Present</option>
                  <option value="late">Late</option>
                  <option value="absent">Absent</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="verified"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="verified"
                  checked={field.value}
                  onChange={field.onChange}
                  className="w-4 h-4"
                />
                <FormLabel htmlFor="verified" className="cursor-pointer">Mark as verified</FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full">Add Attendance Record</Button>
      </form>
    </Form>
  );
};
