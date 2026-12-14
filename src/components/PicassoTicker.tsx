import React from 'react';

export const PicassoTicker: React.FC = () => {
  const items = [
    "EMERGENCEX",
    "UPCOMING: DEC 12 MEETUP",
    "4 CRAFT LABS",
    "YOUR STANDARD IS YOUR MARKET",
    "STAGE SPOTLIGHT",
    "THINK BEYOND BORDERS",
    "PORTFOLIO TEARDOWNS",
    "THE CEILING WAS NEVER THE MARKET",
    "FOR AFRICAN BUILDERS",
    "ADO-EKITI",
  ];

  return (
    <div className="py-4 bg-[#FFE600] border-y-[3px] border-[#18181B] overflow-hidden my-8 select-none shadow-[0_4px_0px_#18181B]">
      <div className="flex w-max animate-marquee">
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-4 mx-4">
            <span className="font-syne font-black text-sm sm:text-base tracking-wider uppercase text-[#18181B]">
              {text === "EMERGENCEX" ? (
                <>
                  EMERGENCE<span className="text-[#E02B20] text-[1.3em] font-black inline-block ml-0.5">X</span>
                </>
              ) : (
                text
              )}
            </span>
            <span className="w-2.5 h-2.5 bg-[#FF4D00] rotate-45 border border-[#18181B]" />
          </div>
        ))}
      </div>
    </div>
  );
};

