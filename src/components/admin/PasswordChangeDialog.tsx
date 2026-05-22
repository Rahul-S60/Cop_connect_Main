
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Key } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { getAuthState } from "@/utils/auth";
import type { Officer } from "@/types/officer";

interface PasswordChangeDialogProps {
  userId: string;
  userName: string;
  onUpdateOfficer?: (officer: Officer) => void;
  officerRecord?: Officer;
}

interface PasswordChangeFormData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const PasswordChangeDialog = ({
  userId,
  userName,
  onUpdateOfficer,
  officerRecord,
}: PasswordChangeDialogProps) => {
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PasswordChangeFormData>({
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    }
  });

  const onSubmit = (data: PasswordChangeFormData) => {
    if (data.newPassword !== data.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords don't match",
        variant: "destructive"
      });
      return;
    }

    // Get the current authenticated user
    const authState = getAuthState();
    if (!authState.isAuthenticated || !authState.user) {
      toast({
        title: "Error",
        description: "Authentication error",
        variant: "destructive"
      });
      return;
    }

    // For demo purposes, accept these test passwords
    if (data.oldPassword !== 'password123' && data.oldPassword !== 'admin123') {
      toast({
        title: "Error",
        description: "Current password is incorrect",
        variant: "destructive"
      });
      return;
    }

    // Verify password before changing
    toast({
      title: "Success",
      description: "Password has been changed successfully",
    });

    // Propagate a mock officer update if provided
    if (onUpdateOfficer && officerRecord) {
      // In a real app this would return new officer data;
      // Here just call callback with same officer
      onUpdateOfficer(officerRecord);
    }
    
    reset();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Key className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change Password for {userName}</DialogTitle>
          <DialogDescription>Enter a new password for this officer account</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="Current Password"
              {...register('oldPassword', { required: true })}
            />
            {errors.oldPassword && (
              <span className="text-sm text-red-500">Current password is required</span>
            )}
          </div>
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="New Password"
              {...register('newPassword', { required: true })}
            />
            {errors.newPassword && (
              <span className="text-sm text-red-500">New password is required</span>
            )}
          </div>
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="Confirm New Password"
              {...register('confirmPassword', { required: true })}
            />
            {errors.confirmPassword && (
              <span className="text-sm text-red-500">Please confirm new password</span>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">Change Password</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
