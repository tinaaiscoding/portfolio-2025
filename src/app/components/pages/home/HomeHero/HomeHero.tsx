'use client';

import { useLenis } from 'lenis/react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

import TopParallaxSection from '@/app/components/TopParallaxSection/TopParallaxSection';
import { homeHeroAnimation } from '@/app/utils/animation/home';

import SectionSpacing from '../../../SectionSpacing/SectionSpacing';
import './HomeHero.css';

export default function HomeHero() {
  const lenis = useLenis();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lenis || !heroRef.current) return;

    const animationCleanup = homeHeroAnimation(heroRef.current, lenis);

    return () => {
      animationCleanup?.();
    };
  }, [lenis]);

  return (
    <TopParallaxSection>
      <section
        className='home_hero_wrap flex flex-col items-center justify-center'
        ref={heroRef}
      >
        <SectionSpacing />
        <div className='home_hero_contain u-container flex flex-row items-center justify-center'>
          <div className='home_hero_image_wrap'>
            <div className='home_hero_image is-1'>
              <Image
                src='/images/hero-1-1.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-2'>
              <Image
                src='/images/hero-1-2.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-3'>
              <Image
                src='/images/hero-1-3.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
          </div>
          <div className='home_hero_image_wrap'>
            <div className='home_hero_image is-1'>
              <Image
                src='/images/hero-2-3.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-2'>
              <Image
                src='/images/hero-2-2.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-3'>
              <Image
                src='/images/hero-2-1.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
          </div>
          <div className='home_hero_image_wrap'>
            <div className='home_hero_image is-1'>
              <Image
                src='/images/hero-3-2.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-2'>
              <Image
                src='/images/hero-3-1.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
            <div className='home_hero_image is-3'>
              <Image
                src='/images/hero-3-3.jpg'
                alt='hero'
                fill
                sizes='400px 3x'
              />
            </div>
          </div>

          <div className='home_hero_heading_wrap'>
            <p className='home_hero_heading_text flow-root text-center text-balance'>
              Lorem ipsum{' '}
              <strong className='home_hero_heading_bold'>dolor</strong> — sit
              amet,{' '}
              <strong className='home_hero_heading_bold'>consectetur</strong>{' '}
              adipiscing elit. Sed quis{' '}
              <strong className='home_hero_heading_bold'>quis</strong> urna sed.
            </p>
          </div>
        </div>
        <SectionSpacing />
      </section>
    </TopParallaxSection>
  );
}
