import { Request } from 'express';

export interface SessionData {
  userId?: number;
  username?: string;
  loggedIn?: boolean;
}

export interface AuthRequest extends Request {
  session: SessionData & Request['session'];
}

export interface UserRecord {
  year: number;
  won: boolean;
  won_with_tie: boolean;
}

export interface TrackData {
  id: number;
  available_picks: string[];
  used_picks: string[];
  current_pick: string | null;
  wrong_pick: string | null;
  user_id: number;
}

export interface UserData {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  user_record: UserRecord[];
}

export interface TeamData {
  id: number;
  team_name: string;
  team_logo: string;
  team_record: string[];
}
