import { useState, useEffect } from "react";
import "../styles/Invoice.css";

import { getClients } from "../services/clientService";
import { getProjects } from "../services/projectService";
import { createInvoice, getInvoices, markInvoiceAsPaid, } from "../services/invoiceService";
import jsPDF from "jspdf";

function Invoice() {
    const [projectName, setProjectName] = useState("");
    const [clientName, setClientName] = useState("");
    const [hourlyRate, setHourlyRate] = useState("");
    const [hoursWorked, setHoursWorked] = useState("");
    const [showInvoice, setShowInvoice] = useState(false);
    const [clients, setClients] = useState([]);
    const [projects, setProjects] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");


    const calculateInvoice = () => {
      return Number(hourlyRate) * Number(hoursWorked);
    };
    const downloadPDF = (invoice) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("FreelanceFlow Invoice", 20, 20);

  doc.setFontSize(12);
  doc.text(`Project: ${invoice.project?.title}`, 20, 40);
  doc.text(`Client: ${invoice.client?.name}`, 20, 50);
  doc.text(`Hours Worked: ${invoice.totalHours}`, 20, 60);
  doc.text(`Hourly Rate: ₹${invoice.hourlyRate}`, 20, 70);
  doc.text(`Total Amount: ₹${invoice.amount}`, 20, 80);
  doc.text(`Status: ${invoice.status}`, 20, 90);

  doc.save(`Invoice-${invoice._id}.pdf`);
};


    useEffect(() => {
  const fetchData = async () => {
  try {
    const clientData = await getClients();
    const projectData = await getProjects();
    const invoiceData = await getInvoices();

    setClients(clientData);
    setProjects(projectData);
    setInvoices(invoiceData);
  } catch (error) {
    console.log(error);
  }
};

  fetchData();
}, []);
  return (
    <div className="invoice-container">
      <h1>Invoice</h1>
      <p>Generate and manage invoices here.</p>

      <h2>Create Invoice</h2>

<div className="invoice-filters">
  

  <div className="search-box">
  <input
    type="text"
    placeholder="🔍 Search Invoice..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  </div>

  <select
  className3="status-filter"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All</option>
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
  </select>
</div>

<div className="invoice-selects">
  <select
    value={projectName}
    onChange={(e) => setProjectName(e.target.value)}
  >
    <option value="">Select Project</option>

    {projects.map((project) => (
      <option key={project._id} value={project._id}>
        {project.title}
      </option>
    ))}
  </select>

  <select
    value={clientName}
    onChange={(e) => setClientName(e.target.value)}
  >
    <option value="">Select Client</option>

    {clients.map((client) => (
      <option key={client._id} value={client._id}>
        {client.name}
      </option>
    ))}
  </select>
</div>

<input
  type="number"
  placeholder="Enter Hourly Rate"
  value={hourlyRate}
  onChange={(e) => setHourlyRate(e.target.value)}
/>

<input
  type="number"
  placeholder="Enter Hours Worked"
  value={hoursWorked}
  onChange={(e) => setHoursWorked(e.target.value)}
/>

<button
  onClick={async () => {
    const invoiceData = {
      client: clientName,
      project: projectName,
      totalHours: Number(hoursWorked),
      hourlyRate: Number(hourlyRate),
      amount: calculateInvoice(),
    };

    try {
      await createInvoice(invoiceData);

      const updatedInvoices = await getInvoices();
      setInvoices(updatedInvoices);

      setShowInvoice(true);

      alert("Invoice Created Successfully!");
    } catch (error) {
      console.log(error);
    }
  }}
>
  Generate Invoice
</button>

{showInvoice && (
  <div className="invoice-card">
    <h2>Invoice Details</h2>

    <p>
  <strong>Project:</strong>{" "}
  {projects.find((project) => project._id === projectName)?.title}
</p>

<p>
  <strong>Client:</strong>{" "}
  {clients.find((client) => client._id === clientName)?.name}
</p>
    <p><strong>Hourly Rate:</strong> ₹{hourlyRate}</p>
    <p><strong>Hours Worked:</strong> {hoursWorked}</p>

    <h3>Total Amount: ₹{calculateInvoice()}</h3>
  </div>
)}

<h2>All Invoices</h2>

<table className="invoice-table">
  <thead>
    <tr>
      <th>Project</th>
      <th>Client</th>
      <th>Hours</th>
      <th>Rate</th>
      <th>Amount</th>
      <th>Status</th>
      <th>Download</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
  {invoices
  .filter((invoice) => {
    const matchesSearch =
      invoice.project?.title
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      invoice.client?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  })
  .map((invoice) => (
    <tr key={invoice._id}>
      <td>{invoice.project?.title}</td>
      <td>{invoice.client?.name}</td>
      <td>{invoice.totalHours}</td>
      <td>₹{invoice.hourlyRate}</td>
      <td>₹{invoice.amount}</td>
      <td>{invoice.status}</td>

      <td>
        <button className="download-btn" onClick={() => downloadPDF(invoice)}>
          Download PDF
        </button>
      </td>

      <td>
        {invoice.status === "Pending" ? (
          <button
            className="paid-btn"
            onClick={async () => {
              try {
                await markInvoiceAsPaid(invoice._id);

                const updatedInvoices = await getInvoices();
                setInvoices(updatedInvoices);

                alert("Invoice marked as Paid!");
              } catch (error) {
                console.log(error);
              }
            }}
          >
            Mark as Paid
          </button>
        ) : (
          <span style={{ color: "green", fontWeight: "bold" }}>
            ✅ Paid
          </span>
        )}
      </td>
    </tr>
  ))}
</tbody>
</table>
    </div>

  );
}


export default Invoice;