import React from "react";
import Image from "next/image";

const QuestionsSection = () => {
  const questions = [
    "Why do I keep attracting the same kind of relationships?",
    "Am I on the right path, or missing something important?",
    "Why do certain situations keep repeating in my life?",
    "What should I focus on right now?",
    "What is stopping me from moving forward?",
    "What is the Universe trying to tell me?",
  ];

  return (
    <section className="bg-[#fbf3ec] px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-[36px] font-bold leading-[42px] text-[#2b120c] md:text-[52px] md:leading-[60px]">
          The Questions That Keep Coming Back...
        </h2>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div className="space-y-4">
            {questions.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ad5638] text-lg font-bold text-white">
                  {index + 1}
                </span>

                <div className="w-full rounded-xl bg-white px-5 py-4 text-[14px] font-bold text-black shadow-sm">
                  {item}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Image
              src="/Tar-Card4.png"
              alt="The Lovers Tarot Card"
              width={360}
              height={460}
              className="h-auto w-full max-w-[300px] md:max-w-[360px]"
            />
          </div>
        </div>

        <p className="mt-12 text-center font-serif text-[16px] font-bold leading-7 text-black md:text-[18px]">
          Tarot doesn&apos;t make decisions for you. It helps you see what you
          may be missing, so you can move forward with greater clarity and
          confidence.
        </p>
      </div>
    </section>
  );
};

export default QuestionsSection;