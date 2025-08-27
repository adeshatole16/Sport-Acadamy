import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="font-bold text-xl text-brand-700">Adip Academy</Link>
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-800">Home</Link>
          <Link to="/contact" className="text-sm text-gray-600 hover:text-gray-800">Contact</Link>
        </div>
        <div className="flex items-center space-x-3">
          {!user ? (
            <Link to="/login" className="btn bg-brand-500 text-white hover:bg-brand-700">Login</Link>
          ) : (
            <>
              {user.role === "student" ? (
                <Link to="/student" className="text-sm px-3 py-2 rounded bg-gray-100">Student</Link>
              ) : (
                <Link to="/coach" className="text-sm px-3 py-2 rounded bg-gray-100">Coach</Link>
              )}
              <button
                onClick={() => {
                  logout();
                  nav("/");
                }}
                className="text-sm px-3 py-2 rounded border"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
