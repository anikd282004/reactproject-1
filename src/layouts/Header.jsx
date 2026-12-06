import React from "react";
import Flex from "../components/Flex";
import Container from "../components/Container";
import Image from "../components/Image";
import Logo from "../assets/Logo.png";
import { Link, Links } from "react-router-dom";
import Button from "../components/Button";

const Header = () => {
  return (
    <div className="py-9.75 bg-[#0A0F1C] border-b border-b-btnClr">
      <Container>
        <Flex className={"justify-between"}>
          <div className="">
            <Image imgSrc={Logo} />
          </div>
          <div className="">
            <ul className="flex gap-x-10 items-center text-[#94A3B8] ">
              <li className="text-[#F1F5F9]"><Link to={"/"}>Home</Link></li>
              <li><Link to={"/About"}>About</Link></li>
              <li><Link to={"/Skills"}>Skills</Link></li>
              <li>Projects</li>
              <li>Experience</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="">
            <Button btnName={'Download CV'}/>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Header;
