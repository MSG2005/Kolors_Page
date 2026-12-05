import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Flip} from 'gsap/Flip';
import {useGSAP} from '@gsap/react';
if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger,Flip,useGSAP);
export {gsap,ScrollTrigger,Flip,useGSAP};
export const image = name => `${import.meta.env.BASE_URL}img/${name}`;
