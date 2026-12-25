import { authClient } from "@/lib/auth-client";

// Sends data to our server with the login token, and gives back the answer.
// If something is wrong, it throws an error with the message of the server.
export async function sendToServer(path: string, body: object, method = "POST") {
  const { data } = await authClient.token();

  let res: Response;
  try {
    res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${data?.token}`,
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("We could not reach the server. Please try again.");
  }

  const result = await res.json();
  if (!res.ok) throw new Error(result.message);
  return result;
}
