// What one listing looks like when it comes from our server
export type Listing = {
  _id: string;
  sellerId: string;
  categoryId?: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images: string[];
  status: string; // pending, active, rejected or sold
};

export type Category = {
  _id: string;
  name: string;
  description?: string;
};

export type Order = {
  _id: string;
  listingId: string;
  listingTitle: string;
  listingImage: string;
  amount: number;
  status: string; // pending, confirmed, shipped, delivered, cancelled or refunded
  paymentStatus: string; // unpaid, paid, failed or refunded
  isReviewed?: boolean;
  shippingAddress: { name: string; phone: string; address: string; city: string };
  createdAt: string;
};

export type Review = {
  _id: string;
  rating: number;
  comment: string;
  reviewerName?: string;
  createdAt: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  role: string; // user, seller or admin
  sellerStatus?: string; // pending, approved or rejected
  isBanned?: boolean;
};

export type Stats = {
  users: number;
  products: number;
  orders: number;
  money: number;
  categories: { name: string; products: number }[];
};
