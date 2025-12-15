import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="flex flex-col items-center justify-center font-[font2]">
      <div className="text-center text-9xl font-thin  leading-[8vw]">L'ÉTINCELLE</div>
      <div className="text-center text-9xl font-thin flex items-center justify-center leading-[8vw]">
        QUI
        <div className="w-[14vw] h-[6vw]  rounded-full overflow-hidden">
          <Video />
        </div>
        GÉNÈRE
      </div>
      <div className="text-center text-9xl font-thin  leading-[8vw]">LA CRÉATIVITÉ</div>
    </div>
  );
};

export default HomeHeroText;
