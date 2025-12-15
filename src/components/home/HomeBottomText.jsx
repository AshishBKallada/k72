import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] text-4xl flex items-center justify-center gap-4">
      <Link
        to="/projects"
        className="text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] transition-all duration-300 items-center justify-center leading-[7vw] border-2 border-white uppercase rounded-full px-8"
      >
        Projects
      </Link>
      <Link
        to="/agence"
        className="text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] transition-all duration-300 items-center justify-center leading-[7vw] border-2 border-white uppercase rounded-full px-8"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
