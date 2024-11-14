import type { CookbookData } from "./cookbook_interface";
import type { UserData } from "./user_interface";

export interface UserToCookbookData {
  id: number;
  userId: number;
  cookbookId: number;
  permission: number;
}

export interface UserToCookbookAllData extends UserToCookbookData {
  user: UserData;
  cookbook: CookbookData;
}
// type UserToCookbookPartialData = Partial<UserToCookbookAllData>;
