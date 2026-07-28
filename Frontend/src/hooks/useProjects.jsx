import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/projects");
      setProjects(res.data);
    } finally {
      setLoading(false);
    }
  };

  
  const fetchProjectById = async (id) => {
    setLoading(true);
    try {
      const res = await axios.get(`/projects/${id}`);
      setProject(res.data);
    } finally {
      setLoading(false);
    }
  };

  
  const addProject = async (projectData) => {
    const res = await axios.post("/projects", projectData);
    return res.data;
  };

  
  const updateProject = async (id, projectData) => {
    const res = await axios.put(`/projects/${id}`, projectData);
    return res.data;
  };

  
  const deleteProject = async (id) => {
    const res = await axios.delete(`/projects/${id}`);
    return res.data;
  };

  return {
    projects,
    project,
    loading,
    fetchProjects,
    fetchProjectById,
    addProject,
    updateProject,
    deleteProject,
  };
};