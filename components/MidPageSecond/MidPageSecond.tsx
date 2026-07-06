import React from "react";
import Image from "next/image";

const MidPage = () => {
  return (
    <section className="w-full bg-[#fbf3ec] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row">
        
        <div className="flex w-full justify-center md:w-1/2">
          <Image
            src="/Tar-Card2.webp"
            alt="Tarot Cards"
            width={520}
            height={520}
            className="h-auto w-full max-w-[500px]"
          />
        </div>

        <div className="w-full md:w-1/2">
          <p className="border-l-4 border-[#8a3b20] pl-3 text-[12px] font-bold uppercase tracking-wide text-[#8a3b20]">
            Beyond Predictions
          </p>

          <h2 className="mt-4 font-serif text-[36px] font-bold leading-[42px] text-[#2b120c] md:text-[52px] md:leading-[58px]">
            Tarot Reveals More Than Just Your Future
          </h2>

          <p className="mt-6 text-[15px] font-bold leading-7 text-black">
            Most people think Tarot is only about predicting what comes next.
          </p>

          <p className="mt-4 text-[15px] font-semibold leading-7 text-black">
            In reality, Tarot helps you understand the three energies that shape
            every situation in your life.
          </p>

          <div className="mt-7 space-y-5">
            <div className="flex gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#65301f] text-white">
                ✦
              </div>
              <p className="text-[14px] leading-6 text-black">
                <span className="font-bold">Your Past Influences:</span>{" "}
                Uncover the experiences, emotions, and patterns that are still
                affecting your decisions today.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#65301f] text-white">
                ✦
              </div>
              <p className="text-[14px] leading-6 text-black">
                <span className="font-bold">Your Present Energy:</span>{" "}
                Gain clarity on what's happening right now and why certain
                situations keep repeating.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#65301f] text-white">
                ✦
              </div>
              <p className="text-[14px] leading-6 text-black">
                <span className="font-bold">Your Future Possibilities:</span>{" "}
                See the opportunities, challenges, and pathways available so you
                can make empowered choices.
              </p>
            </div>
          </div>

          <div className="mt-8 border-l-4 border-[#2b120c] pl-4">
            <p className="text-[14px] leading-7 text-black">
              Because when you understand where you&apos;ve been, where you are,
              and where you&apos;re headed, life becomes much easier to
              navigate. Tarot isn&apos;t about fate—it&apos;s about clarity,
              awareness, and better decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidPage;