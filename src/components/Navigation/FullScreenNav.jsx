import React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext } from "react";
import { navContext } from "../../context/navContext";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenNavRef = useRef(null);
  const timelineRef = useRef(null);
  const { navOpen, setNavOpen } = useContext(navContext);

  const gsapAnimation = () => {
    if (!fullScreenNavRef.current || !fullNavLinksRef.current) return;
    
    if (!timelineRef.current) {
      const tl = gsap.timeline({ 
        paused: true,
        onReverseComplete: () => {
          if (fullScreenNavRef.current) {
            fullScreenNavRef.current.style.display = 'none';
          }
        }
      });
      
      timelineRef.current = tl;
      
      tl.set(fullScreenNavRef.current, {
        display: 'block',
      });

      tl.from(".stairing", {
        height: 0,
        stagger: {
          amount: -0.25,
        },
      });
      tl.from(fullNavLinksRef.current, {
        opacity: 0,
        duration: 0.3,
      });
      tl.from(".link", {
        opacity: 0,
        rotateX: 90,
        stagger: {
          amount: 0.25,
        },
      });
    }

    if (fullScreenNavRef.current) {
      fullScreenNavRef.current.style.display = 'block';
    }
    if (timelineRef.current) {
      timelineRef.current.play();
    }
  };

  const gsapAnimationReverse = () => {
    if (!timelineRef.current) return;
    
    if (timelineRef.current.progress() > 0) {
      // Reverse the animation if it has started
      timelineRef.current.reverse();
    } else {
      // If animation hasn't started, just hide immediately
      if (fullScreenNavRef.current) {
        fullScreenNavRef.current.style.display = 'none';
      }
    }
  };
 
  useGSAP(() => {
    if (navOpen) {
      gsapAnimation();
    } else {
      gsapAnimationReverse();
    }
  }, { scope: fullScreenNavRef, dependencies: [navOpen] });

  return (
    <div
      ref={fullScreenNavRef}
      id="fullScreenNav"
      className=" w-full h-screen text-white fixed top-0 left-0 z-50 overflow-hidden bg-black"
      style={{ display: navOpen ? 'block' : 'none' }}
    >
      <div className="h-screen fixed w-full">
        <div className="w-full flex h-full">
          <div className="stairing w-1/5 bg-red-500 h-full"></div>
          <div className="stairing w-1/5 bg-red-500 h-full"></div>
          <div className="stairing w-1/5 bg-red-500 h-full"></div>
          <div className="stairing w-1/5 bg-red-500 h-full"></div>
          <div className="stairing w-1/5 bg-red-500 h-full"></div>

        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="w-full z-40 flex justify-between items-start">
          <div className="p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="103"
              height="44"
              viewBox="0 0 103 44"
            >
              <path
                fill="white"
                fill-rule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
              ¸
            </svg>
          </div>
          <div 
            className="h-32 w-32 relative cursor-pointer"
            onClick={() => setNavOpen(false)}
          >
            <div className="h-44 w-1 bg-white absolute top-0 left-0 -rotate-45 origin-top hover:bg-[#D3FD50]"></div>
            <div className="h-44 w-1 bg-white absolute bottom-0 left-0 rotate-45 origin-bottom hover:bg-[#D3FD50]"></div>
          </div>
        </div>
        <div id="all-links" className="py-40 ">
          <div className="link  origin-top border-t-1 border-white relative ">
            <h1 className="text-[8vw] font-[font1] text-center uppercase leading-[0.8] pt-10">
              Projects
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-t-1 border-white relative ">
            <h1 className="text-[8vw] font-[font1] text-center uppercase leading-[0.8] pt-10">
              Projects
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-t-1 border-white relative ">
            <h1 className="text-[8vw] font-[font1] text-center uppercase leading-[0.8] pt-10">
              Projects
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-y-1 border-white relative ">
            <h1 className="text-[8vw] font-[font1] text-center uppercase leading-[0.8] pt-10">
              Projects
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[8vw] font-[font2] text-center uppercase leading-[8vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap text-[10vw] font-[font2] text-center uppercase leading-[0.8]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt="Projects"
                />
                <h2 className="whitespace-nowrap text-[10vw] font-[font2] text-center uppercase leading-[10vw]">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-32 w-96 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt="Projects"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
