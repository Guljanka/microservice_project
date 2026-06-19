const { Pool } = require('pg');

const pool = new Pool({
  host: 'database-1.cncau0ouey06.us-east-2.rds.amazonaws.com',
  user: 'postgres',
  password: 'VrBfHn*OG:R7lGfT9dlX8v)gzY>-',
  database: 'postgres',
  port: 5432,
  ssl: {
    rejectUnauthorized: false
  }
});

const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Course Service is running');
});

app.listen(3000, () => {
  console.log('Course Service listening on port 3000');
});
