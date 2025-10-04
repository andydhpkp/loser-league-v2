import { Request, Response } from 'express';
import { Team } from '../models';

export class TeamController {
  // Get all teams
  static async getAllTeams(req: Request, res: Response): Promise<void> {
    try {
      const teams = await Team.findAll();
      res.json(teams);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching teams', error });
    }
  }

  // Get team by ID
  static async getTeamById(req: Request, res: Response): Promise<void> {
    try {
      const team = await Team.findByPk(req.params.id);

      if (!team) {
        res.status(404).json({ message: 'Team not found' });
        return;
      }

      res.json(team);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching team', error });
    }
  }

  // Get team by name
  static async getTeamByName(req: Request, res: Response): Promise<void> {
    try {
      const team = await Team.findOne({
        where: { team_name: req.params.team_name },
      });

      if (!team) {
        res.status(404).json({ message: 'Team not found' });
        return;
      }

      res.json(team);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching team', error });
    }
  }

  // Create new team
  static async createTeam(req: Request, res: Response): Promise<void> {
    try {
      const { team_name, team_logo, team_record } = req.body;

      const team = await Team.create({
        team_name,
        team_logo,
        team_record: team_record || ['0', '0'],
      });

      res.status(201).json(team);
    } catch (error) {
      res.status(500).json({ message: 'Error creating team', error });
    }
  }

  // Update team
  static async updateTeam(req: Request, res: Response): Promise<void> {
    try {
      const [updated] = await Team.update(req.body, {
        where: { id: req.params.id },
      });

      if (!updated) {
        res.status(404).json({ message: 'Team not found' });
        return;
      }

      const team = await Team.findByPk(req.params.id);
      res.json(team);
    } catch (error) {
      res.status(500).json({ message: 'Error updating team', error });
    }
  }

  // Update team by name
  static async updateTeamByName(req: Request, res: Response): Promise<void> {
    try {
      const [updated] = await Team.update(req.body, {
        where: { team_name: req.params.team_name },
      });

      if (!updated) {
        res.status(404).json({ message: 'Team not found' });
        return;
      }

      const team = await Team.findOne({
        where: { team_name: req.params.team_name },
      });

      res.json(team);
    } catch (error) {
      res.status(500).json({ message: 'Error updating team', error });
    }
  }

  // Delete team
  static async deleteTeam(req: Request, res: Response): Promise<void> {
    try {
      const deleted = await Team.destroy({
        where: { id: req.params.id },
      });

      if (!deleted) {
        res.status(404).json({ message: 'Team not found' });
        return;
      }

      res.json({ message: 'Team deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting team', error });
    }
  }

  // Delete all teams
  static async deleteAllTeams(req: Request, res: Response): Promise<void> {
    try {
      await Team.destroy({
        where: {},
        truncate: true,
      });

      res.json({ message: 'All teams deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting teams', error });
    }
  }

  // Reset all team records to 0-0
  static async resetAllRecords(req: Request, res: Response): Promise<void> {
    try {
      await Team.update(
        { team_record: ['0', '0'] },
        {
          where: {},
        }
      );

      res.json({ message: 'All team records reset to 0-0' });
    } catch (error) {
      res.status(500).json({ message: 'Error resetting records', error });
    }
  }
}
