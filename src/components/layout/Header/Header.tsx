import classNames from "classnames";
import { NavLink } from "react-router";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import { HEADER_TABS } from "@/mocks/headerTabs";
import { ChevronDown, Menu, X } from "lucide-react";
import { Box, Flex, Image, Separator, Text } from "@chakra-ui/react";

import logoImg from "@assets/images/logo.svg";
import mailImg from "@assets/icons/mobileMail.svg";
import langImg from "@assets/icons/mobileLang.svg";
import phoneImg from "@assets/icons/mobilePhone.svg";
import locationImg from "@assets/icons/mobileMail.svg";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <header className="bg-white! shadow-[3px_4px_4px_0px_#94949440] ">
      <div
        className={`relative ${
          isMenuOpen ? "lg:h-screen! lg:overflow-hidden! lg:fixed! lg:w-full!" : ""
        }`}
      ></div>
      <div className="main-container py-4! ">
        <Flex alignItems={"center"} justifyContent={"space-between"}>
          <NavLink to={"/"}>
            <Image src={logoImg} alt={"logoImg"} />
          </NavLink>
          <Flex
            gapX={"36px"}
            color={"#0A7959"}
            alignItems={"center"}
            className="hidden! lg:flex!"
          >
            {HEADER_TABS.map((tab) => (
              <NavLink
                key={tab.id}
                to={tab.url}
                className={({ isActive }: { isActive: boolean }) =>
                  classNames({
                    "max-lg:text-sm!": true,
                    "text-[#AB052D]!": isActive,
                    "text-[#0A7959]!": !isActive,
                  })
                }
              >
                {tab.title}
              </NavLink>
            ))}
            <NavLink to={"/contact"}>
              <Button className="px-[23px]! py-[10px]! bg-[#0A7959]! text-white! max-xl:text-sm! rounded-2xl cursor-pointer ml-[14px]!">
                Əlaqə saxla
              </Button>
            </NavLink>
          </Flex>
          <Button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              if (!isMenuOpen) {
                document.body.style.overflow = "hidden";
              } else {
                document.body.style.overflow = "unset";
              }
            }}
            className={`lg:hidden! ${
              isMenuOpen && "fixed!"
            }  flex! flex-col! gap-1.5! w-8! h-8! justify-center! items-center! z-[9]!`}
            aria-label="Toggle menu"
          >
            <Menu size={35} color="#0A7959" />
          </Button>
        </Flex>
        <Box
          className={`lg:hidden! fixed! top-0 left-0 w-full h-screen bg-white transform transition-transform duration-300 ease-in-out z-40 flex flex-col ${
            isMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <Flex
            alignItems={"center"}
            justifyContent={'space-between'}
            className="px-[40px]! max-md:px-[20px]! py-[16px]! flex-shrink-0!"
          >
            <Image src={logoImg} />
            <Button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                if (!isMenuOpen) {
                  document.body.style.overflow = "hidden";
                } else {
                  document.body.style.overflow = "unset";
                }
              }}
              className={`lg:hidden!  right-10! max-md:right-5! flex! flex-col! gap-1.5! w-8! h-8! justify-center! items-center! z-[999]!`}
              aria-label="Toggle menu"
            >
              <X size={40}  color="#0A7959" />
            </Button>
          </Flex>
          <Box className="flex-1! overflow-y-auto! px-[20px]! pb-[20px]!">
            <Box className="flex! justify-end! flex-col! gap-[30px]! items-end! text-right! ">
              {HEADER_TABS.map((tab) => (
                <NavLink
                  key={tab.id}
                  to={tab.url}
                  className="text-[#1E1E1E]! text-lg! montserrat-regular font-medium!"
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.body.style.overflow = "unset";
                  }}
                >
                  {tab.title}
                </NavLink>
              ))}
            </Box>
            <Separator color={"#1e1e1e"} mt={"60px"} mb={"30px"} />
            <Box>
              <Flex direction={"column"} gap={"20px"}>
                <Flex alignItems={"center"} gapX={"10px"}>
                  <Image src={phoneImg} />
                  <Text color={"#1E1E1E"} fontSize={"sm"} lineHeight={"21px"}>
                    +994 50 500 50 50
                  </Text>
                </Flex>
                <Flex alignItems={"center"} gapX={"10px"}>
                  <Image src={locationImg} />
                  <Text color={"#1E1E1E"} fontSize={"sm"} lineHeight={"21px"}>
                    John Smith, 123 Elm Street, Apt 4B, Smallville
                  </Text>
                </Flex>
                <Flex alignItems={"center"} gapX={"10px"}>
                  <Image src={mailImg} />
                  <Text fontSize={"sm"} color={"#1E1E1E"} lineHeight={"21px"}>
                    numune@gmail.com
                  </Text>
                </Flex>
              </Flex>
              <Flex
                mt={"40px"}
                gapX={"11px"}
                alignItems={"center"}
                color={"#0A7959"}
              >
                <Image src={langImg} />
                <Flex alignItems={"center"} gapX={"1px"}>
                  <Text fontSize={"sm"}>AZ</Text>
                  <ChevronDown size={20} />
                </Flex>
              </Flex>
            </Box>
          </Box>
        </Box>
      </div>
    </header>
  );
};

export default Header;
