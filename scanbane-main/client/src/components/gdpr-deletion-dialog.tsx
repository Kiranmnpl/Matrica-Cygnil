import React, { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Trash2, AlertCircle, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

export function GDPRDeletionDialog() {
  const { user, logoutMutation } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [deletionType, setDeletionType] = useState<"history" | "account">("history");
  const [confirmVerification, setConfirmVerification] = useState(false);
  const [finalConfirmationOpen, setFinalConfirmationOpen] = useState(false);
  const [, setLocation] = useLocation();
  
  if (!user) return null;
  
  const handleDeleteData = async () => {
    if (!confirmVerification) {
      toast({
        title: "Verification required",
        description: "Please confirm you understand this action cannot be undone",
        variant: "destructive",
      });
      return;
    }
    
    setIsPending(true);
    
    try {
      if (deletionType === "history") {
        // Delete scan history only
        await apiRequest("DELETE", "/api/user/data/scans");
        
        toast({
          title: "Scan history deleted",
          description: "Your scan history has been permanently deleted",
        });
        
        setOpen(false);
      } else {
        // Only show final confirmation for account deletion
        setFinalConfirmationOpen(true);
      }
    } catch (error) {
      console.error("Deletion error:", error);
      toast({
        title: "Deletion failed",
        description: "An error occurred while deleting your data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPending(false);
    }
  };
  
  const handleCompleteAccountDeletion = async () => {
    setIsPending(true);
    
    try {
      // Delete the entire account
      await apiRequest("DELETE", "/api/user");
      
      // Logout the user
      await logoutMutation.mutateAsync();
      
      // Show success message
      toast({
        title: "Account deleted",
        description: "Your account and all associated data have been permanently deleted",
      });
      
      // Redirect to landing page
      setLocation("/");
    } catch (error) {
      console.error("Account deletion error:", error);
      toast({
        title: "Account deletion failed",
        description: "An error occurred while deleting your account. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPending(false);
      setFinalConfirmationOpen(false);
      setOpen(false);
    }
  };
  
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="text-red-500">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete My Data
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>GDPR Data Deletion</DialogTitle>
            <DialogDescription>
              Exercise your right to be forgotten under GDPR regulations.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">What would you like to delete?</h4>
              <RadioGroup 
                defaultValue="history" 
                value={deletionType}
                onValueChange={(value) => setDeletionType(value as "history" | "account")}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <RadioGroupItem value="history" id="option-history" />
                  <Label htmlFor="option-history">
                    Scan History Only
                    <span className="block text-xs text-muted-foreground">
                      Delete your scan history while keeping your account active
                    </span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="account" id="option-account" />
                  <Label htmlFor="option-account">
                    Complete Account Deletion
                    <span className="block text-xs text-muted-foreground">
                      Delete your account and all associated data permanently
                    </span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-3 border-t pt-3">
              <div className="flex items-start space-x-3 pt-2">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">Important Notice</p>
                  <p>
                    This action permanently deletes your data in accordance with GDPR regulations.
                    Once deleted, your data cannot be recovered.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox 
                  id="verify-deletion" 
                  checked={confirmVerification}
                  onCheckedChange={(checked) => setConfirmVerification(checked as boolean)}
                />
                <Label htmlFor="verify-deletion" className="text-sm">
                  I understand this action cannot be undone
                </Label>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={handleDeleteData}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete My Data"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Final Confirmation for Account Deletion */}
      <AlertDialog open={finalConfirmationOpen} onOpenChange={setFinalConfirmationOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Account Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This action will permanently delete your account and all associated data.
              You will lose all your scan history, settings, and subscription information.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCompleteAccountDeletion}
              disabled={isPending}
              className="bg-red-500 hover:bg-red-600"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete My Account"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}