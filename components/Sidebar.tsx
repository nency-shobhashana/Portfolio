import Image from 'next/image';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaStackOverflow, FaDownload } from 'react-icons/fa';


const Sidebar = () => {
  return (
    <div className="fixed top-0 left-0 h-full w-75 bg-gray-800 text-white p-6">
      <div className="flex flex-col items-center space-y-4">
        {/* Profile Image */}
        <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
          <Image
            src="/profile.jpeg" // Replace with your image path
            alt="Profile Picture"
            width={128}
            height={128}
            className="object-cover"
          />
        </div>
        

        {/* Name and Designation */}
        <h2 className="text-2xl font-semibold">Nency Shobhashana</h2>
        <p className="text-lg text-gray-400">Web Developer</p>

        {/* Contact Information */}
        <div className="mt-6 space-y-4 text-gray-300">
          <div className="flex items-center">
            <FaPhoneAlt className="mr-2" />
            <span>+1 647 676 0708</span>
          </div>
          <div className="flex items-center">
            <FaEnvelope className="mr-2" />
            <span>emailtonency@gmail.com</span>
          </div>
          <div className="flex items-center">
            <FaMapMarkerAlt className="mr-2" />
            <span>Grater Toronto Area, ON, Canada</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="mt-6 flex space-x-6 text-gray-300">
          {/* Email Link */}
          <a href="mailto:emailtonency@gmail.com" target="_blank" rel="noopener noreferrer">
            <FaEnvelope className="text-2xl hover:text-blue-500" />
          </a>

          {/* LinkedIn Link */}
          <a href="https://www.linkedin.com/in/nencys/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-2xl hover:text-blue-600" />
          </a>

          {/* GitHub Link */}
          <a href="https://github.com/nency-shobhashana" target="_blank" rel="noopener noreferrer">
            <FaGithub className="text-2xl hover:text-gray-400" />
          </a>

          {/* StackOverflow Link */}
          <a href="https://stackoverflow.com/users/8938953/" target="_blank" rel="noopener noreferrer">
            <FaStackOverflow className="text-2xl hover:text-orange-600" />
          </a>

          {/* Download Resume Link */}
          <a href="/NencyShobhashana2025.pdf" download>
            <FaDownload className="text-2xl hover:text-green-500" />
          </a>
        </div>

      </div>
    </div>
  );
};

export default Sidebar;

