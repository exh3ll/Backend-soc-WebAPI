import express from 'express';
import userRouter from './routes/user.routes';

const app = express();
app.use(express.json());

app.use('/api/users', userRouter);

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
