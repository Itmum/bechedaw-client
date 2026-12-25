"use client";

import type { SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AddProductForm() {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // don't reload the page

    // Object.fromEntries makes one object from all inputs: { title: "...", price: "..." }
    const product = Object.fromEntries(new FormData(event.currentTarget));
    console.log(product); // for now we only look at the inputs
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" maxLength={80} required className="h-11" />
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

      <Button type="submit" className="h-12 text-base">
        Add product
      </Button>
    </form>
  );
}
