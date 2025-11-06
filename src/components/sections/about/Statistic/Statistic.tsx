import React from "react";
import CountUp from "react-countup";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

const Statistic: React.FC = () => {
  return (
    <Box mt={{ base: "60px", xl: "120px" }}>
      <Flex
        direction={{ base: "column", xl: "row" }}
        gapX={"133px"}
        mx={"auto"}
        color={"#1E1E1E"}
      >
        <Heading
          className="montserrat-regular font-semibold! text-[30px]! max-xl:text-[24px]! uppercase!"
          as={"h4"}
          color={'#0A7959'}
        >
          Statİstİka
        </Heading>
        <Box className="max-xl:mt-5!">
          <Text>
            Biz enerji sektorunda fəaliyyət göstərən müasir və etibarlı
            şirkətik. Əsas məqsədimiz – təbii qaz və neft ehtiyatlarının
            səmərəli şəkildə hasil olunması, emalı və ölkə iqtisadiyyatının
            davamlı inkişafına töhfə verməkdir
          </Text>
          <Text mt={"10px"}>
            Yarandığımız gündən etibarən innovativ texnologiyalara,
            təhlükəsizlik standartlarına və ekoloji məsuliyyətə əsaslanan
            fəaliyyət prinsipləri ilə regionda etibarlı tərəfdaş imici
            qazanmışıq. Şirkətimiz həm quru, həm də dəniz sahələrində kəşfiyyat,
            qazma, hasilat, nəql və emal proseslərini yüksək ixtisaslı
            mütəxəssislər vasitəsilə həyata keçirir.
          </Text>
          <Flex
            direction={{ base: "column", xl: "row" }}
            gapX={"100px"}
            mt={{ base: "30px", xl: "60px" }}
            maxW={{ base: "836px" }}
          >
            <Box>
              <Heading
                as={"h2"}
                fontSize={{ base: "50px", xl: "70px" }}
                color={"#0A7959"}
                lineHeight={"90px"}
              >
                <CountUp start={0} end={200} />+
              </Heading>
              <Text color={"#939393"}>Layihə uğurla tamamlanıb</Text>
            </Box>
            <Box>
              <Heading
                as={"h2"}
                fontSize={{ base: "50px", xl: "70px" }}
                color={"#0A7959"}
                lineHeight={"90px"}
              >
                <CountUp start={0} end={15} />+
              </Heading>
              <Text color={"#939393"}>
                illik təcrübə neft və qaz sənayesində
              </Text>
            </Box>
            <Box>
              <Heading
                as={"h2"}
                fontSize={{ base: "50px", xl: "70px" }}
                color={"#0A7959"}
                lineHeight={"90px"}
              >
                <CountUp start={0} end={450} />+
              </Heading>
              <Text color={"#939393"}>
                Əməkdaş— mühəndislər, texniklər və idarə heyəti
              </Text>
            </Box>
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default Statistic;
