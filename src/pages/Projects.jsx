import React from "react";
import ProjectCard from "../components/projects/ProjectCard";
import WS_Thumbnail from "../assets/WS---K72.ca---Thumbnail.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const Projects = () => {
  const projects = [
    {
      name: "iA Groupe financier",
      year: "2025",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "Jean Coutu",
      year: "2024",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "Widescape",
      year: "2022",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "OKA",
      year: "2022",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "Opto-Réseau",
      year: "2021",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "Coup Fumant",
      year: "2021",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "Bièrerie Shelton",
      year: "2020",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    {
      name: "GardaWorld",
      year: "2021",
      image: WS_Thumbnail,
      description: "Voir le projet",
    },
    
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(".hero", {
      height: 0,
      stagger: {
        amount: 0.5,
      },
      scrollTrigger: {
        trigger: ".parent-hero",
        start: "top 100%",
        end: "bottom -150%",
        scrub: true,
      },
    });
  });
  return (
    <div className="p-4 mb-[100vh]">
      <div className="pt-[50vh] ">
        <h1 className="text-[16vw] font-[font1] uppercase leading-[0.8] text-black">
          Projets
        </h1>
      </div>
      <div className="w-full parent-hero flex flex-wrap gap-4 h-[50vh]">
        {projects.map((project) => (
          <div
            className="hero w-full h-[60vh] mb-4 flex gap-4"
            key={project.name}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
