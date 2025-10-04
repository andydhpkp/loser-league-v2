import apiClient from './client';
import { Team } from '../types';

export const teamsApi = {
  getAllTeams: async (): Promise<Team[]> => {
    const response = await apiClient.get<Team[]>('/teams');
    return response.data;
  },

  getTeamById: async (id: number): Promise<Team> => {
    const response = await apiClient.get<Team>(`/teams/${id}`);
    return response.data;
  },

  getTeamByName: async (name: string): Promise<Team> => {
    const response = await apiClient.get<Team>(`/teams/team/${name}`);
    return response.data;
  },
};
