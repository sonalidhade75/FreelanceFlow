import axios from "axios";
import API_BASE_URL from "./api";

const API_URL = `${API_BASE_URL}/projects`;

export const getProjects = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addProject = async (projectData) => {
  const response = await axios.post(API_URL, projectData);
  return response.data;
};

export const updateProject = async (id, projectData) => {
  const response = await axios.put(`${API_URL}/${id}`, projectData);
  return response.data;
};

export const deleteProject = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};