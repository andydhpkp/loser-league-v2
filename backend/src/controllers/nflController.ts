import { Request, Response } from 'express';
import { NFLService } from '../services/nflService';
import axios from 'axios';

export class NFLController {
  // Get current NFL week
  static async getCurrentWeek(req: Request, res: Response): Promise<void> {
    try {
      const week = await NFLService.getCurrentWeek();
      res.json({ week });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching current week', error });
    }
  }

  // Get schedule for specific week
  static async getWeekSchedule(req: Request, res: Response): Promise<void> {
    try {
      const week = parseInt(req.params.week);
      const year = parseInt(req.query.year as string) || 2025;

      const schedule = await NFLService.getWeekSchedule(week, year);
      res.json(schedule);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching week schedule', error });
    }
  }

  // Get odds for specific week
  static async getWeekOdds(req: Request, res: Response): Promise<void> {
    try {
      const week = parseInt(req.params.week);
      const year = parseInt(req.query.year as string) || 2025;

      const odds = await NFLService.getWeekOdds(week, year);
      res.json({ odds });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching week odds', error });
    }
  }

  // Get all NFL teams
  static async getAllTeams(req: Request, res: Response): Promise<void> {
    try {
      const teams = await NFLService.getAllTeams();
      res.json(teams);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching teams', error });
    }
  }

  // Get team records for specific week
  static async getTeamRecords(req: Request, res: Response): Promise<void> {
    try {
      const week = parseInt(req.params.week);
      const year = parseInt(req.query.year as string) || 2025;

      const records = await NFLService.getTeamRecords(week, year);
      res.json(records);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching team records', error });
    }
  }

  // Proxy endpoint for fixture download
  static async proxyFixtureDownload(req: Request, res: Response): Promise<void> {
    try {
      const year = req.params.year || '2025';
      const url = `https://fixturedownload.com/feed/json/nfl-${year}`;

      const response = await axios.get(url);
      res.json(response.data);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching fixture data', error });
    }
  }
}
