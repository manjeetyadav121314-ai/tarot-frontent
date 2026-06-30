export default function MidPageSeven() {
  const cards = [
    {
      icon: "☾",
      title: "Your Soul's Foundation",
      desc: "Explore the energies, experiences, and life lessons that have shaped your path and continue to influence your journey.",
    },
    {
      icon: "☀",
      title: "Your Present Energy",
      desc: "Gain clarity on the forces currently surrounding you, revealing opportunities, challenges, and important choices ahead.",
    },
    {
      icon: "⭐",
      title: "What Lies Ahead",
      desc: "Discover the potential themes, transitions, and possibilities emerging in the next chapter of your life.",
    },
    {
      icon: "↗",
      title: "Purpose & Life Direction",
      desc: "Uncover hidden strengths, talents, and intuitive guidance to help align with your true calling and highest potential.",
    },
    {
      icon: "♡",
      title: "Love & Relationship Insights",
      desc: "Understand relationship dynamics, emotional patterns, and the energies influencing your connections with others.",
    },
    {
      icon: "✉",
      title: "Practical Tarot Guidance",
      desc: "Receive actionable wisdom, empowering reflections, and spiritual practices inspired by your tarot reading.",
    },
  ];

  return (
    <section className="bg-[#f8f2ef] py-5 px-15">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-serif text-[#2d140f] leading-tight mb-5">
          Unlock the Wisdom Hidden in Your Tarot Journey
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#4d120b] rounded-2xl border border-[#8d5a2f] p-3 shadow-lg hover:scale-105 duration-300"
            >
              <div className="w-8 h-8 rounded-xl border border-[#9d6a3b] bg-[#6d3115] flex items-center justify-center text-yellow-400 text-[11px]">
                {card.icon}
              </div>

              <h3 className="mt-5 text-md font-serif text-white">
                {card.title}
              </h3>

              <p className="mt-4 text-[#f5e6dd] text-[8px]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}