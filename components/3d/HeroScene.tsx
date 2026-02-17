import React from 'react';

const HeroScene: React.FC = () => {
  return (
    <div className="w-full h-full relative overflow-hidden rounded-[40px] border border-white/10 shadow-2xl shadow-brand-purple/10 bg-black/20 backdrop-blur-sm group">
      {/* 
        Adjustments made:
        1. left-[65%]: Shifted the iframe significantly to the right to compensate for the robot being on the left side of the scene.
        2. allowTransparency: Enabled transparency to let the scene background blend if supported.
        3. Vignette Overlay: Added a radial gradient overlay to darken the edges and help blend the square iframe into the rounded container.
      */}
      <iframe 
        src='https://my.spline.design/genkubgreetingrobot-iBMkK0bdvVytnnxsNAcrt2q9/' 
        frameBorder='0' 
        width='100%' 
        height='100%' 
        className="absolute top-1/2 left-[65%] w-[160%] h-[160%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:scale-[1.65]"
        title="NexBot 3D Character"
        style={{ pointerEvents: 'auto' }}
        allowTransparency={true}
      />

      {/* Vignette Overlay to blend edges into the dark theme */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] rounded-[40px]" />
    </div>
  );
};

export default HeroScene;