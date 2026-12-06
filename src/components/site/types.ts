import type { IconType } from "react-icons";

export type FooterLink = {
  id: number;
  title: string;
  href: string;
};

export type IconItem = {
  id: number;
  icon: IconType;
  href: string;
};
