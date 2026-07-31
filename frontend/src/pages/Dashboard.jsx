import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getClients } from "../services/clientService";
import { getProjects } from "../services/projectService";
import { getTasks } from "../services/taskService";
import { getInvoices } from "../services/invoiceService";
import "./Dashboard.css";
function Dashboard() {
  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const clientData = await getClients();
      const projectData = await getProjects();
      const taskData = await getTasks();
      const invoiceData = await getInvoices();

      setClients(clientData);
      setProjects(projectData);
      setTasks(taskData);
      setInvoices(invoiceData);
    } catch (error) {
      console.log(error);
    }
  };

  fetchDashboardData();
}, []);

const totalRevenue = invoices.reduce(
  (total, invoice) => total + Number(invoice.amount),
  0
);

const pendingInvoices = invoices.filter(
  (invoice) => invoice.status === "Pending"
).length;
   
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <h2>Welcome, Sonali 👋</h2>
      <p>You are logged in successfully.</p>
      <p>Role: Client</p>

      

      <div className="dashboard-header">
        <h3>🚀 Quick Actions</h3>
        <p>Manage your FreelanceFlow project from one place.</p>
      </div>

      <div className="dashboard-cards">

<Link to="/clients" className="dashboard-card">
  <h3>👤 Clients</h3>
  <h2>{clients.length}</h2>
  <p>Total Clients</p>
</Link>

<Link to="/projects" className="dashboard-card">
  <h3>📁 Projects</h3>
  <h2>{projects.length}</h2>
  <p>Total Projects</p>
</Link>

<Link to="/invoice" className="dashboard-card">
  <h3>💼 Invoices</h3>
  <h2>{invoices.length}</h2>
  <p>Total Invoices</p>
</Link>
        

<Link to="/tasks" className="dashboard-card">
  <h3>✅ Tasks</h3>
  <h2>{tasks.length}</h2>
  <p>Total Tasks</p>
</Link>

<div className="dashboard-card">
  <h3>💰 Revenue</h3>
  <h2>₹{totalRevenue}</h2>
  <p>Total Revenue</p>
</div>

<div className="dashboard-card">
  <h3>⏳ Pending</h3>
  <h2>{pendingInvoices}</h2>
  <p>Pending Invoices</p>
</div>
      </div>
    </div>
  );
}

export default Dashboard;