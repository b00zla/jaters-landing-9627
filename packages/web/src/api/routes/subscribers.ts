import { z } from "zod";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

export const subscribers = {
  create: base
    .input(z.object({ email: z.string().trim().toLowerCase().email() }))
    .handler(async ({ input }) => {
      const existing = await db
        .select()
        .from(schema.subscribers)
        .where(eq(schema.subscribers.email, input.email));

      if (existing.length > 0) {
        return { ok: true as const, alreadySubscribed: true };
      }

      await db.insert(schema.subscribers).values({ email: input.email });
      return { ok: true as const, alreadySubscribed: false };
    }),
};
