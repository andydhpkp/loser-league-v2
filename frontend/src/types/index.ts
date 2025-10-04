export interface User {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  user_record: UserRecord[];
}

export interface UserRecord {
  year: number;
  won: boolean;
  won_with_tie: boolean;
}

export interface Track {
  id: number;
  available_picks: string[];
  used_picks: string[];
  current_pick: string | null;
  wrong_pick: string | null;
  user_id: number;
  user?: User;
}

export interface Team {
  id: number;
  team_name: string;
  team_logo: string;
  team_record: string[];
}

export interface NFLGame {
  RoundNumber: number;
  HomeTeam: string;
  AwayTeam: string;
  HomeTeamScore: number | null;
  AwayTeamScore: number | null;
}

export interface AuthResponse {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  message?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  password: string;
}
