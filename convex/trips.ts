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
  ownerName: v.optional(v.string()),
  ownerEmail: v.optional(v.string()),
  members: v.optional(v.array(v.string())),
  inviteCode: v.optional(v.string()),
  pricing: v.optional(v.any()),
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
    ownerName: v.optional(v.string()),
    ownerEmail: v.optional(v.string()),
  },
  returns: v.id("TripsTable"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("TripsTable", {
      ...args,
      members: [args.userId],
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
    // 1. Fetch trips owned by the user
    const ownedTrips = await ctx.db
      .query("TripsTable")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(50);

    // 2. Fetch all recent trips to find shared trips where user is a member
    const allTrips = await ctx.db.query("TripsTable").take(200);
    const joinedTrips = allTrips.filter(
      (t) => t.userId !== args.userId && Array.isArray(t.members) && t.members.includes(args.userId)
    );

    // Combine and deduplicate
    const tripMap = new Map<string, typeof ownedTrips[0]>();
    for (const trip of [...ownedTrips, ...joinedTrips]) {
      tripMap.set(trip._id, trip);
    }
    const combined = Array.from(tripMap.values());
    combined.sort((a, b) => b.createdAt - a.createdAt);
    return combined;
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
    if (!trip) {
      return null;
    }
    const isOwner = trip.userId === args.userId;
    const isMember = Array.isArray(trip.members) && trip.members.includes(args.userId);
    if (!isOwner && !isMember) {
      return null;
    }
    return trip;
  },
});

export const getOrCreateInviteCode = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
  },
  returns: v.string(),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found.");
    }
    if (trip.userId !== args.userId) {
      throw new Error("Only the trip owner can generate an invite link.");
    }
    if (trip.inviteCode) {
      return trip.inviteCode;
    }

    // Generate unique 6-character alphanumeric code
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    let isUnique = false;
    while (!isUnique) {
      code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
      const existing = await ctx.db
        .query("TripsTable")
        .withIndex("by_inviteCode", (q) => q.eq("inviteCode", code))
        .first();
      if (!existing) {
        isUnique = true;
      }
    }

    await ctx.db.patch(args.tripId, { inviteCode: code });
    return code;
  },
});

export const getTripByInviteCode = query({
  args: {
    inviteCode: v.string(),
  },
  returns: v.union(
    v.object({
      _id: v.id("TripsTable"),
      destination: v.string(),
      duration: v.string(),
      budget: v.string(),
      tripTitle: v.optional(v.string()),
      ownerName: v.optional(v.string()),
      ownerId: v.string(),
      memberCount: v.number(),
      members: v.array(v.string()),
    }),
    v.null()
  ),
  handler: async (ctx, args) => {
    const trip = await ctx.db
      .query("TripsTable")
      .withIndex("by_inviteCode", (q) => q.eq("inviteCode", args.inviteCode))
      .first();
    if (!trip) {
      return null;
    }
    const members = trip.members || [trip.userId];
    return {
      _id: trip._id,
      destination: trip.destination,
      duration: trip.duration,
      budget: trip.budget,
      tripTitle: trip.tripTitle,
      ownerName: trip.ownerName,
      ownerId: trip.userId,
      memberCount: members.length,
      members,
    };
  },
});

