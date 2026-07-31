import { useState, useEffect } from "react";
import { getClients, addClient, updateClient, deleteClient, } from "../services/clientService";
import "../styles/Clients.css";
function Clients() {
    const [showForm, setShowForm] = useState(false);
    const [clients, setClients] = useState([]);
    const [clientName, setClientName] = useState("");
    const [clientEmail, setClientEmail] = useState("");
    const [clientPhone, setClientPhone] = useState("");
    const [hourlyRate, setHourlyRate] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    

    useEffect(() => {
      
  const fetchClients = async () => {
    try {
      const data = await getClients();
      
      setClients(data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchClients();
}, []);

  const handleAddClient = async () => {
    const newClient = {
  name: clientName,
  email: clientEmail,
  company: clientName,
  phone: clientPhone,
  hourlyRate: Number(hourlyRate),
};

    if (isEditing) {
  try {
    const updatedClient = await updateClient(
      clients[editIndex]._id,
      newClient
    );

    const updatedClients = [...clients];
    updatedClients[editIndex] = updatedClient;

    setClients(updatedClients);
    setIsEditing(false);
    setEditIndex(null);
    setShowForm(false);
  } catch (error) {
    console.log(error);
    
  }
}

    try {
  const savedClient = await addClient(newClient);
  setClients([...clients, savedClient]);

  setClientName("");
    setClientEmail("");
    setClientPhone("");
    setHourlyRate("");
    setShowForm(false);
    return;
} catch (error) {
  console.log(error);
  
}

    };

const handleDeleteClient = async (index) => {
  try {
    await deleteClient(clients[index]._id);

    const updatedClients = clients.filter((_, i) => i !== index);
    setClients(updatedClients);
  } catch (error) {
    console.log(error);
  }
};

const handleEditClient = (index) => {
  const client = clients[index];

  setClientName(client.name);
  setClientEmail(client.email);
  setClientPhone(client.phone);
  setHourlyRate(client.hourlyRate);

  setEditIndex(index);
  setIsEditing(true);
  setShowForm(true);
};

  return (
  <div className="clients-container">
      <h1>Clients Page</h1>
      <p>Manage your clients here.</p>
      <button onClick={() =>setShowForm(true)}>Add Client</button>
      {showForm && (
        <div>
            <h2>Add New Client</h2>
           
            <input
              type="text"
              placeholder="Enter Client Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Enter Client Email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter Phone Number"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
            />
            <input
              type="number"
              placeholder="Enter Hourly Rate"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
            />
            <button onClick={handleAddClient}>Save Client</button>
        </div>
)}
      <h2>Client List</h2>

      

      <input
        type="text"
        placeholder="🔍 Search Client..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      

{clients
  .filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .map((client, index) => (
  <div key={index} className="client-card">
    <h3>{client.name}</h3>
    <p>Email: {client.email}</p>
    <p>Phone: {client.phone}</p>
    <p>Hourly Rate: ₹{client.hourlyRate}</p>

<button
  onClick={() => {
    handleEditClient(index)
  }}
>
  Edit
</button>

    <button onClick={() => handleDeleteClient(index)}>
      Delete
    </button>
  </div>
))}
    </div>
  );
}

export default Clients;