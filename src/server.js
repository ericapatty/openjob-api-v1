import config from './config/index.js';
import app from './app.js';

const { host, port } = config.app;

app.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});
