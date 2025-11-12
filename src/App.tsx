import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LibraryPage from './pages/LibraryPage';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import { useAdminAuth } from './hooks/useAdminAuth';

function App() {
  const { isAuthenticated } = useAdminAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LibraryPage />} />
        <Route 
          path="/admin/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/admin" replace />
            ) : (
              <AdminLogin />
            )
          } 
        />
        <Route 
          path="/admin" 
          element={
            isAuthenticated ? (
              <AdminLayout />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          } 
        />
        <Route 
          path="/admin/*" 
          element={
            isAuthenticated ? (
              <AdminLayout />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;