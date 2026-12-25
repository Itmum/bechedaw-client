// Login settings. This file runs only on the server.
// Docs: https://www.better-auth.com/docs/installation
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { attachDatabasePool } from "@vercel/functions";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);

// Vercel can pause our app. This closes unused connections before that.
attachDatabasePool(client);

// Connect first, so Vercel can't pause the app in the middle of connecting.
// "next build" doesn't need the database, so we skip it there.
if (process.env.NEXT_PHASE !== "phase-production-build") {
  await client.connect();
}

const db = client.db(process.env.DB_NAME);

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  user: {
    modelName: "users", // the name of the collection
    additionalFields: {
      role: { type: "string", defaultValue: "user" }, // user, seller or admin
      // input: false means the visitor can't send these fields
      sellerStatus: { type: "string", required: false, input: false }, // pending, approved or rejected
      isBanned: { type: "boolean", defaultValue: false, input: false },
    },
  },

  // This code runs just before something is saved in the database
  databaseHooks: {
    user: {
      create: {
        // Somebody could send role "admin", so we decide the role here
        before: async (user) => {
          if (user.role === "seller") {
            return { data: { ...user, role: "seller", sellerStatus: "pending" } };
          }
          return { data: { ...user, role: "user" } };
        },
      },
      update: {
        before: async (user) => {
          if (user.role !== undefined) {
            throw new APIError("FORBIDDEN", { message: "You cannot change your role" });
          }
        },
      },
    },
    session: {
      create: {
        // A blocked user can't log in
        before: async (session) => {
          const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBanned) {
            throw new APIError("FORBIDDEN", { message: "This account is blocked" });
          }
        },
      },
    },
  },

  // Makes the login token that our Express server checks
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ role: user.role }) } })],
});
