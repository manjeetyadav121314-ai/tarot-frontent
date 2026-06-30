import React from "react";
import Image from "next/image";

const MentorSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[url('/tarot-bg.png')] bg-cover bg-center px-5 py-16 text-white md:px-10 md:py-20">
      <div className="absolute inset-0 bg-[#2b0503]/70"></div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row">
        <div className="order-2 md:order-1 w-full md:w-1/2">
          <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-[10px] font-bold">
            ✨ MENTOR FOR THE SESSION
          </span>

          <h2 className="mt-5 font-serif text-[36px] font-bold leading-[42px] md:text-[46px] md:leading-[54px]">
            Meet Shriiya Shuklla
          </h2>

          <p className="mt-5 text-[13px] font-semibold leading-6">
            Shriiya Shuklla is one of India&apos;s top tarot reader and
            intuitive guide who helps people gain clarity, confidence, and
            direction through tarot. Her practical approach makes tarot simple,
            accessible, and useful for everyday decision-making.
          </p>

          <div className="mt-5 space-y-3 text-[13px] font-semibold">
            <p>
              • Guided thousands of people in love, career, and life-path
              questions
            </p>
            <p>
              • Specializes in intuitive tarot reading and personal
              transformation
            </p>
            <p>• Known for making tarot easy to understand for beginners</p>
            <p>
              • Helps people trust their intuition and make confident decisions
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/40 bg-white/10 p-5 text-center">
              <h3 className="text-2xl font-bold">10+</h3>
              <p className="mt-1 text-[11px] font-semibold">
                Years of Experience
              </p>
            </div>

            <div className="rounded-xl border border-white/40 bg-white/10 p-5 text-center">
              <h3 className="text-2xl font-bold">70K+</h3>
              <p className="mt-1 text-[11px] font-semibold">Happy Clients</p>
            </div>

            <div className="rounded-xl border border-white/40 bg-white/10 p-5 text-center">
              <h3 className="text-2xl font-bold">500K+</h3>
              <p className="mt-1 text-[11px] font-semibold">
                Successful Learners
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 flex w-full justify-center md:w-1/2">
          <div className="relative">
            <Image
              src="/coach.png"
              alt="Mentor"
              width={100}
              height={100}
              className="h-auto w-full object-contain object-bottom"
            />

            <div className="mx-auto w-fit rounded-md bg-white px-10 py-4 text-center text-[14px] font-bold text-black shadow-md">
              Leading Astrologer/ Tarot Coach
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorSection;
