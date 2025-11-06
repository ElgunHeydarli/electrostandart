import { Box, Flex, Image, Text } from "@chakra-ui/react";
import { ChevronDown } from "lucide-react";
import phoneImg from "@assets/icons/phone.svg";
import locationImg from "@assets/icons/location.svg";
import mailImg from "@assets/icons/mail.svg";
import langImg from "@assets/icons/lang.svg";
import React from "react";

const TopHeader: React.FC = () => {
  return (
    <Box bg="#0A7959" className="max-lg:hidden">
      <div className="max-w-[1440px]! px-[40px]! mx-auto!">
        <Flex justifyContent={"space-between"} py={"12px"}>
          <Flex gap={"20px"}>
            <Flex gapX={"10px"}>
              <Image src={phoneImg} />
              <Text fontSize={"sm"} lineHeight={"21px"} whiteSpace={"nowrap"}>
                +994 50 500 50 50
              </Text>
            </Flex>
            <Flex gapX={"10px"}>
              <Image src={locationImg} />
              <Text fontSize={"sm"} lineHeight={"21px"} whiteSpace={"nowrap"}>
                John Smith, 123 Elm Street, Apt 4B, Smallville
              </Text>
            </Flex>
            <Flex gapX={"10px"}>
              <Image src={mailImg} />
              <Text fontSize={"sm"} lineHeight={"21px"}>
                numune@gmail.com
              </Text>
            </Flex>
          </Flex>
          <Flex>
            <Flex gapX={"11px"} alignItems={"center"}>
              <Image src={langImg} />
              <Flex alignItems={"center"} gapX={"1px"}>
                <Text fontSize={"sm"}>AZ</Text>
                <ChevronDown size={20} />
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
};

export default TopHeader;
