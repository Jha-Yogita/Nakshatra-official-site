export default function Reviews() {
  const reviews = [
    {
      name: "Aditya Kumar",
      role: "Alumni, Class of 2023",
      review: "Nakshatra gave me a platform to explore my passion for astronomy. The stargazing sessions and workshops were life-changing experiences that shaped my career in astrophysics.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Sneha Patel",
      role: "Alumni, Class of 2022",
      review: "Being part of Nakshatra's SpaceCon team was incredible. The society taught me leadership, teamwork, and the beauty of mathematical thinking. Forever grateful!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "Rohan Gupta",
      role: "Alumni, Class of 2024",
      review: "From participating in NSSC to organizing Mathrix, every moment with Nakshatra was enriching. The community here is supportive and genuinely passionate about learning.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
      name: "Meera Reddy",
      role: "Alumni, Class of 2023",
      review: "Nakshatra introduced me to astrophotography and computational mathematics. The exposure and opportunities here are unmatched. Highly recommend joining!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
      name: "Kabir Singh",
      role: "Alumni, Class of 2021",
      review: "The best decision I made in college was joining Nakshatra. The friendships, knowledge, and memories I gained here are priceless. This society truly rocks!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
    },
    {
      name: "Divya Nair",
      role: "Alumni, Class of 2022",
      review: "Nakshatra's events are always well-organized and thought-provoking. The society fostered my love for space science and helped me connect with like-minded individuals.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section id="reviews" className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Header */}
      <div className="mb-12 md:mb-16 flex flex-col items-center">
        <h2 className="text-[60px] md:text-[120px] text-[#00fff7] text-center leading-tight font-audiowide">
          Testimonials
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#fc5c7d] via-[#6a82fb] to-[#00fff7] mt-4"></div>
        <p className="text-lg md:text-xl text-gray-400 text-center mt-6 max-w-2xl font-coolvetica">
          Hear from our alumni about their experiences with Nakshatra
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl w-full">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:border-[#6a82fb] transition-all duration-300 hover:shadow-[0_0_30px_rgba(106,130,251,0.3)] hover:scale-105 flex flex-col"
          >
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6a82fb]/0 to-[#fc5c7d]/0 group-hover:from-[#6a82fb]/10 group-hover:to-[#fc5c7d]/10 rounded-2xl transition-all duration-300"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              {/* Quote Icon */}
              <div className="text-4xl text-[#6a82fb] mb-4 opacity-50">"</div>

              {/* Review Text */}
              <p className="text-gray-300 leading-relaxed mb-6 flex-grow font-coolvetica">
                {review.review}
              </p>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-[#fc5c7d]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#6a82fb] group-hover:border-[#00fff7] transition-colors duration-300">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold font-coolvetica">
                    {review.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {review.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <p className="text-lg text-gray-300 mb-6 font-coolvetica">
          Want to share your experience? Join us and create your own story!
        </p>
      </div>
    </section>
  );
}