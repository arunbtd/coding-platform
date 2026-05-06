import { useEffect, useState } from "react";
import { api } from "../api/client";

const LeaderboardPage = () => {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getLeaderboard();
        setRows(data);
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, []);

  return (
    <section>
      <h1>Leaderboard</h1>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.name}-${row.rank}`}>
              <td>{row.rank}</td>
              <td>{row.name}</td>
              <td>{row.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default LeaderboardPage;
