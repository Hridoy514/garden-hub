import { FaFacebookF, FaTwitter, FaInstagram, FaLeaf } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-10 mt-10 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaLeaf className="text-secondary" /> GardenHub
          </h2>
          <p className="mt-2 text-sm">
            A Community for Gardeners 🌿 | Grow. Share. Connect.
          </p>
          <p className="text-xs mt-1 opacity-75">
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <h3 className="font-semibold">Connect with us</h3>
          <div className="flex gap-4 mt-2 text-lg">
            <a
              href="#"
              className="hover:text-secondary transition-all duration-200"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="hover:text-secondary transition-all duration-200"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="hover:text-secondary transition-all duration-200"
            >
              <FaInstagram />
            </a>
          </div>
          <div className="mt-4 text-xs space-x-2">
            <a href="#" className="hover:underline">
              Terms
            </a>
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <a href="#" className="hover:underline">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
