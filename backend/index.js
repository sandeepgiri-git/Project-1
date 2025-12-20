import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './utils/connectDB.js';
import cors from "cors";
import routes from "./routes/routes.js"

dotenv.config();

const app = express();
const port = process.env.PORT || 5000 ;
app.use(express.json());

import cors from "cors";

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://project-1-woad-phi.vercel.app",
    ],
    credentials: true,
  })
);


app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  connectDB();
});

app.use("/api", routes);

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});


