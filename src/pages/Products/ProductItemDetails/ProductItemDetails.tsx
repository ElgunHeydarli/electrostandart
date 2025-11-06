import React from "react";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { NavLink, useParams } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import Button from "@/components/ui/Button";
import ProductsInfo from "@/components/sections/products/productsInfo";

import bg_linear from "@/assets/images/bg_linear.svg";
import gasProductImg from "@assets/images/sliderImg.svg";
import productsImg from "@/assets/images/productsHeader.jpg";

const ProductItemDetails: React.FC = () => {
  const { categorySlug, productSlug } = useParams();
  const [thumbsSwiper, setThumbsSwiper] = React.useState<SwiperType | null>(
    null
  );
  const images = [gasProductImg, gasProductImg, gasProductImg, gasProductImg];
  return (
    <Box>
      <Box bg={"#FAFAFA"} pb={"50px"}>
        <Box position="relative">
          <Box h={{ base: "200px", md: "240px" }}>
            <Image
              src={productsImg}
              className="absolute inset-0   w-full! h-full! "
            />
            <Image
              src={bg_linear}
              className="absolute inset-0 w-full! h-full! "
            />
          </Box>
          <Heading
            as={"h4"}
            textTransform={"uppercase"}
            position={"absolute"}
            zIndex={100}
            fontWeight={600}
            className={"montserrat-regular "}
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            textAlign="center"
            fontSize={{ base: "30px", xl: "36px`" }}
          >
            Məhsullarımız
          </Heading>
        </Box>
        <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto! ">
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
            <NavLink to={"/products"}>
              <Heading
                fontWeight={400}
                color={"#1E1E1E"}
                as={"h4"}
                fontSize={"14px"}
              >
                Məhsullarımız
              </Heading>
            </NavLink>
            <ArrowRight color="#1E1E1E" size={16} />
            <NavLink to={`/products/category/${categorySlug}`}>
              <Heading
                fontWeight={400}
                color={"#1E1E1E"}
                as={"h4"}
                fontSize={"14px"}
              >
                {categorySlug
                  ?.replaceAll("-", " ")
                  ?.replace(/^./, (c) => c.toUpperCase())}
              </Heading>
            </NavLink>
            <ArrowRight color="#1E1E1E" size={16} />
            <Heading
              fontWeight={400}
              color={"#939393"}
              as={"h4"}
              fontSize={"14px"}
            >
              {productSlug
                ?.replaceAll("-", " ")
                ?.replace(/^./, (c) => c.toUpperCase())}
            </Heading>
          </Flex>
          <Flex
            direction={{ base: "column", lg: "row" }}
            justifyContent={{ base: "center", lg: "space-between" }}
            alignItems={{ base: "center" }}
            gapX={"55px"}
            gapY={"40px"}
            className="max-md:mt-[50px]!"
          >
            <Box maxW={{ base: "550px", xl: "750px" }} w={"full"}>
              <Box mb={"16px"}>
                <Swiper
                  modules={[Navigation, Thumbs, Pagination]}
                  thumbs={{
                    swiper:
                      thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                  }}
                  pagination={{
                    clickable: true,
                  }}
                  spaceBetween={10}
                  className={`main-swiper `}
                >
                  {images.map((img, index) => (
                    <SwiperSlide key={index} className={``}>
                      <Box
                        h={"450px"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        bg={"#F7F8FA"}
                        border={"0.2px solid #0A7959"}
                        borderRadius={"16px"}
                      >
                        <Image
                          src={img}
                          maxH={"100%"}
                          maxW={"100%"}
                          objectFit={"contain"}
                        />
                      </Box>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Box>

              <Swiper
                modules={[Thumbs, Pagination]}
                onSwiper={setThumbsSwiper}
                slidesPerView={3}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  320: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                spaceBetween={10}
                className={`thumb-swipe`}
              >
                {images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <Box
                      h={{ base: "110px", xl: "200px" }}
                      display={"flex"}
                      alignItems={"center"}
                      justifyContent={"center"}
                      bg={"#F7F8FA"}
                      objectFit={"cover"}
                      mx={"auto"}
                      border={"0.2px solid #0A7959"}
                      borderRadius={"16px"}
                    >
                      <Image
                        src={img}
                        h={"full"}
                        w={"full"}
                        mx={"auto"}
                        objectFit={"contain"}
                        className="px-[31px]! max-xl:px-[15px]! max-xl:py-[6px]! py-[13px]!"
                      />
                    </Box>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
            <Box maxW={"555px"} w={"full"}>
              <Heading
                color={"#0A7959"}
                as={"h4"}
                textTransform={"uppercase"}
                fontWeight={500}
              >
                {categorySlug
                  ?.replaceAll("-", " ")
                  ?.replace(/^./, (c) => c.toUpperCase())}
              </Heading>
              <Heading
                as={"h2"}
                color={"#1E1E1E"}
                fontWeight={400}
                fontSize={{ base: "22px", md: "24px" }}
                lineHeight={{ base: "33px", md: "36px" }}
                mt={"12px"}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                condimentum, velit eget congue vulputate
              </Heading>
              <Text color={"#707070"} mt={"16px"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                condimentum, velit eget congue vulputate, augue est hendrerit
                tortor, sed cursus odio leo vel neque. Nunc consectetur nisl
                nisi, ac consequat elit dictum vitae. Maecenas id eleifend urna,
                sit amet malesuada risus. Ut eu massa vel metus aliquam
                condimentum. Nullam ac nunc id neque rutrum dictum vel auctor
                massa. Maecenas luctus nunc tellus, id luctus massa tincidunt a.
                Pellentesque maximus lorem at lorem malesuada, in convallis nibh
                vehicula. Maecenas id augue malesuada, blandit leo eu, hendrerit
                eros. Fusce ultrices vehicula purus.
              </Text>
              <Button
                type="submit"
                className="px-[26px]!  py-[10px]! mt-[30px]! bg-[#0A7959]! text-white! rounded-2xl!  max-xl:text-sm! cursor-pointer! mt-4! "
              >
                Kataloqu yüklə
              </Button>
            </Box>
          </Flex>
        </div>
      </Box>
      <ProductsInfo />

      <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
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
              Oxşar Məhsullar
            </Heading>
            <Box
              w={{ base: "20px", sm: "70px", xl: "170px" }}
              h={"2px"}
              bg={"#AB052D"}
            ></Box>
          </Flex>
          <Flex gapX={"16px"} className="max-lg:hidden!">
            <Button className="productionItem-slider-prev w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
              <ChevronLeft />
            </Button>

            <Button className="productionItem-slider-next w-[48px] h-[48px] min-w-[48px] text-[#949494]! border! border-[#949494]!  disabled:text-[#C9C9C9]! disabled:border! disabled:border-[#BCBCBC]!  rounded-full flex items-center justify-center cursor-pointer">
              <ChevronRight />
            </Button>
          </Flex>
        </Flex>
        <Box gapX={"20px"} gapY={"40px"}>
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".productionItem-slider-prev",
              nextEl: ".productionItem-slider-next",
            }}
            className="w-full"
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 30 },
            }}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <SwiperSlide>
                <NavLink to={`/products/category/${categorySlug}/lorem-ipsum`}>
                  <Flex
                    bg={"#F7F8FA"}
                    px={{ base: "50px", md: "48px" }}
                    pb={{ base: "40px", md: "18px" }}
                    pt={{ base: "36px", md: "34px" }}
                    borderRadius={"16px"}
                    border={"1px solid rgba(10, 121, 89, 0.3)"}
                    alignItems={"center"}
                    direction={"column"}
                    key={index}
                  >
                    <Image
                      src={gasProductImg}
                      alt="Product Image"
                      mb={"24px"}
                      mx={"auto"}
                    />
                    <Text
                      textTransform={"uppercase"}
                      color="#0A7959"
                      fontSize={"18px"}
                      fontWeight={600}
                      className="montserrat-regular"
                      textAlign={"center"}
                    >
                      lorem ipsum dolor sit
                    </Text>
                  </Flex>
                </NavLink>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </div>
    </Box>
  );
};

export default ProductItemDetails;
