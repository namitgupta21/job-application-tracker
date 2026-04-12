import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';
import applicationRoutes from './routes/applicationRoutes';
import aiRoutes from './routes/aiRoutes';


dotenv.config();
connectDB();
console.log("Check in index.ts - Key exists:", !!process.env.GEMINI_API_KEY);
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*', // This allows your Vercel app to talk to Render
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
})); 
app.use(express.json());
app.use('/api/applications', applicationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => {
  res.send('Job Tracker API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is sprinting on port ${PORT}`);
});