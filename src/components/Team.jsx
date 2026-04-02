export default function Team() {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Faculty Advisor",
      specialization: "Astrophysics",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "Arjun Sharma",
      role: "President",
      specialization: "Space Enthusiast",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Priya Mehta",
      role: "Vice President",
      specialization: "Mathematics",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
      name: "Rahul Verma",
      role: "Technical Lead",
      specialization: "Astronomy",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
      name: "Ananya Singh",
      role: "Events Coordinator",
      specialization: "Outreach",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"
    },
    {
      name: "Vikram Patel",
      role: "Creative Head",
      specialization: "Design",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
    },
    {
      name: "Neha Reddy",
      role: "Social Media Manager",
      specialization: "Communications",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop"
    },
    {
      name: "Karthik Iyer",
      role: "Treasurer",
      specialization: "Finance",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section id="team" className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Header */}
      <div className="mb-12 md:mb-16 flex flex-col items-center">
        <h2 className="text-[60px] md:text-[120px] text-[#00fff7] text-center leading-tight font-audiowide">
          Our Team
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#fc5c7d] via-[#6a82fb] to-[#00fff7] mt-4"></div>
        <p className="text-lg md:text-xl text-gray-400 text-center mt-6 max-w-2xl font-coolvetica">
          Meet the passionate individuals driving Nakshatra's mission to explore the cosmos and mathematics
        </p>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl w-full">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:border-[#6a82fb] transition-all duration-300 hover:shadow-[0_0_30px_rgba(106,130,251,0.3)] hover:scale-105"
          >
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6a82fb]/0 to-[#fc5c7d]/0 group-hover:from-[#6a82fb]/10 group-hover:to-[#fc5c7d]/10 rounded-2xl transition-all duration-300"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              {/* Member Image */}
              <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-[#6a82fb] group-hover:border-[#fc5c7d] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(252,92,125,0.5)]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Member Info */}
              <h4 className="text-xl font-semibold text-white mb-1 text-center font-coolvetica group-hover:text-[#00fff7] transition-colors duration-300">
                {member.name}
              </h4>
              <p className="text-[#6a82fb] font-medium text-sm mb-2 text-center group-hover:text-[#fc5c7d] transition-colors duration-300">
                {member.role}
              </p>
              <p className="text-gray-400 text-xs text-center">
                {member.specialization}
              </p>

              {/* Social Links (Optional) */}
              <div className="flex gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#6a82fb] transition-colors duration-200"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00fff7] transition-colors duration-200"
                  aria-label={`${member.name}'s Email`}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Join Team CTA */}
      <div className="mt-16 text-center">
        <p className="text-lg text-gray-300 mb-6 font-coolvetica">
          Interested in joining our team? We're always looking for passionate individuals!
        </p>
        <a
          href="#faq"
          className="inline-block px-8 py-3 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(106,130,251,0.5)] transition-all duration-300 hover:scale-105 font-coolvetica"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}