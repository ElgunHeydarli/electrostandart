import React from "react";
import classNames from "classnames";
import { NavLink, useLocation } from "react-router";
import footerLogoImg from "@assets/images/footerLogo.svg";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { NAVIGATION_LINKS, SOCIAL_LINKS } from "@/mocks/navigationLinks";

const Footer: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <footer
      className={classNames(`bg-[#F6F6F6] py-[44px]! `, {
        "mt-[120px]! max-xl:mt-[60px]!": pathname !== "/contact",
      })}
    >
      <div className="main-container py-4!">
        <Flex
          gapX={"135px"}
          gapY={"20px"}
          direction={{ base: "column", xl: "row" }}
        >
          <Box maxW={{ base: "full", xl: "325px" }}>
            <NavLink to={"/"}>
              <Image src={footerLogoImg} alt="footerLogo" />
            </NavLink>
            <Text mt={"24px"} color={"#1E1E1E"}>
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed id
              eleifend diam. Maecenas eros arcu, hendrerit eget justo sagittis,
              viverra volutpat orci.”
            </Text>
          </Box>
          <Flex
            gapX={"100px"}
            gapY={"20px"}
            direction={{ base: "column", lg: "row" }}
          >
            <Box>
              <Heading
                color={"#AB052D"}
                as={"h4"}
                textTransform={"uppercase"}
                fontSize={"18px"}
                whiteSpace={"nowrap"}
              >
                Sürətli keçidlər
              </Heading>
              <Flex
                color={"#1E1E1E"}
                direction={"column"}
                gapY={"14px"}
                mt={"20px"}
              >
                {NAVIGATION_LINKS.quickLinks.map((link) => (
                  <NavLink key={link.to} to={link.to}>
                    {link.label}
                  </NavLink>
                ))}
              </Flex>
            </Box>
            <Box whiteSpace={"nowrap"}>
              <Heading
                color={"#AB052D"}
                as={"h4"}
                textTransform={"uppercase"}
                fontSize={"18px"}
              >
                Məhsullarımız
              </Heading>
              <Flex
                color={"#1E1E1E"}
                direction={"column"}
                gapY={"14px"}
                mt={"20px"}
              >
                {NAVIGATION_LINKS.products.map((link) => (
                  <NavLink key={link.to} to={link.to}>
                    {link.label}
                  </NavLink>
                ))}
              </Flex>
            </Box>
            <Box>
              <Heading
                color={"#AB052D"}
                as={"h4"}
                textTransform={"uppercase"}
                fontSize={"18px"}
              >
                Əlaqə
              </Heading>
              <Flex
                color={"#1E1E1E"}
                direction={"column"}
                gapY={"14px"}
                mt={"20px"}
              >
                <NavLink to={"/"}>
                  John Smith, 123 Elm Street, Apt 4B, Smallville, ID 12345-6789
                </NavLink>
                <a href="tel:+994505005050">+994 50 500 50 50</a>
              </Flex>
            </Box>
          </Flex>
        </Flex>
        <Flex gap={"20px"} mt={"30px"}>
          {SOCIAL_LINKS.map((link) => (
            <NavLink key={link.href} to={"#"} target="_blank">
              <Image src={link.icon} alt={link.alt} />
            </NavLink>
          ))}
        </Flex>
      </div>
    </footer>
  );
};

export default Footer;
