/**
 * File: testData.ts
 * Project: BonFirio
 * Description: Static Firebase test records; events begin December 12, 2026.
 * IDs use a simulated creation date of December 6, 2026.
 */

import {
    UserRecord,
    EventRecord,
    EventChoreRecord,
    EventExpenseRecord,
    InvitationRecord,
    ToDoRecord,
    EventTypeRecord
} from "../model/dbSchema";

import DateUtils from "@/components/lib/DateUtils";

export const testUsers: UserRecord[] =
[
    {
        user_id: "john_test0001",
        auth_id: null,
        first_name: "John",
        last_name: "Test",
        nickname: "John The Creator",
        email: "john@example.com",
        phone: "405-555-0101",
        avatarImage: ""
    },
    {
        user_id: "alison_test0001",
        auth_id: null,
        first_name: "Alison",
        last_name: "Test",
        nickname: "Alison",
        email: "alison@example.com",
        phone: "405-555-0101",
        avatarImage: ""
    },
    {
        user_id: "shannon_test0001",
        auth_id: null,
        first_name: "Shannon",
        last_name: "Test",
        nickname: "Shannon",
        email: "shannon@example.com",
        phone: "405-555-0103",
        avatarImage: ""
    },
    {
        user_id: "christine_test0001",
        auth_id: null,
        first_name: "Christine",
        last_name: "Test",
        nickname: "Christine",
        email: "christine@example.com",
        phone: "405-555-0104",
        avatarImage: ""
    },
    {
        user_id: "bobbie_test0001",
        auth_id: null,
        first_name: "Bobbie",
        last_name: "Test",
        nickname: "Bobbie",
        email: "coachB@example.com",
        phone: "405-555-0105",
        avatarImage: ""
    },
    {
        user_id: "angelia_test0001",
        auth_id: null,
        first_name: "Angelia",
        last_name: "Test",
        nickname: "Angelia",
        email: "ang@example.com",
        phone: "405-555-0106",
        avatarImage: ""
    },
    {
        user_id: "shayla_test0001",
        auth_id: null,
        first_name: "Shayla",
        last_name: "Test",
        nickname: "shayla",
        email: "shayla@example.com",
        phone: "405-555-0107",
        avatarImage: ""
    },
    {
        user_id: "matt_test0001",
        auth_id: null,
        first_name: "Matt",
        last_name: "Test",
        nickname: "Matt",
        email: "matt@example.com",
        phone: "405-555-0108",
        avatarImage: ""
    },
    {
        user_id: "teb_test0001",
        auth_id: null,
        first_name: "Teb",
        last_name: "Test",
        nickname: "Teb",
        email: "Teb@example.com",
        phone: "405-555-0109",
        avatarImage: ""
    },
    {
        user_id: "curtis_test0001",
        auth_id: null,
        first_name: "Curtis",
        last_name: "Test",
        nickname: "Curtis",
        email: "Curtis@example.com",
        phone: "405-555-0110",
        avatarImage: ""
    },
    {
        user_id: "jessica_test0001",
        auth_id: null,
        first_name: "Jessica",
        last_name: "Test",
        nickname: "Jessica",
        email: "Jessica@example.com",
        phone: "405-555-0109",
        avatarImage: ""
    },
    {
        user_id: "james_test0001",
        auth_id: null,
        first_name: "James",
        last_name: "Test",
        nickname: "James",
        email: "james@example.com",
        phone: "405-555-0110",
        avatarImage: ""
    }
];

