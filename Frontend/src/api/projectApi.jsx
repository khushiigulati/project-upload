import React from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";


export const getProjects = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};


export const getProjectById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};


export const createProject = async (formData, token) => {
  const res = await axios.post(API_URL, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};


export const updateProject = async (id, formData, token) => {
  const res = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};


export const deleteProject = async (id, token) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
