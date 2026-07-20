import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Launch-notification signups for the Jater's coming-soon page.
 */
export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