export const joinTrip = mutation({
  args: {
    inviteCode: v.string(),
    userId: v.string(),
  },
  returns: v.object({
    success: v.boolean(),
    tripId: v.id("TripsTable"),
    alreadyMember: v.boolean(),
  }),
  handler: async (ctx, args) => {
    const trip = await ctx.db
      .query("TripsTable")
      .withIndex("by_inviteCode", (q) => q.eq("inviteCode", args.inviteCode))
      .first();
    if (!trip) {
      throw new Error("Invalid invite code or trip no longer exists.");
    }
    const currentMembers = trip.members ? [...trip.members] : [trip.userId];
    const isMember = currentMembers.includes(args.userId) || trip.userId === args.userId;

    if (!isMember) {
      currentMembers.push(args.userId);
      await ctx.db.patch(trip._id, { members: currentMembers });
    }

    return {
      success: true,
      tripId: trip._id,
      alreadyMember: isMember,
    };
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

// Helper to verify caller is owner or joined member
function checkTripMember(trip: any, userId: string) {
  const isOwner = trip.userId === userId;
  const isMember = Array.isArray(trip.members) && trip.members.includes(userId);
  if (!isOwner && !isMember) {
    throw new Error("Unauthorized: Only trip owners and joined members can edit the itinerary.");
  }
}

// Helper to normalize day activities from existing AI/manual structure
function normalizeDayActivities(dayPlan: any): any[] {
  if (!dayPlan) return [];
  if (Array.isArray(dayPlan.activities) && dayPlan.activities.length > 0) {
    return dayPlan.activities.map((a: any) => ({
      id: a?.id || Math.random().toString(36).substring(2, 9),
      time: a?.time || "",
      activity: a?.activity || a?.name || a?.title || (typeof a === "string" ? a : "Activity"),
      description: a?.description || a?.details || "",
      location: a?.location || a?.place || "",
      addedBy: a?.addedBy,
      addedById: a?.addedById,
    }));
  }
  const periods = ["Morning", "Afternoon", "Evening"] as const;
  const activities: any[] = [];
  for (const period of periods) {
    const key = period.toLowerCase();
    const val = dayPlan[key];
    if (val) {
      if (typeof val === "string") {
        activities.push({
          id: Math.random().toString(36).substring(2, 9),
          time: period,
          activity: val,
          description: "",
          location: "",
        });
      } else if (typeof val === "object") {
        activities.push({
          id: val.id || Math.random().toString(36).substring(2, 9),
          time: val.time || period,
          activity: val.activity || val.name || val.title || period,
          description: val.description || "",
          location: val.location || "",
          addedBy: val.addedBy,
          addedById: val.addedById,
        });
      }
    }
  }
  return activities;
}

export const addItineraryActivity = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
    userName: v.optional(v.string()),
    dayIndex: v.number(),
    activity: v.object({
      activity: v.string(),
      time: v.optional(v.string()),
      description: v.optional(v.string()),
      location: v.optional(v.string()),
    }),
  },
  returns: v.object({ success: v.boolean(), activityId: v.string() }),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found");
    }
    checkTripMember(trip, args.userId);

    const itinerary = trip.itinerary ? { ...trip.itinerary } : { days: [] };
    if (!Array.isArray(itinerary.days)) {
      itinerary.days = [];
    }

    while (itinerary.days.length <= args.dayIndex) {
      itinerary.days.push({
        day: itinerary.days.length + 1,
        theme: `Day ${itinerary.days.length + 1}`,
        activities: [],
      });
    }

    const day = { ...itinerary.days[args.dayIndex] };
    const activities = normalizeDayActivities(day);

    const newActivityId = Math.random().toString(36).substring(2, 9);
    const newActivity = {
      id: newActivityId,
      activity: args.activity.activity,
      time: args.activity.time || "Flexible",
      description: args.activity.description || "",
      location: args.activity.location || "",
      addedBy: args.userName || "a member",
      addedById: args.userId,
    };

    activities.push(newActivity);
    day.activities = activities;
    delete day.morning;
    delete day.afternoon;
    delete day.evening;

    itinerary.days[args.dayIndex] = day;

    await ctx.db.patch(args.tripId, { itinerary });
    return { success: true, activityId: newActivityId };
  },
});

