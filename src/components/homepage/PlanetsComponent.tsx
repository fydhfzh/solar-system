import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import SunImage from '@/assets/sun.svg';
import { useEffect, useRef, useState } from 'react';

export const PlanetsComponent = () => {
  const DISTANCE = 1200;

  const [screenW, setScreenW] = useState(0);

  const planetsRef = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    setScreenW(window.innerWidth);

    const updateScreenW = () => {
      const newWidth = window.innerWidth;
      setScreenW(newWidth);
    };

    window.addEventListener('resize', updateScreenW);
  }, []);

  const planetRadii = [
    { planet: 'Mercury', radius: 214.38, posX: screenW / 2, posY: DISTANCE },
    { planet: 'Venus', radius: 230.1, posX: screenW / 2, posY: DISTANCE * 2 },
    { planet: 'Earth', radius: 232.22, posX: screenW / 2, posY: DISTANCE * 3 },
    { planet: 'Mars', radius: 220.41, posX: screenW / 2, posY: DISTANCE * 4 },
    { planet: 'Jupiter', radius: 269.89, posX: screenW / 2, posY: DISTANCE * 5 },
    { planet: 'Saturn', radius: 265.32, posX: screenW / 2, posY: DISTANCE * 6 },
    { planet: 'Uranus', radius: 247.71, posX: screenW / 2, posY: DISTANCE * 7 },
    { planet: 'Neptune', radius: 246.24, posX: screenW / 2, posY: DISTANCE * 8 },
    { planet: 'Pluto', radius: 200.0, posX: screenW / 2, posY: DISTANCE * 9 },
  ];

  const requestRef = useRef<number | null>(null);
  const angleRef = useRef(1.5708);
  const speed = 0.001;

  const animate = () => {
    angleRef.current += speed;
    const angle = angleRef.current;

    planetsRef.current.forEach((planet, i) => {
      if (planet) {
        const orbitalRadius = planetRadii[i].posY;
        const cx = screenW / 2;
        const cy = 0;

        const x = cx + orbitalRadius * Math.cos(angle);
        const y = cy + orbitalRadius * Math.sin(angle);

        planet.setAttribute('cx', x.toString());
        planet.setAttribute('cy', y.toString());
        console.log('Planet cx/cy', x, y);
        console.log('screenW: ', screenW);
      }
    });

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (screenW === 0) return;

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [screenW]);

  return (
    <div className="flex flex-col items-center">
      <Image src={SunImage} alt="Sun Image" width={750} className="-mt-[325px]" />
      <svg className="w-swv absolute -z-10" width="100%" height={10000}>
        {screenW &&
          planetRadii
            .filter((item) => item.planet != 'Sun')
            .map((item: { planet: string; radius: number; posX: number; posY: number }, i: number) => {
              return (
                <g key={i}>
                  <circle r={item.posY} cx="50%" cy="0%" fillOpacity={0} stroke="#D9D9D9" strokeWidth={1} />
                  <circle
                    key={i}
                    ref={(el: SVGCircleElement | null) => {
                      planetsRef.current[i] = el;
                    }}
                    r={item.radius}
                    cx={item.posX}
                    cy={item.posY}
                    fillOpacity={1}
                    fill="red"
                    stroke="#D9D9D9"
                    strokeWidth={1}
                  />
                  ;
                </g>
              );
            })}
      </svg>
    </div>
  );
};
