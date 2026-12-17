/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Facilities } from './components/Facilities';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Location } from './components/Location';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Reviews } from './components/Reviews';
import { Schedule } from './components/Schedule';
import { Services } from './components/Services';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Facilities />
        <Reviews />
        <Schedule />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
