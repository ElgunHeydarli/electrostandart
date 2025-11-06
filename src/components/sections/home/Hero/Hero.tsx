import React from "react";
import { NavLink } from "react-router";
import Button from "@/components/ui/Button";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";

import arrowRight from "@assets/icons/arrowRight.svg";
import heroBgImg from "@assets/images/heroBackground.svg";

const Hero: React.FC = () => {
  return (
    <Box>
      <Box className="h-[600px]! min-[1920px]:h-[650px]! min-[2560px]:h-[700px]!" position={"relative"}>
        <Image
          position={"absolute"}
          src={heroBgImg}
          w={"full"}
          h={"full"}
          objectFit="cover"
        />
        <Flex
          h="full"
          alignItems="flex-end"
          position="relative"
          pb={"24px"}
          className="max-w-[1440px]! mx-auto! px-[40px]! max-md:px-[20px]! py-4! "
        >
          <Box>
            <Heading
              as="h1"
              fontSize={{ base: "28px", md: "36px", xl: "56px" }}
              lineHeight={{ base: "54px", xl: "74px" }}
              className="montserrat-regular font-semibold!"
            >
              Təhlükəsizlik <br /> texnologiyalarında etibarınız
            </Heading>
            <NavLink to={"/about"} >
              <Button className="cursor-pointer">
                <Flex gapX={"16px"} mt={"22px"} className="px-[9px]! py-[7px]!" alignItems={"center"}>
                  <Box bg={"#0A7959"} w={"fit"} p={"9px"} borderRadius={"50%"}>
                    <Image src={arrowRight} />
                  </Box>
                  <Text className="font-medium!">Haqqımızda</Text>
                </Flex>
              </Button>
            </NavLink>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
};

export default Hero;
