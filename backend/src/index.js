import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import contactEmailRoute from '../route/contactEmail.route.js';
const app = express();
const port = 3000;

app.use(
  cors({
    origin: "http://localhost:3001",
    credentials: true,
  })
);

app.use(bodyParser.json());

app.use('/api', contactEmailRoute);
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


