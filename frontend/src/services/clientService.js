import axios from "axios";
import API_BASE_URL from "./api";

const API_URL = `${API_BASE_URL}/clients`;

export const getClients = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addClient = async (clientData) => {
  const response = await axios.post(API_URL, clientData);
  return response.data;
};

export const updateClient = async (id, clientData) => {
  const response = await axios.put(`${API_URL}/${id}`, clientData);
  return response.data;
};

export const deleteClient = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};