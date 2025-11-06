import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";

import classNames from "classnames";
import styles from "./ServicesDetail.module.scss";
import serviceImg from "@/assets/images/serviceImg.svg";
import newsBlog_1 from "@/assets/images/newsBlog-1.svg";
import newsBlog_2 from "@/assets/images/newsBlog-2.svg";
import { servicescategory } from "@/mocks/serviceCategory";

const ServicesDetail = () => {
  const [activeService, setActiveService] = useState(0);

  const ServiceContent = () => (
    <Box>
      <Box>
        <Image src={serviceImg} />
      </Box>
      <Box mt={"40px"}>
        <Heading
          color={"#1E1E1E"}
          fontSize={{ base: "20px", xl: "22px" }}
          fontWeight={500}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
          condimentum, velit eget congue vulputate
        </Heading>
        <Text color={"#787878"} mt={"30px"}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
          ultricies vel mauris dignissim maximus. Donec et ipsum sit amet sapien
          hendrerit egestas vitae in dolor. Mauris euismod lobortis massa vel
          pulvinar. Phasellus lobortis eget magna eget vestibulum. Proin
          tincidunt ullamcorper nisl molestie efficitur.
        </Text>
        <Text color={"#787878"} mt={"20px"}>
          Morbi bibendum sollicitudin cursus. Phasellus a aliquam nisl, id
          vehicula arcu. Morbi lobortis consequat feugiat. Praesent velit lorem,
          dignissim in hendrerit vel, porttitor sit amet erat. Vivamus varius,
          est quis gravida volutpat, ex metus tristique lacus, in dignissim enim
          nunc sed elit. Aliquam sit amet mauris et eros scelerisque
          pellentesque. Cras in auctor est. Suspendisse eu nisl nibh. Donec
          efficitur justo turpis.
        </Text>
        <Text color={"#787878"} mt={"20px"}>
          Mauris in sagittis quam. Nulla sed libero eget ligula vulputate
          finibus blandit vel nisi. In et convallis neque. Curabitur sodales ex
          et lacinia aliquam. Aenean eu ornare nibh, eu maximus metus. Quisque
          sed luctus nulla. Sed vitae massa tellus. Etiam a enim luctus, luctus
          neque eu, tempor sem. Nulla imperdiet, risus eget vestibulum
          tincidunt, nisi massa lacinia purus, in vestibulum sapien lectus et
          nisl. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
          erat volutpat. Vivamus ac fermentum leo, a auctor tortor. Suspendisse
          sodales tincidunt metus eget hendrerit.
        </Text>

        <Flex
          direction={{ base: "column", lg: "row" }}
          gapX={"18px"}
          gapY={"20px"}
          mt={"40px"}
        >
          <Box flex={1}>
            <Image src={newsBlog_1} w="100%" h="100%" objectFit="cover" />
          </Box>
          <Box flex={1}>
            <Image src={newsBlog_2} w="100%" h="100%" objectFit="cover" />
          </Box>
        </Flex>
        <Text color={"#787878"} mt={"20px"}>
          Mauris in sagittis quam. Nulla sed libero eget ligula vulputate
          finibus blandit vel nisi. In et convallis neque. Curabitur sodales ex
          et lacinia aliquam. Aenean eu ornare nibh, eu maximus metus. Quisque
          sed luctus nulla. Sed vitae massa tellus. Etiam a enim luctus, luctus
          neque eu, tempor sem. Nulla imperdiet, risus eget vestibulum
          tincidunt, nisi massa lacinia purus, in vestibulum sapien lectus et
          nisl. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
          erat volutpat. Vivamus ac fermentum leo, a auctor tortor. Suspendisse
          sodales tincidunt metus eget hendrerit.
        </Text>
      </Box>
    </Box>
  );

  return (
    <>
      <Flex
        gapX={"30px"}
        direction={{ base: "column", lg: "row" }}
        display={{ base: "none", lg: "flex" }}
      >
        <Box
          w={"100%"}
          maxW={{ base: "full", lg: "360px", xl: "440px" }}
          position={{ base: "relative", lg: "sticky" }}
          top="10px"
          maxH={{ base: "auto", lg: "calc(100vh )" }}
          overflowY={"visible"}
          alignSelf="flex-start"
          className={`${styles.scroll}`}
        >
          {servicescategory.map((service) => (
            <Flex
              key={service.id}
              pl={"20px"}
              pr={"18px"}
              py={"18px"}
              bg={"#F7F7F7"}
              maxH={"fit"}
              alignItems={"center"}
              justifyContent={"space-between"}
              borderRadius={"16px"}
              mb={"16px"}
              className={classNames(
                "hover:bg-[#AB052D]! group duration-300 cursor-pointer",
                {
                  "bg-[#AB052D]! group duration-300 cursor-pointer":
                    activeService === service.id,
                }
              )}
              onClick={() => setActiveService(service.id)}
            >
              <Text
                color={"#1E1E1E"}
                className={classNames("group-hover:text-white! duration-300!", {
                  "text-white! duration-300!": activeService === service.id,
                })}
              >
                {service.title}
              </Text>
              <ArrowRight
                size={16}
                className={classNames(
                  "group-hover:text-white! group-hover:-rotate-45! text-[#1e1e1e] duration-300!",
                  {
                    "text-white! -rotate-45!": activeService === service.id,
                  }
                )}
              />
            </Flex>
          ))}
        </Box>
        <Box maxW={"900px"} w={"100%"}>
          <ServiceContent />
        </Box>
      </Flex>

      <Box display={{ base: "block", lg: "none" }} mt={"50px"}>
        {servicescategory.map((service) => (
          <Box key={service.id} mb={"16px"}>
            <Flex
              pl={"20px"}
              pr={"18px"}
              py={"18px"}
              bg={activeService === service.id ? "#AB052D" : "#F7F7F7"}
              alignItems={"center"}
              justifyContent={"space-between"}
              borderRadius={"16px"}
              cursor="pointer"
              onClick={() => setActiveService(service.id)}
              transition="all 0.3s"
            >
              <Text
                color={activeService === service.id ? "white" : "#1E1E1E"}
                transition="color 0.3s"
              >
                {service.title}
              </Text>
              <ChevronDown
                size={16}
                style={{
                  transform:
                    activeService === service.id
                      ? "rotate(0deg)"
                      : "rotate(180deg)",
                  color: activeService === service.id ? "white" : "#1e1e1e",
                  transition: "all 0.3s",
                }}
              />
            </Flex>

            {activeService === service.id && (
              <Box mt={"20px"} animation="fadeIn 0.3s">
                <ServiceContent />
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </>
  );
};

export default ServicesDetail;
