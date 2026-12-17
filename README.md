# Gravity Discovery Center V2.0 — Minimal cinematic experience

Open the solar overview, fly freely, select a planet or choose one of five independent experiments: drop, jump, weigh, orbit and black hole. PC WASD/QE, R reset, M experiments, pointer select. Quest left stick move, right stick turn, trigger select/grab/release, grip experiment menu, B back to overview (overview: opens experiments). No required mission or score in public UI; legacy physics modules are retained for regression tests. UI and VO cues are local; no narration recorded yet.

Visuals use actual NASA GLB astronaut and Apollo Lunar Module with procedural fallback, Solar System Scope planet maps, NASA star map, restrained filmic tone mapping, axial tilt, artistic spin rates, Sun-centered lighting and atmosphere rims. Distances/sizes and time are illustrative; black hole uses Newtonian approximation, not relativity. Physical Quest validation and artistic tuning remain necessary. Run `npm test` and `node server.cjs` (localhost:8081). APK workflow is manual-only until requested.

## Credits
- Solar System Scope planet textures, CC BY 4.0: https://www.solarsystemscope.com/textures/ (existing assets).
- NASA 3D Resources astronaut: https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Astronaut (original GLB, SHA 20b576367f8cdc40e9688be24b269a0a74acbff7).
- NASA 3D Resources Apollo Lunar Module: https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Apollo%20Lunar%20Module (original GLB, SHA 74b7b99a60f9903a0592fd763ed14482204e24d9).
- NASA asset usage: https://www.nasa.gov/nasa-brand-center/images-and-media/ . No NASA endorsement implied.
- Existing NASA Deep Star Map and Bennu model retained. Three.js r187, MIT; bundled original GLTFLoader/BufferGeometryUtils/SkeletonUtils and DRACOLoader with relative import paths adapted. Draco decoders bundled locally from the same release (Google Draco, Apache 2.0: https://github.com/google/draco/blob/main/LICENSE).

## Previous version reference
# Gravity Discovery Center V1.2 — Interactive orbital physics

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

## V0.7 — Discovery Center
The entry scene is now a procedural 3D exhibition room with six directly selectable stations, plus Mission and Advanced modes. Surface activities provide in-scene controls and an optional details panel. Ray-based grab/release starts simultaneous ball or astronaut experiments; drag a 2 kg sample onto the weighing platform to compare weights. Junior orbit activities support direct velocity aiming as well as the original speed choices. A new two-asteroid activity uses the existing Newtonian solver and perfectly inelastic merge model (not fragmentation). All earlier surface and orbital activities remain available. Desktop browser tests exercised station selection, grabbing, weighing, orbit aiming and collision; VR Preview tested in-scene selection and controls. Physical headset and child usability testing remain pending. Geometry is stylized, not a scan of a real facility. No new narration or external art.

## V0.8 — Discovery Tour
Six station stamps earned only after an experiment finishes; replay never duplicates stamps. Free selection or guided next-unvisited station, session reset on completion, and simplified ready/observe/result controls on PC and XR. Extra experiments and advanced mode remain accessible. Progress is session-only. VO hooks dispatch `gravity:vo` once per phase transition; `VO_FILES` is empty by design. No narration is packaged or requested. Add local recordings in `web-preview/assets/vo/` and map cue keys to paths in `discovery-journey.js`. Physical Quest and child usability testing remain outstanding.

## V0.9 — Solar Exploration
Starts in an angled elevated view of a full eight-planet solar overview, with Earth’s Moon, local textures, animated circular paths and selectable bodies. Display sizes and distances deliberately compressed; approximate periods, not live positions or physical trajectories. The full Newtonian experiment engine remains separate. PC WASD/QE translate, Shift accelerates, mouse orbit/zoom, R resets view, M switches overview/labs. XR uses existing stick navigation at faster overview speed; right stick changes heading/pitch, B opens panel. The 3D experiment sign opens the existing center; select a planet for facts or related experiments. No new audio; `overview.welcome` cue available. Physical headset and browser visual acceptance still required.

## V1.0 — Live Solar Experiment
The overview switches to a live Newtonian N-body simulation at the first experiment, initialized at the visible circular phases. Change selected body mass (0.125–8× nominal), set relative tangential velocity (0, 0.5, 1 or 1.5× circular), add one illustrative asteroid, pause, undo up to 12 edits including elapsed simulation, or restore the original overview. Selected-body trajectory is drawn in gold, original circles remain faint references. Physical positions are mapped to compressed display radii, with an exaggerated near-Earth Moon separation; collisions use the original perfectly inelastic merge model. Not live ephemerides, no relativity, tides or atmospheric effects. Adaptive step and frame-budget caps may slow time. Quest left X/Y descend/ascend, PC Q/E vertical, R reset camera. New optional `overview.experiment.*` VO cues; no recorded audio. Browser/physical headset testing still required.

## V1.1 — Solar Tools
Tools tab: ray-based grab/aim/release sets selected non-primary body's velocity, not position; direction is a screen-facing plane and strength is display-distance based, not measured hand throw. G toggles tool on desktop. One additional planet, star and black hole each (illustrative initial values), distinct IDs and undo. Gravity Vision arrows show direction only, not relative magnitude or spacetime curvature. Time rate 0.25/1/2/4×, bounded integrator may slow actual simulation. Mini map uses projected display coordinates; player marker clamps at map edge, no precise physical scale. Focus repositions view, not physical head. All previous labs remain. No voice recordings added. Browser and physical Quest acceptance pending.

## V1.2 Creative Physics
Creative tab adds a single-star starting system, binary-star model and solar preset, drag/place on the orbital plane with circular tangential velocity, conceptual Newtonian potential grid, bounded cosmetic collision sparks and optional synthesized feedback. Sparks are not simulated fragments; inelastic merger physics unchanged. Reset and undo supported. APK workflow is manual-only until explicitly requested. No recorded VO included. Physical Quest testing pending.

## V2.1 visual polish
Added NASA Ingenuity Mars Helicopter original GLB (SHA 62dbbac41bed72d2300b036fcfe7be6994d12622): https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Ingenuity%20Mars%20Helicopter ; static exhibit, not scale or flight simulation. Added Solar System Scope Earth night map (CC BY 4.0 https://www.solarsystemscope.com/textures/), mirrored unmodified at https://github.com/Whitebee7/solarsystem/blob/main/textures/2k_earth_nightmap.jpg (SHA 863be2c70cbaaf1bf7b14dd3ab52486afd0d3abe). Night lights fade at the terminator; local PMREM environment provides reflections for metallic surfaces. No new public gameplay systems. Browser smoke checks include all five activities. APK workflow remains manual-only. Quest performance and visual acceptance pending.

## V2.2 Flight controls
PC: physical WASD, Q/E vertical, arrow keys turn, 1–4 or +/- flight speed, Shift boost. Quest: left stick move, X/Y descend/ascend, right stick turn, A increases speed, right stick click decreases, B keeps menu/back. Four speed levels independent of simulation time. Hardware validation pending.

## V2.3 Guided learning flow
Solar overview remains the initial scene. Open the five independent experiments, choose/start, observe, replay or return to the list/home. PC header and VR panel share the flow; M opens the list, B returns home or toggles the overview menu. Brief prompts stay readable without audio. Thai VO recording cue sheet: web-preview/assets/vo/README.txt; map recorded files in VO_FILES. No voice recordings or automatic APK build.

## V2.4 VO-first minimal UI
Removes duplicated explanatory text, surface banners and repeated controls. Values remain at the physical stations, menu and start/replay/home controls stay visible. Brief selection/result labels are retained. VO cue sheet unchanged; audio recordings not yet provided.
