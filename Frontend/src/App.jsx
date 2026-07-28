import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import SubNavbar from "./components/SubNavbar";
import Footer from "./components/Footer";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Upload from "./pages/Upload";
import Home from "./pages/Home";

import ProjectList from "./pages/projects/ProjectList";
import ProjectDetails from "./pages/projects/ProjectDetails";

import AdminProjectList from "./pages/projects/AdminProjectList";
import AdminAddProject from "./pages/projects/AdminAddProject";
import AdminEditProject from "./pages/projects/AdminEditProject";

import Cart from "./pages/Cart";
import AdminDashboard from "./layouts/AdminDashboard";


function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {}
      <Navbar />
      <SubNavbar />

      {}
      <main className="flex-1 bg-gray-50">
        <Routes>
          {}
          <Route path="/" element={<Home />} />

          {}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/contact" element={<Contact />} />

          {}
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />

          {}
          <Route path="/cart" element={<Cart />} />

          {}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          >
            <Route path="projects" element={<AdminProjectList />} />
            <Route path="projects/add" element={<AdminAddProject />} />
            <Route path="projects/edit/:id" element={<AdminEditProject />} />
            <Route path="uploads" element={<Upload />} />
          </Route>

          {}
          <Route path="*" element={<h1 className="text-center mt-10 text-red-600">404 Not Found</h1>} />
        </Routes>
      </main>

      {}
      <Footer />
    </div>
  );
}

export default App;