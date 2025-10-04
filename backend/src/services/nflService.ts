import axios from 'axios';

interface NFLGame {
  RoundNumber: number;
  HomeTeam: string;
  AwayTeam: string;
  HomeTeamScore: number | null;
  AwayTeamScore: number | null;
}

interface ESPNScheduleGame {
  status: {
    type: {
      completed: boolean;
    };
  };
  competitions: Array<{
    competitors: Array<{
      homeAway: 'home' | 'away';
      team: {
        displayName: string;
      };
      score: string;
      winner: boolean;
    }>;
    odds?: Array<{
      details: string;
    }>;
  }>;
}

interface ESPNTeam {
  team: {
    displayName: string;
    slug: string;
    logos: Array<{
      href: string;
    }>;
  };
}

export class NFLService {
  private static readonly CORS_PROXY = 'https://pacific-anchorage-21728.herokuapp.com/';
  private static readonly ESPN_SCHEDULE_BASE = 'https://cdn.espn.com/core/nfl/schedule';
  private static readonly ESPN_TEAMS = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams';
  private static readonly FIXTURE_DOWNLOAD = 'https://fixturedownload.com/feed/json/nfl-2025';

  // Get current NFL week
  static async getCurrentWeek(): Promise<number> {
    try {
      const response = await axios.get(
        `${this.CORS_PROXY}${this.ESPN_SCHEDULE_BASE}?xhr=1&year=2025`
      );

      const data = response.data;
      const currentDate = new Date();

      // Find current week based on dates
      if (data.content?.season?.weeks) {
        for (const week of data.content.season.weeks) {
          const startDate = new Date(week.startDate);
          const endDate = new Date(week.endDate);

          if (currentDate >= startDate && currentDate <= endDate) {
            return week.number;
          }
        }
      }

      // Default to week 1 if can't determine
      return 1;
    } catch (error) {
      console.error('Error fetching current week:', error);
      return 1;
    }
  }

  // Get games for specific week from ESPN
  static async getWeekSchedule(week: number, year: number = 2025): Promise<{
    winners: string[];
    losers: string[];
  }> {
    try {
      const response = await axios.get(
        `${this.CORS_PROXY}${this.ESPN_SCHEDULE_BASE}?xhr=1&year=${year}&week=${week}`
      );

      const data = response.data;
      const winners: string[] = [];
      const losers: string[] = [];

      for (const date in data.content.schedule) {
        data.content.schedule[date].games.forEach((game: ESPNScheduleGame) => {
          if (game.status.type.completed) {
            const competitors = game.competitions[0].competitors;
            const homeTeam = competitors.find((c) => c.homeAway === 'home')!;
            const awayTeam = competitors.find((c) => c.homeAway === 'away')!;

            const homeScore = parseInt(homeTeam.score);
            const awayScore = parseInt(awayTeam.score);

            // Check for tie
            if (homeScore === awayScore) {
              winners.push(homeTeam.team.displayName);
              winners.push(awayTeam.team.displayName);
            } else {
              competitors.forEach((competitor) => {
                if (competitor.winner) {
                  winners.push(competitor.team.displayName);
                } else {
                  losers.push(competitor.team.displayName);
                }
              });
            }
          }
        });
      }

      return { winners, losers };
    } catch (error) {
      console.error('Error fetching week schedule:', error);
      throw error;
    }
  }

  // Get odds for specific week
  static async getWeekOdds(week: number, year: number = 2025): Promise<string[]> {
    try {
      const response = await axios.get(
        `${this.CORS_PROXY}${this.ESPN_SCHEDULE_BASE}?xhr=1&year=${year}&week=${week}`
      );

      const data = response.data;
      const oddsDetails: string[] = [];

      for (const date in data.content.schedule) {
        data.content.schedule[date].games.forEach((game: ESPNScheduleGame) => {
          if (game.competitions[0].odds && game.competitions[0].odds.length > 0) {
            const details = game.competitions[0].odds[0].details;
            if (details) {
              oddsDetails.push(details);
            }
          }
        });
      }

      return oddsDetails;
    } catch (error) {
      console.error('Error fetching week odds:', error);
      return [];
    }
  }

  // Get all NFL teams with logos
  static async getAllTeams(): Promise<Array<{
    displayName: string;
    slug: string;
    logo: string;
  }>> {
    try {
      const response = await axios.get(`${this.CORS_PROXY}${this.ESPN_TEAMS}`);
      const data = response.data;

      return data.sports[0].leagues[0].teams.map((item: ESPNTeam) => ({
        displayName: item.team.displayName,
        slug: item.team.slug,
        logo: item.team.logos[0]?.href || '',
      }));
    } catch (error) {
      console.error('Error fetching teams:', error);
      throw error;
    }
  }

  // Get team records for specific week
  static async getTeamRecords(week: number, year: number = 2025): Promise<Record<string, string>> {
    try {
      const response = await axios.get(
        `${this.CORS_PROXY}${this.ESPN_SCHEDULE_BASE}?xhr=1&year=${year}&week=${week}`
      );

      const data = response.data;
      const records: Record<string, string> = {};

      for (const date in data.content.schedule) {
        data.content.schedule[date].games.forEach((game: ESPNScheduleGame) => {
          game.competitions[0].competitors.forEach((competitor) => {
            if (competitor.team?.displayName) {
              // ESPN provides records in format "X-Y" or "X-Y-Z" for ties
              records[competitor.team.displayName] = competitor.score || '0-0';
            }
          });
        });
      }

      return records;
    } catch (error) {
      console.error('Error fetching team records:', error);
      return {};
    }
  }

  // Get all games from fixture download (for season-long data)
  static async getAllGames(year: number = 2025): Promise<NFLGame[]> {
    try {
      const response = await axios.get(`/api/proxy/nfl-${year}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching all games:', error);
      return [];
    }
  }
}
