import { useState, useEffect } from "react";
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../services/projectService";
import { getClients } from "../services/clientService";
import "../styles/Projects.css";

function Projects() {
  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [editProjectIndex, setEditProjectIndex] = useState(null);
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [projectName, setProjectName] = useState("");
  const [projectBudget, setProjectBudget] = useState("");
  const [projectClient, setProjectClient] = useState("");
  const [projectStatus, setProjectStatus] = useState("");

  useEffect(() => {
  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      
      setProjects(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchClients = async () => {
  try {
    const data = await getClients();
    
    setClients(data);
  } catch (error) {
    console.log(error);
  }
};

  fetchProjects();
  fetchClients();
}, []);

  const handleAddProject = async () => {
  const newProject = {
    title: projectName,
    budget: projectBudget,
    client: projectClient,
    status: projectStatus,
  };

  if (isEditingProject) {
  try {
    const updatedProject = await updateProject(
      projects[editProjectIndex]._id,
      newProject
    );

    const updatedProjects = [...projects];
    updatedProjects[editProjectIndex] = updatedProject;

    setProjects(updatedProjects);
    setIsEditingProject(false);
    setEditProjectIndex(null);
    setShowForm(false);

    setProjectName("");
    setProjectBudget("");
    setProjectClient("");
    setProjectStatus("");
    return;

  } catch (error) {
    console.log(error);
    
  }
}

  try {
  const savedProject = await addProject(newProject);

  setProjects([...projects, savedProject]);

  setProjectName("");
  setProjectBudget("");
  setProjectClient("");
  setProjectStatus("");
  setShowForm(false);

  return;
} catch (error) {
  console.log(error);
  return;
}

  
};

const handleDeleteProject = async (index) => {
  try {
    await deleteProject(projects[index]._id);

    const updatedProjects = projects.filter((_, i) => i !== index);
    setProjects(updatedProjects);
  } catch (error) {
    console.log(error);
  }
};
const handleEditProject = (index) => {
  const project = projects[index];

  setProjectName(project.title);
  setProjectBudget(project.budget);
  setProjectClient(project.client?._id);
  setProjectStatus(project.status);

  setEditProjectIndex(index);
  setIsEditingProject(true);
  setShowForm(true);
};

return(
    <div className="projects">
      <h1>Projects</h1>
      <p>Manage your projects here</p>

      <button onClick={() => setShowForm(true)}>
        Add Project
      </button>

      {showForm && (
        <div>
          <h2>Add New Project</h2>
          <input
            type="text"
            placeholder="Enter Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter Project Budget"
            value={projectBudget}
            onChange={(e) => setProjectBudget(e.target.value)}
          />

          <select
            value={projectClient}
            onChange={(e) => setProjectClient(e.target.value)}
          >
            <option value="">Select Client</option>

            {clients.map((client) => (
              <option key={client._id} value={client._id}>
                       {client.name}
              </option>
             ))}
          </select>

          <select
            value={projectStatus}
            onChange={(e) => setProjectStatus(e.target.value)}
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>

          <button onClick={handleAddProject}>
            Save Project
          </button>
        </div>
      )}

      <h2>Project List</h2>

      <input
        type="text"
        placeholder="🔍 Search Project..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />



{projects
  .filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .map((project, index) => (
  <div key={index} className="project-card">
    <h3>{project.title}</h3>
    <p>Budget: ₹{project.budget}</p>
    <p>Client: {project.client?.name}</p>
    <p>Status: {project.status}</p>
    <button onClick={() => handleEditProject(index)}>
      Edit
    </button>
    <button onClick={() => handleDeleteProject(index)}>
      Delete
    </button>
    
  </div>
))}

      
   </div>
  );
}

export default Projects;