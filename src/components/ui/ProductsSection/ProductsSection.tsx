import { useNavigate } from "react-router";
import Button from "@/components/ui/Button";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";

const ProductsSection = ({
  title,
  text,
  img,
  reverse,
  withBg = false,
  noMargin,
  className,
}: {
  title: string;
  text: string;
  img: string;
  reverse?: boolean;
  withBg?: boolean;
  noMargin?: boolean;
  className?: string;
}) => {
  const navigate = useNavigate();
  const content = (
    <Flex
      className={className}
      direction={{ base: "column", xl: reverse ? "row-reverse" : "row" }}
      alignItems="center"
      gapX="90px"
      py={withBg ? "74px" : "0px"}
      mt={noMargin ? "0px" : "120px"}
    >
      <Image src={img} className="drop-shadow-[4px_4px_4px_0px_#A1A1A140]" />
      <Box>
        <Heading
          as="h4"
          color="#0A7959"
          fontSize="24px"
          lineHeight="36px"
          fontWeight="semibold"
          textTransform="uppercase"
          mt={{ base: "30px", xl: "0px" }}
        >
          {title}
        </Heading>
        <Text color="#707070" mt="16px">
          {text}
        </Text>

        <Button
          onClick={() =>
            navigate(
              `/products/category/${title.toLowerCase().replaceAll(" ", "-")}`,
              { state: { title, text, img, reverse, withBg } }
            )
          }
          className="bg-[#0A7959]! mt-6! py-[10px]! px-[45.5px]! rounded-2xl! cursor-pointer!"
        >
          Ətraflı
        </Button>
      </Box>
    </Flex>
  );

  if (withBg) {
    return (
      <Box bg="#F7F7F7">
        <Box className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
          {content}
        </Box>
      </Box>
    );
  }

  return (
    <Box className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
      {content}
    </Box>
  );
};
export default ProductsSection;