export const editItineraryActivity = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
    userName: v.optional(v.string()),
    dayIndex: v.number(),
    activityIndex: v.number(),
    activity: v.object({
      activity: v.string(),
      time: v.optional(v.string()),
      description: v.optional(v.string()),
      location: v.optional(v.string()),
    }),
  },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found");
    }
    checkTripMember(trip, args.userId);

    const itinerary = trip.itinerary ? { ...trip.itinerary } : { days: [] };
    if (!Array.isArray(itinerary.days) || !itinerary.days[args.dayIndex]) {
      throw new Error("Target day does not exist");
    }

    const day = { ...itinerary.days[args.dayIndex] };
    const activities = normalizeDayActivities(day);

    if (args.activityIndex < 0 || args.activityIndex >= activities.length) {
      throw new Error("Target activity does not exist");
    }

    const existing = activities[args.activityIndex];
    activities[args.activityIndex] = {
      ...existing,
      activity: args.activity.activity,
      time: args.activity.time || existing.time || "Flexible",
      description: args.activity.description !== undefined ? args.activity.description : existing.description,
      location: args.activity.location !== undefined ? args.activity.location : existing.location,
      addedBy: args.userName || existing.addedBy || "a member",
      addedById: args.userId,
    };

    day.activities = activities;
    delete day.morning;
    delete day.afternoon;
    delete day.evening;

    itinerary.days[args.dayIndex] = day;

    await ctx.db.patch(args.tripId, { itinerary });
    return true;
  },
});

export const deleteItineraryActivity = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
    dayIndex: v.number(),
    activityIndex: v.number(),
  },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found");
    }
    checkTripMember(trip, args.userId);

    const itinerary = trip.itinerary ? { ...trip.itinerary } : { days: [] };
    if (!Array.isArray(itinerary.days) || !itinerary.days[args.dayIndex]) {
      throw new Error("Target day does not exist");
    }

    const day = { ...itinerary.days[args.dayIndex] };
    const activities = normalizeDayActivities(day);

    if (args.activityIndex < 0 || args.activityIndex >= activities.length) {
      throw new Error("Target activity does not exist");
    }

    activities.splice(args.activityIndex, 1);
    day.activities = activities;
    delete day.morning;
    delete day.afternoon;
    delete day.evening;

    itinerary.days[args.dayIndex] = day;

    await ctx.db.patch(args.tripId, { itinerary });
    return true;
  },
});

export const moveItineraryActivity = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
    fromDayIndex: v.number(),
    fromActivityIndex: v.number(),
    toDayIndex: v.number(),
    toActivityIndex: v.number(),
  },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found");
    }
    checkTripMember(trip, args.userId);

    const itinerary = trip.itinerary ? { ...trip.itinerary } : { days: [] };
    if (!Array.isArray(itinerary.days) || !itinerary.days[args.fromDayIndex] || !itinerary.days[args.toDayIndex]) {
      throw new Error("Invalid day index");
    }

    const fromDay = { ...itinerary.days[args.fromDayIndex] };
    const fromActivities = normalizeDayActivities(fromDay);

    if (args.fromActivityIndex < 0 || args.fromActivityIndex >= fromActivities.length) {
      throw new Error("Invalid source activity index");
    }

    const [movedItem] = fromActivities.splice(args.fromActivityIndex, 1);
    fromDay.activities = fromActivities;
    delete fromDay.morning;
    delete fromDay.afternoon;
    delete fromDay.evening;
    itinerary.days[args.fromDayIndex] = fromDay;

    const toDay = args.fromDayIndex === args.toDayIndex ? fromDay : { ...itinerary.days[args.toDayIndex] };
    const toActivities = args.fromDayIndex === args.toDayIndex ? fromActivities : normalizeDayActivities(toDay);

    const targetIdx = Math.max(0, Math.min(args.toActivityIndex, toActivities.length));
    toActivities.splice(targetIdx, 0, movedItem);
    toDay.activities = toActivities;
    delete toDay.morning;
    delete toDay.afternoon;
    delete toDay.evening;
    itinerary.days[args.toDayIndex] = toDay;

    await ctx.db.patch(args.tripId, { itinerary });
    return true;
  },
});

export const updateTripPricing = mutation({
  args: {
    tripId: v.id("TripsTable"),
    userId: v.string(),
    pricing: v.any(),
  },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);
    if (!trip) {
      throw new Error("Trip not found");
    }
    checkTripMember(trip, args.userId);

    await ctx.db.patch(args.tripId, { pricing: args.pricing });
    return true;
  },
});



