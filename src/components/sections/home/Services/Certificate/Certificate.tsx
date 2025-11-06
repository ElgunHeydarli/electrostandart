import React from "react";
import Button from "@/components/ui/Button";
import { Navigation } from "swiper/modules";
import styles from "./Certificate.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";

import shieldImg from "@assets/icons/shield.svg";
import sertificateImg from "@assets/images/sertificate.svg";

const Services: React.FC = () => {
  const certificateItems = Array.from({ length: 4 }).map((_, index) => (
    <Flex
      key={index}
      gapX={"40px"}
      alignItems={{ base: "start", xl: "center" }}
      px={"30px"}
      py={"20px"}
      direction={{ base: "column", xl: "row" }}
      className="shadow-[3px_3px_4px_0px_#8F8F8F40] bg-white rounded-2xl!"
    >
      <Box bg={"#048ED1"} borderRadius={"50%"} p={"25px"} w={"90px"} h={"90px"}>
        <Image src={shieldImg} maxW={"40px"} maxH={"40px"} />
      </Box>

      <Box>
        <Heading
          as={"h4"}
          color={"#1E1E1E"}
          fontSize={"22px"}
          lineHeight={"33px"}
          
          mt={{ base: "24px", xl: "0" }}
        >
          Təhlükəsizlik Standartları
        </Heading>
        <Text mt={{ base: "16px", xl: "4px" }} color={"#888888CC"}>
          Bizim üçün təhlükəsizlik ən prioritet məsələdir. Avadanlıqlarımız
          beynəlxalq standartlara uyğun sınaqdan keçirilir və hər mərhələdə
          risklərin minimuma endirilməsi təmin olunur.
        </Text>
      </Box>
    </Flex>
  ));
  return (
    <Box>
      <Box
        mt={"120px"}
        bg="#F7F7F7"
        px={{ base: "20px", xl: "50px" }}
        py={{ base: "30px", xl: "60px" }}
        borderRadius={"16px"}
      >
        <Heading
          as={"h4"}
          fontSize={"36px"}
          color={"#1E1E1E"}
          fontWeight={"semibold"}
          textTransform={"uppercase"}
          lineHeight={"54px"}
          className="montserrat-regular max-xl:hidden!"
        >
          Güvən, Keyfİyyət və İnnovasiya — <br /> Bİzİm Yolumuzdur
        </Heading>
        <Flex
          direction={{ base: "column", xl: "row" }}
          gapX={"102px"}
          alignItems={"start"}
        >
          <Image
            src={sertificateImg}
            objectFit={"contain"}
            mx={"auto"}
            mt={{ base: "0px", xl: "52px" }}
          />

          <Flex
            direction={"column"}
            maxH={"500px"}
            gapY={"16px"}
            overflowY={{ base: "none", xl: "auto" }}
            className={`${styles.scrollbar} xl:pr-[26px]! xl:p-[10px]!  max-xl:mt-[30px]! max-xl:hidden!`}
          >
            {certificateItems}
          </Flex>

          <Box mt={"30px"} display={{ base: "block", xl: "none" }} w={"full"}>
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: ".certificate-slider-prev",
                nextEl: ".certificate-slider-next",
              }}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1280: { slidesPerView: 3, spaceBetween: 20 },
              }}
            >
              {certificateItems.map((item, index) => (
                <SwiperSlide className="p-1!" key={index}>
                  {item}
                </SwiperSlide>
              ))}
            </Swiper>

            <Flex gapX={"16px"} mt={"30px"} justifyContent={"flex-end"}>
              <Button className="certificate-slider-prev w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]! rounded-full flex items-center justify-center cursor-pointer">
                <ChevronLeft />
              </Button>
              <Button className="certificate-slider-next w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]! rounded-full flex items-center justify-center cursor-pointer">
                <ChevronRight />
              </Button>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
};

export default Services;
