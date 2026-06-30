import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <div>
      <div
        className="h-[80px] bg-[url('/tarot-bg.png')] bg-cover bg-center 
        text-white fixed bottom-0 left-0 w-full z-40"
      >
        <div className=" h-[80px] bg-[#3B0907]/50 flex justify-around items-center">
          <div>
            <div className="flex">
              <h1 className="text-xl font-bold line-through text-gray-400">
                ₹51/
              </h1>
              <h1 className="text-xl font-bold">- Free</h1>
            </div>
            <p className="text-[10px] ">Limited Seats Only ⌛</p>
          </div>
          <div>
            <Link href={"/register"}>
              <button className="px-8 py-2 bg-white text-black font-bold text-sm rounded-lg cursor-pointer">
                Reserve Your Seat
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
