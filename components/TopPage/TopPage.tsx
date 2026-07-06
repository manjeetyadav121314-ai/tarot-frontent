import React from "react";
import Image from "next/image";
import Link from "next/link";

const TopPage = () => {
  return (
    <section className="relative w-full overflow-x-hidden bg-[url('/tarot-bg.png')] bg-cover bg-center text-white z-50">
      <div className="absolute inset-0 bg-[#2b0503]/70 "></div>

      <div className="relative z-10 w-full  px-4 py-6 md:max-w-[1260px] md:mx-auto md:px-0 md:my flex items-start">
        <div className="w-full md:w-[52%]">
          <Image
            src="/logo-tarot1.png"
            alt="Logo"
            width={130}
            height={130}
            className="w-[120px] md:w-[170px] h-auto mb-2"
          />

          <span
            className="inline-flex justify-center items-center w-full text-[10px]
           font-bold bg-white/15 border border-white/20 px-10 py-2 rounded-full mb-5  md:w-[300px]"
          >
            ✨ INDIA&apos;S LEADING TAROT WEBINAR
          </span>

          <h1 className="text-[31px] leading-[37px] md:text-[64px] md:leading-[70px] font-serif font-bold text-[#F4D66D]">
            Discover What the Cards Have Already Written About Your Future
          </h1>

          <p className="mt-5 text-[14px] leading-6 font-semibold">
            A 90-minute live session with a master tarot reader to decode love,
            career, money & life direction — plus a personal mini-reading for
            every attendee.
          </p>

          <Link href="/register">
            <button
              className="mt-8 w-full rounded-xl bg-white py-4 text-lg cursor-pointer 
            font-bold text-black md:w-[360px]"
            >
              Register Now– Free
            </button>
          </Link>

          <div className="mt-5 flex flex-wrap gap-2 bg-black/35 px-3 py-3 text-[11px] font-semibold w-full rounded">
            <span>🗓️ 12th July 2026</span>
            <span>⏰ 8:00 PM IST</span>
            <span>💻 Live on Zoom</span>
          </div>

          <p className="mt-2 text-[11px] font-bold ">
            🛡️ LEARN FROM INDIA&apos;S BEST COACHES
          </p>
          <Image
            src="/viewer.webp"
            alt="Tarot Card"
            width={250}
            height={100}
            className="object-contain mt-3"
          />
        </div>

        <div className="hidden md:flex w-[48%] justify-center pt-40">
          <Image
            src="/Tar-Card.png"
            alt="Tarot Card"
            width={530}
            height={530}
            className="object-contain "
          />
        </div>
      </div>
    </section>
  );
};

export default TopPage;
