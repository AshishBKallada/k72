import React from "react";

const Video = () => {
  return (
    <div className="w-full h-full">
      <video
        className="w-full h-full object-cover"
        src={
          "https://download-video-ak.vimeocdn.com/v3-1/playback/36bc59b8-6671-4358-abc2-15555fc6ae59/69496b2d?__token__=st=1764426958~exp=1764430558~acl=%2Fv3-1%2Fplayback%2F36bc59b8-6671-4358-abc2-15555fc6ae59%2F69496b2d%2A~hmac=44dc936fc13e4db43b1d4f5e0b331569af4adc7b3b6016da00426134a90aa0af&r=dXMtZWFzdDE%3D"
        }
        autoPlay
        muted
        loop
      />
    </div>
  );
};

export default Video;
