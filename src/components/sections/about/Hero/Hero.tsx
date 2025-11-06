import React from "react";
import { Text } from "@chakra-ui/react";
import { Image } from "@chakra-ui/react";
import { Box, Flex, Heading } from "@chakra-ui/react";

import heroImg from "@assets/images/aboutHero.svg";

const Hero: React.FC = () => {
  return (
    <Box className="max-md:mt-[50px]!">
      <Flex
        direction={{ base: "column", xl: "row" }}
        alignItems={"center"}
        justifyContent={"space-between"}
        gapX={"60px"}
      >
        <Image
          src={heroImg}
          className="drop-shadow-[4px_4px_4px_0px_#A1A1A140]"
        />
        <Box className="xl:max-w-[610px]">
          <Heading
            as={"h4"}
            color={"#AB052D"}
            fontSize={"24px"}
            lineHeight={"36px"}
            fontWeight={"semibold"}
            textTransform={"uppercase"}
            className="montserrat-regular"
            mt={{ base: "50px", xl: "0px" }}
          >
            Haqqımızda
          </Heading>
          <Text color={"#1E1E1E"} mt={"20px"}>
            Biz neft, qaz və kimya sənayesi obyektləri üçün yanğın və qaz
            təhlükəsizliyi sistemlərinin layihələndirilməsi, istehsalı və
            inteqrasiyası sahəsində ixtisaslaşmış mühəndislik
            şirkətiyik.Məqsədimiz — sənaye müəssisələrinin təhlükəsizliyini,
            dayanıqlığını və əməliyyat etibarlığını ən yüksək səviyyədə təmin
            etməkdir.
          </Text>
          <Text color={"#1E1E1E"} mt={"10px"}>
            Peşəkar komandamız beynəlxalq standartlara uyğun avtomatik
            yanğınsöndürmə, siqnalizasiya, qaz aşkarlama və idarəetmə sistemləri
            üzrə kompleks həllər təklif edir.Biz hər layihəyə fərdi yanaşır,
            layihələndirmədən texniki xidmətə qədər tam dövriyyəli xidmət
            göstəririk.
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

export default Hero;
