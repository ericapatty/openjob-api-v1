import 'dotenv/config';

const config = {
  app: {
    host: process.env.HOST || 'localhost',
    port: Number(process.env.PORT) || 3000,
  },
  jwt: {
    accessTokenKey: process.env.ACCESS_TOKEN_KEY,
    refreshTokenKey: process.env.REFRESH_TOKEN_KEY,
    // Access token berlaku selama 3 jam (10800 detik)
    accessTokenAge: Number(process.env.ACCESS_TOKEN_AGE) || 3 * 60 * 60,
  },
};

export default config;
