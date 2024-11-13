export interface UserData {
  /**
   * User ID
   *
   * @minimum 1
   */
  id: number;

  /**
   * User's first name
   *
   * @minLength 1
   * @maxLength 20
   * @pattern ^[a-zA-Z0-9-]+$
   */
  firstName: string;

  /**
   * User's last name
   *
   * @minLength 1
   * @maxLength 20
   * @pattern ^[a-zA-Z0-9-]+$
   */
  lastName: string;

  /**
   * Username
   *
   * @minLength 3
   * @maxLength 20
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
   * @maxLength 20
   * @pattern ^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$
   */
  password: string;
}

type UserPartialData = Partial<UserData>;

export type UserLoginData = Pick<UserData, "password"> &
  Pick<UserPartialData, "id" | "username" | "email">;

export type UserCreateData = Omit<UserData, "id">;
