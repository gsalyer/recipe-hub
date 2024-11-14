import type { CookbookData } from "./cookbook_interface";

export interface ChallengeData {
  id: number;
  name: string;
  description: string;
  begin: Date;
  end: Date;
}

export interface ChallengeAllData extends ChallengeData {
  cookbook: CookbookData;
}
// type CookbookPartialData = Partial<CookbookData>;