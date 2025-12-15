import React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const images = [
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef",
    "https://k72.ca/images/teamMembers/Michele_640X980.jpg?w=640&h=960&s=145fe77d0a66376d9904f39939ad8891",
    "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235",
    "https://k72.ca/images/teamMembers/Olivier_640X960.jpg?w=640&h=960&s=9b715851e76624b3d00c6715af5c47cd",
    "https://k72.ca/images/teamMembers/Lawrence_640X960.jpg?w=640&h=960&s=d78a75130520f86977378263bc69507f",
    "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
  ];

  const teamMembers = [
    { name: "Carl Godbout", role: "Directeur principal", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
    { name: "Camille Brière", role: "Conceptrice-rédactrice", image: "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a" },
    { name: "Stéphanie Brunelle", role: "Conseillère principale", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Pierre-Luc Paiement", role: "VPP et directeur général", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
    { name: "Mélanie Laviolette", role: "Directrice artistique", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Michèle Riendeau", role: "Directrice de la stratégie", image: "https://k72.ca/images/teamMembers/Michele_640X980.jpg?w=640&h=960&s=145fe77d0a66376d9904f39939ad8891" },
    { name: "Meggie Lavoie", role: "Directrice conseil", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Alex Sauvageau", role: "Directeur artistique", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
    { name: "Philippe Perreault", role: "Conseiller", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
    { name: "Béatrice Roussin", role: "Stratège", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Lou Gravel-Jean", role: "Conseillère", image: "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a" },
    { name: "Olivier Roeyaerts", role: "Planificateur stratégique principal", image: "https://k72.ca/images/teamMembers/Olivier_640X960.jpg?w=640&h=960&s=9b715851e76624b3d00c6715af5c47cd" },
    { name: "Hélène Conti", role: "Conseillère", image: "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a" },
    { name: "Véronique Demers", role: "Conseillère principale", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Maëlle Jacot-Descombes", role: "Opérations et développement des affaires", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Isabelle Beauchemin", role: "Directrice principale", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Olivier Duclos", role: "Designer graphique", image: "https://k72.ca/images/teamMembers/Olivier_640X960.jpg?w=640&h=960&s=9b715851e76624b3d00c6715af5c47cd" },
    { name: "Joël Letarte", role: "Directeur de création adjoint", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
    { name: "Chantal Gobeil", role: "Directrice de création", image: "https://k72.ca/images/teamMembers/MEGGIE_640X980_2.jpg?w=640&h=960&s=7d78cdb1fad347408e05a311cc4018ef" },
    { name: "Sébastien Roy", role: "Directeur de création adjoint", image: "https://k72.ca/images/teamMembers/Carl_640X960.jpg?w=640&h=960&s=b523e3784fbd5e71c1aa74a917445235" },
  ];

  const teamImageRef = useRef(null);

  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 28%",
        end: "top -70%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType:"transform",
        anticipatePin: true,
        invalidateOnRefresh: true,
        scrub: 1,
        onUpdate: (self) => {
          const imageIndex = Math.min(
            Math.floor(self.progress * images.length),
            images.length - 1
          );
          if (imageRef.current) {
            imageRef.current.src = images[imageIndex];
          }
        },
      },
    });
  });

  return (
    <div>
      <div className="section1 relative py-1">
        <div
          ref={imageDivRef}
          className="h-[20vw] w-[15vw] absolute rounded-2xl overflow-hidden left-[30vw]"
        >
          <img
            ref={imageRef}
            className="w-full h-full object-cover"
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt="Agence"
          />
        </div>
        <div className="relative font-[font2] ">
          <div className="mt-[50vh]">
            <h1 className="text-[18vw] text-center uppercase leading-[16vw] text-black">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="pl-[50%]">
            <p className=" text-3xl text-black">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre
              agence est spécialisée dans la création de contenu pour les
              entreprises. Nous créons des contenus vidéo, des contenus
              graphiques et des contenus textuels pour les entreprises.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen w-screen"></div>
      
      {/* Team Section */}
      <div className="section3 relative py-20 px-4">
        <h2 className="text-6xl font-[font1] uppercase text-black mb-12">Notre équipe</h2>
        <div className="flex gap-20">
          {/* Team Members List */}
          <div className="flex-1">
            <ul className="space-y-4">
              {teamMembers.map((member, index) => (
                <li
                  key={index}
                  className="text-2xl font-[font2] text-black cursor-pointer hover:text-[#D3FD50] transition-colors"
                  onMouseEnter={() => {
                    if (teamImageRef.current) {
                      gsap.to(teamImageRef.current, {
                        opacity: 0,
                        duration: 0.2,
                        onComplete: () => {
                          if (teamImageRef.current) {
                            teamImageRef.current.src = member.image;
                            gsap.to(teamImageRef.current, {
                              opacity: 1,
                              duration: 0.3,
                            });
                          }
                        },
                      });
                    }
                  }}
                >
                  <span className="font-bold">{member.name}</span> {member.role}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Team Image Display */}
          <div className="w-80 h-[500px] relative">
            <div className="sticky top-20">
              <img
                ref={teamImageRef}
                className="w-full h-full object-cover rounded-2xl"
                src={teamMembers[0].image}
                alt={teamMembers[0].name}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agence;
