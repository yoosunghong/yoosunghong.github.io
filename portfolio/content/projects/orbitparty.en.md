## About the game

**ORBIT PARTY** is a physics-based party game in development at Teome Studio for Windows PC. As main director, I lead development and build the combat and online multiplayer systems in Unity 6 and C#.

### When to throw

A small planet can knock a rival off the edge of the arena. When opponents bunch up, it can pay to keep collecting matter for a wider blast. The trade-off is mobility. A heavy planet slows you down, and at size stage 3 you lose the ability to tackle.

<figure class="project-media">
  <video controls playsinline preload="none" poster="/images/orbitparty/slam.webp?v=1f5d5edf" aria-label="An eight-player ring-out followed by a demonstration of the giant ice planet slam" src="/videos/orbitparty/gameplay.mp4?v=9f3c760c"></video>
  <figcaption>Eight bots battle on Lagoon Ring. At 0:12, the action moves to Little Orbit for a demonstration of ice crystal collection and the giant planet slam.</figcaption>
</figure>

**Planet size and trait level** grow independently. Fill the first gauge with 80% ice crystals and 20% rock and the planet has an 80% chance of gaining Freeze and a 20% chance of gaining Fragment. If it gains Freeze, collecting more ice crystals extends the freeze from two seconds at level 1 to five seconds at level 5. Other materials still make the planet bigger.

### Maps that change the fight

In **Zero-G Laboratory**, players float through the air instead of running across a floor. Thrown planets speed up each time they bounce off a wall, and the bounce limit rises from three to seven as the match goes on. Translucent gravity streams offer a fast way across, but robots around the field fire energy orbs that knock players away.

In **Teener City Robot Factory**, the arena is as dangerous as your rivals. Hammers, claws, presses and welding lasers take turns, with orange markings showing where each will strike. Conveyor belts along the edge carry anyone standing on them toward the grinders in the corners.

<div class="project-media-grid">
  <figure class="project-media">
    <img src="/gifs/orbitparty/zero-g.gif?v=8a4b21b4" loading="lazy" width="720" height="404" alt="Players floating and throwing planets inside blue laser walls while robots fire energy orbs">
    <figcaption>Zero-G Laboratory. Planets and energy orbs bounce off the walls from every direction.</figcaption>
  </figure>
  <figure class="project-media">
    <img src="/gifs/orbitparty/robot-factory.gif?v=c6493942" loading="lazy" width="720" height="404" alt="A hammer arm sweeping an orange warning lane and a claw arm reaching over the middle of the arena">
    <figcaption>Teener City Robot Factory. The hammer sweeps its warning lane, then the claw reaches for a player.</figcaption>
  </figure>
</div>

### Planet Volley and Orbit Expedition

In **Planet Volley**, two teams trade a single planet across a net. Touch it to return it, or jump to aim a smash. The planet grows with each touch and can turn into a bomb with a ten-second fuse. Get it over the net before it explodes. The first team to seven points wins.

**Orbit Expedition** supports solo play and co-op for up to four players. In the first chapter, *Operation Supernova*, the crew fights through a factory in Teener City, charges an energy orb and takes on DPT-TITAN in the hangar. If a teammate falls, stand by the soul they leave behind to revive them.

<div class="project-media-grid">
  <figure class="project-media">
    <img src="/images/orbitparty/volley.webp?v=cbb8ff2a" loading="lazy" width="1600" height="900" alt="A bomb planet with eight seconds on its fuse dropping into the Blue team’s court beside its landing marker">
    <figcaption>Planet Volley with eight seconds left on the bomb timer</figcaption>
  </figure>
  <figure class="project-media">
    <img src="/images/orbitparty/titan.webp?v=4cbd814a" loading="lazy" width="1600" height="900" alt="A four-player expedition facing DPT-TITAN’s spinning fist in the hangar">
    <figcaption>DPT-TITAN’s spinning attack in the first expedition</figcaption>
  </figure>
</div>

## Implementation

### 1. Host-authoritative multiplayer

- **Simulation and replication** · In Photon Fusion 2 Host mode, clients send input and the host resolves movement, pickups, collisions, damage and eliminations. Clients interpolate character states replicated each tick.
- **Arena collapse** · The host sends a seed and the current collapse step. Each client reconstructs the order from those two values, saving the cost of sending every tile’s state.
- **Co-op combat** · Replicated state includes stage objectives, boss health, fallen teammates’ positions and revival progress. RPCs trigger short-lived effects such as attack warnings and shockwaves.
- **Room management** · If the host leaves the lobby, another participant takes over. A fingerprint of the game code and data in the room name keeps incompatible builds apart.

### 2. Projectile collisions and the giant slam

- **Contact order** · A SphereCast checks the path a fast planet travels between frames. Comparing contact distances for terrain, characters and other planets ensures a wall stops a throw before it hits someone behind it.
- **Planet collisions** · When two thrown planets have similar durability, they merge into a single larger blast. If one is much stronger, it breaks through and keeps flying with its remaining durability.
- **Giant slam** · The host synchronizes the character’s position and action state. Each client moves its camera along the same path as the character leaps, lifts the planet and drives it into the arena. Other characters and projectiles pause during the sequence.

### 3. AI and testing

- **Bot decisions** · A state machine and utility scores guide gathering, attacking and dodging. Arena bots predict impacts and estimate jump distances. Expedition bots revive teammates and move out of a boss’s attack zone.
- **Automated multiplayer tests** · Players and bots share an input format, so development builds can route bot input through the same network path as player input. Automated sessions create a room, join it and start a match to compare host and client state.
- **Rule tests** · Unity EditMode tests check weighted trait selection, upgrades from matching materials, effects at each level and the level cap.

## Links

[Official website](https://teomestudio.com/orbitparty/) · [Gameplay trailer](https://teomestudio.com/orbitparty/#trailer)
