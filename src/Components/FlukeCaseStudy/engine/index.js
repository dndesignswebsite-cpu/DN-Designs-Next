import { createScope } from './scope';
import s01 from './01-viewport';
import s02 from './02-typeface';
import s03 from './03-product-film';
import s04 from './04-opening-shot';
import s05 from './05-scroll-engine';
import s06 from './06-smooth-scroll';
import s07 from './07-hex-box-3d';
import s08 from './08-brand-voice';
import s09 from './09-rush-to-calm';
import s10 from './10-challenges';
import s11 from './11-computer-ribbon-last-shot';
import s12 from './12-image-loading';

export function startFluke() {
  let scope = null;
  let cancelled = false;

  async function boot() {
    const { default: loadLibraries } = await import('./vendor/libraries');
    if (cancelled) return;
    loadLibraries();

    window.scrollTo(0, 0);
    // React does not always put the muted attribute on <video>, and autoplay needs it
    document.querySelectorAll('.fluke-cs video').forEach((v) => { v.muted = true; });

    scope = createScope();
    const { env } = scope;
    env.isDead = scope.isDead;
    // same order as the original index.html
    [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12].forEach((init) => {
      try { init(env); } catch (error) { console.error('Fluke case study:', error); }
    });
  }

  // the delay means React Strict Mode's double mount only starts everything once
  const timer = window.setTimeout(boot, 0);

  return () => {
    cancelled = true;
    window.clearTimeout(timer);
    if (scope) scope.dispose();
    document.body.classList.remove('locked', 'done');
  };
}
