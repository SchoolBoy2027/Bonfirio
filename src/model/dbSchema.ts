/**
 * dbSchema.ts all database definitions are here.  
 */

export interface UserRecord {
  id: string;
  email: string | null;
  displayName: string;
  phoneNumber: string;
  avatarImage: string
}
export interface EventRecord {
  id: string;
  name?: string;
  description?: string;
  startDateTime: Date;
  endDateTime: Date;
  locationName?: string;
  location?: LocationRecord["id"];
  organizer?: UserRecord["id"];
  organizerName?: string;
  eventTypeStr?: string;
  eventType?: EventTypeRecord["id"];
  participants?: number;
}

export interface LocationRecord {
  id: string;
  locationName:string;
  locationAddress:string;
  eventStr: EventRecord["name"];
  event_id: EventRecord["id"];  
  longitude: number;
  latitude: number;
  description: string;
  note: string;
}

export interface ParticipantRecord {
  id: string;
  eventStr: string;
  event_id: EventRecord["id"];
  inviteeName:  UserRecord["id"];
  invitee: UserRecord["id"];
  isConfirmed: boolean;
  note: string;
}

export interface EventExpenseRecord {
  id: string;
  description: string;
  amount: number;
  dateTime: Date;
  isShared?: boolean;
  userWhoPaid: UserRecord["id"] | null;
  whoPaid: UserRecord["displayName"] | null;
  event_id: EventRecord["id"];
  eventName: EventRecord["name"];
}

export interface EventChoreRecord {
  id: string;
  task: string;
  description?: string
  startDateTime?: Date |null;
  endDateTime?: Date |null;
  event_id: EventRecord["id"]
  assignedToUserID?: UserRecord["id"] ;
  assignedToUserName?: UserRecord["displayName"];
  isDone?:boolean;
}

export interface ToDoRecord {
  id: string;
  task: string;
  description: string
  dueDate?: Date |EventRecord["startDateTime"];
  isDone: boolean;
  event_id: EventRecord["id"]
  user_id: UserRecord["id"] | null;
  user_name: UserRecord["displayName"] | null;
}


export interface EventTypeRecord {
  id: string;
  name: string | null;
  description: string
}


export interface EventTaskTemplateRecord {
  id: string;
  taskName: string;
  description: string;
  eventType: EventTypeRecord["id"];
}

export interface EventChoreTemplateRecord {
  id: string;
  choreTask: string;
  description: string
  eventType: EventTypeRecord["id"];
}

export interface EventExpenseTemplateRecord {
  id: string;
  expenseName: string;
  description: string
  amount: number;
  eventType: EventTypeRecord["id"];
}
