import React from 'react';
import { Composition } from 'remotion';
import { BasketballClip, BasketballClipProps } from './BasketballClip';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BasketballClip"
      component={BasketballClip}
      durationInFrames={300}
      fps={30}
      width={1280}
      height={720}
      defaultProps={
        {
          clip_id: 'CURRY_NIGHT_01',
          category: 'clutch-celebration',
          title: "Stephen Curry — 'Night, Night!' İkonik Uyuma Kutlaması",
          transcript: 'Night, night! Curry üçlüğü gönderdi ve maçı bitirdi.',
          tags: ['curry', 'night night', 'clutch'],
        } satisfies BasketballClipProps
      }
    />
  );
};
