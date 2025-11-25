import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import app from './app.js';
import {setupWS} from './ws/wsServer.js';
import { redisSub } from './redis.js';
import pool from './db.js';
import { startSimulation } from './simulator/simulator.js';

const PORT = process.env.PORT;

const server = http.createServer(app);

setupWS(server, redisSub);

server.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`)
  startSimulation();
});

(async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("PostgreSQL is ready!");
  } catch (err) {
    console.error("PostgreSQL error:", err);
  }
})();
