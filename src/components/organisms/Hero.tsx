import Image from 'next/image';
import HeroContent from '../molecules/HeroContent';
import heroImage from '@/assets/images/hero-bar.jpg';

export default function Hero() {
  return (
    <div className='relative'>
      <div className='h-[600px] md:h-[500px] lg:h-[400px] xl:h-[450px] relative'>
        <Image
          src={heroImage}
          alt='Hero bar'
          priority
          fill
          className='object-cover'
        />
        <div className='absolute inset-0 bg-black/50' />
        <HeroContent />
      </div>
    </div>
  );
}
