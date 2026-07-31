import axios from "axios";

const API_URL = "http://localhost:5000/api/time-entries";

export const getTimeEntries = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const startTimer = async (task) => {
  const response = await axios.post(`${API_URL}/start`, {
    task,
  });
 return response.data;
};

export const stopTimer = async (id) => {
  const response = await axios.put(`${API_URL}/stop/${id}`);
  return response.data;
};