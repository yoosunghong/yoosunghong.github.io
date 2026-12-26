## About the game

**ORBIT PARTY** is a third-person, physics-based arena survival game in development for Windows PC by Teome Studio. Gather cosmic matter scattered around the arena, grow a planet, then aim and throw it to knock opponents out of bounds.

What you collect determines your planet’s traits. Firestone can inflict burn damage, while ice crystals can slow or stun opponents. Modes include free-for-all, team battles, duels, and deathmatch. Special rules can be combined, such as having the arena collapse from the edges or starting everyone with a giant planet.

## Implementation

As main director, Yoosung leads development and builds the gameplay and online multiplayer in Unity 6 and C#.

### 1. Host-authoritative multiplayer

- **Authority:** The game uses Photon Fusion 2 in Host mode. Clients send only input; the host decides movement, matter pickup, throw collisions, damage, and eliminations.
- **State sync:** Character state is replicated every tick, and clients interpolate what they receive. One-off events and effects, such as throws and explosions, are sent by RPC.
- **Matching arena collapse:** Instead of sending the state of every tile, the host replicates a seed for the collapse order and the current step. Each client rebuilds the same order from them.
- **Host migration in the lobby:** If the host disconnects in the lobby, the room passes to another participant. Migration during a match is not supported.
- **Build compatibility:** A fingerprint of the game code and data is added to the room name, so mismatched builds cannot join the same room.

### 2. Planet growth and throw collisions

- **Stats from matter:** The amount and mix of matter determine a planet’s size, mass, and gravity. These feed into blast radius, knockback, and movement speed, so a bigger planet hits harder but slows its carrier.
- **Swept collision checks:** A SphereCast along each step keeps fast planets from passing through targets. Contacts on the same path are compared by distance, so a wall stops a planet before it reaches an opponent behind it.
- **Planet against planet:** Two planets of similar durability merge into one larger explosion, while a much stronger one breaks through a planet an opponent is holding.

### 3. AI bots

- **FSM and Utility AI:** Bots score gathering, attacking, dodging, surviving, and fleeing against the situation to choose their next action. Each bot wants a different amount of matter before attacking, which gives them different tendencies.
- **Reading the terrain:** Bots avoid the predicted landing point of incoming planets. At a gap, they estimate their jump distance, then cross, wait, or go around.
- **Shared input:** Players, bots, and remote players drive characters through the same input format, so they share movement and combat logic.

### 4. Testing and extensibility

- **Automated online tests:** Command-line options make development builds create a room, join it, and start a match, to check that host and client agree.
- **Rule tests:** Unity EditMode tests cover combat rules, room state, save data, and character motion.
- **Platform layer:** Store features such as achievements and saves sit behind an interface, so game code does not depend on a specific SDK.

## Gameplay and launch updates

The [30-second gameplay clips](https://teomestudio.com/orbitparty/#trailer) show the player’s perspective and an overview of the Asteroid Garden arena. Try the Planet Lab and join the wishlist on the [official Orbit Party page](https://teomestudio.com/orbitparty/).
