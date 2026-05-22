
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Fingerprint } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import type { BiometricData } from "@/types/officer";

interface BiometricDataDialogProps {
  officerId: string;
  officerName: string;
  currentData?: BiometricData;
}

export const BiometricDataDialog = ({ officerId, officerName, currentData }: BiometricDataDialogProps) => {
  const { toast } = useToast();
  const form = useForm<BiometricData>({
    defaultValues: currentData || {
      fingerprintHash: '',
      faceRecognitionData: '',
      lastUpdated: new Date().toISOString(),
    },
  });

  const onSubmit = (data: BiometricData) => {
    toast({
      title: "Biometric Data Updated",
      description: `Updated biometric data for officer ${officerName}`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Fingerprint className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Biometric Data</DialogTitle>
          <DialogDescription>Add or update fingerprint and face recognition data</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fingerprintHash"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fingerprint Hash</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter fingerprint hash" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="faceRecognitionData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Face Recognition Data</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter face recognition data" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Update Biometric Data</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
