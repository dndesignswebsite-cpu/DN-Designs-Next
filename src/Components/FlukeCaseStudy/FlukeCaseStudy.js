'use client';

import { useEffect } from 'react';
import { startFluke } from './engine';
import './fluke.css';
import CaseNav from './sections/CaseNav';
import Hero from './sections/Hero';
import Overview from './sections/Overview';
import ProblemStatement from './sections/ProblemStatement';
import People from './sections/People';
import ChallengesSolutions from './sections/ChallengesSolutions';
import WhatDnKilled from './sections/WhatDnKilled';
import Positioning from './sections/Positioning';
import BrandIdentity from './sections/BrandIdentity';
import Typeface from './sections/Typeface';
import Packaging from './sections/Packaging';
import WhatPowersFluke from './sections/WhatPowersFluke';
import BrandVoice from './sections/BrandVoice';
import OutThere from './sections/OutThere';
import DigitalExperience from './sections/DigitalExperience';
import Services from './sections/Services';
import Faq from './sections/Faq';
import YourShot from './sections/YourShot';
import CueCursor from './sections/CueCursor';

export default function FlukeCaseStudy() {
  useEffect(() => startFluke(), []);

  return (
    <div className="fluke-cs">
      <CaseNav />
      <Hero />
      <Overview />
      <ProblemStatement />
      <People />
      <ChallengesSolutions />
      <WhatDnKilled />
      <Positioning />
      <BrandIdentity />
      <Typeface />
      <Packaging />
      <WhatPowersFluke />
      <BrandVoice />
      <OutThere />
      <DigitalExperience />
      <Services />
      <Faq />
      <YourShot />
      <CueCursor />
    </div>
  );
}
