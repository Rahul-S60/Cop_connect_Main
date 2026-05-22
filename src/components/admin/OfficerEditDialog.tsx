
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
import { Edit } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import type { Officer } from "@/types/officer";

interface OfficerEditDialogProps {
  officer: Officer;
  onUpdateOfficer?: (officer: Officer) => void;
}

interface OfficerEditFormData {
  name: string;
  badgeId: string;
  rank: string;
  station: string;
}

export const OfficerEditDialog = ({ officer, onUpdateOfficer }: OfficerEditDialogProps) => {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors } } = useForm<OfficerEditFormData>({
    defaultValues: {
      name: officer.name,
      badgeId: officer.badgeId,
      rank: officer.rank,
      station: officer.station,
    }
  });

  const onSubmit = (data: OfficerEditFormData) => {
    const updatedOfficer: Officer = {
      ...officer,
      ...data,
    };
    if (onUpdateOfficer) {
      onUpdateOfficer(updatedOfficer);
    }
    toast({
      title: "Success",
      description: "Officer details updated successfully",
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Edit className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Officer Details</DialogTitle>
          <DialogDescription>Update the officer's personal and professional information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Input
              placeholder="Officer Name"
              {...register('name', { required: true })}
            />
            {errors.name && (
              <span className="text-sm text-red-500">Name is required</span>
            )}
          </div>
          <div className="space-y-2">
            <Input
              placeholder="Badge ID"
              {...register('badgeId', { required: true })}
            />
            {errors.badgeId && (
              <span className="text-sm text-red-500">Badge ID is required</span>
            )}
          </div>
          <div className="space-y-2">
            <Input
              placeholder="Rank"
              {...register('rank', { required: true })}
            />
            {errors.rank && (
              <span className="text-sm text-red-500">Rank is required</span>
            )}
          </div>
          <div className="space-y-2">
            <Input
              placeholder="Station"
              {...register('station', { required: true })}
            />
            {errors.station && (
              <span className="text-sm text-red-500">Station is required</span>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">Update Details</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
