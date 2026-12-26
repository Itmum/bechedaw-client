"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendToServer } from "@/lib/send-to-server";
import { uploadPhoto } from "@/lib/upload-photo";
import type { Category, Listing } from "@/lib/types";

type Props = {
  categories: Category[];
  listing?: Listing; // only when we edit an old product
};

export function AddProductForm({ categories, listing }: Props) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // don't reload the page

    // Object.fromEntries makes one object from all inputs: { title: "...", price: "..." }
    const product = Object.fromEntries(new FormData(event.currentTarget));
    const photo = product.photo as File;

    setIsLoading(true);
    try {
      // First upload the photo, then save the product with the link of the photo.
      // When we edit, the seller can keep the old photo.
      let image: string | undefined = "";
      if (photo.size > 0) {
        image = await uploadPhoto(photo);
        if (!image) return;
      }

      if (listing) {
        await sendToServer(`/listings/${listing._id}`, { ...product, image }, "PATCH");
      } else {
        await sendToServer("/listings", { ...product, image });
      }

      toast.success("Your product is waiting for the admin");
      router.push("/dashboard/seller/listings");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false); // runs always, with or without an error
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={listing?.title} maxLength={80} required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="categoryId">Category</Label>
        <select id="categoryId" name="categoryId" defaultValue={listing?.categoryId} required className="h-11 rounded-lg border bg-background px-3">
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="condition">Condition</Label>
        <select id="condition" name="condition" defaultValue={listing?.condition} required className="h-11 rounded-lg border bg-background px-3">
          <option value="">Choose a condition</option>
          <option value="new">New</option>
          <option value="like-new">Like new</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="price">Price (BDT)</Label>
        <Input id="price" name="price" type="number" defaultValue={listing?.price} min={100} max={999999} required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" name="location" defaultValue={listing?.location} placeholder="Mirpur, Dhaka" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={listing?.description} rows={5} required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="photo">{listing ? "New photo (you can leave it empty)" : "Photo (smaller than 4 MB)"}</Label>
        <Input id="photo" name="photo" type="file" accept="image/*" required={!listing} className="h-11" />
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 text-base">
        {isLoading ? "Saving..." : listing ? "Save product" : "Add product"}
      </Button>
    </form>
  );
}
