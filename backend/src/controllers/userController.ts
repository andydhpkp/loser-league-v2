import { Response } from 'express';
import { User, Track } from '../models';
import { AuthRequest } from '../types';

export class UserController {
  // Get all users with their tracks
  static async getAllUsers(req: AuthRequest, res: Response): Promise<void> {
    try {
      const users = await User.findAll({
        include: [{ model: Track, as: 'tracks' }],
        attributes: { exclude: ['password'] },
      });
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching users', error });
    }
  }

  // Get user by ID
  static async getUserById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['password'] },
        include: [{ model: Track, as: 'tracks' }],
      });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching user', error });
    }
  }

  // Get user by username
  static async getUserByUsername(req: AuthRequest, res: Response): Promise<void> {
    try {
      const user = await User.findOne({
        where: { username: req.params.username },
        include: [
          {
            model: Track,
            as: 'tracks',
            where: { wrong_pick: null },
            required: false,
          },
        ],
        attributes: { exclude: ['password'] },
      });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching user', error });
    }
  }

  // Get logged-in user
  static async getLoggedInUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.session.userId) {
        res.status(401).json({ message: 'Not logged in' });
        return;
      }

      const user = await User.findByPk(req.session.userId, {
        attributes: { exclude: ['password'] },
        include: [{ model: Track, as: 'tracks' }],
      });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching user', error });
    }
  }

  // Register new user
  static async register(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { first_name, last_name, username, email, password } = req.body;

      const existingUser = await User.findOne({
        where: { email },
      });

      if (existingUser) {
        res.status(400).json({ message: 'Email already in use' });
        return;
      }

      const user = await User.create({
        first_name,
        last_name,
        username,
        email,
        password,
        user_record: [],
      });

      req.session.userId = user.id;
      req.session.username = user.username;
      req.session.loggedIn = true;

      res.status(201).json({
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
      });
    } catch (error) {
      res.status(500).json({ message: 'Error creating user', error });
    }
  }

  // Login
  static async login(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { username, password } = req.body;

      const user = await User.findOne({ where: { username } });

      if (!user || !user.checkPassword(password)) {
        res.status(401).json({ message: 'Invalid username or password' });
        return;
      }

      req.session.userId = user.id;
      req.session.username = user.username;
      req.session.loggedIn = true;

      res.json({
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
        message: 'Logged in successfully',
      });
    } catch (error) {
      res.status(500).json({ message: 'Error logging in', error });
    }
  }

  // Logout
  static async logout(req: AuthRequest, res: Response): Promise<void> {
    if (req.session.loggedIn) {
      req.session.destroy((err) => {
        if (err) {
          res.status(500).json({ message: 'Error logging out' });
          return;
        }
        res.status(204).end();
      });
    } else {
      res.status(404).json({ message: 'Not logged in' });
    }
  }

  // Update user
  static async updateUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const [updated] = await User.update(req.body, {
        where: { id: req.params.id },
      });

      if (!updated) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['password'] },
      });

      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Error updating user', error });
    }
  }

  // Delete user
  static async deleteUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const deleted = await User.destroy({
        where: { id: req.params.id },
      });

      if (!deleted) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting user', error });
    }
  }

  // Add win to user record
  static async addWin(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { year, won_with_tie = false } = req.body;

      if (!year) {
        res.status(400).json({ message: 'Year is required' });
        return;
      }

      const user = await User.findByPk(req.params.id);

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      const currentRecord = user.user_record || [];
      const existingEntryIndex = currentRecord.findIndex((entry) => entry.year === year);

      let newRecord;
      if (existingEntryIndex !== -1) {
        newRecord = [...currentRecord];
        if (won_with_tie && !newRecord[existingEntryIndex].won_with_tie) {
          newRecord[existingEntryIndex] = {
            ...newRecord[existingEntryIndex],
            won_with_tie: true,
          };
        }
      } else {
        newRecord = [
          ...currentRecord,
          {
            year,
            won: true,
            won_with_tie,
          },
        ];
      }

      user.user_record = newRecord;
      user.changed('user_record', true);
      await user.save();

      res.json({
        message: 'Win added successfully',
        user_record: user.user_record,
        total_wins: user.getTotalWins(),
        clean_wins: user.getCleanWins(),
        tie_wins: user.getWinsWithTies(),
      });
    } catch (error) {
      res.status(500).json({ message: 'Error adding win', error });
    }
  }

  // Get user wins
  static async getUserWins(req: AuthRequest, res: Response): Promise<void> {
    try {
      const user = await User.findByPk(req.params.id);

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({
        user_id: user.id,
        username: user.username,
        user_record: user.user_record || [],
        total_wins: user.getTotalWins(),
        clean_wins: user.getCleanWins(),
        tie_wins: user.getWinsWithTies(),
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching wins', error });
    }
  }

  // Reset password
  static async resetPassword(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { email, newPassword, newUsername } = req.body;

      const user = await User.findOne({ where: { email } });

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      user.password = newPassword;
      if (newUsername) {
        user.username = newUsername;
      }

      await user.save();

      res.json({ message: 'Password updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error resetting password', error });
    }
  }
}
