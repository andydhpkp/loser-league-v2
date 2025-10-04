import { Model, DataTypes, Optional } from 'sequelize';
import bcrypt from 'bcrypt';
import sequelize from '../config/database';
import { UserRecord } from '../types';

interface UserAttributes {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  password: string;
  user_record: UserRecord[];
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'user_record'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public first_name!: string;
  public last_name!: string;
  public username!: string;
  public email!: string;
  public password!: string;
  public user_record!: UserRecord[];

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Check password method
  public checkPassword(loginPassword: string): boolean {
    return bcrypt.compareSync(loginPassword, this.password);
  }

  // Helper methods for user records
  public getTotalWins(): number {
    return this.user_record ? this.user_record.filter((entry) => entry.won).length : 0;
  }

  public getWinsWithTies(): number {
    return this.user_record ? this.user_record.filter((entry) => entry.won_with_tie).length : 0;
  }

  public getCleanWins(): number {
    return this.user_record
      ? this.user_record.filter((entry) => entry.won && !entry.won_with_tie).length
      : 0;
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_record: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'user',
    timestamps: false,
    underscored: true,
    hooks: {
      beforeCreate: async (user: User) => {
        user.password = await bcrypt.hash(user.password, 10);
      },
      beforeUpdate: async (user: User) => {
        if (user.changed('password')) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
    },
  }
);

export default User;