export const testEvents: EventRecord[] =
[
    {
        event_id: "evt.alison_test0001.261206.001",
        organizer_id: "alison_test0001",
        title: "Fall Camping Weekend",
        description: "Shannon's birthday camping trip.",
        start_date: DateUtils.stringToDate("2026-12-12T14:00:00"),
        end_date: DateUtils.stringToDate("2026-12-14T12:00:00"),
        location_name: "Lake Thunderbird State Park",
        address: "13101 Alameda Drive, Norman, OK",
        latitude: 35.2335,
        longitude: -97.2258,
        event_type: "1",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.alison_test0001.261206.002",
        organizer_id: "alison_test0001",
        title: "Holiday Dinner",
        description: "Holiday dinner with friends and family.",
        start_date: DateUtils.stringToDate("2026-12-15T12:00:00"),
        end_date: DateUtils.stringToDate("2026-12-15T18:00:00"),
        location_name: "Alison's House",
        address: "South Pickard Avenue, Norman, OK",
        latitude: 35.2054,
        longitude: -97.4512,
        event_type: "2",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.james_test0001.261206.001",
        organizer_id: "james_test0001",
        title: "Lake Thunderbird Fishing Trip",
        description: "Weekend fishing and relaxation.",
        start_date: DateUtils.stringToDate("2026-12-16T06:00:00"),
        end_date: DateUtils.stringToDate("2026-12-18T15:00:00"),
        location_name: "Lake Thunderbird - Little River Marina",
        address: "Lake Thunderbird State Park, Norman, OK",
        latitude: 35.2297,
        longitude: -97.2408,
        event_type: "3",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.shannon_test0001.261206.001",
        organizer_id: "shannon_test0001",
        title: "Saturday Game Night",
        description: "Board games, snacks, and refreshments.",
        start_date: DateUtils.stringToDate("2026-12-19T18:00:00"),
        end_date: DateUtils.stringToDate("2026-12-19T23:00:00"),
        location_name: "Shannon's House",
        address: "South Flood Avenue, Norman, OK",
        latitude: 35.2118,
        longitude: -97.4492,
        event_type: "4",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.james_test0001.261206.002",
        organizer_id: "james_test0001",
        title: "Winter Camping Trip",
        description: "Camping, campfires, and outdoor cooking.",
        start_date: DateUtils.stringToDate("2026-12-18T15:00:00"),
        end_date: DateUtils.stringToDate("2026-12-20T12:00:00"),
        location_name: "Lake Thunderbird - Clear Bay Area",
        address: "Clear Bay Avenue, Norman, OK",
        latitude: 35.2065,
        longitude: -97.2518,
        event_type: "1",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.alison_test0001.261206.003",
        organizer_id: "alison_test0001",
        title: "Christmas Shopping",
        description: "Group shopping trip and lunch.",
        start_date: DateUtils.stringToDate("2026-12-20T10:00:00"),
        end_date: DateUtils.stringToDate("2026-12-20T16:00:00"),
        location_name: "Sooner Mall",
        address: "3301 West Main Street, Norman, OK",
        latitude: 35.2188,
        longitude: -97.4915,
        event_type: "5",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.shannon_test0001.261206.002",
        organizer_id: "shannon_test0001",
        title: "Christmas Party",
        description: "Annual Christmas party and gift exchange.",
        start_date: DateUtils.stringToDate("2026-12-22T17:00:00"),
        end_date: DateUtils.stringToDate("2026-12-22T23:00:00"),
        location_name: "Oklahoma Memorial Union",
        address: "900 Asp Avenue, Norman, OK",
        latitude: 35.2093,
        longitude: -97.4447,
        event_type: "4",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.christine_test0001.261206.001",
        organizer_id: "christine_test0001",
        title: "Cabin Weekend",
        description: "Relaxing weekend in the mountains.",
        start_date: DateUtils.stringToDate("2026-12-26T14:00:00"),
        end_date: DateUtils.stringToDate("2026-12-28T11:00:00"),
        location_name: "Lake Thunderbird Cabin",
        address: "East Alameda Drive, Norman, OK",
        latitude: 35.2265,
        longitude: -97.2635,
        event_type: "6",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.alison_test0001.261206.004",
        organizer_id: "alison_test0001",
        title: "Christmas Dinner",
        description: "Christmas dinner with family and friends.",
        start_date: DateUtils.stringToDate("2026-12-25T12:00:00"),
        end_date: DateUtils.stringToDate("2026-12-25T19:00:00"),
        location_name: "Alison's House",
        address: "South Pickard Avenue, Norman, OK",
        latitude: 35.2054,
        longitude: -97.4512,
        event_type: "2",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        event_id: "evt.christine_test0001.261206.002",
        organizer_id: "christine_test0001",
        title: "New Year's Eve Party",
        description: "Celebrate the arrival of 2027.",
        start_date: DateUtils.stringToDate("2026-12-31T19:00:00"),
        end_date: DateUtils.stringToDate("2027-01-01T02:00:00"),
        location_name: "Christine's House",
        address: "East Lindsey Street, Norman, OK",
        latitude: 35.2038,
        longitude: -97.4215,
        event_type: "4",
        created_at: DateUtils.stringToDate("2026-12-06T09:00:00")
    }
];

