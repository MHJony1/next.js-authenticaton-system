
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.AUTH_DB_URI);
const db = client.db("better-auth-db"); 

export const auth = betterAuth({

    database: mongodbAdapter(db), 
    emailAndPassword: {
        enabled: true
    },
    secret: process.env.BETTER_AUTH_SECRET
});
















/**
 * 1. Beter auth: install
 * 2. env variables:
 *    -BETTER_AUTH_SECRET
 *    BETTER_AUTH-URL
 *
 */
