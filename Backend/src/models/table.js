import { PgTable, serial, text, timestamp, integer, pgEnum, pgTable  } from "drizzle-orm/pg-core";
 export const userTable = pgTable("users",{
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    role: pgEnum("role", ["user", "admin", "expert"]).default("user").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
 })