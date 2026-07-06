import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

const RevealSection = () => {
  return (
    <section className="relative overflow-hidden bg-[url('/tarot-bg.png')] bg-cover bg-center py-16">
      <div className="absolute inset-0 bg-[#3a0906]/70"></div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-5 md:flex-row md:px-10">
        <div className="order-1 flex w-full justify-center md:order-1 md:w-1/2">
          <Image
            src="/Tar-Card.png"
            alt="Tarot Card"
            width={500}
            height={500}
            className="w-[250px] md:w-[400px] h-auto object-contain mx-auto"
          />
        </div>

        <div className="order-2 w-full md:w-1/2">
          <h2 className="font-serif text-[29px] leading-[42px] font-bold text-white md:text-[40px] md:leading-[65px]">
            When the Cards Reveal
            <br />
            <span className="text-[#F3C95B]">What You Need Most...</span>
          </h2>

          <p className="mt-4 text-[15px] leading-6 text-white">
            Your answers become clearer. This Tarot Reading Experience helps you
            discover:
          </p>

          <div className="mt-2 space-y-2">
            <div className="flex gap-3">
              <CheckCircle size={20} className="mt-1 shrink-0 text-[#D7B04A]" />
              <p className="text-white">
                What energies are influencing you right now
              </p>
            </div>

            <div className="flex gap-3">
              <CheckCircle size={20} className="mt-1 shrink-0 text-[#D7B04A]" />
              <p className="text-white">
                What opportunities and challenges lie ahead
              </p>
            </div>

            <div className="flex gap-3">
              <CheckCircle size={20} className="mt-1 shrink-0 text-[#D7B04A]" />
              <p className="text-white">
                What your intuition is trying to tell you
              </p>
            </div>
          </div>

          <div className="mt-5 border-l-4 border-[#F3C95B] pl-4">
            <p className="text-[#F3C95B] leading-7">
              The guidance you seek isn't hidden in the future. It's already
              within you—the cards simply help reveal it.
            </p>
          </div>

          <Link href="/register">
            <button className="mt-8 w-full rounded-xl bg-white py-4 text-lg cursor-pointer font-bold text-black md:w-[360px]">
              Reserve Your Seat Now – Free
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RevealSection;
