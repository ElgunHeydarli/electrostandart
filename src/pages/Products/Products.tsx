import React from "react";
import { NavLink } from "react-router";
import { ArrowRight } from "lucide-react";
import { Box, Flex, Heading, Image } from "@chakra-ui/react";

import SectionTitle from "@/components/ui/SectionTitle";
import ProductsSection from "@/components/ui/ProductsSection";

import gasImg from "@assets/images/gas.svg";
import bg_linear from "@/assets/images/bg_linear.svg";
import productsImg from "@/assets/images/productsHeader.jpg";

const Products: React.FC = () => {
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
            Məhsullarımız
          </Heading>
        </Flex>
      </div>
      <Box className="max-md:mt-[50px]!">
        <ProductsSection
          title="Alov detektorları"
          img={gasImg}
          text="Sed venenatis orci sit amet dolor molestie dictum. Duis euismod ultricies felis, vel ullamcorper felis ornare at. Morbi non arcu id ex volutpat auctor. Vivamus consectetur tellus vitae leo sodales scelerisque scelerisque a metus. Cras imperdiet nisl sit amet enim varius semper. Nullam fringilla sollicitudin finibus. Aliquam lacinia tellus ac interdum tincidunt. Vivamus vel pellentesque turpis.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ultricies vel mauris dignissim maximus."
          noMargin
        />

        <ProductsSection
          title="Qaz detektorları"
          img={gasImg}
          text="Sed venenatis orci sit amet dolor molestie dictum. Duis euismod ultricies felis, vel ullamcorper felis ornare at. Morbi non arcu id ex volutpat auctor. Vivamus consectetur tellus vitae leo sodales scelerisque scelerisque a metus. Cras imperdiet nisl sit amet enim varius semper. Nullam fringilla sollicitudin finibus. Aliquam lacinia tellus ac interdum tincidunt. Vivamus vel pellentesque turpis.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ultricies vel mauris dignissim maximus."
          reverse
          withBg
        />

        <ProductsSection
          title="Alov detektorları"
          img={gasImg}
          text="Sed venenatis orci sit amet dolor molestie dictum. Duis euismod ultricies felis, vel ullamcorper felis ornare at. Morbi non arcu id ex volutpat auctor. Vivamus consectetur tellus vitae leo sodales scelerisque scelerisque a metus. Cras imperdiet nisl sit amet enim varius semper. Nullam fringilla sollicitudin finibus. Aliquam lacinia tellus ac interdum tincidunt. Vivamus vel pellentesque turpis.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ultricies vel mauris dignissim maximus."
        />
      </Box>
    </>
  );
};

export default Products;
