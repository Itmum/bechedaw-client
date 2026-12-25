import { OrderStatusButton } from "@/components/orders/order-status-button";
import { StatusLabel } from "@/components/orders/status-label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { Order } from "@/lib/types";

export async function MySales() {
  await requireRole("seller");
  const orders: Order[] | null = await getFromServer("/orders/sales");

  if (!orders) {
    return <p className="mt-8">We could not load your sales. Please try again later.</p>;
  }
  if (orders.length === 0) {
    return <p className="mt-8">You have no sales yet.</p>;
  }

  return (
    <div className="mt-8 rounded-xl border">
      <Table className="text-base">
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Product</TableHead>
            <TableHead className="px-4">Price</TableHead>
            <TableHead className="px-4">Send to</TableHead>
            <TableHead className="px-4">Status</TableHead>
            <TableHead className="px-4">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ _id, listingTitle, amount, status, shippingAddress }) => (
            <TableRow key={_id}>
              <TableCell className="px-4 py-3 font-medium">{listingTitle}</TableCell>
              <TableCell className="px-4 py-3">৳{amount.toLocaleString("en-US")}</TableCell>
              <TableCell className="px-4 py-3">
                <p>
                  {shippingAddress.name}, {shippingAddress.phone}
                </p>
                <p className="text-muted-foreground">
                  {shippingAddress.address}, {shippingAddress.city}
                </p>
              </TableCell>
              <TableCell className="px-4 py-3">
                <StatusLabel status={status} />
              </TableCell>
              <TableCell className="px-4 py-3">
                {status === "confirmed" && <OrderStatusButton orderId={_id} status="shipped" text="Mark as shipped" />}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
