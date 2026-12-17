import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FadedImage } from '../components/common';

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found · QMC Any Car Service';
  }, []);
  return (
    <section className="dark grain relative overflow-hidden bg-ink">
      <FadedImage src="/images/hero-xuv.jpg" position="50% 45%" opacity={0.3} mask="radial-gradient(ellipse at 50% 45%, black 10%, transparent 70%)" />
      <div className="relative mx-auto max-w-[900px] px-5 py-32 text-center md:py-44">
        <h1 className="display text-[clamp(72px,12vw,180px)] text-white">
          Wrong <span className="text-amber">turn.</span>
        </h1>
        <p className="lede mx-auto mt-6 max-w-md text-white/60">That page doesn’t exist. Let’s get you back on the road.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-amber btn-lg">
            Back home
          </Link>
          <Link to="/track" className="btn btn-line btn-lg">
            Track my car
          </Link>
        </div>
      </div>
    </section>
  );
}