export const testChores: EventChoreRecord[] =
[
    {
        id: "chr.alison_test0001.261206.001",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "james_test0001",
        title: "Set up campsite",
        description: "Set up tents, chairs, and cooking equipment.",
        due_date: DateUtils.stringToDate("2026-12-12T16:00:00"),
        isDone: true
    },
    {
        id: "chr.alison_test0001.261206.002",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "alison_test0001",
        title: "Cook Saturday breakfast",
        description: "Prepare breakfast and coffee for the group.",
        due_date: DateUtils.stringToDate("2026-12-13T09:00:00"),
        isDone: true
    },
    {
        id: "chr.alison_test0001.261206.003",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Clean up campsite",
        description: "Pack equipment, collect trash, and inspect campsite.",
        due_date: DateUtils.stringToDate("2026-12-14T12:00:00"),
        isDone: true
    },
    {
        id: "chr.alison_test0001.261206.004",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "shayla_test0001",
        title: "Set dinner table",
        description: "Arrange plates, silverware, and serving dishes.",
        due_date: DateUtils.stringToDate("2026-12-15T13:00:00"),
        isDone: true
    },
    {
        id: "chr.alison_test0001.261206.005",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "alison_test0001",
        title: "Serve dinner",
        description: "Carve turkey and serve the prepared dishes.",
        due_date: DateUtils.stringToDate("2026-12-15T15:00:00"),
        isDone: true
    },
    {
        id: "chr.alison_test0001.261206.006",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "bobbie_test0001",
        title: "Clean kitchen",
        description: "Wash dishes, store leftovers, and clean counters.",
        due_date: DateUtils.stringToDate("2026-12-15T19:00:00"),
        isDone: true
    },
    {
        id: "chr.james_test0001.261206.001",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "james_test0001",
        title: "Load fishing boat",
        description: "Load fishing equipment, coolers, and safety equipment.",
        due_date: DateUtils.stringToDate("2026-12-16T07:00:00"),
        isDone: true
    },
    {
        id: "chr.james_test0001.261206.002",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "matt_test0001",
        title: "Clean fish",
        description: "Clean and prepare the day's catch.",
        due_date: DateUtils.stringToDate("2026-12-17T17:00:00"),
        isDone: false
    },
    {
        id: "chr.james_test0001.261206.003",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Return rental boat",
        description: "Unload equipment, refuel, and return the boat.",
        due_date: DateUtils.stringToDate("2026-12-18T15:00:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.001",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shannon_test0001",
        title: "Set up game tables",
        description: "Arrange tables, chairs, and board games.",
        due_date: DateUtils.stringToDate("2026-12-19T18:30:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.002",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "alison_test0001",
        title: "Serve refreshments",
        description: "Distribute pizza, snacks, and drinks.",
        due_date: DateUtils.stringToDate("2026-12-19T19:30:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.003",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: null,
        title: "Clean game area",
        description: "Put away games, fold tables, and collect trash.",
        due_date: DateUtils.stringToDate("2026-12-19T23:30:00"),
        isDone: false
    },
    {
        id: "chr.james_test0001.261206.004",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        title: "Set up winter campsite",
        description: "Pitch tents and arrange cold-weather equipment.",
        due_date: DateUtils.stringToDate("2026-12-18T17:00:00"),
        isDone: false
    },
    {
        id: "chr.james_test0001.261206.005",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "christine_test0001",
        title: "Cook Saturday dinner",
        description: "Prepare the evening meal for the campers.",
        due_date: DateUtils.stringToDate("2026-12-19T19:00:00"),
        isDone: false
    },
    {
        id: "chr.james_test0001.261206.006",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: null,
        title: "Break down campsite",
        description: "Pack tents, extinguish campfire, and remove trash.",
        due_date: DateUtils.stringToDate("2026-12-20T12:00:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.007",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "alison_test0001",
        title: "Coordinate shopping groups",
        description: "Organize groups and establish meeting locations.",
        due_date: DateUtils.stringToDate("2026-12-20T10:30:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.008",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "bobbie_test0001",
        title: "Collect shopping bags",
        description: "Collect purchases and load them into vehicles.",
        due_date: DateUtils.stringToDate("2026-12-20T16:00:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.009",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "shayla_test0001",
        title: "Distribute purchases",
        description: "Sort and distribute purchases to their owners.",
        due_date: DateUtils.stringToDate("2026-12-20T17:00:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.004",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        title: "Decorate party venue",
        description: "Arrange decorations, tables, and Christmas lights.",
        due_date: DateUtils.stringToDate("2026-12-22T18:00:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.005",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "bobbie_test0001",
        title: "Manage gift exchange",
        description: "Organize gifts and coordinate the gift exchange.",
        due_date: DateUtils.stringToDate("2026-12-22T21:00:00"),
        isDone: false
    },
    {
        id: "chr.shannon_test0001.261206.006",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: null,
        title: "Clean party venue",
        description: "Remove decorations, collect trash, and clean tables.",
        due_date: DateUtils.stringToDate("2026-12-23T00:00:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.001",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Unload vehicles",
        description: "Move luggage, groceries, and equipment into the cabin.",
        due_date: DateUtils.stringToDate("2026-12-26T15:00:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.002",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "alison_test0001",
        title: "Prepare Saturday dinner",
        description: "Cook dinner and set the dining table.",
        due_date: DateUtils.stringToDate("2026-12-27T19:00:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.003",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "angelia_test0001",
        title: "Clean cabin",
        description: "Wash dishes, remove trash, and complete checkout.",
        due_date: DateUtils.stringToDate("2026-12-28T11:00:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.010",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "shannon_test0001",
        title: "Prepare dining area",
        description: "Set the table and arrange serving dishes.",
        due_date: DateUtils.stringToDate("2026-12-25T13:00:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.011",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "alison_test0001",
        title: "Serve Christmas dinner",
        description: "Serve the main meal and refreshments.",
        due_date: DateUtils.stringToDate("2026-12-25T15:00:00"),
        isDone: false
    },
    {
        id: "chr.alison_test0001.261206.012",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "bobbie_test0001",
        title: "Store leftovers",
        description: "Package leftovers and clean the kitchen.",
        due_date: DateUtils.stringToDate("2026-12-25T20:00:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.004",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "christine_test0001",
        title: "Set up refreshments",
        description: "Arrange food, drinks, and serving stations.",
        due_date: DateUtils.stringToDate("2026-12-31T20:00:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.005",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "shannon_test0001",
        title: "Coordinate midnight countdown",
        description: "Distribute party favors and organize the countdown.",
        due_date: DateUtils.stringToDate("2027-01-01T00:15:00"),
        isDone: false
    },
    {
        id: "chr.christine_test0001.261206.006",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: null,
        title: "Clean up after party",
        description: "Remove decorations, wash dishes, and collect trash.",
        due_date: DateUtils.stringToDate("2027-01-01T12:00:00"),
        isDone: false
    }
];

export const testEventExpenses: EventExpenseRecord[] =
[
    {
        id: "exp.alison_test0001.261206.001",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "alison_test0001",
        title: "Campsite reservation",
        description: null,
        amount: 120.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-10T10:00:00")
    },
    {
        id: "exp.alison_test0001.261206.002",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "james_test0001",
        title: "Firewood",
        description: null,
        amount: 45.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-12T14:00:00")
    },
    {
        id: "exp.alison_test0001.261206.003",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "shannon_test0001",
        title: "Groceries and camping supplies",
        description: null,
        amount: 186.75,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-12T11:30:00")
    },
    {
        id: "exp.alison_test0001.261206.004",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Personal fishing license",
        description: null,
        amount: 25.0,
        split_type: 1,
        expense_date: DateUtils.stringToDate("2026-12-12T09:00:00")
    },
    {
        id: "exp.alison_test0001.261206.005",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "bobbie_test0001",
        title: "Birthday cake",
        description: null,
        amount: 42.5,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-13T10:00:00")
    },
    {
        id: "exp.alison_test0001.261206.006",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "alison_test0001",
        title: "Turkey and ham",
        description: null,
        amount: 85.5,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-14T10:00:00")
    },
    {
        id: "exp.alison_test0001.261206.007",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "bobbie_test0001",
        title: "Side dishes",
        description: null,
        amount: 64.25,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-14T14:00:00")
    },
    {
        id: "exp.alison_test0001.261206.008",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "shayla_test0001",
        title: "Desserts",
        description: null,
        amount: 38.75,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-15T09:00:00")
    },
    {
        id: "exp.james_test0001.261206.001",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "james_test0001",
        title: "Boat rental",
        description: null,
        amount: 250.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-16T06:00:00")
    },
    {
        id: "exp.james_test0001.261206.002",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "matt_test0001",
        title: "Bait and tackle",
        description: null,
        amount: 67.5,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-16T06:30:00")
    },
    {
        id: "exp.james_test0001.261206.003",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "james_test0001",
        title: "Boat fuel",
        description: null,
        amount: 80.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-18T12:00:00")
    },
    {
        id: "exp.shannon_test0001.261206.001",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shannon_test0001",
        title: "Pizza and snacks",
        description: null,
        amount: 75.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-19T17:00:00")
    },
    {
        id: "exp.shannon_test0001.261206.002",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shannon_test0001",
        title: "Board games",
        description: null,
        amount: 49.99,
        split_type: 1,
        expense_date: DateUtils.stringToDate("2026-12-16T15:00:00")
    },
    {
        id: "exp.james_test0001.261206.004",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        title: "Campsite reservation",
        description: null,
        amount: 135.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-08T10:00:00")
    },
    {
        id: "exp.james_test0001.261206.005",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        title: "Firewood and charcoal",
        description: null,
        amount: 55.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-18T14:00:00")
    },
    {
        id: "exp.james_test0001.261206.006",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        title: "Weekend groceries",
        description: null,
        amount: 150.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-18T10:00:00")
    },
    {
        id: "exp.alison_test0001.261206.009",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "alison_test0001",
        title: "Parking",
        description: null,
        amount: 10.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-20T10:00:00")
    },
    {
        id: "exp.alison_test0001.261206.010",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "alison_test0001",
        title: "Group lunch",
        description: null,
        amount: 100.0,
        split_type: 1,
        expense_date: DateUtils.stringToDate("2026-12-20T12:00:00")
    },
    {
        id: "exp.shannon_test0001.261206.003",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        title: "Community center rental",
        description: null,
        amount: 300.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-03T10:00:00")
    },
    {
        id: "exp.shannon_test0001.261206.004",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        title: "Christmas decorations",
        description: null,
        amount: 85.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-22T12:00:00")
    },
    {
        id: "exp.shannon_test0001.261206.005",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        title: "Catering",
        description: null,
        amount: 450.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-22T16:00:00")
    },
    {
        id: "exp.christine_test0001.261206.001",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Cabin rental",
        description: null,
        amount: 650.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-11-28T11:00:00")
    },
    {
        id: "exp.christine_test0001.261206.002",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "christine_test0001",
        title: "Food and beverages",
        description: null,
        amount: 225.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-26T12:00:00")
    },
    {
        id: "exp.alison_test0001.261206.011",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "alison_test0001",
        title: "Christmas dinner groceries",
        description: null,
        amount: 175.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-24T10:00:00")
    },
    {
        id: "exp.christine_test0001.261206.003",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "christine_test0001",
        title: "Party decorations",
        description: null,
        amount: 65.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-31T12:00:00")
    },
    {
        id: "exp.christine_test0001.261206.004",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "christine_test0001",
        title: "Party food and refreshments",
        description: null,
        amount: 240.0,
        split_type: 2,
        expense_date: DateUtils.stringToDate("2026-12-31T16:00:00")
    }
];

export const testInvitations: InvitationRecord[] =
[
    {
        id: "inv.alison_test0001.261206.001",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "alison_test0001",
        invited_by: "alison_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.002",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "james_test0001",
        invited_by: "alison_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.003",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "shannon_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.004",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "christine_test0001",
        invited_by: "alison_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.005",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "bobbie_test0001",
        invited_by: "alison_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.006",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "angelia_test0001",
        invited_by: "alison_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.007",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "shayla_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.008",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "matt_test0001",
        invited_by: "alison_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.009",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "teb_test0001",
        invited_by: "alison_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 3,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.010",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "curtis_test0001",
        invited_by: "alison_test0001",
        invitee_email: "Curtis@example.com",
        rsvp_status: 3,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.011",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "alison_test0001",
        invited_by: "alison_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.012",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "james_test0001",
        invited_by: "alison_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.013",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "shannon_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.014",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "christine_test0001",
        invited_by: "alison_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.015",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "bobbie_test0001",
        invited_by: "alison_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.016",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "shayla_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.001",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "james_test0001",
        invited_by: "james_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.002",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "christine_test0001",
        invited_by: "james_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.003",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "angelia_test0001",
        invited_by: "james_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.004",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "matt_test0001",
        invited_by: "james_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.005",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "curtis_test0001",
        invited_by: "james_test0001",
        invitee_email: "Curtis@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.001",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shannon_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.002",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "alison_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.003",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "bobbie_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.004",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shayla_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.005",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "teb_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.006",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        invited_by: "james_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.007",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "alison_test0001",
        invited_by: "james_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.008",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "christine_test0001",
        invited_by: "james_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.009",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "angelia_test0001",
        invited_by: "james_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.010",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "matt_test0001",
        invited_by: "james_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.011",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "curtis_test0001",
        invited_by: "james_test0001",
        invitee_email: "Curtis@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.james_test0001.261206.012",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "bobbie_test0001",
        invited_by: "james_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.017",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "alison_test0001",
        invited_by: "alison_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.018",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "bobbie_test0001",
        invited_by: "alison_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.019",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "shayla_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.020",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "teb_test0001",
        invited_by: "alison_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.006",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.007",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "alison_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.008",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "james_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.009",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "christine_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.010",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "bobbie_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.011",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "angelia_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.012",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shayla_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.013",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "matt_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.014",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "teb_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.shannon_test0001.261206.015",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "curtis_test0001",
        invited_by: "shannon_test0001",
        invitee_email: "Curtis@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.001",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "christine_test0001",
        invited_by: "christine_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.002",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "alison_test0001",
        invited_by: "christine_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.003",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "james_test0001",
        invited_by: "christine_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.004",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "shannon_test0001",
        invited_by: "christine_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.005",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "bobbie_test0001",
        invited_by: "christine_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.006",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "angelia_test0001",
        invited_by: "christine_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.007",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "shayla_test0001",
        invited_by: "christine_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.008",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "matt_test0001",
        invited_by: "christine_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.021",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "alison_test0001",
        invited_by: "alison_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.022",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "shannon_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.023",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "bobbie_test0001",
        invited_by: "alison_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.024",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "shayla_test0001",
        invited_by: "alison_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.alison_test0001.261206.025",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "teb_test0001",
        invited_by: "alison_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.009",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "christine_test0001",
        invited_by: "christine_test0001",
        invitee_email: "christine@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.010",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "alison_test0001",
        invited_by: "christine_test0001",
        invitee_email: "alison@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.011",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "james_test0001",
        invited_by: "christine_test0001",
        invitee_email: "james@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.012",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "shannon_test0001",
        invited_by: "christine_test0001",
        invitee_email: "shannon@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.013",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "bobbie_test0001",
        invited_by: "christine_test0001",
        invitee_email: "coachB@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.014",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "angelia_test0001",
        invited_by: "christine_test0001",
        invitee_email: "ang@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.015",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "shayla_test0001",
        invited_by: "christine_test0001",
        invitee_email: "shayla@example.com",
        rsvp_status: 2,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.016",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "matt_test0001",
        invited_by: "christine_test0001",
        invitee_email: "matt@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.017",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "teb_test0001",
        invited_by: "christine_test0001",
        invitee_email: "Teb@example.com",
        rsvp_status: 1,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    },
    {
        id: "inv.christine_test0001.261206.018",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "curtis_test0001",
        invited_by: "christine_test0001",
        invitee_email: "Curtis@example.com",
        rsvp_status: 3,
        sent_date: DateUtils.stringToDate("2026-12-06T09:00:00")
    }
];

export const testToDos: ToDoRecord[] =
[
    {
        id: "todo.alison_test0001.261206.001",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Reserve campsites",
        description: "Reserve campsites for the group.",
        dueDate: DateUtils.stringToDate("2026-12-02"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.002",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: "james_test0001",
        user_name: "James",
        task: "Prepare camping equipment",
        description: "Check tents, sleeping bags, and lanterns.",
        dueDate: DateUtils.stringToDate("2026-12-11"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.003",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.001",
        user_id: null,
        user_name: null,
        task: "Purchase firewood",
        description: "Purchase enough firewood for the weekend.",
        dueDate: DateUtils.stringToDate("2026-12-12"),
        isDone: false
    },
    {
        id: "todo.alison_test0001.261206.004",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Purchase turkey",
        description: "Purchase turkey and ham for dinner.",
        dueDate: DateUtils.stringToDate("2026-12-12"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.005",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "bobbie_test0001",
        user_name: "Bobbie",
        task: "Prepare side dishes",
        description: "Prepare potatoes, stuffing, and vegetables.",
        dueDate: DateUtils.stringToDate("2026-12-14"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.006",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.002",
        user_id: "shayla_test0001",
        user_name: "shayla",
        task: "Bring desserts",
        description: "Prepare pumpkin and pecan pies.",
        dueDate: DateUtils.stringToDate("2026-12-15"),
        isDone: false
    },
    {
        id: "todo.james_test0001.261206.001",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "james_test0001",
        user_name: "James",
        task: "Reserve fishing boat",
        description: "Arrange boat rental for the weekend.",
        dueDate: DateUtils.stringToDate("2026-12-09"),
        isDone: true
    },
    {
        id: "todo.james_test0001.261206.002",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "matt_test0001",
        user_name: "Matt",
        task: "Purchase bait",
        description: "Purchase bait and replacement fishing tackle.",
        dueDate: DateUtils.stringToDate("2026-12-15"),
        isDone: false
    },
    {
        id: "todo.james_test0001.261206.003",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.001",
        user_id: "curtis_test0001",
        user_name: "Curtis",
        task: "Pack refreshments",
        description: "Bring coolers, ice, drinks, and snacks.",
        dueDate: DateUtils.stringToDate("2026-12-16"),
        isDone: false
    },
    {
        id: "todo.shannon_test0001.261206.001",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "shannon_test0001",
        user_name: "Shannon",
        task: "Select board games",
        description: "Select games suitable for the group.",
        dueDate: null,
        isDone: true
    },
    {
        id: "todo.shannon_test0001.261206.002",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Order pizza",
        description: "Order pizza for all confirmed participants.",
        dueDate: DateUtils.stringToDate("2026-12-19"),
        isDone: false
    },
    {
        id: "todo.shannon_test0001.261206.003",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.001",
        user_id: null,
        user_name: null,
        task: "Bring refreshments",
        description: "Purchase drinks and snacks.",
        dueDate: null,
        isDone: false
    },
    {
        id: "todo.james_test0001.261206.004",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "james_test0001",
        user_name: "James",
        task: "Reserve campsites",
        description: "Confirm campsite reservations.",
        dueDate: DateUtils.stringToDate("2026-12-08"),
        isDone: true
    },
    {
        id: "todo.james_test0001.261206.005",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: "christine_test0001",
        user_name: "Christine",
        task: "Check winter equipment",
        description: "Inspect cold-weather sleeping bags and tents.",
        dueDate: DateUtils.stringToDate("2026-12-16"),
        isDone: false
    },
    {
        id: "todo.james_test0001.261206.006",
        organizer_id: "james_test0001",
        event_id: "evt.james_test0001.261206.002",
        user_id: null,
        user_name: null,
        task: "Purchase groceries",
        description: "Purchase food for the weekend meals.",
        dueDate: DateUtils.stringToDate("2026-12-17"),
        isDone: false
    },
    {
        id: "todo.alison_test0001.261206.007",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Prepare shopping list",
        description: "Compile a list of stores and gifts.",
        dueDate: DateUtils.stringToDate("2026-12-18"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.008",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "bobbie_test0001",
        user_name: "Bobbie",
        task: "Arrange transportation",
        description: "Coordinate transportation to the shopping center.",
        dueDate: DateUtils.stringToDate("2026-12-19"),
        isDone: false
    },
    {
        id: "todo.alison_test0001.261206.009",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.003",
        user_id: "shayla_test0001",
        user_name: "shayla",
        task: "Select lunch location",
        description: "Choose a restaurant for the group.",
        dueDate: null,
        isDone: false
    },
    {
        id: "todo.shannon_test0001.261206.004",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "shannon_test0001",
        user_name: "Shannon",
        task: "Reserve party venue",
        description: "Confirm the community center reservation.",
        dueDate: DateUtils.stringToDate("2026-12-03"),
        isDone: true
    },
    {
        id: "todo.shannon_test0001.261206.005",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: "bobbie_test0001",
        user_name: "Bobbie",
        task: "Purchase decorations",
        description: "Purchase Christmas decorations and table supplies.",
        dueDate: DateUtils.stringToDate("2026-12-20"),
        isDone: false
    },
    {
        id: "todo.shannon_test0001.261206.006",
        organizer_id: "shannon_test0001",
        event_id: "evt.shannon_test0001.261206.002",
        user_id: null,
        user_name: null,
        task: "Arrange catering",
        description: "Confirm menu and catering arrangements.",
        dueDate: DateUtils.stringToDate("2026-12-15"),
        isDone: false
    },
    {
        id: "todo.christine_test0001.261206.001",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "christine_test0001",
        user_name: "Christine",
        task: "Reserve cabin",
        description: "Confirm cabin reservation and check-in instructions.",
        dueDate: DateUtils.stringToDate("2026-11-28"),
        isDone: true
    },
    {
        id: "todo.christine_test0001.261206.002",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Plan weekend meals",
        description: "Prepare a meal plan and grocery list.",
        dueDate: DateUtils.stringToDate("2026-12-23"),
        isDone: false
    },
    {
        id: "todo.christine_test0001.261206.003",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.001",
        user_id: "angelia_test0001",
        user_name: "Angelia",
        task: "Arrange transportation",
        description: "Coordinate vehicles and departure times.",
        dueDate: DateUtils.stringToDate("2026-12-25"),
        isDone: false
    },
    {
        id: "todo.alison_test0001.261206.010",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "alison_test0001",
        user_name: "Alison",
        task: "Plan dinner menu",
        description: "Finalize the Christmas dinner menu.",
        dueDate: DateUtils.stringToDate("2026-12-20"),
        isDone: true
    },
    {
        id: "todo.alison_test0001.261206.011",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: "bobbie_test0001",
        user_name: "Bobbie",
        task: "Purchase groceries",
        description: "Purchase ingredients for Christmas dinner.",
        dueDate: DateUtils.stringToDate("2026-12-23"),
        isDone: false
    },
    {
        id: "todo.alison_test0001.261206.012",
        organizer_id: "alison_test0001",
        event_id: "evt.alison_test0001.261206.004",
        user_id: null,
        user_name: null,
        task: "Prepare desserts",
        description: "Prepare desserts for the dinner.",
        dueDate: DateUtils.stringToDate("2026-12-24"),
        isDone: false
    },
    {
        id: "todo.christine_test0001.261206.004",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "christine_test0001",
        user_name: "Christine",
        task: "Prepare party invitations",
        description: "Send invitations to all participants.",
        dueDate: DateUtils.stringToDate("2026-12-20"),
        isDone: true
    },
    {
        id: "todo.christine_test0001.261206.005",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: "shannon_test0001",
        user_name: "Shannon",
        task: "Purchase party supplies",
        description: "Purchase decorations and party favors.",
        dueDate: DateUtils.stringToDate("2026-12-29"),
        isDone: false
    },
    {
        id: "todo.christine_test0001.261206.006",
        organizer_id: "christine_test0001",
        event_id: "evt.christine_test0001.261206.002",
        user_id: null,
        user_name: null,
        task: "Prepare refreshments",
        description: "Arrange food and refreshments for the party.",
        dueDate: null,
        isDone: false
    }
];

export const testEventTypes: EventTypeRecord[] =
[
    {
        id: "1",
        name: "Camping",
        description: "Camping",
        icon_name: "bonfire"
    },
    {
        id: "2",
        name: "Dinner",
        description: "Dinner",
        icon_name: "restaurant"
    },
    {
        id: "3",
        name: "Fishing",
        description: "Fishing",
        icon_name: "fish"
    },
    {
        id: "4",
        name: "Social Gathering",
        description: "Social Gathering",
        icon_name: "people"
    },
    {
        id: "5",
        name: "Shopping",
        description: "Shopping",
        icon_name: "cart"
    },
    {
        id: "6",
        name: "Vacation",
        description: "Vacation",
        icon_name: "airplane"
    }
];
