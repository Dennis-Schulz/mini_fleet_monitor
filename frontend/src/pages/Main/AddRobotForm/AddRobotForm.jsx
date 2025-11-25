import { useState } from 'react';
import Button from '../../../ui/CustomButton/CustomButton.jsx';
import styles from './AddRobotForm.module.css';
import { addRobot } from '../../../api/robots.js';

export default function AddRobotForm({ setRobots }) {
  const [name, setName] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    let finalLat = lat ? Number(lat) : null;
    let finalLon = lon ? Number(lon) : null;

    if ((finalLat == null || finalLon == null) && navigator.geolocation) {
      try {
        const pos = await new Promise((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject)
        );
        finalLat = pos.coords.latitude;
        finalLon = pos.coords.longitude;
      } catch (err) {
        console.error('Geolocation error:', err);
        alert('Cannot get your location. Please enter lat/lon manually.');
        return;
      }
    }

    try {
      const data = await addRobot({ name, lat: finalLat, lon: finalLon });
      setRobots((prev) => [...prev, data.robot]);

      setName('');
      setLat('');
      setLon('');
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error while adding robot');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>Add robot:</h3>

      <input
        type="text"
        placeholder="Robot name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className={styles.input}
      />

      <input
        type="number"
        step="0.00001"
        placeholder="Latitude (optional)"
        value={lat}
        onChange={(e) => setLat(e.target.value)}
        className={styles.input}
      />

      <input
        type="number"
        step="0.00001"
        placeholder="Longitude (optional)"
        value={lon}
        onChange={(e) => setLon(e.target.value)}
        className={styles.input}
      />

      <Button type="submit">Add</Button>
    </form>
  );
}
