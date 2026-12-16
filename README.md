# Gravity Lab V0.6 — Interactive orbital physics

Independent project based on Space-Mission-VR reference commit 30aeb84cc92ad0b90bf8a0a2aff7e558601b986c. No changes to original.

## Run
`npm test` runs the physics checks. `node server.cjs` starts http://localhost:8081/ . All runtime assets are local.
Five scenarios: circular orbit mission, escape mission, Earth-Moon mission, binary stars, solar system sandbox. Select objects; adjust mass, tangential speed and distance; add/remove, pause, accelerate time, trails and net acceleration direction. Mission success after maintaining target orbital classification for 8 real seconds (not a full orbital stability proof). Dashed paused guide is an approximate two-body trajectory, not a prediction of the complete N-body system.

Physics: Newtonian mutual gravity with velocity Verlet; AU/Julian year/solar mass; physical collision radius and perfectly inelastic merge (not a fragmentation model). Approximate initial orbital elements and illustrative phases, not live ephemerides. Close encounters use a numerical floor; finite step size limits accuracy. Render radii enlarged independently from physical radii, with the Earth/Moon physical size ratio in their dedicated scenario. No relativity, tides or atmospheric drag. Time acceleration capped by numerical step budget.

PC mouse orbit / zoom, click body, space pause; VR Preview drag to look, WASD/QE move, IJKL turn, H panel. Quest WebXR rays select, left stick translate, right stick turn, B panel. Drag panel header with pointer or controller trigger. Actual headset not validated. Offline APK uses a loopback server on port 8766 and Meta Quest Browser, not native OpenXR; package com.allwebgroup.gravitylab.offline. CI uses a test signing key (uninstall old test APK if signatures differ). Use a persistent private signing key for production; do not commit it.

## Credits
- Planet textures Solar System Scope CC BY 4.0 https://www.solarsystemscope.com/textures/ (unmodified).
- Star panorama NASA GSFC Scientific Visualization Studio Deep Star Maps.
- Asteroid shape: NASA Asteroid 101955 Bennu STL, https://science.nasa.gov/3d-resources/asteroid-101955-bennu/ and https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Printing/Asteroid%20101955%20Bennu . The source mesh is retained; centered and normalized at runtime. The sandbox asteroid's mass/radius are illustrative, not Bennu's measured mass or dimensions. No NASA endorsement implied.
- Sarabun OFL; Three.js MIT; solar atmosphere and XR navigation code from reference project.
- Planetary data https://nssdc.gsfc.nasa.gov/planetary/factsheet/ . No new generated images or VO.

## V0.2
Adds six scenarios including a Newtonian high-mass black-hole exercise, four scored missions (700 total points per session), fixed-reference potential grid, aim-and-release interaction, schematic collision effects, and adaptive close-encounter timestep limits. Launch mode holds the body at its original launch position and uses drag direction and length to set velocity, not measured hand-throw physics. The black-hole disk is illustrative, not general relativity or ray-traced lensing. A 10-solar-mass reference uses a Schwarzschild-radius contact approximation. Simulation slows when the step/time budget is exceeded; it is not a precision research integrator. Field depth is compressed potential, not literal spacetime curvature. Desktop interaction, VR Preview menu, collision effect, real mission completion, and physics tests passed. Physical headset tests remain outstanding.

## V0.3 — Guided missions
The default experience is a four-stage campaign. Select one of three speeds, inspect the dashed approximate two-body trajectory, launch, observe for four real seconds and receive feedback. Incorrect attempts can be retried; each mission awards points once per campaign. The advanced sandbox is separate and preserves the original simulation tools. Added procedural observation deck rings and shared guided XR panel. Actual PC/VR Preview interaction tests passed, and all 12 choices were verified by physics tests. The observations are brief educational classifications, not long-term stability proofs. The deck is stylized rather than a measured spacecraft interior. No new VO or external assets; physical Quest tests remain outstanding.

## V0.4 — Junior Science Lab
Default entry now offers three experiment sets (four activities), a guided scored mission mode, and an advanced sandbox. Junior experiments use plain-language choices, a predicted path, start, observation and explanatory results without right/wrong scoring. Mass comparison varies the central mass while preserving the reference tangential speed. PC and VR Preview share the same experience. All four test suites and browser interactions passed. Educational short-duration Newtonian model; no new voice assets or physical headset validation.

## V0.5 — Surface Gravity Lab
Junior set 4 compares Earth, Moon and Mars in three simultaneous lab stations. Identical balls drop from 2 m, or simplified astronaut models jump with 3 m/s initial vertical velocity. Uses constant local g = 9.8, 1.62, 3.73 m/s^2, respectively; no drag, terrain simulation or human biomechanics. Sources: https://nssdc.gsfc.nasa.gov/planetary/factsheet/ and individual Moon and Mars fact sheets. Local procedural geometry and reused planetary textures; no new external art. Optional numeric details and synthesized landing chimes (not narration). All five test suites passed, plus Chromium desktop and simulated VR interaction, including return to prior orbital labs. Quest hardware validation remains pending.

## V0.6 — Mass and Weight
Junior sets 5 and 6 share the three-station surface lab: weigh an identical 2 kg object using W=mg, and drop 1 kg and 5 kg equal-size spheres from 2 m in a vacuum. The scale bar is illustrative, not a spring simulation; the 0.75 s weighing display is a presentation animation. Constant local g and no air resistance. Numeric force values in newtons, optional detail and synthesized chimes. Home groups four surface activities in a single entry; all earlier modes remain. Six physics test suites and desktop/VR Preview browser interaction tests passed. Physical Quest and child usability testing remain pending.
