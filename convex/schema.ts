import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    UserTable: defineTable({
        name: v.string(),
        imageUrl: v.string(),
        email: v.string(),
        subscription: v.optional(v.string()),
    }),
    TripsTable: defineTable({
        userId: v.string(),
        destination: v.string(),
        duration: v.string(),
        budget: v.string(),
        groupSize: v.optional(v.string()),
        interests: v.optional(v.array(v.string())),
        tripTitle: v.optional(v.string()),
        itinerary: v.any(),
        hotels: v.optional(v.any()),
        places: v.optional(v.any()),
        coordinates: v.optional(v.array(v.number())),
        createdAt: v.number(),
    }).index("by_userId", ["userId"])
})