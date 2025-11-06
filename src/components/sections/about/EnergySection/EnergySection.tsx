import React from "react";
import { Image } from "@chakra-ui/react";
import { Box, Flex, Heading, Text, Button } from "@chakra-ui/react";

import energySolImg from "@assets/images/energySol.svg";
import { NavLink } from "react-router";

const EnergySection: React.FC = () => {
  return (
    <Flex
      mt={{ base: "60px", xl: "120px" }}
      direction={{ base: "column", xl: "row" }}
      alignItems={"center"}
      gapX={"82px"}
    >
      <Image
        src={energySolImg}
        className="drop-shadow-[4px_4px_4px_0px_#A1A1A140]"
      />
      <Box order={{ base: "0", xl: "-1" }}>
        <Heading
          as={"h4"}
          color={"#1E1E1E"}
          fontSize={{ base: "24px", xl: "30px" }}
          lineHeight={"36px"}
          fontWeight={"semibold"}
          textTransform={"uppercase"}
          mt={{ base: "30px", xl: "0px" }}
          className="montserrat-regular"
        >
          Dəyİşən Dünyaya{" "}
          <span className="text-[#AB052D]!">Dayanıqlı Enerjİ Həllərİ</span>
        </Heading>
        <Text color={"#1E1E1E"} className="mt-5!">
          Bizim əsas məqsədimiz — neft, qaz və kimya sənayesi obyektlərində
          təhlükəsizliyi, etibarlılığı və davamlılığı təmin edən müasir
          sistemlər yaratmaqdır.Biz inanırıq ki, hər bir sənaye prosesi yalnız o
          zaman effektiv və uzunömürlü ola bilər ki, orada təhlükəsizlik əsas
          prioritet kimi qorunsun.
        </Text>
        <Text color={"#1E1E1E"} mt={"10px"}>
          Bu məqsədlə biz yanğın və qaz təhlükəsizliyi üzrə qabaqcıl mühəndislik
          həlləri hazırlayırıq, beynəlxalq standartlara cavab verən avadanlıqlar
          istehsal edir və hər bir layihəni fərdi yanaşma ilə həyata keçiririk.
        </Text>
        <NavLink to={"/contact"}>
          <Button className="bg-[#0A7959]! mt-6! py-[10px]! px-[23px]! rounded-2xl! text-white! text-[16px]! cursor-pointer! font-normal!">
            Əlaqə saxla
          </Button>
        </NavLink>
      </Box>
    </Flex>
  );
};

export default EnergySection;
