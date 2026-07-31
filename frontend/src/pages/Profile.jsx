import { useState, useEffect } from "react";
import "./Profile.css";
import { getClients } from "../services/clientService";
import { getProjects } from "../services/projectService";


function Profile() {
  const [user] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});
const [clients, setClients] = useState([]);
const [projects, setProjects] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    try {
      const clientData = await getClients();
      const projectData = await getProjects();

      setClients(clientData);
      setProjects(projectData);
    } catch (error) {
      console.log(error);
    }
  };

  fetchData();
}, []);

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-avatar">
          👤
        </div>

        <h2>{user?.name || "User"}</h2>
       <p className="role">{user?.role || "Client"}</p>

        <div className="profile-details">
         <p><strong>Email:</strong> {user?.email || "No Email"}</p>
          <p><strong>Role:</strong> Client</p>
          <p><strong>Projects:</strong> {projects.length}</p>
          <p><strong>Clients:</strong> {clients.length}</p>
        </div>

        <button className="edit-btn">
          Edit Profile
        </button>

      </div>
    </div>
  );
}

export default Profile;