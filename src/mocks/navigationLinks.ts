import xImg from "@assets/icons/x.svg";
import wpImg from "@assets/icons/wp.svg";
import lnImg from "@assets/icons/linkedin.svg";
import facebookImg from "@assets/icons/facebook.svg";
import instagramImg from "@assets/icons/instagram.svg";

export const NAVIGATION_LINKS = {
    quickLinks: [
        { to: "/about", label: "Haqqımızda" },
        { to: "/our-services", label: "Xidmətlərimiz" },
        { to: "/products", label: "Məhsullarımız" },
        { to: "/news", label: "Xəbərlər" },
    ],
    products: [
        { to: "/products/alov-detektorları", label: "Alov detektorları" },
        { to: "/products/qaz-detektorları", label: "Qaz detektorları" },
        { to: "/products/oksigen-aşkarlayıcıları", label: "Oksigen Aşkarlayıcıları" },
        { to: "/products/işıq-və-səs-siqnalizatorları", label: "İşıq və səs siqnalizatorları" },
        { to: "/products/sənaye-boru-kəməri", label: "Sənaye boru kəməri" },
        { to: "/products/lorem-ipsum", label: "Lorem ipsum" },
    ],
};

export const SOCIAL_LINKS = [
    { href: "https://www.facebook.com/", icon: facebookImg, alt: "Facebook" },
    { href: "https://www.instagram.com/", icon: instagramImg, alt: "Instagram" },
    { href: "https://www.whatsapp.com/", icon: wpImg, alt: "WhatsApp" },
    { href: "https://www.linkedin.com/", icon: lnImg, alt: "LinkedIn" },
    { href: "https://x.com/", icon: xImg, alt: "X" },
];