# BonFirio

**Good friends. Great events. Less planning chaos.**

BonFirio is a mobile event planning application designed to help friends organize camping trips, gatherings, and other social events. It brings event scheduling, invitations, shared expenses, chores, ToDos, and location information together in one application.

Developed as a final mobile application development course project, BonFirio emphasizes reusable software components, separation of responsibilities, and maintainable application architecture.

## Application Features

| Feature | Description |
| --- | --- |
| Login | Select an existing user to enter the demonstration application. |
| Main dashboard | Card-based navigation to application features. |
| Calendar | View scheduled events and access event creation and editing. |
| Events | Create, view, update, and delete events, including dates and location information. |
| My Friends | Manage friend records and import contact information from the device. |
| Expenses | Track event expenses, assigned payers, payment status, and outstanding expenses. |
| Chores | Assign event responsibilities and track completion. |
| ToDos | Manage tasks, assignments, due dates, and completion status. |
| Invitations | Create invitations and manage RSVP responses. |
| Maps and GPS | Select event coordinates on an interactive map and display the saved destination. |
| Travel estimates | Calculate distance as the crow flies, estimated travel duration, and arrival time range. |
| Notifications | Display a personalized local welcome notification after login. |

## Technology Stack

- Expo and React Native
- TypeScript
- React Navigation
- Firebase Cloud Firestore
- Expo Contacts
- Expo Notifications
- Expo Location
- React Native Maps

## Application Architecture

BonFirio separates presentation, application-specific data access, and database operations. Screens use reusable components and feature APIs rather than directly accessing Firebase.

flowchart TD
    A[React Native Screens] --> B[Feature Components]
    B --> C[Reusable Presentation Libraries]
    A --> D[Feature APIs]
    B --> D
    D --> E[DBWrapFirebase]
    E --> F[Firebase Cloud Firestore]
    A --> G[Device Service Wrappers]
    B --> G
    G --> H[GPS, Contacts, Notifications]

### Project Organization

The following is a simplified view of the principal application directories, not an exhaustive file listing.

BonFirio/
├── assets/
├── src/
│   ├── API/
│   ├── components/
│   │   ├── lib/
│   │   └── Feature folders/
│   │       ├── Manage/
│   │       └── Output/
│   ├── constants/
│   ├── model/
│   ├── navigation/
│   └── screens/
├── app.json
├── package.json
└── README.md

## Reusable Libraries

A primary design objective is to develop application-independent libraries that can be reused in future projects.

| Library | Responsibility |
| --- | --- |
| `FormBuilder.tsx` | Generates forms from input metadata, including database-backed selection controls. |
| `FormValidator.ts` | Validates form values according to input definitions. |
| `CardDeck.tsx` | Provides reusable card-based grid and list presentation. |
| `DateUtils.ts` | Centralizes date conversion, formatting, and timestamp operations. |
| `StateMachine.ts` | Resolves Mine, Event, and Organizer application contexts. |
| `DBWrapFirebase.ts` | Encapsulates Firestore database operations. |
| `DBWrapConfigFirebase.ts` | Provides Firebase connection configuration. |
| `ContactsWrapper.ts` | Encapsulates device contact access and contact selection. |
| `NotificationWrapper.ts` | Encapsulates notification permissions and notification operations. |
| `MapWrapper.ts` | Retrieves GPS coordinates and calculates geographic distance and estimated travel times. |
| `MapPicker.tsx` | Provides interactive map-based coordinate selection and confirmation. |

### Metadata-Driven Forms

Form definitions describe input names, labels, types, validation requirements, visibility, and selection options. FormBuilder interprets these definitions to generate the user interface. FormValidator performs validation without depending on BonFirio-specific record types.

Hidden fields retain their values for submission. Database-backed selection controls display readable labels while returning record identifiers.

### Database Abstraction

`DBWrapFirebase` provides common database operations, including selection, insertion, updating, deletion, lookup options, and application-side relationship resolution. Feature APIs encapsulate application-specific queries and record operations.

The shared record interfaces in `dbSchema.ts` establish common data contracts. The database abstraction reduces the amount of presentation-layer code affected by a future database migration.

## Feature APIs

| API | Responsibility |
| --- | --- |
| `UsersAPI` | Friend and user records, including selection options. |
| `EventsAPI` | Event management and user-specific event retrieval. |
| `EventTypesAPI` | Event type lookup and management. |
| `ExpenseAPI` | Expense records, assignments, and payment information. |
| `ChoresAPI` | Event chores and user assignments. |
| `ToDoAPI` | Task records and completion tracking. |
| `InvitationAPI` | Invitations, participants, and RSVP status. |
| `LocationAPI` | Event location retrieval and management. |
| `NotificationAPI` | Builds the personalized login notification using application data. |

## Database

