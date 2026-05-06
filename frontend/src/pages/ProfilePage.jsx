import { useAuth } from "../context/useAuth";

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return <p>Loading profile...</p>;

  return (
    <section>
      <h1>Profile</h1>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Role:</strong> {user.role}
      </p>
      <p>
        <strong>Score:</strong> {user.score}
      </p>
      <p>
        <strong>Solved Problems:</strong> {user.solvedProblems?.length || 0}
      </p>
    </section>
  );
};

export default ProfilePage;
