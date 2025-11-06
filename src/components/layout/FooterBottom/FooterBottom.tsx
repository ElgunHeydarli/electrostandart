import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

const FooterBottom: React.FC = () => {
  return (
    <Box>
      <Box bg="#0A7959">
        <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto! ">
          <Flex justifyContent={{ base: "start", xl: "center" }} py={"10px"}>
            <Flex gap={"30px"}>
              <Box>
                <Text fontSize={"sm"} lineHeight={"21px"}>
                  All Rights Reserved © {new Date().getFullYear()} 166Tech
                </Text>
              </Box>
              <Box className="max-xl:hidden">
                <Text fontSize={"sm"} lineHeight={"21px"}>
                  Məxfilik Siyasəti
                </Text>
              </Box>
              <Box className="max-xl:hidden">
                <Text fontSize={"sm"} lineHeight={"21px"}>
                  İstifadə Şərtləri
                </Text>
              </Box>
            </Flex>
          </Flex>
        </div>
      </Box>
    </Box>
  );
};

export default FooterBottom;
