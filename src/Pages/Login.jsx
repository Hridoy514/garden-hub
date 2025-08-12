import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { toast } from "react-toastify";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import app from "../firebase.init";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const auth = getAuth(app);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("🌿 Logged in successfully!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success("🌼 Google login successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-lime-100 to-emerald-100 dark:from-gray-800 dark:via-gray-900 dark:to-black transition-colors duration-300 px-4 pt-20 pb-14 rounded-2xl">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md border border-green-200 dark:border-green-900">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-green-700 dark:text-green-200">
          🌱 Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-green-900 dark:text-green-100">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 border-green-300 dark:border-green-600 text-green-900 dark:text-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-700"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-green-900 dark:text-green-100">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 border-green-300 dark:border-green-600 text-green-900 dark:text-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-700"
              required
            />
          </div>

          <div className="text-right text-sm">
            <Link
              to="/forgot-password"
              state={{ email }}
              className="text-green-600 dark:text-green-300 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Login
          </button>
        </form>

        <div className="my-4 text-center text-sm text-gray-500 dark:text-gray-400">
          or login with
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border border-gray-300 dark:border-gray-600 py-2 rounded-lg hover:bg-green-100 dark:hover:bg-gray-700 transition"
        >
          <img
            src="https://img.icons8.com/color/24/google-logo.png"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Login with Google
          </span>
        </button>

        <p className="mt-5 text-sm text-center text-gray-600 dark:text-gray-400">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-green-600 hover:underline dark:text-green-300"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
