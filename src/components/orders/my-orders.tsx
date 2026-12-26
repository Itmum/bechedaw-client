import Link from "next/link";
import { OrderStatusButton } from "@/components/orders/order-status-button";
import { PayButton } from "@/components/orders/pay-button";
import { StatusLabel } from "@/components/orders/status-label";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFromServer } from "@/lib/get-from-server";
import { requireLogin } from "@/lib/session";
import type { Order } from "@/lib/types";

export async function MyOrders() {
  await requireLogin();
  const orders: Order[] | null = await getFromServer("/orders/my");

  if (!orders) {
    return <p className="mt-8">We could not load your orders. Please try again later.</p>;
  }
  if (orders.length === 0) {
    return <p className="mt-8">You have no orders yet.</p>;
  }

  return (
    <div className="mt-8 rounded-xl border">
      <Table className="text-base">
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Product</TableHead>
            <TableHead className="px-4">Price</TableHead>
            <TableHead className="px-4">Payment</TableHead>
            <TableHead className="px-4">Status</TableHead>
            <TableHead className="px-4">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order._id}>
              <TableCell className="px-4 py-3 font-medium">{order.listingTitle}</TableCell>
              <TableCell className="px-4 py-3">৳{order.amount.toLocaleString("en-US")}</TableCell>
              <TableCell className="px-4 py-3">
                <StatusLabel status={order.paymentStatus} />
              </TableCell>
              <TableCell className="px-4 py-3">
                <StatusLabel status={order.status} />
              </TableCell>
              <TableCell className="px-4 py-3">
                {order.status === "pending" && <PayButton orderId={order._id} />}
                {order.status === "shipped" && (
                  <OrderStatusButton orderId={order._id} status="delivered" text="I received it" />
                )}
                {order.status === "delivered" && !order.isReviewed && (
                  <Link
                    href={`/dashboard/user/orders/${order._id}/review`}
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                  >
                    Leave a review
                  </Link>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
