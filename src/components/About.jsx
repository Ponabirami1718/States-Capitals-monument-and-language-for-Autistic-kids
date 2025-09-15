import React from "react";
//functional component
const About = () => {
  return (
    <div className="min-h-screen bg-white p-10 text-center">
      <h1 className="text-4xl font-bold text-indigo-600">📘 About Learn India</h1>
      <p className="mt-6 text-lg text-amber-800 max-w-3xl mx-auto">
        Learn India is a vibrant educational platform designed for young and special learners to understand Indian geography and culture using visual aids and engaging interfaces.
      </p>
      <div className="mt-8 text-left max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold text-purple-600 mb-2">✨ Key Features:</h2>
        <ul className="list-disc ml-6 text-emerald-700 space-y-2">
          {/* Lists */}
          <li>Capitals and Languages of all Indian States and Union Territories</li>
          <li>Famous Monuments Displayed with Images</li>
          <li>Animated, Responsive, and Kid-Friendly Design</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
