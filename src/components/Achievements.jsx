export default function Achievements() {
  const achievements = [
    {
      icon: "🏆",
      title: "NSSC Winners",
      description: "First place in National Space Science Contest 2024",
      year: "2024",
      color: "from-[#fc5c7d] to-[#6a82fb]"
    },
    {
      icon: "🌟",
      title: "IAAC Excellence",
      description: "Gold Medal in International Astronomy & Astrophysics Competition",
      year: "2023",
      color: "from-[#6a82fb] to-[#00fff7]"
    },
    {
      icon: "📸",
      title: "Astrophotography Award",
      description: "Best Astrophotography submission in Inter-college competition",
      year: "2024",
      color: "from-[#00fff7] to-[#fc5c7d]"
    },
    {
      icon: "🎯",
      title: "Math Olympiad",
      description: "Top 10 finish in National Mathematics Olympiad",
      year: "2023",
      color: "from-[#fc5c7d] to-[#6a82fb]"
    },
    {
      icon: "🚀",
      title: "SpaceCon Success",
      description: "Successfully organized SpaceCon with 1000+ participants",
      year: "2024",
      color: "from-[#6a82fb] to-[#00fff7]"
    },
    {
      icon: "🎓",
      title: "Research Publication",
      description: "Published research paper on stellar classification algorithms",
      year: "2023",
      color: "from-[#00fff7] to-[#fc5c7d]"
    },
    {
      icon: "💡",
      title: "Innovation Award",
      description: "Best Innovation in Space Education at University level",
      year: "2024",
      color: "from-[#fc5c7d] to-[#6a82fb]"
    },
    {
      icon: "🌍",
      title: "Community Outreach",
      description: "Conducted 50+ stargazing sessions for 2000+ students",
      year: "2023-24",
      color: "from-[#6a82fb] to-[#00fff7]"
    }
  ];

  return (
    <section id="achievements" className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Header */}
      <div className="mb-12 md:mb-16 flex flex-col items-center">
        <h2 className="text-[60px] md:text-[120px] text-[#00fff7] text-center leading-tight font-audiowide">
          Achievements
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#fc5c7d] via-[#6a82fb] to-[#00fff7] mt-4"></div>
        <p className="text-lg md:text-xl text-gray-400 text-center mt-6 max-w-2xl font-coolvetica">
          Celebrating our milestones and accomplishments in astronomy, mathematics, and beyond
        </p>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl w-full">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:border-[#6a82fb] transition-all duration-300 hover:shadow-[0_0_30px_rgba(106,130,251,0.3)] hover:scale-105 flex flex-col"
          >
            {/* Gradient Overlay on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-all duration-300`}></div>
            
            <div className="relative z-10 flex flex-col items-center text-center h-full">
              {/* Icon */}
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {achievement.icon}
              </div>

              {/* Year Badge */}
              <div className={`bg-gradient-to-r ${achievement.color} px-3 py-1 rounded-full text-white text-xs font-semibold mb-3`}>
                {achievement.year}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3 font-coolvetica group-hover:text-[#00fff7] transition-colors duration-300">
                {achievement.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed flex-grow">
                {achievement.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics Bar */}
      <div className="mt-16 w-full max-w-6xl">
        <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
          <h3 className="text-2xl md:text-3xl text-center text-[#00fff7] font-audiowide mb-8">
            By The Numbers
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] mb-2 font-audiowide">
                15+
              </div>
              <div className="text-sm md:text-base text-gray-400 font-coolvetica">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6a82fb] to-[#00fff7] mb-2 font-audiowide">
                5+
              </div>
              <div className="text-sm md:text-base text-gray-400 font-coolvetica">Publications</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00fff7] to-[#fc5c7d] mb-2 font-audiowide">
                2000+
              </div>
              <div className="text-sm md:text-base text-gray-400 font-coolvetica">People Reached</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] mb-2 font-audiowide">
                50+
              </div>
              <div className="text-sm md:text-base text-gray-400 font-coolvetica">Events Organized</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-12 text-center">
        <p className="text-lg text-gray-300 mb-6 font-coolvetica">
          Want to be part of our success story?
        </p>
        <a
          href="#faq"
          className="inline-block px-8 py-3 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(106,130,251,0.5)] transition-all duration-300 hover:scale-105 font-coolvetica"
        >
          Join Nakshatra
        </a>
      </div>
    </section>
  );
}
