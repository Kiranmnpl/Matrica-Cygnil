import React, { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Loader2, Check, X, Shield, Clock } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

enum VoucherType {
  STANDARD = 'standard',
  PREMIUM = 'premium',
  ENTERPRISE = 'enterprise',
  FAMILY = 'family',
}

enum VoucherStatus {
  ACTIVE = 'active',
  REDEEMED = 'redeemed',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

interface Voucher {
  code: string;
  licenseKey?: string;
  type: VoucherType;
  status: VoucherStatus;
  createdAt: string;
  expiresAt: string;
  redeemedAt?: string;
  devices?: number;
  devicesUsed?: number;
  deviceList?: Array<{
    name: string;
    os: string;
    activatedAt: string;
  }>;
}

// Form schema for voucher redemption
const voucherFormSchema = z.object({
  code: z.string().min(1, "Voucher code is required"),
});

type FormData = z.infer<typeof voucherFormSchema>;

// Form schema for adding a device
const deviceFormSchema = z.object({
  deviceName: z.string().min(1, "Device name is required"),
  operatingSystem: z.string().min(1, "Operating system is required"),
});

type DeviceFormData = z.infer<typeof deviceFormSchema>;

/**
 * VoucherRedemption component for desktop application
 * Allows users to redeem voucher codes for premium access
 */
export function VoucherRedemptionCard() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(voucherFormSchema),
    defaultValues: {
      code: "",
    },
  });

  const { mutate: redeemVoucher, isPending } = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", `/api/voucher/redeem/${data.code}`);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Voucher Redeemed Successfully",
        description: `Your account has been upgraded to ${data.type} tier.`,
        variant: "default",
      });
      form.reset();

      // Invalidate user and voucher data to refresh the UI
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/vouchers"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Redeem Voucher",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    redeemVoucher(data);
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Redeem Voucher</CardTitle>
        <CardDescription>
          Enter your voucher code to activate premium features
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Voucher Code</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your voucher code (e.g., SCAM-XXXX-XXXX-XXXX)"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Enter the 16-character code from your Cygnil voucher card
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redeeming...
                </>
              ) : (
                "Redeem Voucher"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

/**
 * UserVouchers component shows user's vouchers and license keys
 */
export function UserVouchers() {
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: vouchers = [], isLoading } = useQuery({
    queryKey: ["/api/vouchers"],
    queryFn: async () => {
      try {
        const response = await apiRequest("GET", "/api/vouchers");
        if (!response.ok) {
          throw new Error("Failed to fetch vouchers");
        }
        return await response.json();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load vouchers",
          variant: "destructive",
        });
        return [];
      }
    },
  });

  const getStatusBadge = (status: VoucherStatus) => {
    switch (status) {
      case VoucherStatus.ACTIVE:
        return <Badge variant="outline" className="bg-green-50 text-green-700 hover:bg-green-50">Active</Badge>;
      case VoucherStatus.REDEEMED:
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 hover:bg-blue-50">Redeemed</Badge>;
      case VoucherStatus.EXPIRED:
        return <Badge variant="outline" className="bg-red-50 text-red-700 hover:bg-red-50">Expired</Badge>;
      case VoucherStatus.REVOKED:
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 hover:bg-gray-50">Revoked</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getVoucherTypeIcon = (type: VoucherType) => {
    switch (type) {
      case VoucherType.STANDARD:
        return <Badge className="bg-blue-500">Standard</Badge>;
      case VoucherType.PREMIUM:
        return <Badge className="bg-purple-500">Premium</Badge>;
      case VoucherType.ENTERPRISE:
        return <Badge className="bg-amber-500">Enterprise</Badge>;
      case VoucherType.FAMILY:
        return <Badge className="bg-green-500">Family</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Licenses</CardTitle>
          <CardDescription>View and manage your licenses</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (!vouchers.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Licenses</CardTitle>
          <CardDescription>View and manage your licenses</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            You don't have any licenses yet. Redeem a voucher to get started.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Licenses</CardTitle>
        <CardDescription>View and manage your licenses</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption>A list of your licenses and their status</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>License Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>License Key</TableHead>
              {(vouchers.some((v: Voucher) => v.type === VoucherType.FAMILY)) && (
                <TableHead>Devices</TableHead>
              )}
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vouchers.map((voucher: Voucher) => (
              <TableRow key={voucher.code}>
                <TableCell>{getVoucherTypeIcon(voucher.type)}</TableCell>
                <TableCell>{getStatusBadge(voucher.status)}</TableCell>
                <TableCell>
                  {new Date(voucher.expiresAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="font-mono text-xs">
                          {voucher.licenseKey
                            ? `${voucher.licenseKey.substring(0, 5)}...${voucher.licenseKey.substring(
                              voucher.licenseKey.length - 5
                            )}`
                            : "Not activated"}
                        </span>
                      </TooltipTrigger>
                      {voucher.licenseKey && (
                        <TooltipContent>
                          <p>{voucher.licenseKey}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                {(vouchers.some((v: Voucher) => v.type === VoucherType.FAMILY)) && (
                  <TableCell>
                    {voucher.type === VoucherType.FAMILY ? (
                      <span>
                        {voucher.devicesUsed || 0}/{voucher.devices || 5}
                      </span>
                    ) : (
                      <span>-</span>
                    )}
                  </TableCell>
                )}
                <TableCell>
                  {voucher.type === VoucherType.FAMILY && voucher.status === VoucherStatus.REDEEMED && (
                    <AddDeviceButton licenseKey={voucher.licenseKey || ""} />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

/**
 * Add Device Button + Dialog for Family Licenses
 */
function AddDeviceButton({ licenseKey }: { licenseKey: string }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<DeviceFormData>({
    resolver: zodResolver(deviceFormSchema),
    defaultValues: {
      deviceName: "",
      operatingSystem: "",
    },
  });

  const { mutate: addDevice, isPending } = useMutation({
    mutationFn: async (data: DeviceFormData) => {
      const response = await apiRequest("POST", `/api/license/${licenseKey}/addDevice`, {
        deviceName: data.deviceName,
        operatingSystem: data.operatingSystem,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Device Added",
        description: "The device has been added to your family license",
        variant: "default",
      });
      form.reset();
      setOpen(false);

      // Invalidate vouchers to refresh the list
      queryClient.invalidateQueries({ queryKey: ["/api/vouchers"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Add Device",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: DeviceFormData) => {
    addDevice(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Add Device</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Device</DialogTitle>
          <DialogDescription>
            Add a new device to your family license
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="deviceName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Device Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Mom's Laptop" {...field} />
                  </FormControl>
                  <FormDescription>
                    Enter a name to identify this device
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="operatingSystem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Operating System</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Windows 11, macOS, Android" {...field} />
                  </FormControl>
                  <FormDescription>
                    Specify the operating system of the device
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" type="button">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  "Add Device"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * VoucherSystem component combines all voucher-related functionality
 */
export function VoucherSystem() {
  return (
    <div className="space-y-6">
      <VoucherRedemptionCard />
      <UserVouchers />

      <Card>
        <CardHeader>
          <CardTitle>Voucher Information</CardTitle>
          <CardDescription>
            Learn more about Cygnil vouchers and licenses
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Standard Protection</h4>
                <p className="text-sm text-muted-foreground">
                  Includes basic protection features for a single device
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-purple-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Premium Protection</h4>
                <p className="text-sm text-muted-foreground">
                  Advanced protection features and priority scanning
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-amber-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Enterprise Protection</h4>
                <p className="text-sm text-muted-foreground">
                  Complete protection suite for businesses with advanced analytics
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Family Protection</h4>
                <p className="text-sm text-muted-foreground">
                  Protect up to 5 devices with premium features for the whole family
                </p>
              </div>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4 text-sm">
            <p className="font-medium mb-2">How to use your license key:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Download the Cygnil Desktop application</li>
              <li>Install and open the application</li>
              <li>Click on "Activate License" during setup</li>
              <li>Enter your license key when prompted</li>
              <li>Enjoy your protected experience!</li>
            </ol>
          </div>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <p className="text-xs text-muted-foreground">
            License keys are confidential and provide access to premium features.
            Never share your license key with others. For assistance with activation,
            contact our support team.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}