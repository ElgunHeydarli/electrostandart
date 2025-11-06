import React from "react";
import { Accordion, Box, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { NavLink, useParams } from "react-router";
import { ArrowRight, ChevronDown } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";
import { ServicesDetail } from "@/components/sections/ourservices/servicesDetail";

import bg_linear from "@/assets/images/bg_linear.svg";
import ourServicesImg from "@/assets/images/ourServicesHeader.jpg";

const OurServicesDetails: React.FC = () => {
  const { servicesSlug } = useParams<{ servicesSlug: string }>();
  return (
    <Box>
      <Box position="relative">
        <Box h={{ base: "200px", md: "240px" }}>
          <Image
            src={ourServicesImg}
            className="absolute inset-0 w-full! h-full! "
          />
          <Image
            src={bg_linear}
            className="absolute inset-0 w-full! h-full! "
          />
        </Box>
        <SectionTitle sectionName="Xidmətlərimiz" />
      </Box>
      <div className="main-container">
        <Flex
          alignItems={"center"}
          gapX={"18px"}
          my={"50px"}
          className="max-md:hidden!"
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
          <NavLink to={"/products"}>
            <Heading
              fontWeight={400}
              color={"#1E1E1E"}
              as={"h4"}
              fontSize={"14px"}
            >
              Məhsullarımız
            </Heading>
          </NavLink>
          <ArrowRight color="#1E1E1E" size={16} />
          <Heading
            fontWeight={400}
            color={"#939393"}
            as={"h4"}
            fontSize={"14px"}
            textTransform={""}
          >
            {servicesSlug
              ?.replaceAll("-", " ")
              ?.replace(/^./, (c) => c.toUpperCase())}
          </Heading>
        </Flex>
        <ServicesDetail />
      </div>
      <div className="md:max-w-[1440px]! md:px-[40px]! md:mx-auto!">
        <Box>
          <Box
            mt={{ base: "60px", xl: "120px" }}
            p={{ base: "20px", md: "40px" }}
            pt={{ base: "50px" }}
            bg={"#F7F7F7"}
            borderRadius={{ base: "0px", md: "16px" }}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Flex alignItems="center" gapX={"30px"}>
              <Heading
                className="montserrat-regular max-md:mx-auto! font-semibold! text-[30px]! max-xl:text-[24px]!"
                color={"#1E1E1E"}
                as={"h4"}
              >
                TEZ-TEZ VERİLƏN SUALLAR
              </Heading>
              <Box
                w={{ base: "20px", sm: "70px", xl: "170px" }}
                h={"2px"}
                bg={"#AB052D"}
                className="max-md:hidden"
              ></Box>
            </Flex>
            <Accordion.Root
              mt={"40px"}
              collapsible
              defaultValue={["why-needed"]}
            >
              <Accordion.Item value="why-needed" mb={"16px"} border="none">
                <Accordion.ItemTrigger
                  px="20px"
                  py={"24px"}
                  fontWeight={400}
                  justifyContent={"space-between"}
                  borderBottom="none"
                  color={"#1E1E1E"}
                  bg={"white"}
                  className="shadow-[4px_4px_4px_0px_#BBBBBB40]! cursor-pointer"
                  borderRadius={"16px"}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                  condimentum, velit eget congue vulputate?
                  <Accordion.ItemIndicator>
                    <ChevronDown className="text-[18px]!" color="#0A0A0A" />
                  </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Text px={"20px"} py={"34px"} color={"#707070"}>
                    Nam in lorem ut magna consectetur congue. Etiam non
                    condimentum arcu, ac pharetra metus. Fusce blandit nulla a
                    sodales dignissim. Praesent urna nibh, rhoncus eu nibh
                    vitae, pretium lobortis mauris. Mauris at pulvinar ligula.
                  </Text>
                </Accordion.ItemContent>
              </Accordion.Item>
              <Accordion.Item value="why" mb={"16px"} border="none">
                <Accordion.ItemTrigger
                  px="20px"
                  py={"24px"}
                  fontWeight={400}
                  justifyContent={"space-between"}
                  borderBottom="none"
                  color={"#1E1E1E"}
                  bg={"white"}
                  className="shadow-[4px_4px_4px_0px_#BBBBBB40]! cursor-pointer"
                  borderRadius={"16px"}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit?
                  <Accordion.ItemIndicator>
                    <ChevronDown className="text-[18px]!" color="#0A0A0A" />
                  </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Text px={"20px"} py={"34px"} color={"#707070"}>
                    Nam in lorem ut magna consectetur congue. Etiam non
                    condimentum arcu, ac pharetra metus. Fusce blandit nulla a
                    sodales dignissim. Praesent urna nibh, rhoncus eu nibh
                    vitae, pretium lobortis mauris. Mauris at pulvinar ligula.
                  </Text>
                </Accordion.ItemContent>
              </Accordion.Item>
              <Accordion.Item value="whys" mb={"16px"} border="none">
                <Accordion.ItemTrigger
                  px="20px"
                  py={"24px"}
                  fontWeight={400}
                  justifyContent={"space-between"}
                  borderBottom="none"
                  color={"#1E1E1E"}
                  bg={"white"}
                  className="shadow-[4px_4px_4px_0px_#BBBBBB40]! cursor-pointer"
                  borderRadius={"16px"}
                >
                  Morbi sapien arcu, placerat in rutrum ac, eleifend a elit?
                  <Accordion.ItemIndicator>
                    <ChevronDown className="text-[18px]!" color="#0A0A0A" />
                  </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Text px={"20px"} py={"34px"} color={"#707070"}>
                    Nam in lorem ut magna consectetur congue. Etiam non
                    condimentum arcu, ac pharetra metus. Fusce blandit nulla a
                    sodales dignissim. Praesent urna nibh, rhoncus eu nibh
                    vitae, pretium lobortis mauris. Mauris at pulvinar ligula.
                  </Text>
                </Accordion.ItemContent>
              </Accordion.Item>
            </Accordion.Root>
          </Box>
        </Box>
      </div>
    </Box>
  );
};

export default OurServicesDetails;
