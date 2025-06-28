import { useState, FC } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/services", // adjust if you have a dedicated services page
    label: "Services",
  },
  { href: "/lp", label: "Club Membership LP" },
];

const Header: FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header>
    </header>
  );
};

export default Header;
