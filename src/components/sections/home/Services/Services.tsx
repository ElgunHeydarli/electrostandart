import React from "react";
import Certificate from "./Certificate";
import Button from "@/components/ui/Button";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import extinguisherImg from "@assets/icons/extinguisher.svg";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Services: React.FC = () => {
  return (
    <Box>
      <Flex
        mt={{ base: "60px", xl: "120px" }}
        mb={"50px"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Flex alignItems="center" gapX={"30px"}>
          <Heading
            className="montserrat-regular font-semibold! text-[30px]! max-xl:text-[24px]!"
            color={"#1E1E1E"}
            textTransform={"uppercase"}
            as={"h4"}
          >
            Xİdmətlərİmİz
          </Heading>
          <Box
            w={{ base: "20px", sm: "70px", xl: "170px" }}
            h={"2px"}
            bg={"#AB052D"}
          ></Box>
        </Flex>
        <Flex gapX={"16px"} className="max-xl:hidden!">
          <Button className="services-slider-prev w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
            <ChevronLeft />
          </Button>

          <Button className="services-slider-next w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]! rounded-full flex items-center justify-center cursor-pointer">
            <ChevronRight />
          </Button>
        </Flex>
      </Flex>
      <Box mt={"50px"}>
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".services-slider-prev",
            nextEl: ".services-slider-next",
          }}
          slidesPerView={2}
          className="w-full"
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 20 },
          }}
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <SwiperSlide key={index} className="p-1!">
              <Box
                bg={"#F6F6F6"}
                px={"30px"}
                py={"40px"}
                borderRadius={"16px"}
                className="shadow-[3px_4px_4px_0px_#BBBBBB40]"
              >
                <Image src={extinguisherImg} />
                <Heading
                  mt="24px"
                  fontSize={"22px"}
                  fontWeight={"semibold"}
                  as={"h4"}
                  color="#1E1E1E"
                >
                  Yanğın təhlükəsizliyi sistemləri
                </Heading>
                <Text mt={"16px"} color={"#787878"}>
                  Avtomatik yanğınsöndürmə, siqnalizasiya və xəbərdarlıq
                  sistemlərinin layihələndirilməsi və quraşdırılması — sənaye
                  obyektlərində təhlükəsizliyin əsas zəmanəti.
                </Text>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
      <Flex gapX={"16px"} className="xl:hidden! mt-[30px]! justify-end!">
        <Button className="services-slider-prev w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
          <ChevronLeft />
        </Button>

        <Button className="services-slider-next w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
          <ChevronRight />
        </Button>
      </Flex>
      <Certificate />
    </Box>
  );
};

export default Services;
