import Jo from "../images/Jo.JPG";
import Fone from "../images/Namfone.jpeg";
import Touy from "../images/Touy.jpeg";

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Mr. Phunthavee Soundala",
      role: "Team Leader",
      description:
        "I am the leader of this project. Let's make the world a better place together!",
      image: Jo,
    },
    {
      name: "Mr. Phoudthasone Chanthavongsa",
      role: "Hardware Developer",
      description: "Drink beer with me?",
      image: Touy,
    },
    {
      name: "Mr. Phaphon Phonboulom ",
      role: "Software Developer",
      description: "I am GAY!!!",
      image: Jo,
    },
    {
      name: "Ms. Namfone Chanthanakhone",
      role: "Designer",
      description:
        "Sometimes you need to sleep hard to make your dreams come true.",
      image: Fone,
    },
    {
      name: "Ms. Mouktavanh Vonglokham",
      role: "Documentation",
      description: "Friendship is just the name of the bridge (In Laos).",
      image: Jo,
    },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-8 animate-fadeIn flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
          About Us
        </h1>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-all duration-300 mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed text-center">
            HyperAir is dedicated to providing real-time air quality monitoring
            solutions that help create healthier environments for everyone. We
            believe that access to accurate environmental data is essential for
            making informed decisions about our health and well-being.
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
          Our Team
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md hover:border-gray-300 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden border-4 border-gray-100 group-hover:border-blue-200 group-hover:scale-110 transition-all duration-300 shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                {member.name}
              </h3>
              <p className="text-gray-600 font-medium mb-2 text-center text-sm">
                {member.role}
              </p>
              <p className="text-gray-500 text-sm text-center">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
