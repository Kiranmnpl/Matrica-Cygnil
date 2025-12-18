import React from "react";
import { VoucherSystem } from "@/components/voucher-system";
import { ProtectedRoute } from "@/lib/protected-route";

export default function VoucherPage() {
  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">License Activation</h1>
        <p className="text-muted-foreground">
          Redeem voucher codes or manage your existing licenses
        </p>
      </header>
      
      <VoucherSystem />
    </div>
  );
}

// Export a protected route wrapper
export const ProtectedVoucherPage = () => (
  <ProtectedRoute path="/voucher" component={VoucherPage} />
);