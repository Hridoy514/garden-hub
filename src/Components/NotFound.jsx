import { Link } from "react-router";
import { Fade } from "react-awesome-reveal";
import { FaLeaf } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-emerald-200 px-6 py-16 text-center">
      <Fade direction="down" cascade>
        <div className="max-w-lg">
          {/* Sad plant or leaf */}
          <div className="text-8xl mb-4 animate-bounce">🥀</div>

          {/* Fancy heading */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-green-900 drop-shadow-md mb-4 fancy-font">
            Oops! Lost in the Garden?
          </h1>

          <p className="text-lg text-gray-700 mb-6">
            The page you’re looking for doesn’t seem to grow here. It might’ve
            been pruned or never planted. 🌱
          </p>

          {/* Go home button */}
          <Link
            to="/"
            className="btn btn-success rounded-full px-8 py-2 text-lg shadow-md hover:scale-105 transition"
          >
            <FaLeaf className="mr-2" /> Go Back Home
          </Link>

          {/* Decorative leaves */}
          <div className="mt-12 flex justify-center gap-3 animate-pulse text-2xl text-green-500 opacity-50">
            🍃 🍂 🌾 🌿
          </div>
        </div>
      </Fade>
    </div>
  );
};

export default NotFound;
