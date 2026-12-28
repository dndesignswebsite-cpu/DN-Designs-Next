// // Panel par upload karne ke baad links yahan daalo.
// // Agar panel file ka naam same rakhta hai to sirf BASE bharo (end mein / ke saath).
// // Agar har file ka alag URL banta hai to neeche us file ke aage pura URL paste karo.
// const BASE = '';

// const FILES = {
//   'box_s.webp': '',
//   'can3_black.webp': '',
//   'can3_white.webp': '',
//   'chal_desk_s.webp': '',
//   'chal_inks.webp': '',
//   'crt_logo.webp': '',
//   'fluke-audience-student-2am.webp': '',
//   'fluke-audience-training-6am.webp': '',
//   'fluke-audience-work-7pm.webp': '',
//   'fluke-billboard-campaign.webp': '',
//   'fluke-box-inside-lid-print.webp': '',
//   'fluke-box-packaging-dieline.webp': '',
//   'fluke-brand-strategy-notes.webp': '',
//   'fluke-brand-strategy-sketch.webp': '',
//   'fluke-energy-drink-can-design.webp': '',
//   'fluke-energy-drink-product-film.mp4': '',
//   'fluke-energy-drink-product-film.webp': '',
//   'fluke-energy-with-purpose-hand-front.webp': '',
//   'fluke-energy-with-purpose-hand-to-hand.webp': '',
//   'fluke-focus-drink-brand-image.webp': '',
//   'fluke-green-apple-can-label-design.webp': '',
//   'fluke-green-apple-can-tennis-court.webp': '',
//   'fluke-green-apple-can-water-drops.mp4': '',
//   'fluke-green-apple-can-water-drops.webp': '',
//   'fluke-green-apple-energy-drink-can.webp': '',
//   'fluke-hexagonal-6-can-box-packaging.webp': '',
//   'fluke-logo-design-on-can.mp4': '',
//   'fluke-logo-design-on-can.webp': '',
//   'fluke-logo-design-pieces.webp': '',
//   'fluke-mobile-website-design.webp': '',
//   'fluke-poster-campaign.webp': '',
//   'fluke-snooker-cans-film.mp4': '',
//   'fluke-snooker-cans-film.webp': '',
//   'fluke-still-poster-design.webp': '',
//   'fluke-wall-mural-campaign.webp': '',
//   'fluke-watermelon-can-label-design.webp': '',
//   'fluke-watermelon-can-running-track.webp': '',
//   'fluke-watermelon-spark-cans.webp': '',
//   'fluke-website-design-review.webp': '',
//   'fluke-website-design-tablet.webp': '',
//   'fluke-website-design-vintage-computer.webp': '',
//   'label_ga_s.webp': '',
//   'label_wm_s.webp': '',
//   'rib.webp': '',
//   'site_home_s.webp': '',
// };

// export const asset = (name) => FILES[name] || BASE + name;



// Har line: 'naya naam (code yahi use karta hai)': 'URL yahan paste karo',  // purana naam | kahan dikhega
// Left wale naam mat badalna. Sirf khaali '' ke andar URL daalna.
const BASE = '';

