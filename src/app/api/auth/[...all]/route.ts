import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Better Auth answers every address that starts with /api/auth
export const { GET, POST } = toNextJsHandler(auth);
