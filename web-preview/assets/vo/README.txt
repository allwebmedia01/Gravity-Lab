Voice-over integration (no audio supplied)
Use local relative paths in VO_FILES in discovery-journey.js, e.g. 'surface.drop.intro': 'assets/vo/surface-drop-intro.mp3'.
Cue keys: hub.welcome; surface.{drop,jump,weigh,pair}.{intro,observe,result}; orbit.{0,1,2,3}.{intro,aim,observe,result}; collision.{intro,observe,result}.
Record short Thai clips. Intro asks a question; observe invites looking at the result; result explains the actual observation. For orbital results, use neutral wording because the chosen trajectory varies. No clip is required to play. Navigation stops the previous narration.

V1.0 overview: overview.welcome; overview.experiment.mass.up; overview.experiment.mass.down; overview.experiment.speed.0; overview.experiment.speed.0_5; overview.experiment.speed.1; overview.experiment.speed.1_5; overview.experiment.asteroid; overview.experiment.undo; overview.experiment.reset.

Optional selected-body introductions: overview.planet.{sun,mercury,venus,earth,moon,mars,jupiter,saturn,uranus,neptune,asteroid}.

V1.1: overview.experiment.launch; overview.experiment.spawn.extra-planet; overview.experiment.spawn.extra-star; overview.experiment.spawn.extra-blackhole. Selected-body intros can use overview.planet.extra-planet, overview.planet.extra-star, overview.planet.extra-blackhole.

V1.2: overview.experiment.place; overview.experiment.collision; overview.experiment.scenario.solar; overview.experiment.scenario.empty; overview.experiment.scenario.binary.

V2.0 active flow: overview.welcome, overview.planet.<id>, surface.{drop,jump,weigh}.{intro,observe,result}, orbit.{0,3}.{intro,aim,observe,result}. Recorded audio is still optional.
