import { Request } from 'express';
import { Session, User } from 'better-auth';

export type UserSession = {
    user: User;
    session: Session
}

// Extend the Express Request type to include the session property
export interface RequestWithSession extends Request {
  session?: UserSession;
}

type EnhancedString = string & {};

export type Role = 'admin' | 'user' | EnhancedString;
