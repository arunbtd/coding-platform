import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";

const ProblemsPage = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProblems = async () => {
      try {
        const data = await api.getAllProblems();
        setProblems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProblems();
  }, []);

  if (loading) return <p>Loading problems...</p>;

  return (
    <section>
      <h1>Problems</h1>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Difficulty</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((problem) => (
            <tr key={problem._id}>
              <td>
                <Link to={`/problems/${problem.slug}`}>{problem.title}</Link>
              </td>
              <td>{problem.difficulty}</td>
              <td>{problem.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default ProblemsPage;
