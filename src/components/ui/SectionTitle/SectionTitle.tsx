import { Heading } from "@chakra-ui/react";

const SectionTitle = ({ sectionName }: { sectionName: string }) => {
  return (
    <Heading
      as={"h4"}
      textTransform={"uppercase"}
      position={"absolute"}
      zIndex={100}
      fontWeight={600}
      className={"montserrat-regular"}
      top="50%"
      left="50%"
      transform="translate(-50%, -50%)"
      textAlign="center"
      fontSize={{ base: "30px", xl: "36px`" }}
    >
      {sectionName}
    </Heading>
  );
};

export default SectionTitle;
