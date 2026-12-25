// What one listing looks like when it comes from our server
export type Listing = {
  _id: string;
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
};
