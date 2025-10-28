import React from 'react';

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Member 1",
      role: "Team Lead",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      name: "Member 2",
      role: "Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      name: "Member 3",
      role: "Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      name: "Member 4",
      role: "Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      name: "Member 5",
      role: "Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">About Us</h1>
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            HyperAir is dedicated to providing real-time air quality monitoring solutions
            that help create healthier environments for everyone.
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Our Team</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
              <p className="text-gray-600 font-medium mb-2">{member.role}</p>
              <p className="text-gray-500 text-sm">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}