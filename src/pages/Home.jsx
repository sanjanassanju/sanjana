// src/pages/Home.jsx
import profilePic from "../assets/sanjana.jpg"; // ✅ make sure the path is correct

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white p-8">
      {/* Profile Image */}
      <img
        src={profilePic} // ✅ now using the imported image
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-white"
      />

      {/* Name */}
      <h2 className="text-2xl font-semibold mt-4">Sanjana S</h2>

      {/* Heading */}
      <h1 className="text-4xl font-bold mt-2">
        Welcome to My Portfolio 🚀
      </h1>

      {/* Description */}
      <p className="mt-4 text-lg text-gray-100 max-w-xl">
        This is the Home page of my React Portfolio.
      </p>
    </div>
  );
}