Firebase Cloud Firestore provides persistent cloud storage. The principal collections are:

| Collection | Purpose |
| --- | --- |
| `users` | User and friend information. |
| `events` | Event details, organizer, dates, address, and coordinates. |
| `event_type` | Event classification and lookup information. |
| `expenses` | Event expenses, assigned payer, and payment status. |
| `chores` | Event responsibilities and completion status. |
| `todos` | Tasks, assignments, due dates, and completion status. |
| `invitations` | Event invitations and RSVP responses. |

Event and user identifiers establish relationships between records. Firestore timestamps are converted to JavaScript Date values by the database wrapper. Composite indexes may be required for queries combining filters and ordering.

The initial demonstration dataset was uploaded to Firestore during development. The normal application workflow uses persistent database records rather than local test arrays.

## Application Context

The StateMachine library provides three application contexts:

- **Mine:** User-specific records across relevant events.
- **Event:** Records associated with a selected event.
- **Organizer:** Event context for the organizer.

These contexts support feature-specific filtering and interface behavior. They are application-level controls, not a substitute for database security or server-side authorization.

## Maps, GPS, and Travel Estimates

BonFirio uses an interactive map to display an event destination and to select geographic coordinates when creating or editing an event.

### Selecting an Event Location

1. Open the event form and select **Select Location**.
2. Tap the desired location on the map.
3. Confirm the selected coordinates.
4. Save the event to persist latitude and longitude in Firestore.

The picker returns coordinates to EventForm without resetting other form entries. Location name and street address are entered separately.

### Distance and Estimated Arrival

MapWrapper obtains the device's current location using Expo Location and calculates geographic distance using the Haversine formula.

The distance is displayed as **As the crow flies**. Travel estimates use the following calculations:

```text
Best-case minutes  = (distance in miles / 50 MPH) × 60
Worst-case minutes = best-case minutes × 1.5
Estimated arrival  = current time + estimated travel duration
```

The application displays the estimated arrival time range. These are heuristic estimates, not actual driving distances, traffic-aware predictions, or guaranteed upper and lower travel-time bounds. Road routing and turn-by-turn navigation are future enhancements.

## Notifications

After a successful login, BonFirio generates a personalized local welcome notification. The message can include:

- The user's nickname and welcome greeting.
- A countdown to the next upcoming event.
- Outstanding ToDos due within seven days or overdue.
- Total unpaid expenses assigned to the user.
- Invitations awaiting an RSVP.

Categories with no outstanding items are omitted. The notification is generated locally; remote push delivery and background scheduling are outside the current demonstration scope.

## Getting Started

### Prerequisites

- Node.js and npm
- Android emulator or compatible physical mobile device
- Expo Go for compatible development testing
- Access to the configured Firebase project

### Install and Run

From the project root:

bash
npm install
npx expo start

For a clean Metro restart:

bash
npx expo start --clear

Open the project on a compatible device or press `a` to launch the Android emulator.

Firebase configuration must point to an accessible Firestore project with the expected collections and indexes. Do not commit private service-account credentials. Device permissions must be granted for location, contacts, and notifications as applicable.

### Android Emulator GPS Testing

The Android emulator's simulated location can be configured using its extended controls or ADB. The following Windows batch file sets the location to approximately Norman, Oklahoma:

bat
@echo off
cd /d "%LOCALAPPDATA%\Android\Sdk\platform-tools"
adb emu geo fix -97.4395 35.2226
pause

ADB expects longitude before latitude. Reopen the location screen after changing the simulated coordinates to recalculate travel estimates.

### Standalone Android Installation

A previously built standalone APK can be installed on an authorized Android device using ADB:

bat
adb devices
adb install -r BonFirio.apk


Substitute the actual APK filename. Enable USB debugging and authorize the connected computer. Standalone map builds may require additional native map-provider configuration and API credentials. A development APK may still require Metro.

## Current Scope and Future Development

BonFirio is a functional course demonstration rather than a production-ready public service. Future development includes:

- Production authentication, authorization, and restrictive Firestore security rules.
- Improved invitation selection, duplicate prevention, and dependent form fields.
- Consistent read-only support across all FormBuilder input types.
- Actual driving routes, road distances, and traffic-aware arrival estimates.
- Location search and address resolution.
- Database query optimization and reduced redundant reads.
- A React web application using reusable components from YogiTrack.
- A shared Node.js/Express backend for mobile and web clients, with a MongoDB database wrapper.

## Design Philosophy

BonFirio is designed around reusable, metadata-driven components and clearly defined application interfaces. Presentation components, feature APIs, database wrappers, and device service wrappers each have distinct responsibilities.

The objective is not simply to complete an application, but to establish reusable infrastructure that reduces the effort required to develop subsequent applications.

**Good architecture outlives its technology stack.**
