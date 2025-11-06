import { Box, Card, Flex, Heading, Image, Text } from "@chakra-ui/react";
import Button from "@/components/ui/Button";
import { NavLink } from "react-router";

interface CardsProps {
  cardImg: string;
  cardTag: string;
  cardDate: string;
  cardTitle: string;
  cardDesc: string;
  cardLink: string;
}
const Cards = ({
  cardImg,
  cardTag,
  cardDate,
  cardTitle,
  cardDesc,
  cardLink,
}: CardsProps) => {
  return (
    <Card.Root
      className="border-[#B5B5B5]!"
      bg={"white"}
      borderRadius={"0"}
      border={"none"}
    >
      <Card.Header p={"0"}>
        <Image src={cardImg} alt="oilImg" />
      </Card.Header>
      <Card.Body p={"0"} mt={"24px"}>
        <Box>
          <Flex
            alignItems={{ base: "start", sm: "center" }}
            justifyContent={"space-between"}
            gapY={"10px"}
            direction={{ base: "column", sm: "row" }}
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
                {cardTag}
              </Text>
            </Flex>
            <Text fontSize={"14px"} color={"#1E1E1E"}>
              {cardDate}
            </Text>
          </Flex>
          <Box>
            <Heading
              mt={"24px"}
              color={"#1E1E1E"}
              as={"h4"}
              fontSize={"22px"}
              lineHeight={"33px"}
            >
              {cardTitle}
            </Heading>
            <Text color={"#787878"} mt={"16px"}>
              {cardDesc}
            </Text>
          </Box>
        </Box>
      </Card.Body>
      <Card.Footer p={"0"} mt={"16px"}>
        <NavLink to={cardLink}>
          <Button className="underline text-[#AB052D]! cursor-pointer">
            Ətraflı
          </Button>
        </NavLink>
      </Card.Footer>
    </Card.Root>
  );
};

export default Cards;
