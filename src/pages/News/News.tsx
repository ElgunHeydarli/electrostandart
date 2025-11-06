import React from "react";
import { NavLink } from "react-router";
import { ArrowRight } from "lucide-react";
import { Box, Flex, Grid, Heading, Image } from "@chakra-ui/react";

import Cards from "@/components/ui/Cards";
import SectionTitle from "@/components/ui/SectionTitle";

import oilImg from "@assets/images/oilImg.svg";
import bg_linear from "@/assets/images/bg_linear.svg";
import newsHeaderImg from "@/assets/images/newsHeader.jpg";

const News: React.FC = () => {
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
      <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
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
        <Grid
          gapX={"35px"}
          gapY={"40px"}
          className="max-md:mt-[50px]!"
          templateColumns={{
            base: "1fr",
            lg: "repeat(3,1fr)",
            md: "repeat(2,1fr)",
          }}
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <Cards
              key={index}
              cardImg={oilImg}
              cardTag="Yanğın təhlükəsizliyi"
              cardDate="Oktyabr 15,2025"
              cardDesc="Şirkətimiz sənaye obyektləri üçün nəzərdə tutulmuş yeni nəsil yanğınsöndürmə sistemlərinin sınaqlarını uğurla tamamlayıb. Sistem yüksək həssaslıq ..."
              cardTitle="Yeni nəsil avtomatik yanğınsöndürmə sistemləri"
              cardLink={`/news/${index + 1}`}
            />
          ))}
        </Grid>
      </div>
    </>
  );
};

export default News;
