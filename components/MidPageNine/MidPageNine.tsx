"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

const FaqSection = () => {
  const faqs = [
    {
      q: "Do I need any prior knowledge of Tarot?",
      a: "No, this webinar is beginner-friendly.",
    },
    {
      q: "Will I receive a personal Tarot reading?",
      a: "Yes, every attendee will get a personal mini-reading.",
    },
    {
      q: "Can Tarot predict my future?",
      a: "Tarot helps you understand clarity, choices, and direction.",
    },
    {
      q: "What areas of life can Tarot help me understand?",
      a: "Love, career, money, relationships, and life direction.",
    },
    {
      q: "What should I bring to the webinar?",
      a: "Just bring a notebook, pen, and your questions.",
    },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#fbf6f1] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-[950px]">
        <h2 className="text-center font-serif text-[36px] font-bold leading-[42px] text-[#2b120c] md:text-[52px] md:leading-[60px]">
          Still Have Questions About Tarot?
        </h2>

        <div className="mt-8 space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#e2d7cc] bg-white"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between px-5 py-5 text-left font-serif text-[17px] font-bold text-black md:px-8 md:text-[20px]"
              >
                {item.q}

                <ChevronRight
                  size={22}
                  className={`shrink-0 transition ${
                    open === index ? "rotate-90" : ""
                  }`}
                />
              </button>

              {open === index && (
                <p className="px-5 pb-5 text-[14px] leading-6 text-gray-700 md:px-8">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;