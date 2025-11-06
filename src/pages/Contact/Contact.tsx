import React from "react";
import {
  Box,
  Field,
  Flex,
  Grid,
  Heading,
  Image,
  Input,
  Textarea,
} from "@chakra-ui/react";
import { NavLink } from "react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

import whatsappImg from "@assets/icons/whatsapp.svg";
import formBgImg from "@assets/images/formBg.jpg";
import contactImg from "@assets/images/contactHeader.jpg";
import bg_linear from "@assets/images/bg_linear.svg";

const Contact: React.FC = () => {
  return (
    <Box className="relative">
      <Box position="relative ">
        <Box h={{ base: "200px", md: "240px" }}>
          <Image
            src={contactImg}
            className="absolute inset-0 object-[center_60%]! w-full! h-full! "
          />
          <Image
            src={bg_linear}
            className="absolute inset-0 w-full! h-full! "
          />
        </Box>
        <SectionTitle sectionName="Əlaqə" />
      </Box>

      <Box position="relative">
        <Image
          src={formBgImg}
          alt="Contact Form Background"
          opacity={"40%"}
          className="absolute left-0 top-0 z-0 w-full! h-full!"
          objectFit="cover"
        />

        <Box position="relative" zIndex={1}>
          <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto! max-md:hidden!">
            <Flex alignItems={"center"} gapX={"18px"} py={"50px"}>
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
              <Heading
                fontWeight={400}
                color={"#939393"}
                as={"h4"}
                fontSize={"14px"}
              >
                Əlaqə
              </Heading>
            </Flex>
          </div>

          <div className="max-w-[1440px]! px-[40px]! max-md:px-[20px]! xl:mx-auto!">
            <Flex
              justifyContent={"space-between"}
              alignItems={"flex-start"}
              direction={{ base: "column ", lg: "row" }}
              gapX={"20px"}
              gapY={"60px"}
              mb={{ base: "60px", md: "0px" }}
            >
              <Box
                maxW={{ base: "100%", lg: "740px" }}
                w={"full"}
                position={"relative"}
              >
                <Heading
                  color="#1E1E1E"
                  fontSize={{ base: "24px", md: "36px" }}
                  as="h1"
                  lineHeight={{ base: "36px", md: "50px" }}
                  fontFamily={{ base: "Montserrat, sans-serif", md: "inherit" }}
                  className="max-md:uppercase! max-md:mt-[50px]! max-md:font-semibold! font-normal!"
                >
                  Bizimlə əlaqə saxlayın
                </Heading>

                <Box as={"form"} mt={"40px"}>
                  <Grid
                    templateColumns={{ base: "1fr", md: "repeat(2,1fr)" }}
                    gapX={"20px"}
                    gapY={"24px"}
                  >
                    <Field.Root>
                      <Field.Label fontSize={"16px"} color={"#242424"}>
                        Ad <span className="text-[#FF3B3B]">*</span>
                      </Field.Label>
                      <Input
                        type="text"
                        placeholder="Adınız"
                        border={"1px solid #E9E9E9"}
                        borderRadius={"16px"}
                        color={"#242424"}
                        px={"20px"}
                        py={"12px"}
                        fontSize={"16px"}
                        minHeight={"48px"}
                        className="placeholder:text-[#C0C0C0]! shadow-[1px_4px_4px_0px_#E4E4E440]! bg-white!"
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontSize={"16px"} color={"#242424"}>
                        Soyad <span className="text-[#FF3B3B]">*</span>
                      </Field.Label>
                      <Input
                        type="text"
                        placeholder="Soyadınız"
                        border={"1px solid #E9E9E9"}
                        borderRadius={"16px"}
                        color={"#242424"}
                        px={"20px"}
                        py={"12px"}
                        fontSize={"16px"}
                        minHeight={"48px"}
                        className="placeholder:text-[#C0C0C0]! shadow-[1px_4px_4px_0px_#E4E4E440]! bg-white!"
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontSize={"16px"} color={"#242424"}>
                        E-poçt <span className="text-[#FF3B3B]">*</span>
                      </Field.Label>
                      <Input
                        type="email"
                        placeholder="E-poçtunuz"
                        border={"1px solid #E9E9E9"}
                        borderRadius={"16px"}
                        color={"#242424"}
                        px={"20px"}
                        py={"12px"}
                        fontSize={"16px"}
                        minHeight={"48px"}
                        className="placeholder:text-[#C0C0C0]! shadow-[1px_4px_4px_0px_#E4E4E440]! bg-white!"
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label fontSize={"16px"} color={"#242424"}>
                        Əlaqə nömrəniz
                      </Field.Label>
                      <Input
                        type="text"
                        placeholder="+994 (--) --- -- --"
                        border={"1px solid #E9E9E9"}
                        borderRadius={"16px"}
                        color={"#242424"}
                        px={"20px"}
                        py={"12px"}
                        fontSize={"16px"}
                        minHeight={"48px"}
                        className="placeholder:text-[#C0C0C0]! shadow-[1px_4px_4px_0px_#E4E4E440]! bg-white!"
                      />
                    </Field.Root>
                  </Grid>
                  <Field.Root mt={"24px"}>
                    <Field.Label fontSize={"16px"} mb={"9px"} color={"#242424"}>
                      Mesaj
                    </Field.Label>
                    <Textarea
                      border={"1px solid #E9E9E9"}
                      borderRadius={"16px"}
                      color={"#242424"}
                      resize={"none"}
                      px={"20px"}
                      py={"10px"}
                      minH={"160px"}
                      fontSize={"16px"}
                      placeholder="Mesajınız..."
                      className="placeholder:text-[#C0C0C0]! shadow-[1px_4px_4px_0px_#E4E4E440]! bg-white!"
                    />
                  </Field.Root>
                  <Button
                    type="submit"
                    className="px-[70px]! md:mb-[120px]! py-[12px]! mt-[52px]! bg-[#0A7959]! text-white! rounded-2xl!  max-xl:text-sm! cursor-pointer! mt-4! "
                  >
                    Göndər
                  </Button>
                </Box>
              </Box>

              <Box
                border={"0.5px solid #EDEBEB"}
                borderRadius={"16px"}
                p={"40px"}
                maxW={{ base: "100%", lg: "515px" }}
                w={"full"}
                h={"fit"}
                mt={{ base: "0px", md: "40px" }}
                position={"relative"}
                className="shadow-[1px_4px_4px_0px_#E4E4E440]! "
              >
                <Heading as={"h4"} fontSize={"24px"} color={"#048ED1"}>
                  Əlaqə məlumatları
                </Heading>
                <Flex direction={"column"} mt={"34px"} gapY={"32px"}>
                  <Flex alignItems={"center"} gapX={"30px"}>
                    <Box className="bg-[#048ED1]! p-[13px]! w-fit! rounded-full">
                      <Phone size={24} color="#fff" />
                    </Box>
                    <Flex fontWeight={500} color={"#0A7959"}>
                      +994 50 500 50 50
                    </Flex>
                  </Flex>
                  <Flex alignItems={"center"} gapX={"30px"}>
                    <Box className="bg-[#048ED1]! p-[13px]! w-fit! rounded-full">
                      <MapPin size={24} color="#fff" />
                    </Box>
                    <Flex fontWeight={500} color={"#0A7959"}>
                      John Smith, 123 Elm Street, Apt 4B, Smallville
                    </Flex>
                  </Flex>
                  <Flex alignItems={"center"} gapX={"30px"}>
                    <Box className="bg-[#048ED1]! p-[13px]! w-fit! rounded-full">
                      <Mail size={24} color="#fff" />
                    </Box>
                    <Flex fontWeight={500} color={"#0A7959"}>
                      numune@gmail.com
                    </Flex>
                  </Flex>
                  <Flex alignItems={"center"} gapX={"30px"}>
                    <Box className="bg-[#048ED1]! p-[13px]! w-fit! rounded-full">
                      <Image src={whatsappImg} />
                    </Box>
                    <Flex fontWeight={500} color={"#0A7959"}>
                      +994 70 500 50 50
                    </Flex>
                  </Flex>
                </Flex>
              </Box>
            </Flex>
          </div>
        </Box>
      </Box>

      <Box className="w-full! h-[450px]!">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.3087213866406!2d49.845999275934126!3d40.37984987144562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d0a3ea7028d%3A0xac9d73dbd66392c8!2s28%20May!5e0!3m2!1str!2saz!4v1762163918566!5m2!1str!2saz"
          width="100%"
          height="450"
          style={{ border: 0, display: "block" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>
    </Box>
  );
};

export default Contact;
