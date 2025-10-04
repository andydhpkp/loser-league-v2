import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface TeamAttributes {
  id: number;
  team_name: string;
  team_logo: string;
  team_record: string[];
}

interface TeamCreationAttributes extends Optional<TeamAttributes, 'id' | 'team_record'> {}

class Team extends Model<TeamAttributes, TeamCreationAttributes> implements TeamAttributes {
  public id!: number;
  public team_name!: string;
  public team_logo!: string;
  public team_record!: string[];

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Team.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    team_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    team_logo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    team_record: {
      type: DataTypes.STRING,
      allowNull: true,
      get() {
        const data = this.getDataValue('team_record') as unknown as string;
        return data ? data.split(',') : [];
      },
      set(val: string[]) {
        this.setDataValue('team_record', val.join(',') as any);
      },
    },
  },
  {
    sequelize,
    tableName: 'team',
    timestamps: false,
    underscored: true,
  }
);

export default Team;
