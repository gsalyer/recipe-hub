
import type { ChallengeData } from "./challenge_interface";
import type { NotificationData } from "./notification_interface";
import type { RecipeToCookbookData } from "./recipetocookbook_interface";
import type { UserToCookbookData } from "./usertocookbook_interface";
import type { UserData } from "./user_interface";

export interface CookbookData {
  id: number;
  name: string;
  description: string;
  private: boolean;
  thumbnail: string;
}

export interface CookbookAllData extends CookbookData {
  challenges: ChallengeData[];
  notifications: NotificationData[];
  recipeToCookBooks: RecipeToCookbookData[];
  userToCookBooks: UserToCookbookData[];
  user: UserData;
}
// type CookbookPartialData = Partial<CookbookData>;

export type CookbookCreateData = Pick<
  CookbookAllData,
  | "name"
  | "description"
  | "private"
  | "thumbnail"
  | "challenges"
  | "notifications"
  | "recipeToCookBooks"
  | "userToCookBooks"
  | "user"
>;
