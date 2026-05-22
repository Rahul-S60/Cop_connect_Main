
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

type UserCredentialFormData = {
  username: string;
  password: string;
  badgeId: string;
  rank: string;
  station: string;
};

export const CreateOfficerForm = () => {
  const { toast } = useToast();
  const credentialForm = useForm<UserCredentialFormData>({
    defaultValues: {
      username: '',
      password: '',
      badgeId: '',
      rank: 'Police Officer',
      station: 'Central Police Station',
    }
  });

  const handleCreateUser = (data: UserCredentialFormData) => {
    toast({
      title: "User Created",
      description: `Created user with Badge ID: ${data.badgeId}`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-police-primary hover:bg-police-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Add Officer
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Officer Account</DialogTitle>
          <DialogDescription>Add a new police officer to the system</DialogDescription>
        </DialogHeader>
        <Form {...credentialForm}>
          <form onSubmit={credentialForm.handleSubmit(handleCreateUser)} className="space-y-4">
            <FormField
              control={credentialForm.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={credentialForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={credentialForm.control}
              name="badgeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Badge ID</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={credentialForm.control}
              name="rank"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rank</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={credentialForm.control}
              name="station"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Station</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Create Officer</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
