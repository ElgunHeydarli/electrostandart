import React from "react";
import { NavLink } from "react-router";
import gasImg from "@assets/images/gas.svg";
import { Box, Flex, Heading } from "@chakra-ui/react";

import CTA from "@/components/sections/home/CTA";
import News from "@/components/sections/home/News";
import Hero from "@/components/sections/home/Hero";
import About from "@/components/sections/home/About";
import Services from "@/components/sections/home/Services";
import ProductsSection from "@/components/ui/ProductsSection";

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <div className="main-container">
        <About />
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
          <Box color="#AB052D" fontSize={"14px"} fontWeight={500}>
            <NavLink to={"/products"} className={"max-xl:hidden"}>
              Hamısına bax
            </NavLink>
          </Box>
        </Flex>
      </div>
      <ProductsSection
        title="Alov detektorları"
        img={gasImg}
        className="max-xl:mt-0!"
        text="Sed venenatis orci sit amet dolor molestie dictum. Duis euismod ultricies felis, vel ullamcorper felis ornare at. Morbi non arcu id ex volutpat auctor. Vivamus consectetur tellus vitae leo sodales scelerisque scelerisque a metus. Cras imperdiet nisl sit amet enim varius semper. Nullam fringilla sollicitudin finibus. Aliquam lacinia tellus ac interdum tincidunt. Vivamus vel pellentesque turpis.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ultricies vel mauris dignissim maximus."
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
      <div className="main-container">
        <Services />
      </div>
      <News />
      <CTA />
    </>
  );
};

export default Home;
