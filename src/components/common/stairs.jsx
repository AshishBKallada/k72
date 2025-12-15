import React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";

const stairs = ({ children }) => {
  const currentPath = useLocation().pathname;

  const stairDivRef = useRef(null);
  const pageRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(stairDivRef.current, {
      display: "block",
    });

    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(".stair", {
      y: "100%",
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(stairDivRef.current, {
      display: "none",
    });
    tl.to(".stair", {
      y: "0%",
    });

    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.2,
      scale:1.2
    
    });

  }, [currentPath]);

  return (
    <>
      <div ref={stairDivRef} className="h-screen w-full fixed z-10 top-0">
        <div className="w-full flex h-full">
          <div className="stair w-1/5 bg-black h-full"></div>
          <div className="stair w-1/5 bg-black h-full"></div>
          <div className="stair w-1/5 bg-black h-full"></div>
          <div className="stair w-1/5 bg-black h-full"></div>
          <div className="stair w-1/5 bg-black h-full"></div>
        </div>
      </div>
      <div ref={pageRef}>{children}</div>
    </>
  );
};

export default stairs;
