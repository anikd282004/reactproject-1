import React from "react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import { GoDotFill } from "react-icons/go";
import Image from "../components/Image";
import Icon from "../assets/github.png";
import Icon2 from "../assets/linkedin.png";
import Icon3 from "../assets/twitter.png";
import Icon4 from "../assets/mail.png";
import BannerRight from "../assets/Hero Visual.png";


const Banner = () => {
  return (
    <div className={"py-27.5 bg-[#0A0F1C] mb-27.5"}>
      <Container>
        <Flex className="justify-between">
          <div className="h-142.25 w-159">
            <h5 className="flex text-[#22C55E] items-center gap-x-2 text-[14px] font-medium pb-9.25  ">
              <GoDotFill />
              Available for freelance & full-time roles
            </h5>
            <h1 className=" text-[68px] font-bold text-white leading-[108%] pb-7 ">
              Hi, I'm Anik.<br/> I build full-stack MERN web apps.
            </h1>
            <h5 className="text-[#94A3B8]  font-normal leading-[165%] text-[19px] pb-9">Full-Stack Developer crafting fast, scalable and beautiful products<br/> with MongoDB, Express.js, React & Node.js — from pixel-perfect<br/> UI to secure REST/GraphQL APIs and cloud deployment.</h5>
          <div className="flex gap-4 pb-7.5">
              <a href="#" className="text-center py-3.5 px-7 bg-[#22C55E] text-[#05130A] rounded-[10px] gap-x-2 "> View My Work</a>
            <a href="#" className="py-3.5 px-6 text-[#F1F5F9] bg-[#1A2235] rounded-[10px] ">Let's Talk</a>
          </div>
          <div className="flex gap-x-3.5 items-center">
            <h5 className="text-[#94A3B8] text-sm font-normal ">Find me on</h5>
            <Image imgSrc={Icon}/>
            <Image imgSrc={Icon2}/>
            <Image imgSrc={Icon3}/>
            <Image imgSrc={Icon4}/>
          </div>
          </div>
          <div className="mr-0">
            <Image imgSrc={BannerRight}/>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Banner;
