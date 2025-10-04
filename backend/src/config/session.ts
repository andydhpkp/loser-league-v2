import session from 'express-session';
import connectSessionSequelize from 'connect-session-sequelize';
import sequelize from './database';

const SequelizeStore = connectSessionSequelize(session.Store);

export const sessionConfig: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || 'super-secret-key',
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  },
  resave: false,
  saveUninitialized: false,
  store: new SequelizeStore({
    db: sequelize,
  }),
};
