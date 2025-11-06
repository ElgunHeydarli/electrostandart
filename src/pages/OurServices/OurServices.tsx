import React from "react";
import { NavLink } from "react-router";
import { ArrowRight } from "lucide-react";
import { Box, Flex, Grid, Heading, Image } from "@chakra-ui/react";

import bg_linear from "@/assets/images/bg_linear.svg";
import extinguisherImg from "@/assets/icons/extinguisher.svg";
import ourServicesImg from "@/assets/images/ourServicesHeader.jpg";

import CTA from "@/components/sections/home/CTA";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/sections/ourservices/serviceCard";

const OurServices: React.FC = () => {
  const services = [
    {
      img: extinguisherImg,
      title: "Yanğın təhlükəsizliyi sistemləri",
      text: "Avtomatik yanğınsöndürmə, siqnalizasiya və xəbərdarlıq sistemlərinin layihələndirilməsi və quraşdırılması — sənaye obyektlərində təhlükəsizliyin əsas zəmanəti.",
    },
    {
      img: extinguisherImg,
      title: "Qaz deteksiya sistemləri",
      text: "Qaz sızmalarının vaxtında aşkarlanması üçün sensor əsaslı təhlükəsizlik sistemlərinin qurulması.",
    },
    {
      img: extinguisherImg,
      title: "Alov detektorları",
      text: "İstilik və alovun dərhal müəyyənləşdirilməsi üçün müasir deteksiya texnologiyaları.",
    },
  ];
  return (
    <>
      <Box position="relative">
        <Box h={{ base: "200px", md: "240px" }}>
          <Image
            src={ourServicesImg}
            className="absolute inset-0 w-full! h-full! "
          />
          <Image
            src={bg_linear}
            className="absolute inset-0 w-full! h-full! "
          />
        </Box>
        <SectionTitle sectionName="Xidmətlərimiz" />
      </Box>
      <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
        <Flex
          alignItems={"center"}
          gapX={"18px"}
          my={"50px"}
          className="max-md:hidden!"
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
            Xidmətlərimiz
          </Heading>
        </Flex>
        <Grid
          templateColumns={{ base: "repeat(1, 1fr)", xl: "repeat(3, 1fr)" }}
          mt="50px"
          gap="20px"
        >
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </Grid>
      </div>
      <CTA />
    </>
  );
};

export default OurServices;
