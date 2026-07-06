export interface SessionUser {
  userId: string;
  email: string;
  avatar?: string;
  name?: string;
  plan: string;
  credits: number;
  totalCredits: number;
}
