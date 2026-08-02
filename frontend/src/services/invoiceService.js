import axios from "axios";
import API_BASE_URL from "./api";

const API_URL = `${API_BASE_URL}/invoices`;

export const getInvoices = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createInvoice = async (invoiceData) => {
  const response = await axios.post(API_URL, invoiceData);
  return response.data;
};

export const markInvoiceAsPaid = async (id) => {
  const response = await axios.put(`${API_URL}/${id}/pay`);
  return response.data;
};