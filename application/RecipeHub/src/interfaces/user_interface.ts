import type { BookmarkData } from "./bookmark_interface";
import type { NotificationData } from "./notification_interface";
import type { RecipeData } from "./recipe_interface";
import type { ReviewData } from "./review_interface";
import type { UserToCookbookData } from "./usertocookbook_interface";

export interface UserData {
  /**
   * User ID
   *
   * @minimum 1
   */
  id: number;

  /**
   * User's name displayed on the website
   *
   * @minLength 1
   * @maxLength 45
   * @pattern ^[a-zA-Z0-9-]+$
   */
  nickname: string;

  /**
   * Username
   *
   * @minLength 3
   * @maxLength 45
   * @pattern ^[a-zA-Z0-9_.-]+$
   */
  username: string;

  /**
   * User's email
   *
   * @format email
   */
  email: string;

  /**
   * Password
   *
   * @minLength 8
   * @maxLength 75
   * @pattern ^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$
   */
  password: string;
}

export interface UserAllData extends UserData {
  /**
   * User's recipes
   */
  recipes: RecipeData[];

  /**
   * User's reviews
   */
  reviews: ReviewData[];

  /**
   * User's notifications
   */
  notifications: NotificationData[];

  /**
   * User's bookmarks
   */
  bookmarks: BookmarkData[];

  /**
   * User's cookbooks
   */
  userToCookbooks: UserToCookbookData[];
}

type UserPartialData = Partial<UserData>;

export type UserLoginData = Pick<UserData, "password"> &
  Pick<UserPartialData, "id" | "username" | "email">;

export type UserCreateData = Omit<UserData, "id">;
