import { BlockButton } from "@/components/admin/block-button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { User } from "@/lib/types";

export async function AllUsers() {
  await requireRole("admin");
  const users: User[] | null = await getFromServer("/users");

  if (!users) {
    return <p className="mt-8">We could not load the users. Please try again later.</p>;
  }

  return (
    <div className="mt-8 rounded-xl border">
      <Table className="text-base">
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Name</TableHead>
            <TableHead className="px-4">Email</TableHead>
            <TableHead className="px-4">Role</TableHead>
            <TableHead className="px-4">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user._id}>
              <TableCell className="px-4 py-3 font-medium">{user.name}</TableCell>
              <TableCell className="px-4 py-3">{user.email}</TableCell>
              <TableCell className="px-4 py-3 capitalize">{user.role}</TableCell>
              <TableCell className="px-4 py-3">
                {user.role !== "admin" && <BlockButton userId={user._id} isBanned={user.isBanned === true} />}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
