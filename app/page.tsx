import React from "react";
import TopPage from "@/components/TopPage/TopPage";
import Footer from "@/components/Footer/Footer";
import MidPageFirst from "@/components/MidPageFirst/MidPageFirst";
import MidPageSecond from "@/components/MidPageSecond/MidPageSecond";
import MidPageThird from "@/components/MidPageThird/MidPageThird";
import MidPageFourth from "@/components/MidPageFourth/MidPageFourth";
import MidPageFive from "@/components/MidPageFive/MidPageFive";
import MidPageSix from "@/components/MidPageSix/MidPageSix";
import MidPageSeven from "@/components/MidPageSeven/MidPageSeven";
import MidPageEight from "@/components/MidPageEight/MidPageEight";
import MidPageNine from "@/components/MidPageNine/MidPageNine";

const page = () => {
  return (
    <div className="pb-[70px]">
     <TopPage></TopPage>
     <MidPageFirst/>
     <MidPageSecond/>
     <MidPageThird/>
     <MidPageFourth/>
     <MidPageFive/>
     <MidPageSix/>
     <MidPageEight/>
     <MidPageNine/>
     <Footer/>
    </div>
  );
};

export default page;
