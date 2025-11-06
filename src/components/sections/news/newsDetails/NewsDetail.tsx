import styles from "./NewsDetail.module.scss";
import { Box, Flex, Heading, Image, Separator, Text } from "@chakra-ui/react";

import newsImg from "@/assets/images/newsImage.svg";
import miniNewsImg from "@/assets/images/miniNews.svg";
import newsBlog_1 from "@/assets/images/newsBlog-1.svg";
import newsBlog_2 from "@/assets/images/newsBlog-2.svg";

const NewsDetail = () => {
  return (
    <Flex
      className="max-md:mt-[50px]!"
      gapX={"30px"}
      direction={{ base: "column", lg: "row" }}
    >
      <Box maxW={"950px"} w={"100%"}>
        <Box>
          <Box>
            <Image src={newsImg} />
            <Flex
              gapX={"30px"}
              mt={{ base: "24px", xl: "25.5px" }}
              alignItems={"center"}
            >
              <Flex
                alignItems={"center"}
                gapX={"8px"}
                px={"20px"}
                py={"10px"}
                border={"1px solid "}
                borderColor={"#BBBBBB"}
                borderRadius={"16px"}
                w={"fit"}
              >
                <Box
                  bg={"#0A7959"}
                  w={"5px"}
                  h={"5px"}
                  borderRadius={"50%"}
                ></Box>
                <Text color={"#1E1E1E"} fontSize={"14px"}>
                  Yanğın təhlükəsizliyi
                </Text>
              </Flex>

              <Text
                order={{ base: 0, xl: -1 }}
                fontSize={"14px"}
                color={"#1E1E1E"}
              >
                Oktyabr 15,2025
              </Text>
            </Flex>
          </Box>
        </Box>
        <Box mt={"48px"}>
          <Heading
            color={"#1E1E1E"}
            fontSize={{ base: "20px", xl: "22px" }}
            fontWeight={500}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
            ultricies vel mauris dignissim maximus.{" "}
          </Heading>
          <Text color={"#787878"} mt={"20px"}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
            ultricies vel mauris dignissim maximus. Donec et ipsum sit amet
            sapien hendrerit egestas vitae in dolor. Mauris euismod lobortis
            massa vel pulvinar. Phasellus lobortis eget magna eget vestibulum.
            Proin tincidunt ullamcorper nisl molestie efficitur.
          </Text>
          <Text color={"#787878"} mt={"20px"}>
            Morbi bibendum sollicitudin cursus. Phasellus a aliquam nisl, id
            vehicula arcu. Morbi lobortis consequat feugiat. Praesent velit
            lorem, dignissim in hendrerit vel, porttitor sit amet erat. Vivamus
            varius, est quis gravida volutpat, ex metus tristique lacus, in
            dignissim enim nunc sed elit. Aliquam sit amet mauris et eros
            scelerisque pellentesque. Cras in auctor est. Suspendisse eu nisl
            nibh. Donec efficitur justo turpis.
          </Text>
          <Text color={"#787878"} mt={"20px"}>
            Mauris in sagittis quam. Nulla sed libero eget ligula vulputate
            finibus blandit vel nisi. In et convallis neque. Curabitur sodales
            ex et lacinia aliquam. Aenean eu ornare nibh, eu maximus metus.
            Quisque sed luctus nulla. Sed vitae massa tellus. Etiam a enim
            luctus, luctus neque eu, tempor sem. Nulla imperdiet, risus eget
            vestibulum tincidunt, nisi massa lacinia purus, in vestibulum sapien
            lectus et nisl. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Aliquam erat volutpat. Vivamus ac fermentum leo, a auctor
            tortor. Suspendisse sodales tincidunt metus eget hendrerit.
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
            finibus blandit vel nisi. In et convallis neque. Curabitur sodales
            ex et lacinia aliquam. Aenean eu ornare nibh, eu maximus metus.
            Quisque sed luctus nulla. Sed vitae massa tellus. Etiam a enim
            luctus, luctus neque eu, tempor sem. Nulla imperdiet, risus eget
            vestibulum tincidunt, nisi massa lacinia purus, in vestibulum sapien
            lectus et nisl. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Aliquam erat volutpat. Vivamus ac fermentum leo, a auctor
            tortor. Suspendisse sodales tincidunt metus eget hendrerit.
          </Text>
        </Box>
        <Separator borderColor={" #BFBFBF"} my={"20px"} />
        <Flex gapX={"16px"} alignItems={"center"}>
          <Text color={"#242424"} fontWeight={500}>
            Tags:
          </Text>
          <Flex gap={"16px"} flexWrap={"wrap"}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Box
                key={index}
                color={"#242424"}
                px={"20px"}
                py={"8px"}
                border={"0.4px solid #787878"}
                borderColor={"#787878"}
                borderRadius={"16px"}
                fontSize={"14px"}
              >
                Lorem ipsum
              </Box>
            ))}
          </Flex>
        </Flex>
      </Box>
      <Box
        w={"100%"}
        maxW={{ base: "full", lg: "380px" }}
        position="sticky"
        top="10px"
        maxH={{ base: "auto", lg: "calc(100vh )" }}
        overflowY={"visible"}
        mt={{ base: "50", lg: "0px" }}
        alignSelf="flex-start"
        className={`${styles.scroll}`}
      >
        <Box p={"30px"} bg={"#F7F7F7"} maxH={"fit"} borderRadius={"16px"}>
          <Heading
            color={"#1E1E1E"}
            fontSize={"22px"}
            as={"h6"}
            fontWeight={500}
          >
            Oxşar postlar
          </Heading>
          <Flex gapX={"17px"} alignItems={"center"} mt={"24px"}>
            <Image src={miniNewsImg} />
            <Box>
              <Text my={"10px"} color={"#A09FA2"} fontSize={"12px"}>
                Oktyabr 15,2025
              </Text>
              <Text fontWeight={500} color={"#242424"} fontSize={"14px"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
              </Text>
            </Box>
          </Flex>
          <Separator borderColor={" #BFBFBF"} my={"20px"} />
          <Flex gapX={"17px"} alignItems={"center"} mt={"24px"}>
            <Image src={miniNewsImg} />
            <Box>
              <Text my={"10px"} color={"#A09FA2"} fontSize={"12px"}>
                Oktyabr 15,2025
              </Text>
              <Text fontWeight={500} color={"#242424"} fontSize={"14px"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
              </Text>
            </Box>
          </Flex>
          <Separator borderColor={" #BFBFBF"} my={"20px"} />
          <Flex gapX={"17px"} alignItems={"center"} mt={"24px"}>
            <Image src={miniNewsImg} />
            <Box>
              <Text my={"10px"} color={"#A09FA2"} fontSize={"12px"}>
                Oktyabr 15,2025
              </Text>
              <Text fontWeight={500} color={"#242424"} fontSize={"14px"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
              </Text>
            </Box>
          </Flex>
        </Box>
        <Box
          p={"30px"}
          bg={"#F7F7F7"}
          maxH={"fit"}
          borderRadius={"16px"}
          mt={"24px"}
          className="max-lg:hidden!"
        >
          <Heading
            color={"#1E1E1E"}
            fontSize={"22px"}
            fontWeight={500}
            as={"h6"}
            mb={"24px"}
          >
            Tags
          </Heading>
          <Flex flexWrap={"wrap"} gap={"16px"}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Box
                w={"fit"}
                key={index}
                color={"#242424"}
                px={"20px"}
                py={"8px"}
                border={"0.4px solid #787878"}
                borderColor={"#787878"}
                borderRadius={"16px"}
                fontSize={"14px"}
              >
                Lorem ipsum
              </Box>
            ))}
          </Flex>
        </Box>
      </Box>
    </Flex>
  );
};

export default NewsDetail;
