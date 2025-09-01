export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-gray-200 py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left Side - Copyright */}
        <p className="text-sm">
          © {new Date().getFullYear()} Sanjana. All rights reserved.
        </p>

        {/* Right Side - Social Links */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" className="hover:text-yellow-300 transition">GitHub</a>

          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" className="hover:text-yellow-300 transition">LinkedIn</a>

          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" className="hover:text-yellow-300 transition">Email</a>

          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" className="hover:text-yellow-300 transition">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
