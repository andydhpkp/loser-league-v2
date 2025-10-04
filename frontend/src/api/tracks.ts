import apiClient from './client';
import { Track } from '../types';

export const tracksApi = {
  getAllTracks: async (): Promise<Track[]> => {
    const response = await apiClient.get<Track[]>('/tracks');
    return response.data;
  },

  getTrackById: async (id: number): Promise<Track> => {
    const response = await apiClient.get<Track>(`/tracks/${id}`);
    return response.data;
  },

  getUserAliveTracks: async (userId: number): Promise<Track[]> => {
    const response = await apiClient.get<Track[]>(`/tracks/user/${userId}/alive`);
    return response.data;
  },

  getAliveTracks: async (): Promise<Track[]> => {
    const response = await apiClient.get<Track[]>('/tracks/alive');
    return response.data;
  },

  makePick: async (trackId: number, pick: string): Promise<Track> => {
    const response = await apiClient.put<Track>(`/tracks/${trackId}`, {
      current_pick: pick,
    });
    return response.data;
  },

  createTrack: async (userId: number, availablePicks: string[]): Promise<Track> => {
    const response = await apiClient.post<Track>('/tracks', {
      user_id: userId,
      available_picks: availablePicks,
      used_picks: [],
      current_pick: null,
    });
    return response.data;
  },

  deleteTrack: async (id: number): Promise<void> => {
    await apiClient.delete(`/tracks/${id}`);
  },
};
