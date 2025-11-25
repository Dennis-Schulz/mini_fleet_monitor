import pool from '../db.js';
import { redisPub } from '../redis.js';

export async function getRobots(req, res) {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT * FROM robots 
       WHERE user_id = $1 
       ORDER BY id ASC`,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch robots' });
  }
}

export async function addRobot(req, res) {
  const { name, lat, lon, status } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `INSERT INTO robots (name, lat, lon, status, user_id) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [name, lat || 0, lon || 0, status || 'idle', userId]
    );

    const newRobot = result.rows[0];


    redisPub.publish('robot_updates', JSON.stringify(newRobot));

    res.status(201).json({ message: 'Robot added', robot: newRobot });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add robot' });
  }
}


export async function getRobotById(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT * FROM robots 
       WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    if (!result.rows.length)
      return res.status(404).json({ error: 'Robot not found' });

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch robot' });
  }
}

export async function updateRobot(req, res) {
  const { id } = req.params;
  const { name, lat, lon, status } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `UPDATE robots
       SET name = $1, lat = $2, lon = $3, status = $4, updated_at = now()
       WHERE id = $5 AND user_id = $6
       RETURNING *`,
      [name, lat, lon, status, id, userId]
    );

    if (!result.rows.length)
      return res.status(404).json({ error: 'Robot not found or not yours' });

    const updatedRobot = result.rows[0];

    redisPub.publish('robot_updates', JSON.stringify(updatedRobot));

    res.json({ message: 'Robot updated', robot: updatedRobot });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update robot' });
  }
}


export async function deleteRobot(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `DELETE FROM robots 
       WHERE id = $1 AND user_id = $2 
       RETURNING *`,
      [id, userId]
    );

    if (!result.rows.length)
      return res.status(404).json({ error: 'Robot not found or not yours' });

    redisPub.publish('robot_deleted', JSON.stringify({ id }));

    res.json({ message: 'Robot deleted', robot: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete robot' });
  }
}
