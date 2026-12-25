import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// The form puts the words in the address: /listings?search=iphone
export async function SearchBox({ searchParams }: Pick<PageProps<"/listings">, "searchParams">) {
  const { search = "" } = await searchParams;

  return (
    <Form action="/listings" className="flex max-w-xl gap-2">
      <Input
        key={String(search)} // a new word makes a new input, so the Back button shows the right word
        type="search"
        name="search"
        defaultValue={search}
        placeholder="Search for a product"
        aria-label="Search for a product"
        className="h-11"
      />
      <Button type="submit" className="h-11 px-5 text-base">
        Search
      </Button>
    </Form>
  );
}
