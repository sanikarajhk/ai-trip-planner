import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const coordinatesValidator = v.optional(v.array(v.number()));

const tripDocValidator = v.object({
  _id: v.id("TripsTable"),
  _creationTime: v.number(),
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
  coordinates: coordinatesValidator,
  createdAt: v.number(),
});

export const createTrip = mutation({
  args: {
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
    coordinates: coordinatesValidator,
  },
  returns: v.id("TripsTable"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("TripsTable", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const getUserTrips = query({
  args: {
    userId: v.string(),
  },
  returns: v.array(tripDocValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("TripsTable")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(50);
  },
});

export const getTripById = query({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
  },
  returns: v.union(tripDocValidator, v.null()),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip || trip.userId !== args.userId) {
      return null;
    }
    return trip;
  },
});

export const deleteTrip = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip || trip.userId !== args.userId) {
      return false;
    }
    await ctx.db.delete(args.tripId);
    return true;
  },
});


