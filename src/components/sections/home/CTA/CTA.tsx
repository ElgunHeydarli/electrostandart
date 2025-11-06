import React from "react";
import { NavLink } from "react-router";
import Button from "@/components/ui/Button";
import ctaBg from "@assets/images/ctaBg.png";
import { Box, Heading, Image, Text } from "@chakra-ui/react";

const CTA: React.FC = () => {
  return (
    <div className="lg:max-w-[1440px]! lg:px-[40px]! lg:mx-auto!">
      <Box position="relative" mt={{ base: "60px", xl: "120px" }}>
        <Image
          w="full"
          src={ctaBg}
          alt="ctaBg"
          className="min-lg:h-[550px]! max-lg:h-[550px]! lg:rounded-2xl!"
        />

        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          textAlign="center"
          color="white"
          w={{ base: "90%", xl: "774px" }}
        >
          <Heading
            fontSize={{ base: "30px", xl: "36px" }}
            fontWeight={600}
            textTransform={"uppercase"}
            className="montserrat-regular"
          >
            Gəlİn Bİrlİkdə Həll Tapaq
          </Heading>

          <Text
            fontSize={{ base: "18px", xl: "20px" }}
            color="#FFFFFFCC"
            lineHeight="30px"
            mt="20px"
          >
            Əgər məhsullarımız və ya xidmətlərimiz haqqında daha çox öyrənmək
            istəyirsinizsə, bizimlə əlaqə saxlayın. Peşəkar komandamız sizin
            üçün ən uyğun həlləri təklif etməyə hazırdır.
          </Text>

          <NavLink to={"/contact"}>
            <Button className="bg-[#FFFFFF5C]! font-weight-400! backdrop-blur-[16px]! px-[34.5px]! py-[10px]! cursor-pointer mt-[30px]! z-10! rounded-2xl!">
              Əlaqə saxla
            </Button>
          </NavLink>
        </Box>
      </Box>
    </div>
  );
};

export default CTA;
