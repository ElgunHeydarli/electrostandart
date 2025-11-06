import React from "react";
import { NavLink } from "react-router";

import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Box, Flex, Heading } from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Cards from "@/components/ui/Cards";
import Button from "@/components/ui/Button";

import oilImg from "@assets/images/oilImg.svg";

const News: React.FC = () => {
  return (
    <Box className="relative">
      <div className="main-container">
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
              Xəbərlər və blog
            </Heading>
            <Box
              w={{ base: "20px", sm: "70px", xl: "170px" }}
              h={"2px"}
              bg={"#AB052D"}
            ></Box>
          </Flex>

          <Flex gapX={"16px"} className="max-md:hidden!">
            <Button className="news-slider-prev w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
              <ChevronLeft />
            </Button>

            <Button className="news-slider-next w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
              <ChevronRight />
            </Button>
          </Flex>
        </Flex>
      </div>

      <Box>
        <Box className="hidden md:block max-w-[1440px]! px-[40px]! max-md:px-[20px]! mx-auto!">
          {" "}
          <Swiper
            modules={[Navigation]}
            loop={false}
            slidesPerView={2}
            navigation={{
              prevEl: ".news-slider-prev",
              nextEl: ".news-slider-next",
            }}
            className={`w-full `}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 60 },
              1280: { slidesPerView: 3, spaceBetween: 60 },
            }}
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <SwiperSlide
                key={index}
                className={`relative after:content-[''] after:absolute after:right-[-30px] after:top-0 after:h-full after:w-[1px] after:bg-[#B5B5B5] last:after:hidden`}
              >
                <Cards
                  cardImg={oilImg}
                  cardTag="Yanğın təhlükəsizliyi"
                  cardDate="Oktyabr 15,2025"
                  cardDesc="Şirkətimiz sənaye obyektləri üçün nəzərdə tutulmuş yeni nəsil yanğınsöndürmə sistemlərinin sınaqlarını uğurla tamamlayıb. Sistem yüksək həssaslıq ..."
                  cardTitle="Yeni nəsil avtomatik yanğınsöndürmə sistemləri"
                  cardLink={`/news/${index + 1}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

        <Box className="grid grid-cols-1 gap-6 md:hidden main-container">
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
        </Box>
      </Box>

      <NavLink to={"/news"} className={"flex! justify-center! xl:hidden!"}>
        <Button className="text-[#0A7959]! mt-[40px]! font-medimm!">
          Hamısına bax
        </Button>
      </NavLink>
    </Box>
  );
};

export default News;
