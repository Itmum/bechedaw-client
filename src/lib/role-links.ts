// Every role has its own links. The account menu and the dashboard use them.
export const roleLinks: Record<string, { href: string; label: string }[]> = {
  user: [{ href: "/dashboard/user/orders", label: "My Orders" }],
  seller: [
    { href: "/dashboard/seller/listings", label: "My Products" },
    { href: "/dashboard/seller/listings/create", label: "Add Product" },
    { href: "/dashboard/seller/sales", label: "My Sales" },
    { href: "/dashboard/user/orders", label: "My Orders" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/listings", label: "Manage Listings" },
    { href: "/dashboard/admin/sellers", label: "New Sellers" },
    { href: "/dashboard/admin/users", label: "Users" },
  ],
};
