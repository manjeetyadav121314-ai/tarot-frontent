import React from "react";
import { Check } from "lucide-react";

const ComparisonSection = () => {
  const rows = [
    {
      left: 'Focuses on "What will happen?"',
      right: "Learn how to ask empowering questions",
    },
    {
      left: "Looks for answers outside yourself",
      right: "Develop trust in your own intuition",
    },
    {
      left: "Offers momentary insight",
      right: "Build a framework for ongoing clarity",
    },
    {
      left: "Provides card meanings",
      right: "Understand how to interpret messages in context",
    },
    {
      left: "Creates dependency on readings",
      right: "Learn tools you can use independently",
    },
    {
      left: "Focuses on outcomes",
      right: "Focuses on conscious choices and direction",
    },
  ];

  return (
    <section className="bg-[#faf6ef] py-16 px-5">
      <div className="max-w-6xl  mx-auto">
        <h2 className="text-center font-serif text-4xl md:text-6xl font-bold text-[#2f170f]">
          Beyond <span className="text-[#b5643d]">Predictions.</span> Towards
          Clarity.
        </h2>
        <div className="overflow-x-auto mx-auto">
          <div className="mt-12 min-w-[600px] overflow-hidden rounded-2xl border border-[#d7c8b6] shadow-lg">
            <div className="grid grid-cols-2">
              <div className="bg-[#ece4d0] p-6">
                <h3 className="uppercase tracking-widest text-[#6b4423] font-bold text-sm">
                  Typical Tarot Reading
                </h3>
              </div>

              <div className="bg-[#4c120d] p-6">
                <h3 className="uppercase tracking-widest text-[#f3c348] font-bold text-sm">
                  What You'll Discover In This Webinar
                </h3>
              </div>
            </div>

            {rows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-2 md:grid-cols-2 border-t border-[#d7c8b6]"
              >
                <div className="bg-[#f5efe3] p-5 text-[#5c4435] text-[15px]">
                  {row.left}
                </div>

                <div className="bg-[#fbf8f2] p-5 flex items-start gap-3">
                  <Check size={18} className="text-[#d89b00] mt-1 shrink-0" />
                  <span className="text-[#5b1d14] text-[15px] font-medium">
                    {row.right}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center italic text-[#3d2d25] text-[15px] md:text-lg">
          This webinar isn&apos;t about telling you the future. It&apos;s about
          helping you understand yourself more deeply so you can create it
          consciously.
        </p>
      </div>
    </section>
  );
};

export default ComparisonSection;
