import type { CookbookData } from "./cookbook_interface";
import type { UserData } from "./user_interface";

export interface NotificationData {
  id: number;
}

export interface NotificationAllData extends NotificationData {
  user: UserData;
  cookbook: CookbookData;
}
// type NotificationPartialData = Partial<NotificationAllData>;