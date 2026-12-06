import {
    EventChoreRecord,
    EventExpenseRecord,
    EventRecord,
    LocationRecord,
    ParticipantRecord,
    ToDoRecord,
    UserRecord
} from "../model/dbSchema";

import DateUtils from "@/components/lib/DateUtils";



export const testUsers: UserRecord[] = [
    {
        id: "1",
        email: "john@example.com",
        displayName: "John The Creator",
        phoneNumber: "405-555-0101",
        avatarImage: ""
    },
    {
        id: "2",
        email: "alison@example.com",
        displayName: "Alison",
        phoneNumber: "405-555-0101",
        avatarImage: ""
    },
    {
        id: "3",
        email: "shannon@example.com",
        displayName: "Shannon",
        phoneNumber: "405-555-0103",
        avatarImage: ""
    },
    {
        id: "4",
        email: "christine@example.com",
        displayName: "Christine",
        phoneNumber: "405-555-0104",
        avatarImage: ""
    },
    {
        id: "5",
        email: "coachB@example.com",
        displayName: "Bobbie",
        phoneNumber: "405-555-0105",
        avatarImage: ""
    },
    {
        id: "6",
        email: "ang@example.com",
        displayName: "Angelia",
        phoneNumber: "405-555-0106",
        avatarImage: ""
    },
    {
        id: "7",
        email: "shayla@example.com",
        displayName: "shayla",
        phoneNumber: "405-555-0107",
        avatarImage: ""
    },
    {
        id: "8",
        email: "matt@example.com",
        displayName: "Matt",
        phoneNumber: "405-555-0108",
        avatarImage: ""
    },
    {
        id: "9",
        email: "Teb@example.com",
        displayName: "Teb",
        phoneNumber: "405-555-0109",
        avatarImage: ""
    },
    {
        id: "10",
        email: "Curtis@example.com",
        displayName: "Curtis",
        phoneNumber: "405-555-0110",
        avatarImage: ""
    },
    {
        id: "11",
        email: "Jessica@example.com",
        displayName: "Jessica",
        phoneNumber: "405-555-0109",
        avatarImage: ""
    },
    {
        id: "12",
        email: "james@example.com",
        displayName: "James",
        phoneNumber: "405-555-0110",
        avatarImage: ""
    }
];
export const testChores: EventChoreRecord[] = [
    // Fall Camping Weekend
    {
        id: "1",
        task: "Set up campsite",
        description: "Set up tents, chairs, and cooking equipment.",
        startDateTime: DateUtils.stringToDate("2026-11-20T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-20T16:00:00"),
        event_id: "1",
        assignedToUserID: "12",
        assignedToUserName: "James",
        isDone: true
    },
    {
        id: "2",
        task: "Cook Saturday breakfast",
        description: "Prepare breakfast and coffee for the group.",
        startDateTime: DateUtils.stringToDate("2026-11-21T07:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-21T09:00:00"),
        event_id: "1",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: true
    },
    {
        id: "3",
        task: "Clean up campsite",
        description: "Pack equipment, collect trash, and inspect campsite.",
        startDateTime: DateUtils.stringToDate("2026-11-22T10:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-22T12:00:00"),
        event_id: "1",
        assignedToUserID: "4",
        assignedToUserName: "Christine",
        isDone: true
    },

    // Thanksgiving Dinner
    {
        id: "4",
        task: "Set dinner table",
        description: "Arrange plates, silverware, and serving dishes.",
        startDateTime: DateUtils.stringToDate("2026-11-26T12:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-26T13:00:00"),
        event_id: "2",
        assignedToUserID: "7",
        assignedToUserName: "shayla",
        isDone: true
    },
    {
        id: "5",
        task: "Serve dinner",
        description: "Carve turkey and serve the prepared dishes.",
        startDateTime: DateUtils.stringToDate("2026-11-26T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-26T15:00:00"),
        event_id: "2",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: true
    },
    {
        id: "6",
        task: "Clean kitchen",
        description: "Wash dishes, store leftovers, and clean counters.",
        startDateTime: DateUtils.stringToDate("2026-11-26T18:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-26T19:00:00"),
        event_id: "2",
        assignedToUserID: "5",
        assignedToUserName: "Bobbie",
        isDone: true
    },

    // Lake Texoma Fishing Trip
    {
        id: "7",
        task: "Load fishing boat",
        description: "Load fishing equipment, coolers, and safety equipment.",
        startDateTime: DateUtils.stringToDate("2026-11-27T06:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-27T07:00:00"),
        event_id: "3",
        assignedToUserID: "12",
        assignedToUserName: "James",
        isDone: true
    },
    {
        id: "8",
        task: "Clean fish",
        description: "Clean and prepare the day's catch.",
        startDateTime: DateUtils.stringToDate("2026-11-28T16:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-28T17:00:00"),
        event_id: "3",
        assignedToUserID: "8",
        assignedToUserName: "Matt",
        isDone: false
    },
    {
        id: "9",
        task: "Return rental boat",
        description: "Unload equipment, refuel, and return the boat.",
        startDateTime: DateUtils.stringToDate("2026-11-29T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-29T15:00:00"),
        event_id: "3",
        assignedToUserID: "4",
        assignedToUserName: "Christine",
        isDone: false
    },

    // Saturday Game Night
    {
        id: "10",
        task: "Set up game tables",
        description: "Arrange tables, chairs, and board games.",
        startDateTime: DateUtils.stringToDate("2026-11-28T18:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-28T18:30:00"),
        event_id: "4",
        assignedToUserID: "3",
        assignedToUserName: "Shannon",
        isDone: false
    },
    {
        id: "11",
        task: "Serve refreshments",
        description: "Distribute pizza, snacks, and drinks.",
        startDateTime: DateUtils.stringToDate("2026-11-28T19:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-28T19:30:00"),
        event_id: "4",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: false
    },
    {
        id: "12",
        task: "Clean game area",
        description: "Put away games, fold tables, and collect trash.",
        startDateTime: DateUtils.stringToDate("2026-11-28T23:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-28T23:30:00"),
        event_id: "4",
        isDone: false
    },

    // Winter Camping Trip
    {
        id: "13",
        task: "Set up winter campsite",
        description: "Pitch tents and arrange cold-weather equipment.",
        startDateTime: DateUtils.stringToDate("2026-12-04T15:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-04T17:00:00"),
        event_id: "5",
        assignedToUserID: "12",
        assignedToUserName: "James",
        isDone: false
    },
    {
        id: "14",
        task: "Cook Saturday dinner",
        description: "Prepare the evening meal for the campers.",
        startDateTime: DateUtils.stringToDate("2026-12-05T17:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-05T19:00:00"),
        event_id: "5",
        assignedToUserID: "4",
        assignedToUserName: "Christine",
        isDone: false
    },
    {
        id: "15",
        task: "Break down campsite",
        description: "Pack tents, extinguish campfire, and remove trash.",
        startDateTime: DateUtils.stringToDate("2026-12-06T09:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-06T12:00:00"),
        event_id: "5",
        isDone: false
    },

    // Christmas Shopping
    {
        id: "16",
        task: "Coordinate shopping groups",
        description: "Organize groups and establish meeting locations.",
        startDateTime: DateUtils.stringToDate("2026-12-05T10:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-05T10:30:00"),
        event_id: "6",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: false
    },
    {
        id: "17",
        task: "Collect shopping bags",
        description: "Collect purchases and load them into vehicles.",
        startDateTime: DateUtils.stringToDate("2026-12-05T15:30:00"),
        endDateTime: DateUtils.stringToDate("2026-12-05T16:00:00"),
        event_id: "6",
        assignedToUserID: "5",
        assignedToUserName: "Bobbie",
        isDone: false
    },
    {
        id: "18",
        task: "Distribute purchases",
        description: "Sort and distribute purchases to their owners.",
        startDateTime: DateUtils.stringToDate("2026-12-05T16:30:00"),
        endDateTime: DateUtils.stringToDate("2026-12-05T17:00:00"),
        event_id: "6",
        assignedToUserID: "7",
        assignedToUserName: "shayla",
        isDone: false
    },

    // Christmas Party
    {
        id: "19",
        task: "Decorate party venue",
        description: "Arrange decorations, tables, and Christmas lights.",
        startDateTime: DateUtils.stringToDate("2026-12-12T17:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-12T18:00:00"),
        event_id: "7",
        assignedToUserID: "3",
        assignedToUserName: "Shannon",
        isDone: false
    },
    {
        id: "20",
        task: "Manage gift exchange",
        description: "Organize gifts and coordinate the gift exchange.",
        startDateTime: DateUtils.stringToDate("2026-12-12T20:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-12T21:00:00"),
        event_id: "7",
        assignedToUserID: "5",
        assignedToUserName: "Bobbie",
        isDone: false
    },
    {
        id: "21",
        task: "Clean party venue",
        description: "Remove decorations, collect trash, and clean tables.",
        startDateTime: DateUtils.stringToDate("2026-12-12T23:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-13T00:00:00"),
        event_id: "7",
        isDone: false
    },

    // Cabin Weekend
    {
        id: "22",
        task: "Unload vehicles",
        description: "Move luggage, groceries, and equipment into the cabin.",
        startDateTime: DateUtils.stringToDate("2026-12-18T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-18T15:00:00"),
        event_id: "8",
        assignedToUserID: "4",
        assignedToUserName: "Christine",
        isDone: false
    },
    {
        id: "23",
        task: "Prepare Saturday dinner",
        description: "Cook dinner and set the dining table.",
        startDateTime: DateUtils.stringToDate("2026-12-19T17:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-19T19:00:00"),
        event_id: "8",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: false
    },
    {
        id: "24",
        task: "Clean cabin",
        description: "Wash dishes, remove trash, and complete checkout.",
        startDateTime: DateUtils.stringToDate("2026-12-20T09:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-20T11:00:00"),
        event_id: "8",
        assignedToUserID: "6",
        assignedToUserName: "Angelia",
        isDone: false
    },

    // Christmas Dinner
    {
        id: "25",
        task: "Prepare dining area",
        description: "Set the table and arrange serving dishes.",
        startDateTime: DateUtils.stringToDate("2026-12-25T12:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-25T13:00:00"),
        event_id: "9",
        assignedToUserID: "3",
        assignedToUserName: "Shannon",
        isDone: false
    },
    {
        id: "26",
        task: "Serve Christmas dinner",
        description: "Serve the main meal and refreshments.",
        startDateTime: DateUtils.stringToDate("2026-12-25T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-25T15:00:00"),
        event_id: "9",
        assignedToUserID: "2",
        assignedToUserName: "Alison",
        isDone: false
    },
    {
        id: "27",
        task: "Store leftovers",
        description: "Package leftovers and clean the kitchen.",
        startDateTime: DateUtils.stringToDate("2026-12-25T19:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-25T20:00:00"),
        event_id: "9",
        assignedToUserID: "5",
        assignedToUserName: "Bobbie",
        isDone: false
    },

    // New Year's Eve Party
    {
        id: "28",
        task: "Set up refreshments",
        description: "Arrange food, drinks, and serving stations.",
        startDateTime: DateUtils.stringToDate("2026-12-31T19:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-31T20:00:00"),
        event_id: "10",
        assignedToUserID: "4",
        assignedToUserName: "Christine",
        isDone: false
    },
    {
        id: "29",
        task: "Coordinate midnight countdown",
        description: "Distribute party favors and organize the countdown.",
        startDateTime: DateUtils.stringToDate("2026-12-31T23:45:00"),
        endDateTime: DateUtils.stringToDate("2027-01-01T00:15:00"),
        event_id: "10",
        assignedToUserID: "3",
        assignedToUserName: "Shannon",
        isDone: false
    },
    {
        id: "30",
        task: "Clean up after party",
        description: "Remove decorations, wash dishes, and collect trash.",
        startDateTime: DateUtils.stringToDate("2027-01-01T10:00:00"),
        endDateTime: DateUtils.stringToDate("2027-01-01T12:00:00"),
        event_id: "10",
        isDone: false
    }
];

