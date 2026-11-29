export type NavItem = {
  to: "/" | "/desserts" | "/cakes" | "/custom-cakes" | "/about" | "/contact";
  label: string;
};

export const navItems: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/desserts", label: "Desserts" },
  { to: "/cakes", label: "Cakes" },
  { to: "/custom-cakes", label: "Custom Cakes" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
