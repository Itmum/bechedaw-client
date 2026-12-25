import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Gets private data from our server with the login token.
// It gives back null when something is wrong.
export async function getFromServer(path: string) {
  const { token } = await auth.api.getToken({ headers: await headers() });

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // the server is not running
  }
}
