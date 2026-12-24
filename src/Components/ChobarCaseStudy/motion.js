'use client';

import { createContext, useContext } from 'react';

// One shared "motion on / off" switch for the whole page (the round pause button, bottom right).
// off = true  -> videos, logo cycling, palette slide and cassette stop.
export const MotionContext = createContext({ off: false, toggle: () => {} });
export const useMotion = () => useContext(MotionContext);
