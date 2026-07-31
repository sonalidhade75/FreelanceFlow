import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>Welcome to FreelanceFlow</h1>

      <p>
        Find freelance projects, connect with clients,
        and grow your career.
      </p>

      <div className="home-buttons">
        <button
          className="home-btn"
          onClick={() => navigate("/projects")}
        >
          Explore Projects
        </button>

        <button
          className="home-btn"
          onClick={() => navigate("/register")}
        >
          Join Now
        </button>
      </div>
    </div>
  );
}

export default Home;