export const testEvents: EventRecord[] = [
    {
        id: "1",
        name: "Fall Camping Weekend",
        description: "Shannon's birthday camping trip.",
        startDateTime: DateUtils.stringToDate("2026-11-20T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-22T12:00:00"),
        locationName: "Buncombe Creek",
        location: "1",
        organizer: "2",
        organizerName: "Alison",
        eventTypeStr: "Camping",
        eventType: "1",
        participants: 8
    },
    {
        id: "2",
        name: "Thanksgiving Dinner",
        description: "Thanksgiving dinner with friends and family.",
        startDateTime: DateUtils.stringToDate("2026-11-26T12:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-26T18:00:00"),
        locationName: "Alison's House",
        location: "2",
        organizer: "2",
        organizerName: "Alison",
        eventTypeStr: "Dinner",
        eventType: "2",
        participants: 12
    },
    {
        id: "3",
        name: "Lake Texoma Fishing Trip",
        description: "Weekend fishing and relaxation.",
        startDateTime: DateUtils.stringToDate("2026-11-27T06:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-29T15:00:00"),
        locationName: "Lake Texoma",
        location: "3",
        organizer: "12",
        organizerName: "James",
        eventTypeStr: "Fishing",
        eventType: "3",
        participants: 5
    },
    {
        id: "4",
        name: "Saturday Game Night",
        description: "Board games, snacks, and refreshments.",
        startDateTime: DateUtils.stringToDate("2026-11-28T18:00:00"),
        endDateTime: DateUtils.stringToDate("2026-11-28T23:00:00"),
        locationName: "Shannon's House",
        location: "4",
        organizer: "3",
        organizerName: "Shannon",
        eventTypeStr: "Social Gathering",
        eventType: "4",
        participants: 10
    },
    {
        id: "5",
        name: "Winter Camping Trip",
        description: "Camping, campfires, and outdoor cooking.",
        startDateTime: DateUtils.stringToDate("2026-12-04T15:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-06T12:00:00"),
        locationName: "Lake Murray State Park",
        location: "5",
        organizer: "12",
        organizerName: "James",
        eventTypeStr: "Camping",
        eventType: "1",
        participants: 6
    },
    {
        id: "6",
        name: "Christmas Shopping",
        description: "Group shopping trip and lunch.",
        startDateTime: DateUtils.stringToDate("2026-12-05T10:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-05T16:00:00"),
        locationName: "Penn Square Mall",
        location: "6",
        organizer: "2",
        organizerName: "Alison",
        eventTypeStr: "Shopping",
        eventType: "5",
        participants: 4
    },
    {
        id: "7",
        name: "Christmas Party",
        description: "Annual Christmas party and gift exchange.",
        startDateTime: DateUtils.stringToDate("2026-12-12T17:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-12T23:00:00"),
        locationName: "Community Center",
        location: "7",
        organizer: "3",
        organizerName: "Shannon",
        eventTypeStr: "Social Gathering",
        eventType: "4",
        participants: 20
    },
    {
        id: "8",
        name: "Cabin Weekend",
        description: "Relaxing weekend in the mountains.",
        startDateTime: DateUtils.stringToDate("2026-12-18T14:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-20T11:00:00"),
        locationName: "Broken Bow",
        location: "8",
        organizer: "4",
        organizerName: "Christine",
        eventTypeStr: "Vacation",
        eventType: "6",
        participants: 8
    },
    {
        id: "9",
        name: "Christmas Dinner",
        description: "Christmas dinner with family and friends.",
        startDateTime: DateUtils.stringToDate("2026-12-25T12:00:00"),
        endDateTime: DateUtils.stringToDate("2026-12-25T19:00:00"),
        locationName: "Alison's House",
        location: "2",
        organizer: "2",
        organizerName: "Alison",
        eventTypeStr: "Dinner",
        eventType: "2",
        participants: 14
    },
    {
        id: "10",
        name: "New Year's Eve Party",
        description: "Celebrate the arrival of 2027.",
        startDateTime: DateUtils.stringToDate("2026-12-31T19:00:00"),
        endDateTime: DateUtils.stringToDate("2027-01-01T02:00:00"),
        locationName: "Christine's House",
        location: "9",
        organizer: "4",
        organizerName: "Christine",
        eventTypeStr: "Social Gathering",
        eventType: "4",
        participants: 16
    }
];

