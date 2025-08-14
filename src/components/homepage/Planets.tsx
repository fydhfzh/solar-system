import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

export const Planets = () => {
  const textRef = useRef(null);

  useGSAP(() => {
    gsap.to(textRef.current, {
      x: 100,
      reversed: true,
    });
  });

  return (
    <div>
      <h1 ref={textRef}>This is text</h1>
    </div>
  );
};
