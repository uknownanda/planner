import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { auth } from "../../service/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Header = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || password.length < 6) {
      setError("Enter a valid email and password (at least 6 characters).");
      return;
    }

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      setShowAuthDialog(false);
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full h-20 bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white px-6 flex justify-between items-center shadow-xl z-50 border-b border-gray-800">
        <div className="text-3xl font-extrabold tracking-wide text-blue-400 drop-shadow-lg">
          <Link to="/" className="hover:text-blue-300 transition">
            WanderAi
          </Link>
        </div>

        <nav className="hidden md:flex space-x-8 text-lg">
          <Link to="/" className="hover:text-blue-300 transition">
            Home
          </Link>
          <Link to="/contact" className="hover:text-blue-300 transition">
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex space-x-4">
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700 shadow-lg"
            >
              Logout
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  setIsSignUp(true);
                  setShowAuthDialog(true);
                }}
                className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 shadow-lg"
              >
                Sign Up
              </button>
              <button
                onClick={() => {
                  setIsSignUp(false);
                  setShowAuthDialog(true);
                }}
                className="bg-green-600 px-5 py-2 rounded-lg hover:bg-green-700 shadow-lg"
              >
                Login
              </button>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <AiOutlineClose size={32} />
          ) : (
            <AiOutlineMenu size={32} />
          )}
        </button>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed top-20 left-0 w-full bg-gray-900 text-white p-8 flex flex-col space-y-6 md:hidden shadow-lg border-b border-gray-700 animate-fadeIn">
          <Link
            to="/"
            className="text-lg hover:text-blue-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/contact"
            className="text-lg hover:text-blue-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>

          {isAuthenticated ? (
            <button
              onClick={() => {
                handleLogout();
                setIsMobileMenuOpen(false);
              }}
              className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700 shadow-lg"
            >
              Logout
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  setIsSignUp(true);
                  setShowAuthDialog(true);
                  setIsMobileMenuOpen(false);
                }}
                className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 shadow-lg"
              >
                Sign Up
              </button>
              <button
                onClick={() => {
                  setIsSignUp(false);
                  setShowAuthDialog(true);
                  setIsMobileMenuOpen(false);
                }}
                className="bg-green-600 px-5 py-2 rounded-lg hover:bg-green-700 shadow-lg"
              >
                Login
              </button>
            </>
          )}
        </div>
      )}

      {showAuthDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-2xl w-96 border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-center text-blue-300">
              {isSignUp ? "Create an Account" : "Welcome Back"}
            </h2>

            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <label className="block mb-1 text-gray-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border border-gray-700 rounded-lg p-2 w-full bg-gray-800 text-white"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-300">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border border-gray-700 rounded-lg p-2 w-full bg-gray-800 text-white"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 shadow-lg"
                >
                  {isSignUp ? "Sign Up" : "Login"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAuthDialog(false)}
                  className="bg-gray-600 px-5 py-2 rounded-lg hover:bg-gray-700 shadow-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
