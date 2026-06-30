import React from "react";
import Image from "next/image";

const DiscoverSection = () => {
  const points = [
    "Understand the Language of Tarot",
    "Strengthen Your Intuition",
    "Gain Clarity in Relationships & Life Decisions",
    "Read Beyond Predictions",
  ];

  return (
    <section className="w-full bg-white px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:gap-14">
        <div className="w-full md:w-1/2">
          <Image
            src="/photo4.png"
            alt="Webinar"
            width={400}
            height={370}
            className="h-auto  rounded-lg object-cover"
          />
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="font-serif text-[36px] font-bold leading-[42px] text-[#2b120c] md:text-[48px] md:leading-[55px]">
            What You&apos;ll Discover <br className="hidden md:block" />
            in this <span className="text-[#a84e32]">TAROT</span> Webinar
          </h2>

          <p className="mt-6 text-[15px] leading-7 text-black">
            This transformational webinar is designed to help you move beyond
            memorizing card meanings and begin using tarot as a practical tool
            for clarity, confidence, and intuitive guidance.
          </p>

          <p className="mt-4 text-[15px] leading-7 text-black">
            Whether you&apos;re completely new to tarot or looking to deepen
            your connection with the cards, you&apos;ll learn how to unlock
            meaningful insights that support real-life decisions.
          </p>

          <div className="mt-7 space-y-4">
            {points.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b45b3d] text-white">
                  ✦
                </span>
                <p className="text-[15px] text-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;