const FILES = {
  // naam same hai | 3D box
  'box_s.webp': 'https://dndesigns.co.in/uploads/pages/fluke_box_s.webp',

  // naam same hai | 3D can / computer / ribbon
  'can3_black.webp': 'https://dndesigns.co.in/uploads/pages/fluke_can3_black.webp',

  // naam same hai | 3D can / computer / ribbon
  'can3_white.webp': 'https://dndesigns.co.in/uploads/pages/fluke_can3_white.webp',

  // naam same hai | Challenges sketch
  'chal_desk_s.webp': 'https://dndesigns.co.in/uploads/pages/fluke_chal_desk_s.webp',

  // naam same hai | Challenges sketch
  'chal_inks.webp': 'https://dndesigns.co.in/uploads/pages/fluke_chal_inks.webp',

  // naam same hai | 3D can / computer / ribbon
  'crt_logo.webp': 'https://dndesigns.co.in/uploads/pages/fluke_crt_logo.webp',

  // purana naam: pp_2am.webp | OutThere, People
  'fluke-audience-student-2am.webp': 'https://dndesigns.co.in/uploads/pages/fluke_pp_2am.webp',

  // purana naam: pp_6am.webp | OutThere, People
  'fluke-audience-training-6am.webp': 'https://dndesigns.co.in/uploads/pages/fluke_pp_6am.webp',

  // purana naam: pp_7pm.webp | OutThere, People
  'fluke-audience-work-7pm.webp': 'https://dndesigns.co.in/uploads/pages/fluke_pp_7pm.webp',

  // purana naam: out_board.webp | OutThere
  'fluke-billboard-campaign.webp': 'https://dndesigns.co.in/uploads/pages/fluke_out_board.webp',

  // purana naam: kld_in.webp | Packaging
  'fluke-box-inside-lid-print.webp': 'https://dndesigns.co.in/uploads/pages/fluke_kld_in.webp',

  // purana naam: kld_box.webp | Packaging
  'fluke-box-packaging-dieline.webp': 'https://dndesigns.co.in/uploads/pages/fluke_kld_box.webp',

  // purana naam: sol_ink_s.webp | ChallengesSolutions
  'fluke-brand-strategy-notes.webp': 'https://dndesigns.co.in/uploads/pages/fluke_sol_ink_s.webp',

  // purana naam: sol_desk_s.webp | ChallengesSolutions
  'fluke-brand-strategy-sketch.webp': 'https://dndesigns.co.in/uploads/pages/fluke_sol_desk_s.webp',

  // purana naam: overview_float_s.webp | Overview, social preview
  'fluke-energy-drink-can-design.webp': 'https://dndesigns.co.in/uploads/pages/fluke_overview_float_s.webp',

  // purana naam: pack_film_s.mp4 | Packaging
  'fluke-energy-drink-product-film.mp4': 'https://dndesigns.co.in/uploads/videos/fluke-snooker-cans-film.mp4',

  // purana naam: pack_film.webp | Packaging
  'fluke-energy-drink-product-film.webp': 'https://dndesigns.co.in/uploads/pages/fluke_pack_film.webp',

  // purana naam: px_hand_fg.webp | Packaging
  'fluke-energy-with-purpose-hand-front.webp': 'https://dndesigns.co.in/uploads/pages/fluke_px_hand_fg.webp',

  // purana naam: px_hand.webp | Packaging
  'fluke-energy-with-purpose-hand-to-hand.webp': 'https://dndesigns.co.in/uploads/pages/fluke_px_hand.webp',

  // purana naam: problem_mind_s.webp | ProblemStatement
  'fluke-focus-drink-brand-image.webp': 'https://dndesigns.co.in/uploads/pages/fluke_problem_mind_s.webp',

  // purana naam: kld_ga.webp | Packaging
  'fluke-green-apple-can-label-design.webp': 'https://dndesigns.co.in/uploads/pages/fluke_kld_ga.webp',

  // purana naam: px_tennis.webp | Packaging
  'fluke-green-apple-can-tennis-court.webp': 'https://dndesigns.co.in/uploads/pages/fluke_px_tennis.webp',

  // purana naam: drops_s.mp4 | Positioning
  'fluke-green-apple-can-water-drops.mp4': 'https://dndesigns.co.in/uploads/videos/fluke-green-apple-can-water-drops.mp4',

  // purana naam: drops.webp | Positioning
  'fluke-green-apple-can-water-drops.webp': 'https://dndesigns.co.in/uploads/pages/fluke_drops.webp',

  // purana naam: px_field.webp | Packaging
  'fluke-green-apple-energy-drink-can.webp': 'https://dndesigns.co.in/uploads/pages/fluke_px_field.webp',

  // purana naam: px_tower.webp | Packaging
  'fluke-hexagonal-6-can-box-packaging.webp': 'https://dndesigns.co.in/uploads/pages/fluke_px_tower.webp',

  // purana naam: id_can_s.mp4 | BrandIdentity
  'fluke-logo-design-on-can.mp4': 'https://dndesigns.co.in/uploads/videos/fluke-logo-design-on-can.mp4',

  // purana naam: id_can.webp | BrandIdentity
  'fluke-logo-design-on-can.webp': 'https://dndesigns.co.in/uploads/pages/fluke_id_can.webp',

  // purana naam: id_parts.webp | BrandIdentity
  'fluke-logo-design-pieces.webp': 'https://dndesigns.co.in/uploads/pages/fluke_id_parts.webp',

  // purana naam: digi_phone.webp | DigitalExperience
  'fluke-mobile-website-design.webp': 'https://dndesigns.co.in/uploads/pages/fluke_digi_phone.webp',

  // purana naam: out_wall.webp | OutThere
  'fluke-poster-campaign.webp': 'https://dndesigns.co.in/uploads/pages/fluke_out_wall.webp',

  // purana naam: break2.mp4 | YourShot
  'fluke-snooker-cans-film.mp4': 'https://dndesigns.co.in/uploads/videos/new-scout-op-viedeo-wild-card-entry-fluke-case-study.mp4',

  // purana naam: break2.webp | YourShot
  'fluke-snooker-cans-film.webp': 'https://dndesigns.co.in/uploads/pages/fluke_break2.webp',

  // purana naam: type_still_s.webp | OutThere
  'fluke-still-poster-design.webp': 'https://dndesigns.co.in/uploads/pages/fluke_type_still_s.webp',

  // purana naam: out_mural.webp | OutThere
  'fluke-wall-mural-campaign.webp': 'https://dndesigns.co.in/uploads/pages/fluke_out_mural.webp',

  // purana naam: kld_wm.webp | Packaging
  'fluke-watermelon-can-label-design.webp': 'https://dndesigns.co.in/uploads/pages/fluke_kld_wm.webp',

  // purana naam: sq_track.webp | Packaging
  'fluke-watermelon-can-running-track.webp': 'https://dndesigns.co.in/uploads/pages/fluke_sq_track.webp',

  // purana naam: wm_stack.webp | Packaging
  'fluke-watermelon-spark-cans.webp': 'https://dndesigns.co.in/uploads/pages/fluke_wm_stack.webp',

  // purana naam: ui_sip_f_s.webp | DigitalExperience
  'fluke-website-design-review.webp': 'https://dndesigns.co.in/uploads/pages/fluke_ui_sip_f_s.webp',

  // purana naam: ui_draft_f_s.webp | DigitalExperience
  'fluke-website-design-tablet.webp': 'https://dndesigns.co.in/uploads/pages/fluke_ui_draft_f_s.webp',

  // purana naam: crt_s.webp | DigitalExperience
  'fluke-website-design-vintage-computer.webp': 'https://dndesigns.co.in/uploads/pages/fluke_crt_s.webp',

  // naam same hai | 3D box, 3D can / computer / ribbon
  'label_ga_s.webp': 'https://dndesigns.co.in/uploads/pages/fluke_label_ga_s.webp',

  // naam same hai | 3D box, 3D can / computer / ribbon
  'label_wm_s.webp': 'https://dndesigns.co.in/uploads/pages/fluke_label_wm_s.webp',

  // naam same hai | 3D can / computer / ribbon
  'rib.webp': 'https://dndesigns.co.in/uploads/pages/fluke_rib.webp',

  // naam same hai | 3D can / computer / ribbon
  'site_home_s.webp': 'https://dndesigns.co.in/uploads/pages/fluke_site_home_s.webp',
};

export const asset = (name) => FILES[name] || BASE + name;