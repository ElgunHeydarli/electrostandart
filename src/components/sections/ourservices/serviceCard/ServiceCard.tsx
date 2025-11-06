import { NavLink } from "react-router";
import { Box, Image, Heading, Text } from "@chakra-ui/react";

type ServiceCardProps = {
  img: string;
  title: string;
  text: string;
};

const ServiceCard = ({ img, title, text }: ServiceCardProps) => {
  return (
    <NavLink to={`/our-services/${title.replaceAll(" ", "-").toLowerCase()}`}>
      <Box
        bg="#F6F6F6"
        px="30px"
        py="40px"
        minH={"320px"}
        h={'full'}
        borderRadius="16px"
        className="shadow-[3px_4px_4px_0px_#BBBBBB40]"
      >
        <Image src={img} />
        <Heading
          mt="24px"
          fontSize="22px"
          fontWeight="semibold"
          as="h4"
          color="#1E1E1E"
        >
          {title}
        </Heading>
        <Text mt="16px" color="#787878">
          {text}
        </Text>
      </Box>
    </NavLink>
  );
};
export default ServiceCard;
