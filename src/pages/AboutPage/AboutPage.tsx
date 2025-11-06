import React from "react";
import { NavLink } from "react-router";
import { ArrowRight } from "lucide-react";
import { Box, Flex, Heading, Image } from "@chakra-ui/react";

import Hero from "@/components/sections/about/Hero";
import SectionTitle from "@/components/ui/SectionTitle";
import Statistic from "@/components/sections/about/Statistic/";
import EnergySection from "@/components/sections/about/EnergySection";
import Certificate from "@/components/sections/home/Services/Certificate";

import aboutImg from "@/assets/images/aboutHeader.jpg";
import bg_linear from "@/assets/images/bg_linear.svg";

const About: React.FC = () => {
  return (
    <>
      <Box position="relative">
        <Box h={{ base: "200px", md: "240px" }}>
          <Image src={aboutImg} className="absolute inset-0 w-full! h-full! " />
          <Image
            src={bg_linear}
            className="absolute inset-0 w-full! h-full! "
          />
        </Box>
        <SectionTitle sectionName="Haqqımızda" />
      </Box>
      <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto! ">
        <Flex
          className="max-md:hidden!"
          alignItems={"center"}
          gapX={"18px"}
          my={"50px"}
        >
          <NavLink to={"/"}>
            <Heading
              fontWeight={400}
              color={"#1E1E1E"}
              as={"h4"}
              fontSize={"14px"}
            >
              Ana səhifə
            </Heading>
          </NavLink>
          <ArrowRight color="#1E1E1E" size={16} />
          <Heading
            fontWeight={400}
            color={"#939393"}
            as={"h4"}
            fontSize={"14px"}
          >
            Haqqımızda
          </Heading>
        </Flex>
        <Hero />
        <Statistic />
        <EnergySection />
        <Certificate />
      </div>
    </>
  );
};

export default About;