export const testEventExpenses: EventExpenseRecord[] = [
    {
        id: "1",
        description: "Campsite reservation",
        amount: 120.00,
        dateTime: DateUtils.stringToDate("2026-11-18T10:00:00"),
        isShared: true,
        userWhoPaid: "2",
        whoPaid: "Alison",
        event_id: "1",
        eventName: "Fall Camping Weekend"
    },
    {
        id: "2",
        description: "Firewood",
        amount: 45.00,
        dateTime: DateUtils.stringToDate("2026-11-20T14:00:00"),
        isShared: true,
        userWhoPaid: "12",
        whoPaid: "James",
        event_id: "1",
        eventName: "Fall Camping Weekend"
    },
    {
        id: "3",
        description: "Groceries and camping supplies",
        amount: 186.75,
        dateTime: DateUtils.stringToDate("2026-11-20T11:30:00"),
        isShared: true,
        userWhoPaid: "3",
        whoPaid: "Shannon",
        event_id: "1",
        eventName: "Fall Camping Weekend"
    },
    {
        id: "4",
        description: "Personal fishing license",
        amount: 25.00,
        dateTime: DateUtils.stringToDate("2026-11-20T09:00:00"),
        isShared: false,
        userWhoPaid: "4",
        whoPaid: "Christine",
        event_id: "1",
        eventName: "Fall Camping Weekend"
    },
    {
        id: "5",
        description: "Birthday cake",
        amount: 42.50,
        dateTime: DateUtils.stringToDate("2026-11-21T10:00:00"),
        isShared: true,
        userWhoPaid: "5",
        whoPaid: "Bobbie",
        event_id: "1",
        eventName: "Fall Camping Weekend"
    },
    {
        id: "6",
        description: "Turkey and ham",
        amount: 85.50,
        dateTime: DateUtils.stringToDate("2026-11-25T10:00:00"),
        isShared: true,
        userWhoPaid: "2",
        whoPaid: "Alison",
        event_id: "2",
        eventName: "Thanksgiving Dinner"
    },
    {
        id: "7",
        description: "Side dishes",
        amount: 64.25,
        dateTime: DateUtils.stringToDate("2026-11-25T14:00:00"),
        isShared: true,
        userWhoPaid: "5",
        whoPaid: "Bobbie",
        event_id: "2",
        eventName: "Thanksgiving Dinner"
    },
    {
        id: "8",
        description: "Desserts",
        amount: 38.75,
        dateTime: DateUtils.stringToDate("2026-11-26T09:00:00"),
        isShared: true,
        userWhoPaid: "7",
        whoPaid: "shayla",
        event_id: "2",
        eventName: "Thanksgiving Dinner"
    },
    {
        id: "9",
        description: "Boat rental",
        amount: 250.00,
        dateTime: DateUtils.stringToDate("2026-11-27T06:00:00"),
        isShared: true,
        userWhoPaid: "12",
        whoPaid: "James",
        event_id: "3",
        eventName: "Lake Texoma Fishing Trip"
    },
    {
        id: "10",
        description: "Bait and tackle",
        amount: 67.50,
        dateTime: DateUtils.stringToDate("2026-11-27T06:30:00"),
        isShared: true,
        userWhoPaid: "8",
        whoPaid: "Matt",
        event_id: "3",
        eventName: "Lake Texoma Fishing Trip"
    },
    {
        id: "11",
        description: "Boat fuel",
        amount: 80.00,
        dateTime: DateUtils.stringToDate("2026-11-29T12:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "3",
        eventName: "Lake Texoma Fishing Trip"
    },
    {
        id: "12",
        description: "Pizza and snacks",
        amount: 75.00,
        dateTime: DateUtils.stringToDate("2026-11-28T17:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "4",
        eventName: "Saturday Game Night"
    },
    {
        id: "13",
        description: "Board games",
        amount: 49.99,
        dateTime: DateUtils.stringToDate("2026-11-25T15:00:00"),
        isShared: false,
        userWhoPaid: "3",
        whoPaid: "Shannon",
        event_id: "4",
        eventName: "Saturday Game Night"
    },
    {
        id: "14",
        description: "Campsite reservation",
        amount: 135.00,
        dateTime: DateUtils.stringToDate("2026-11-24T10:00:00"),
        isShared: true,
        userWhoPaid: "12",
        whoPaid: "James",
        event_id: "5",
        eventName: "Winter Camping Trip"
    },
    {
        id: "15",
        description: "Firewood and charcoal",
        amount: 55.00,
        dateTime: DateUtils.stringToDate("2026-12-04T14:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "5",
        eventName: "Winter Camping Trip"
    },
    {
        id: "16",
        description: "Weekend groceries",
        amount: 150.00,
        dateTime: DateUtils.stringToDate("2026-12-04T10:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "5",
        eventName: "Winter Camping Trip"
    },
    {
        id: "17",
        description: "Parking",
        amount: 10.00,
        dateTime: DateUtils.stringToDate("2026-12-05T10:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "6",
        eventName: "Christmas Shopping"
    },
    {
        id: "18",
        description: "Group lunch",
        amount: 100.00,
        dateTime: DateUtils.stringToDate("2026-12-05T12:00:00"),
        isShared: false,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "6",
        eventName: "Christmas Shopping"
    },
    {
        id: "19",
        description: "Community center rental",
        amount: 300.00,
        dateTime: DateUtils.stringToDate("2026-11-23T10:00:00"),
        isShared: true,
        userWhoPaid: "3",
        whoPaid: "Shannon",
        event_id: "7",
        eventName: "Christmas Party"
    },
    {
        id: "20",
        description: "Christmas decorations",
        amount: 85.00,
        dateTime: DateUtils.stringToDate("2026-12-12T12:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "7",
        eventName: "Christmas Party"
    },
    {
        id: "21",
        description: "Catering",
        amount: 450.00,
        dateTime: DateUtils.stringToDate("2026-12-12T16:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "7",
        eventName: "Christmas Party"
    },
    {
        id: "22",
        description: "Cabin rental",
        amount: 650.00,
        dateTime: DateUtils.stringToDate("2026-11-20T11:00:00"),
        isShared: true,
        userWhoPaid: "4",
        whoPaid: "Christine",
        event_id: "8",
        eventName: "Cabin Weekend"
    },
    {
        id: "23",
        description: "Food and beverages",
        amount: 225.00,
        dateTime: DateUtils.stringToDate("2026-12-18T12:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "8",
        eventName: "Cabin Weekend"
    },
    {
        id: "24",
        description: "Christmas dinner groceries",
        amount: 175.00,
        dateTime: DateUtils.stringToDate("2026-12-24T10:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "9",
        eventName: "Christmas Dinner"
    },
    {
        id: "25",
        description: "Party decorations",
        amount: 65.00,
        dateTime: DateUtils.stringToDate("2026-12-31T12:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "10",
        eventName: "New Year's Eve Party"
    },
    {
        id: "26",
        description: "Party food and refreshments",
        amount: 240.00,
        dateTime: DateUtils.stringToDate("2026-12-31T16:00:00"),
        isShared: true,
        userWhoPaid: null,
        whoPaid: null,
        event_id: "10",
        eventName: "New Year's Eve Party"
    }
];
export const testParticipants: ParticipantRecord[] = [
    // Fall Camping Weekend
    {
        id: "1",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Event organizer."
    },
    {
        id: "2",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: "Bringing firewood."
    },
    {
        id: "3",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: "Bringing camping supplies."
    },
    {
        id: "4",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Bringing fishing equipment."
    },
    {
        id: "5",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: "Bringing birthday cake."
    },
    {
        id: "6",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: true,
        note: ""
    },
    {
        id: "7",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: "Arriving Saturday morning."
    },
    {
        id: "8",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: true,
        note: "Bringing a portable grill."
    },
    {
        id: "9",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: false,
        note: "Unable to attend."
    },
    {
        id: "10",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        inviteeName: "Curtis",
        invitee: "10",
        isConfirmed: false,
        note: "Working this weekend."
    },

    // Thanksgiving Dinner
    {
        id: "11",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Hosting dinner."
    },
    {
        id: "12",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: "Bringing drinks."
    },
    {
        id: "13",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: ""
    },
    {
        id: "14",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: ""
    },
    {
        id: "15",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: "Bringing side dishes."
    },
    {
        id: "16",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: "Bringing desserts."
    },

    // Lake Texoma Fishing Trip
    {
        id: "17",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: "Reserved the boat."
    },
    {
        id: "18",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Bringing fishing rods."
    },
    {
        id: "19",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: true,
        note: ""
    },
    {
        id: "20",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: true,
        note: "Purchased bait and tackle."
    },
    {
        id: "21",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        inviteeName: "Curtis",
        invitee: "10",
        isConfirmed: true,
        note: "Bringing a cooler."
    },

    // Saturday Game Night
    {
        id: "22",
        eventStr: "Saturday Game Night",
        event_id: "4",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: "Hosting game night."
    },
    {
        id: "23",
        eventStr: "Saturday Game Night",
        event_id: "4",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Bringing snacks."
    },
    {
        id: "24",
        eventStr: "Saturday Game Night",
        event_id: "4",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: ""
    },
    {
        id: "25",
        eventStr: "Saturday Game Night",
        event_id: "4",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: false,
        note: "May arrive late."
    },
    {
        id: "26",
        eventStr: "Saturday Game Night",
        event_id: "4",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: false,
        note: ""
    },

    // Winter Camping Trip
    {
        id: "27",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: "Event organizer."
    },
    {
        id: "28",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Planning meals."
    },
    {
        id: "29",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Bringing camping equipment."
    },
    {
        id: "30",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: true,
        note: ""
    },
    {
        id: "31",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: true,
        note: "Bringing firewood."
    },
    {
        id: "32",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Curtis",
        invitee: "10",
        isConfirmed: true,
        note: ""
    },
    {
        id: "33",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: false,
        note: "Depends on the weather."
    },

    // Christmas Shopping
    {
        id: "34",
        eventStr: "Christmas Shopping",
        event_id: "6",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Organizing transportation."
    },
    {
        id: "35",
        eventStr: "Christmas Shopping",
        event_id: "6",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: ""
    },
    {
        id: "36",
        eventStr: "Christmas Shopping",
        event_id: "6",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: ""
    },
    {
        id: "37",
        eventStr: "Christmas Shopping",
        event_id: "6",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: true,
        note: "Meeting at the mall."
    },

    // Christmas Party
    {
        id: "38",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: "Event organizer."
    },
    {
        id: "39",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Helping with decorations."
    },
    {
        id: "40",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: ""
    },
    {
        id: "41",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Providing music."
    },
    {
        id: "42",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: "Helping with food."
    },
    {
        id: "43",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: false,
        note: ""
    },
    {
        id: "44",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: "Organizing gift exchange."
    },
    {
        id: "45",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: false,
        note: "Waiting on work schedule."
    },
    {
        id: "46",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: true,
        note: ""
    },
    {
        id: "47",
        eventStr: "Christmas Party",
        event_id: "7",
        inviteeName: "Curtis",
        invitee: "10",
        isConfirmed: false,
        note: ""
    },

    // Cabin Weekend
    {
        id: "48",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Reserved the cabin."
    },
    {
        id: "49",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Planning meals."
    },
    {
        id: "50",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: ""
    },
    {
        id: "51",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: ""
    },
    {
        id: "52",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: ""
    },
    {
        id: "53",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: true,
        note: "Bringing board games."
    },
    {
        id: "54",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: ""
    },
    {
        id: "55",
        eventStr: "Cabin Weekend",
        event_id: "8",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: true,
        note: ""
    },

    // Christmas Dinner
    {
        id: "56",
        eventStr: "Christmas Dinner",
        event_id: "9",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Hosting dinner."
    },
    {
        id: "57",
        eventStr: "Christmas Dinner",
        event_id: "9",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: ""
    },
    {
        id: "58",
        eventStr: "Christmas Dinner",
        event_id: "9",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: "Bringing dessert."
    },
    {
        id: "59",
        eventStr: "Christmas Dinner",
        event_id: "9",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: false,
        note: ""
    },
    {
        id: "60",
        eventStr: "Christmas Dinner",
        event_id: "9",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: false,
        note: "Confirming family plans."
    },

    // New Year's Eve Party
    {
        id: "61",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Christine",
        invitee: "4",
        isConfirmed: true,
        note: "Hosting the party."
    },
    {
        id: "62",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Alison",
        invitee: "2",
        isConfirmed: true,
        note: "Helping with decorations."
    },
    {
        id: "63",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "James",
        invitee: "12",
        isConfirmed: true,
        note: ""
    },
    {
        id: "64",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Shannon",
        invitee: "3",
        isConfirmed: true,
        note: ""
    },
    {
        id: "65",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Bobbie",
        invitee: "5",
        isConfirmed: true,
        note: "Bringing appetizers."
    },
    {
        id: "66",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Angelia",
        invitee: "6",
        isConfirmed: false,
        note: ""
    },
    {
        id: "67",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "shayla",
        invitee: "7",
        isConfirmed: true,
        note: ""
    },
    {
        id: "68",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Matt",
        invitee: "8",
        isConfirmed: false,
        note: "May have other plans."
    },
    {
        id: "69",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Teb",
        invitee: "9",
        isConfirmed: false,
        note: ""
    },
    {
        id: "70",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        inviteeName: "Curtis",
        invitee: "10",
        isConfirmed: false,
        note: "Out of town."
    }
];

export const testLocations: LocationRecord[] = [
    {
        id: "1",
        locationName: "Lake Thunderbird State Park",
        locationAddress: "13101 Alameda Drive, Norman, OK",
        eventStr: "Fall Camping Weekend",
        event_id: "1",
        longitude: -97.2258,
        latitude: 35.2335,
        description: "Weekend camping near Lake Thunderbird.",
        note: "Meet at the campground entrance."
    },
    {
        id: "2",
        locationName: "Alison's House",
        locationAddress: "South Pickard Avenue, Norman, OK",
        eventStr: "Thanksgiving Dinner",
        event_id: "2",
        longitude: -97.4512,
        latitude: 35.2054,
        description: "Private residence near the OU campus.",
        note: "Street parking available."
    },
    {
        id: "3",
        locationName: "Lake Thunderbird - Little River Marina",
        locationAddress: "Lake Thunderbird State Park, Norman, OK",
        eventStr: "Lake Texoma Fishing Trip",
        event_id: "3",
        longitude: -97.2408,
        latitude: 35.2297,
        description: "Fishing and boating at Lake Thunderbird.",
        note: "Meet near the boat ramp."
    },
    {
        id: "4",
        locationName: "Shannon's House",
        locationAddress: "South Flood Avenue, Norman, OK",
        eventStr: "Saturday Game Night",
        event_id: "4",
        longitude: -97.4492,
        latitude: 35.2118,
        description: "Private residence near downtown Norman.",
        note: "Bring your favorite board game."
    },
    {
        id: "5",
        locationName: "Lake Thunderbird - Clear Bay Area",
        locationAddress: "Clear Bay Avenue, Norman, OK",
        eventStr: "Winter Camping Trip",
        event_id: "5",
        longitude: -97.2518,
        latitude: 35.2065,
        description: "Winter camping near the southern shore of the lake.",
        note: "Bring cold-weather camping equipment."
    },
    {
        id: "6",
        locationName: "Sooner Mall",
        locationAddress: "3301 West Main Street, Norman, OK",
        eventStr: "Christmas Shopping",
        event_id: "6",
        longitude: -97.4915,
        latitude: 35.2188,
        description: "Christmas shopping and group lunch.",
        note: "Meet at the main mall entrance."
    },
    {
        id: "7",
        locationName: "Oklahoma Memorial Union",
        locationAddress: "900 Asp Avenue, Norman, OK",
        eventStr: "Christmas Party",
        event_id: "7",
        longitude: -97.4447,
        latitude: 35.2093,
        description: "Christmas party on the University of Oklahoma campus.",
        note: "Use the Union parking garage."
    },
    {
        id: "8",
        locationName: "Lake Thunderbird Cabin",
        locationAddress: "East Alameda Drive, Norman, OK",
        eventStr: "Cabin Weekend",
        event_id: "8",
        longitude: -97.2635,
        latitude: 35.2265,
        description: "Private vacation cabin near Lake Thunderbird.",
        note: "Cabin access information will be provided."
    },
    {
        id: "9",
        locationName: "Alison's House",
        locationAddress: "South Pickard Avenue, Norman, OK",
        eventStr: "Christmas Dinner",
        event_id: "9",
        longitude: -97.4512,
        latitude: 35.2054,
        description: "Christmas dinner at Alison's residence.",
        note: "Bring a side dish or dessert."
    },
    {
        id: "10",
        locationName: "Christine's House",
        locationAddress: "East Lindsey Street, Norman, OK",
        eventStr: "New Year's Eve Party",
        event_id: "10",
        longitude: -97.4215,
        latitude: 35.2038,
        description: "Private New Year's Eve celebration near OU.",
        note: "Arrange transportation home before the party."
    }
];

export const testToDos: ToDoRecord[] = [
    // Fall Camping Weekend
    {
        id: "1",
        task: "Reserve campsites",
        description: "Reserve campsites for the group.",
        dueDate: DateUtils.stringToDate("2026-11-10"),
        isDone: true,
        event_id: "1",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "2",
        task: "Prepare camping equipment",
        description: "Check tents, sleeping bags, and lanterns.",
        dueDate: DateUtils.stringToDate("2026-11-19"),
        isDone: true,
        event_id: "1",
        user_id: "12",
        user_name: "James"
    },
    {
        id: "3",
        task: "Purchase firewood",
        description: "Purchase enough firewood for the weekend.",
        dueDate: DateUtils.stringToDate("2026-11-20"),
        isDone: false,
        event_id: "1",
        user_id: null,
        user_name: null
    },

    // Thanksgiving Dinner
    {
        id: "4",
        task: "Purchase turkey",
        description: "Purchase turkey and ham for dinner.",
        dueDate: DateUtils.stringToDate("2026-11-23"),
        isDone: true,
        event_id: "2",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "5",
        task: "Prepare side dishes",
        description: "Prepare potatoes, stuffing, and vegetables.",
        dueDate: DateUtils.stringToDate("2026-11-25"),
        isDone: true,
        event_id: "2",
        user_id: "5",
        user_name: "Bobbie"
    },
    {
        id: "6",
        task: "Bring desserts",
        description: "Prepare pumpkin and pecan pies.",
        dueDate: DateUtils.stringToDate("2026-11-26"),
        isDone: false,
        event_id: "2",
        user_id: "7",
        user_name: "shayla"
    },

    // Lake Texoma Fishing Trip
    {
        id: "7",
        task: "Reserve fishing boat",
        description: "Arrange boat rental for the weekend.",
        dueDate: DateUtils.stringToDate("2026-11-20"),
        isDone: true,
        event_id: "3",
        user_id: "12",
        user_name: "James"
    },
    {
        id: "8",
        task: "Purchase bait",
        description: "Purchase bait and replacement fishing tackle.",
        dueDate: DateUtils.stringToDate("2026-11-26"),
        isDone: false,
        event_id: "3",
        user_id: "8",
        user_name: "Matt"
    },
    {
        id: "9",
        task: "Pack refreshments",
        description: "Bring coolers, ice, drinks, and snacks.",
        dueDate: DateUtils.stringToDate("2026-11-27"),
        isDone: false,
        event_id: "3",
        user_id: "10",
        user_name: "Curtis"
    },

    // Saturday Game Night
    {
        id: "10",
        task: "Select board games",
        description: "Select games suitable for the group.",
        dueDate: undefined,
        isDone: true,
        event_id: "4",
        user_id: "3",
        user_name: "Shannon"
    },
    {
        id: "11",
        task: "Order pizza",
        description: "Order pizza for all confirmed participants.",
        dueDate: DateUtils.stringToDate("2026-11-28"),
        isDone: false,
        event_id: "4",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "12",
        task: "Bring refreshments",
        description: "Purchase drinks and snacks.",
        dueDate: undefined,
        isDone: false,
        event_id: "4",
        user_id: null,
        user_name: null
    },

    // Winter Camping Trip
    {
        id: "13",
        task: "Reserve campsites",
        description: "Confirm campsite reservations.",
        dueDate: DateUtils.stringToDate("2026-11-24"),
        isDone: true,
        event_id: "5",
        user_id: "12",
        user_name: "James"
    },
    {
        id: "14",
        task: "Check winter equipment",
        description: "Inspect cold-weather sleeping bags and tents.",
        dueDate: DateUtils.stringToDate("2026-12-02"),
        isDone: false,
        event_id: "5",
        user_id: "4",
        user_name: "Christine"
    },
    {
        id: "15",
        task: "Purchase groceries",
        description: "Purchase food for the weekend meals.",
        dueDate: DateUtils.stringToDate("2026-12-03"),
        isDone: false,
        event_id: "5",
        user_id: null,
        user_name: null
    },

    // Christmas Shopping
    {
        id: "16",
        task: "Prepare shopping list",
        description: "Compile a list of stores and gifts.",
        dueDate: DateUtils.stringToDate("2026-12-03"),
        isDone: true,
        event_id: "6",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "17",
        task: "Arrange transportation",
        description: "Coordinate transportation to the shopping center.",
        dueDate: DateUtils.stringToDate("2026-12-04"),
        isDone: false,
        event_id: "6",
        user_id: "5",
        user_name: "Bobbie"
    },
    {
        id: "18",
        task: "Select lunch location",
        description: "Choose a restaurant for the group.",
        dueDate: undefined,
        isDone: false,
        event_id: "6",
        user_id: "7",
        user_name: "shayla"
    },

    // Christmas Party
    {
        id: "19",
        task: "Reserve party venue",
        description: "Confirm the community center reservation.",
        dueDate: DateUtils.stringToDate("2026-11-23"),
        isDone: true,
        event_id: "7",
        user_id: "3",
        user_name: "Shannon"
    },
    {
        id: "20",
        task: "Purchase decorations",
        description: "Purchase Christmas decorations and table supplies.",
        dueDate: DateUtils.stringToDate("2026-12-10"),
        isDone: false,
        event_id: "7",
        user_id: "5",
        user_name: "Bobbie"
    },
    {
        id: "21",
        task: "Arrange catering",
        description: "Confirm menu and catering arrangements.",
        dueDate: DateUtils.stringToDate("2026-12-05"),
        isDone: false,
        event_id: "7",
        user_id: null,
        user_name: null
    },

    // Cabin Weekend
    {
        id: "22",
        task: "Reserve cabin",
        description: "Confirm cabin reservation and check-in instructions.",
        dueDate: DateUtils.stringToDate("2026-11-20"),
        isDone: true,
        event_id: "8",
        user_id: "4",
        user_name: "Christine"
    },
    {
        id: "23",
        task: "Plan weekend meals",
        description: "Prepare a meal plan and grocery list.",
        dueDate: DateUtils.stringToDate("2026-12-15"),
        isDone: false,
        event_id: "8",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "24",
        task: "Arrange transportation",
        description: "Coordinate vehicles and departure times.",
        dueDate: DateUtils.stringToDate("2026-12-17"),
        isDone: false,
        event_id: "8",
        user_id: "6",
        user_name: "Angelia"
    },

    // Christmas Dinner
    {
        id: "25",
        task: "Plan dinner menu",
        description: "Finalize the Christmas dinner menu.",
        dueDate: DateUtils.stringToDate("2026-12-20"),
        isDone: true,
        event_id: "9",
        user_id: "2",
        user_name: "Alison"
    },
    {
        id: "26",
        task: "Purchase groceries",
        description: "Purchase ingredients for Christmas dinner.",
        dueDate: DateUtils.stringToDate("2026-12-23"),
        isDone: false,
        event_id: "9",
        user_id: "5",
        user_name: "Bobbie"
    },
    {
        id: "27",
        task: "Prepare desserts",
        description: "Prepare desserts for the dinner.",
        dueDate: DateUtils.stringToDate("2026-12-24"),
        isDone: false,
        event_id: "9",
        user_id: null,
        user_name: null
    },

    // New Year's Eve Party
    {
        id: "28",
        task: "Prepare party invitations",
        description: "Send invitations to all participants.",
        dueDate: DateUtils.stringToDate("2026-12-20"),
        isDone: true,
        event_id: "10",
        user_id: "4",
        user_name: "Christine"
    },
    {
        id: "29",
        task: "Purchase party supplies",
        description: "Purchase decorations and party favors.",
        dueDate: DateUtils.stringToDate("2026-12-29"),
        isDone: false,
        event_id: "10",
        user_id: "3",
        user_name: "Shannon"
    },
    {
        id: "30",
        task: "Prepare refreshments",
        description: "Arrange food and refreshments for the party.",
        dueDate: undefined,
        isDone: false,
        event_id: "10",
        user_id: null,
        user_name: null
    }
];