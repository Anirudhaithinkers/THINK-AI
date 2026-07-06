declare module "express-serve-static-core" {
  interface SessionUser {
    userId: string;
    email: string;
    avatar?: string;
    name?: string;
    plan: string;
    credits: number;
    totalCredits: number;
  }

  interface Request {
    user?: SessionUser;
  }
}

export {};
