"use client";

import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { authClient } from "@/lib/auth-client";
import { uploadPhoto } from "@/lib/upload-photo";
import type { Category } from "@/lib/types";

export function AddProductForm({ categories }: { categories: Category[] }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // don't reload the page

    const form = event.currentTarget;

    // Object.fromEntries makes one object from all inputs: { title: "...", price: "..." }
    const product = Object.fromEntries(new FormData(form));
    const photo = product.photo as File;

    setIsLoading(true);
    try {
      // First upload the photo, then save the product with the link of the photo
      const image = await uploadPhoto(photo);
      if (!image) return;

      // The token tells our server who we are
      const { data } = await authClient.token();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data?.token}`,
        },
        body: JSON.stringify({ ...product, image }),
      });

      if (!res.ok) {
        const { message } = await res.json();
        toast.error(message);
        return;
      }

      toast.success("Your product is waiting for the admin");
      form.reset(); // make the inputs empty again
    } catch {
      toast.error("We could not reach the server. Please try again.");
    } finally {
      setIsLoading(false); // runs always, with or without an error
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" maxLength={80} required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="categoryId">Category</Label>
        <select id="categoryId" name="categoryId" required className="h-11 rounded-lg border bg-background px-3">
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
        <select id="condition" name="condition" required className="h-11 rounded-lg border bg-background px-3">
          <option value="">Choose a condition</option>
          <option value="new">New</option>
          <option value="like-new">Like new</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="price">Price (BDT)</Label>
        <Input id="price" name="price" type="number" min={100} max={999999} required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" name="location" placeholder="Mirpur, Dhaka" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={5} required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="photo">Photo (smaller than 4 MB)</Label>
        <Input id="photo" name="photo" type="file" accept="image/*" required className="h-11" />
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 text-base">
        {isLoading ? "Adding product..." : "Add product"}
      </Button>
    </form>
  );
}
