import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface TrackAttributes {
  id: number;
  available_picks: string[];
  used_picks: string[];
  current_pick: string | null;
  wrong_pick: string | null;
  user_id: number;
}

interface TrackCreationAttributes
  extends Optional<TrackAttributes, 'id' | 'used_picks' | 'current_pick' | 'wrong_pick'> {}

class Track extends Model<TrackAttributes, TrackCreationAttributes> implements TrackAttributes {
  public id!: number;
  public available_picks!: string[];
  public used_picks!: string[];
  public current_pick!: string | null;
  public wrong_pick!: string | null;
  public user_id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Track.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    available_picks: {
      type: DataTypes.TEXT,
      allowNull: false,
      get() {
        const data = this.getDataValue('available_picks') as unknown as string;
        return data ? data.split(';') : [];
      },
      set(val: string[]) {
        this.setDataValue('available_picks', val.join(';') as any);
      },
    },
    used_picks: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: '',
      get() {
        const data = this.getDataValue('used_picks') as unknown as string;
        return data ? data.split(';').filter((pick) => pick !== '') : [];
      },
      set(val: string[]) {
        this.setDataValue('used_picks', val.join(';') as any);
      },
    },
    current_pick: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    wrong_pick: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'track',
    timestamps: false,
    underscored: true,
  }
);

export default Track;
