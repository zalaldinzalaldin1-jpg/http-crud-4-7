import express from 'express';
import { config } from 'dotenv';
config();

import { router } from './routers/country.routes.js';

const app = express();
const PORT = Number(process.env.PORT);

app.use(express.json());
app.use('/countries', router);

app.listen(PORT, () => {
    console.log('server ishlavotti okaaa \nport ->', 3000); 
});