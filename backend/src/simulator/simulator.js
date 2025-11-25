import  pool  from '../db.js';
import { redisPub } from '../redis.js';

async function simulateStep() {
  try {

    const { rows } = await pool.query('SELECT * FROM robots');

    for (const robot of rows) {
      const newLat = robot.lat + (Math.random() - 0.5) * 0.01;
      const newLon = robot.lon + (Math.random() - 0.5) * 0.01;


      await pool.query(
        'UPDATE robots SET lat=$1, lon=$2, status=$3, updated_at=NOW() WHERE id=$4',
        [newLat, newLon, "moving", robot.id]
      );


      const payload = {
        id: robot.id,
        name: robot.name,
        lat: newLat,
        lon: newLon,
        status: "moving",
        updated_at: new Date().toISOString()
      };


      await redisPub.publish("robot_updates", JSON.stringify(payload));
    }
  } catch (error) {
    console.error("Simulation error:", error);
  }
}

export function startSimulation(interval = 2000) {
  console.log("Robot simulation started...");
  setInterval(simulateStep, interval);
}


