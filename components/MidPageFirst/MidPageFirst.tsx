import React from "react";

const MidPageFirst = () => {
  const logos = [
    "/logos/logo-1.png",
    "/logos/logo-2.png",
    "/logos/logo-3.png",
    "/logos/logo-4.png",
    "/logos/logo-5.png",
    "/logos/logo-6.png",
    "/logos/logo-7.png",
    "/logos/logo-8.png",
    "/logos/logo-9.png",
    "/logos/logo-10.png",
    "/logos/logo-11.png",
    "/logos/logo-12.png",
  ];
  return (
    <div>
      <div className="w-full overflow-hidden bg-white py-8">
        <div className="flex w-max animate-marquee gap-24 whitespace-nowrap">
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="w-44 h-24 flex items-center justify-center"
            >
              <img
                src={logo}
                alt="logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MidPageFirst;
