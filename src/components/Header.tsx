import type { PropsWithChildren } from "react";

type HeaderProps = PropsWithChildren<{ name: string }>;

const Header = ({ name, children }: HeaderProps) => {
  return (
    <>
      <header>Esse é um header </header>
      <p>{name || "Sem nome"}</p>
      <p> {children}</p>
    </>
  );
};
export default Header;
