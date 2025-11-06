import React from "react";
import { NavLink } from "react-router";
import { ArrowRight } from "lucide-react";
import { Box, Flex, Heading, Image } from "@chakra-ui/react";

import SectionTitle from "@/components/ui/SectionTitle";
import { NewsDetail as NewsDetails } from "@/components/sections/news/newsDetails";

import bg_linear from "@/assets/images/bg_linear.svg";
import newsHeaderImg from "@/assets/images/newsHeader.jpg";

const NewsDetail: React.FC = () => {
  return (
    <>
      <Box position="relative">
        <Box h={{ base: "200px", md: "240px" }}>
          <Image
            src={newsHeaderImg}
            className="absolute inset-0 w-full! h-full! "
          />
          <Image
            src={bg_linear}
            className="absolute inset-0 w-full! h-full! "
          />
        </Box>
        <SectionTitle sectionName="Xəbərlər" />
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
            Xəbərlər
          </Heading>
        </Flex>
        <NewsDetails />
      </div>
    </>
  );
};

export default NewsDetail;
