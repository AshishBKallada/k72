import {React, createContext, useState } from "react";

export const navContext = createContext();

const NavContext = ({ children }) => {
    const [navOpen, setNavOpen] = useState(false);

  return <navContext.Provider value={{ navOpen, setNavOpen }}>{children}</navContext.Provider>;
};

export default NavContext;
