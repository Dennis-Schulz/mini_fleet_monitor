import express from 'express';
import cors from 'cors';
import authRouters from './routes/authRoters.js';
import robotsRouters from './routes/robotsRoutes.js';

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

app.use('/auth', authRouters);
app.use('/robots', robotsRouters);

export default app;
