import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import SunImage from '@/assets/sun.svg';
import { useRef } from 'react';

export const PlanetsComponent = () => {
  const planetRadii = [
    { planet: 'Mercury', radius: 214.38 },
    { planet: 'Venus', radius: 230.1 },
    { planet: 'Earth', radius: 232.22 },
    { planet: 'Mars', radius: 220.41 },
    { planet: 'Jupiter', radius: 269.89 },
    { planet: 'Saturn', radius: 265.32 },
    { planet: 'Uranus', radius: 247.71 },
    { planet: 'Neptune', radius: 246.24 },
    { planet: 'Pluto', radius: 200.0 },
  ];

  const textRef = useRef(null);

  useGSAP(() => {
    gsap.to(textRef.current, {
      x: 100,
      reversed: true,
    });
  });

  return (
    <div className="flex flex-col items-center">
      <Image src={SunImage} alt="Sun Image" width={1500} className="-mt-[1000px]" />
      <svg className="w-swv absolute -z-10" width="100%" height={10000}>
        {planetRadii
          .filter((item) => item.planet != 'Sun')
          .map((item: { planet: string; radius: number }, key: number) => {
            return (
              <g>
                <circle r={(key + 1) * 1200} cx="50%" cy="0%" fillOpacity={0} stroke="#D9D9D9" strokeWidth={1} />
                <circle r={item.radius} cx="50%" cy={(key + 1) * 1200 - item.radius / 10} fillOpacity={1} fill="red" stroke="#D9D9D9" strokeWidth={1} />;
              </g>
            );
          })}
      </svg>
    </div>
  );
};
