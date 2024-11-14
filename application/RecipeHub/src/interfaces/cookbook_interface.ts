import type { ChallengeData } from "./challenge_interface";
import type { NotificationData } from "./notification_interface";
import type { RecipeToCookbookData } from "./recipetocookbook_interface";
import type { UserToCookbookData } from "./usertocookbook_interface";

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
}
// type CookbookPartialData = Partial<CookbookData>;
