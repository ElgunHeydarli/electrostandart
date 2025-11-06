import React from "react";
import { ArrowRight } from "lucide-react";
import { NavLink, useLocation, useParams } from "react-router";
import { Box, Flex, Heading, Image, Grid, Text } from "@chakra-ui/react";

import SectionTitle from "@/components/ui/SectionTitle";
import ProductsSection from "@/components/ui/ProductsSection";

import gasImg from "@assets/images/gas.svg";
import bg_linear from "@/assets/images/bg_linear.svg";
import gasProductImg from "@assets/images/gasProduct.svg";
import productsImg from "@/assets/images/productsHeader.jpg";

const ProductDetails: React.FC = () => {
  const { categorySlug } = useParams();
  const { state } = useLocation();
  return (
    <>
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
        <SectionTitle sectionName="Məhsullarımız" />
      </Box>
      <div className="main-container max-md:hidden">
        <Flex alignItems={"center"} gapX={"18px"} my={"50px"}>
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
          <Heading
            fontWeight={400}
            color={"#939393"}
            as={"h4"}
            fontSize={"14px"}
            textTransform={""}
          >
            {categorySlug
              ?.replaceAll("-", " ")
              ?.replace(/^./, (c) => c.toUpperCase())}
          </Heading>
        </Flex>
      </div>
      <Box>
        <ProductsSection
          title={
            state?.title ||
            categorySlug
              ?.replaceAll("-", " ")
              ?.replace(/^./, (c) => c.toUpperCase())
          }
          className="py-[50px]!"
          img={state?.img || gasImg}
          text={
            state?.text ||
            "Sed venenatis orci sit amet dolor molestie dictum. Duis euismod ultricies felis, vel ullamcorper felis ornare at. Morbi non arcu id ex volutpat auctor. Vivamus consectetur tellus vitae leo sodales scelerisque scelerisque a metus. Cras imperdiet nisl sit amet enim varius semper. Nullam fringilla sollicitudin finibus. Aliquam lacinia tellus ac interdum tincidunt. Vivamus vel pellentesque turpis.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ultricies vel mauris dignissim maximus."
          }
          reverse
          withBg
          noMargin
        />
      </Box>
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
              as={"h4"}
            >
              MƏHSULLARIMIZ
            </Heading>
            <Box
              w={{ base: "20px", sm: "70px", xl: "170px" }}
              h={"2px"}
              bg={"#AB052D"}
            ></Box>
          </Flex>
        </Flex>
        <Grid
          gapX={"20px"}
          gapY={"40px"}
          templateColumns={{
            base: "1fr",
            lg: "repeat(4,1fr)",
            md: "repeat(2,1fr)",
          }}
        >
          {Array.from({ length: 12 }).map((_, index) => (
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
                  w={'full'}
                  h={'full'}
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
          ))}
        </Grid>
      </div>
    </>
  );
};

export default ProductDetails;
