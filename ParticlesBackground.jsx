import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import React, { useEffect, useState, useMemo } from "react";

function ParticlesBackground() {
  const [init, setInit] = useState(false);
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "#f9fafb", 
        },
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push", 
          },
          onHover: {
            enable: true,
            mode: "repulse", 
          },
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 100, 
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: ["#00b8a9", "#007f7f"], 
        },
        links: {
          color: "#e5e7eb", 
          distance: 150,
          enable: true,
          opacity: 0.5,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 1, 
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80, 
        },
        opacity: {
          value: 0.5, 
        },
        shape: {
          type: "circle", 
        },
        size: {
          value: { min: 1, max: 5 }, 
        },
      },
      detectRetina: true,
    }),
    []
  );

 
  if (init) {
    return (
      <Particles
        id="tsparticles"
        options={particlesOptions}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1, 
        }}
      />
    );
  }

  return null; 
}

export default ParticlesBackground;