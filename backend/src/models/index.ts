import User from './User';
import Track from './Track';
import Team from './Team';

// Define associations
User.hasMany(Track, {
  foreignKey: 'user_id',
  as: 'tracks',
});

Track.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

export { User, Track, Team };
