import React from "react";
import { Composition } from "remotion";
import { PromoComposition } from "./PromoComposition";
import { VIDEO_SPECS } from "./videoData";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {Object.values(VIDEO_SPECS).map((spec) => (
        <Composition
          key={spec.id}
          id={spec.id}
          component={PromoComposition}
          durationInFrames={spec.totalFrames}
          fps={spec.fps}
          width={1920}
          height={1080}
          defaultProps={{ spec }}
        />
      ))}
    </>
  );
};
