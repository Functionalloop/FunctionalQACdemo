import { useEffect } from 'react';
import { Contact, FinalCta } from '../sections/Closing';
import { Hero, Ticker } from '../sections/Hero';
import { HowItWorks } from '../sections/Process';
import { Insurance, PickDrop, Services } from '../sections/Services';
import { Faq, Reviews, Why } from '../sections/Trust';

export function Home() {
  useEffect(() => {
    document.title = 'QMC Any Car Service · Verna, Goa (concept)';
  }, []);
  return (
    <>
      <Hero />
      <Ticker />
      <HowItWorks />
      <Services />
      <PickDrop />
      <Insurance />
      <Why />
      <Reviews />
      <Faq />
      <FinalCta />
      <Contact />
    </>
  );
}
