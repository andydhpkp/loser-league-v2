import { Response } from 'express';
import { Track, User } from '../models';
import { AuthRequest } from '../types';
import { Op } from 'sequelize';

export class TrackController {
  // Get all tracks
  static async getAllTracks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });
      res.json(tracks);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching tracks', error });
    }
  }

  // Get track by ID
  static async getTrackById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const track = await Track.findByPk(req.params.id, {
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });

      if (!track) {
        res.status(404).json({ message: 'Track not found' });
        return;
      }

      res.json(track);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching track', error });
    }
  }

  // Get all alive tracks (wrong_pick is null)
  static async getAliveTracks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        where: { wrong_pick: null },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });
      res.json(tracks);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching alive tracks', error });
    }
  }

  // Get tracks with non-null wrong_pick
  static async getEliminatedTracks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        where: {
          wrong_pick: {
            [Op.ne]: null,
          },
        },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });
      res.json(tracks);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching eliminated tracks', error });
    }
  }

  // Get alive tracks for specific user
  static async getUserAliveTracks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        where: {
          user_id: req.params.userId,
          wrong_pick: null,
        },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });

      if (!tracks || tracks.length === 0) {
        res.status(404).json({ message: 'No alive tracks found for this user' });
        return;
      }

      res.json(tracks);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching user alive tracks', error });
    }
  }

  // Get alive tracks without current pick
  static async getAliveTracksWithoutPick(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        where: {
          wrong_pick: null,
          current_pick: {
            [Op.or]: [null, ''],
          },
        },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });

      if (!tracks || tracks.length === 0) {
        res.status(404).json({ message: 'No alive tracks without picks found' });
        return;
      }

      res.json(tracks);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching tracks', error });
    }
  }

  // Create new track
  static async createTrack(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { available_picks, used_picks = [], current_pick = null, user_id } = req.body;

      const track = await Track.create({
        available_picks,
        used_picks,
        current_pick,
        user_id,
        wrong_pick: null,
      });

      res.status(201).json(track);
    } catch (error) {
      res.status(500).json({ message: 'Error creating track', error });
    }
  }

  // Make a pick (update track)
  static async makePick(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { current_pick } = req.body;
      const track = await Track.findByPk(req.params.id);

      if (!track) {
        res.status(404).json({ message: 'Track not found' });
        return;
      }

      let availablePicks = track.available_picks;
      let usedPicks = track.used_picks;

      const index = availablePicks.indexOf(current_pick);

      if (index === -1) {
        res.status(400).json({ message: 'Pick not available or already used' });
        return;
      }

      availablePicks.splice(index, 1);
      usedPicks.push(current_pick);

      track.available_picks = availablePicks;
      track.used_picks = usedPicks;
      track.current_pick = current_pick;

      await track.save();

      res.json(track);
    } catch (error) {
      res.status(500).json({ message: 'Error making pick', error });
    }
  }

  // Set losing team (mark track as eliminated)
  static async setLoser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { wrong_pick } = req.body;

      const [updated] = await Track.update(
        { wrong_pick },
        {
          where: { id: req.params.id },
        }
      );

      if (!updated) {
        res.status(404).json({ message: 'Track not found' });
        return;
      }

      const track = await Track.findByPk(req.params.id);
      res.json(track);
    } catch (error) {
      res.status(500).json({ message: 'Error setting loser', error });
    }
  }

  // Reset current pick for all tracks
  static async resetAllCurrentPicks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const [updated] = await Track.update({ current_pick: null }, { where: {} });

      if (updated === 0) {
        res.status(404).json({ message: 'No tracks found to update' });
        return;
      }

      res.json({ message: `Current pick reset for ${updated} tracks` });
    } catch (error) {
      res.status(500).json({ message: 'Error resetting picks', error });
    }
  }

  // Reset wrong pick for a track
  static async resetWrongPick(req: AuthRequest, res: Response): Promise<void> {
    try {
      const [updated] = await Track.update(
        { wrong_pick: null },
        { where: { id: req.params.trackId } }
      );

      if (updated === 0) {
        res.status(404).json({ message: 'Track not found' });
        return;
      }

      res.json({ message: 'Wrong pick reset successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error resetting wrong pick', error });
    }
  }

  // Delete track
  static async deleteTrack(req: AuthRequest, res: Response): Promise<void> {
    try {
      const deleted = await Track.destroy({
        where: { id: req.params.id },
      });

      if (!deleted) {
        res.status(404).json({ message: 'Track not found' });
        return;
      }

      res.json({ message: 'Track deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting track', error });
    }
  }

  // Force picks for all alive tracks without picks
  static async forcePicks(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tracks = await Track.findAll({
        where: {
          wrong_pick: null,
          current_pick: {
            [Op.or]: [null, ''],
          },
        },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'first_name', 'last_name', 'username', 'email'],
          },
        ],
      });

      if (!tracks || tracks.length === 0) {
        res.status(404).json({ message: 'No tracks need forced picks' });
        return;
      }

      const updatedTracks = [];
      const errors = [];

      for (const track of tracks) {
        try {
          const availablePicks = track.available_picks;

          if (!availablePicks || availablePicks.length === 0) {
            errors.push({
              trackId: track.id,
              userId: track.user_id,
              error: 'No available picks remaining',
            });
            continue;
          }

          const randomIndex = Math.floor(Math.random() * availablePicks.length);
          const selectedPick = availablePicks[randomIndex];

          availablePicks.splice(randomIndex, 1);
          const usedPicks = [...track.used_picks, selectedPick];

          track.available_picks = availablePicks;
          track.used_picks = usedPicks;
          track.current_pick = selectedPick;

          await track.save();

          updatedTracks.push({
            trackId: track.id,
            userId: track.user_id,
            selectedPick,
            remainingAvailable: availablePicks.length,
          });
        } catch (error) {
          errors.push({
            trackId: track.id,
            userId: track.user_id,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }

      res.json({
        message: `Force picks completed for ${updatedTracks.length} tracks`,
        updatedTracks,
        successCount: updatedTracks.length,
        errorCount: errors.length,
        errors: errors.length > 0 ? errors : undefined,
      });
    } catch (error) {
      res.status(500).json({ message: 'Error forcing picks', error });
    }
  }
}
