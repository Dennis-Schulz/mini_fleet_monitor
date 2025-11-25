import { useEffect, useState, useRef } from 'react';
import MapOpenlayers from '../../../components/MapOpenlayers.jsx';
import AddRobotForm from '../AddRobotForm/AddRobotForm.jsx';
import styles from './Dashboard.module.css';
import {
  fetchRobots,
  deleteRobot as apiDeleteRobot,
} from '../../../api/robots.js';
import { removeToken } from '../../../utils/token.js';

export default function Dashboard() {
  const [robots, setRobots] = useState([]);
  const wsRef = useRef(null);

  const loadRobots = async () => {
    try {
      const data = await fetchRobots();
      setRobots(data);
    } catch (err) {
      console.error('Failed to load robots:', err);
    }
  };

  useEffect(() => {
    loadRobots();
  }, []);

  useEffect(() => {
    const wsUrl = (
      import.meta.env.VITE_API_URL || 'http://localhost:4000'
    ).replace(/^http/, 'ws');
    wsRef.current = new WebSocket(wsUrl);

    wsRef.current.onopen = () => console.log('WebSocket connected');
    wsRef.current.onmessage = (event) => {
      try {
        const update = JSON.parse(event.data);
        if (update.id) {
          setRobots((prev) =>
            prev.map((r) =>
              r.id === update.id
                ? {
                    ...r,
                    lat: update.lat,
                    lon: update.lon,
                    updated_at: update.updated_at,
                  }
                : r
            )
          );
        }
      } catch (e) {
        console.error('WS message error:', e);
      }
    };

    wsRef.current.onerror = (err) => console.error('WebSocket error:', err);
    wsRef.current.onclose = () => console.log('WebSocket disconnected');

    return () => wsRef.current?.close();
  }, []);

  const deleteRobot = async (id) => {
    try {
      await apiDeleteRobot(id);
      setRobots((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error('Delete robot error:', err);
    }
  };

  const logout = () => {
    removeToken();
    window.location.href = '/login';
  };

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <MapOpenlayers robots={robots} />
      </div>
      <div className={styles.sidebar}>
        <div className={styles.header}>
          <svg
            onClick={() => {
              logout();
            }}
            className={styles.icon}
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
            />
            <path
              fill-rule="evenodd"
              d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
            />
          </svg>
        </div>
        <div className={styles.formContainer}>
          <AddRobotForm setRobots={setRobots} />
        </div>

        <h2>Robots</h2>
        {robots.length === 0 && (
          <div>
            To add robots to the list of available ones, add at least one by
            filling in the field above.
          </div>
        )}

        <ul className={styles.robotsList}>
          {robots.map((r) => (
            <li key={r.id} className={styles.robotItem}>
              <div>
                <strong>{r.name}</strong> — {r.status} <br />
                {r.lat?.toFixed(5)}, {r.lon?.toFixed(5)}
              </div>
              <button
                onClick={() => deleteRobot(r.id)}
                className={styles.deleteButton}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
