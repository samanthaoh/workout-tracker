const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'workout_tracker',
  password: '2029rochester',
  port: 5432,
});

// Get all workouts
app.get('/workouts', async (req, res) => {
  const result = await pool.query('SELECT * FROM workouts ORDER BY date DESC');
  res.json(result.rows);
});

// Add a workout
app.post('/workouts', async (req, res) => {
  const { exercise, sets, reps, weight } = req.body;
  const result = await pool.query(
    'INSERT INTO workouts (exercise, sets, reps, weight) VALUES ($1, $2, $3, $4) RETURNING *',
    [exercise, sets, reps, weight]
  );
  res.json(result.rows[0]);
});

// Delete a workout
app.delete('/workouts/:id', async (req, res) => {
  await pool.query('DELETE FROM workouts WHERE id = $1', [req.params.id]);
  res.json({ message: 'Workout deleted' });
});

app.listen(3000, () => console.log('Server running on port 3000'));