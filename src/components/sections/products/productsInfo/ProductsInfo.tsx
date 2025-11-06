import React from "react";
import Button from "@/components/ui/Button";
import styles from "./ProductInfo.module.scss";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

const ProductsInfo = () => {
  const [active, setActive] = React.useState("Tətbiq Sahəsi");

  const buttons = [
    "Tətbiq Sahəsi",
    "Üstünlüklər",
    "Texniki Xüsusiyyətlər",
    "Obyektdə Quraşdırılma",
  ];
  return (
    <Box className="md:shadow-[4px_4px_4px_0px_#A7A7A740] lg:px-[40px]! lg:py-[50px]! rounded-2xl! mt-[120px]! max-md:mt-[50px]!">
      <div className="relative overflow-hidden max-lg:pl-[20px]! md:px-[40px]! ">
        <Flex
          flexWrap="nowrap"
          gapX="10px"
          className={`overflow-x-auto ${styles.scrollbar_hide}`}
        >
          {buttons.map((btn) => (
            <Button
              key={btn}
              onClick={() => setActive(btn)}
              className={`
          py-[12px]! mr-[10px]! px-[60px]! border! rounded-2xl! cursor-pointer! duration-300! flex-shrink-0!
          ${
            active === btn
              ? "bg-[#AB052D]! text-white! border-[#AB052D]!"
              : "text-[#1E1E1E]! border-[#AB052D]! hover:bg-[#AB052D]! hover:text-white!"
          }
        `}
            >
              {btn}
            </Button>
          ))}
        </Flex>
      </div>
      <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
        <Flex
          direction={{ base: "column", md: "row" }}
          gapX={"76px"}
          gapY={"50px"}
          mt={{ base: "50px", md: "80px" }}
        >
          <Flex
            gapY={"20px"}
            direction={"column"}
            justifyContent={"space-between"}
            color="#1E1E1E"
            fontSize="16px"
            lineHeight="28px"
          >
            <Heading as={"h4"} color={"#1e1e1e"}>
              Elektrik Xüsusiyyətləri:
            </Heading>
            <Text>
              Gərginlik Tələbi:+24VDC nominal (±18-dən 32VDC-yə qədər)
            </Text>

            <Text>Enerji İstehlakı</Text>
            <Box as={"ul"} pl="20px" listStyleType="disc">
              <li>4.3 W – gözləmə rejimində</li>
              <li>5.3 W – siqnal zamanı</li>
              <li>12.0 W – qızdırıcı aktiv olduqda (temperatur ≤ -1°C)</li>
            </Box>
            <Box>
              <Text>Siqnal Çıxışı (Vector FCU)</Text>
              <Text>
                2x +4-20mA analoq çıxış, Rəqəmsal RS-485 Modbus RTU, Relelər,
                HART
              </Text>
            </Box>

            <Text>Siqnal Releləri</Text>
            <Box as={"ul"} pl="20px" listStyleType="disc">
              <li>
                3 ədəd istifadəçi tərəfindən proqramlaşdırılan siqnal rele
                (zavod standartı: NO)
              </li>
            </Box>
          </Flex>
          <Flex
            gapY={"20px"}
            direction={"column"}
            color="#1E1E1E"
            fontSize="16px"
            lineHeight="28px"
          >
            <Heading as={"h4"} color={"#1e1e1e"}>
              Mexaniki Xüsusiyyətləri:
            </Heading>
            <Text>
              Gərginlik Tələbi:+24VDC nominal (±18-dən 32VDC-yə qədər)
            </Text>

            <Text>Enerji İstehlakı</Text>
            <Box as={"ul"} pl="20px" listStyleType="disc">
              <li>4.3 W – gözləmə rejimində</li>
              <li>5.3 W – siqnal zamanı</li>
              <li>12.0 W – qızdırıcı aktiv olduqda (temperatur ≤ -1°C)</li>
            </Box>
            <Box>
              <Text>Siqnal Çıxışı (Vector FCU)</Text>
              <Text>
                2x +4-20mA analoq çıxış, Rəqəmsal RS-485 Modbus RTU, Relelər,
                HART
              </Text>
            </Box>

            <Text>Siqnal Releləri</Text>
            <Box as={"ul"} pl="20px" listStyleType="disc">
              <li>
                3 ədəd istifadəçi tərəfindən proqramlaşdırılan siqnal rele
                (zavod standartı: NO)
              </li>
            </Box>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
};

export default ProductsInfo;
