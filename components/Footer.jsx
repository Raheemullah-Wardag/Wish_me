import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-black text-white py-10">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">Follow Us</h2>
        <div className="flex justify-center gap-6">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/voguedentalaesthetics/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <FaInstagram size={30} />
          </a>
          {/* Facebook */}
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <FaFacebook size={30} />
          </a>
          {/* Twitter */}
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <FaTwitter size={30} />
          </a>
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <FaLinkedin size={30} />
          </a>
          {/* YouTube */}
          <a
            href="https://www.youtube.com/@RanaHamzaSaifRHS"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <FaYoutube size={30} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
