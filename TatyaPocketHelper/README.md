# Tatya's Pocket Helper

A small Minecraft Bedrock add-on (mobile / Windows) made as a beginner learning project.

## Features (v0.1.0)

- **Tatya's Compass**: an item that shows the direction and distance to the place where you last died.
- **Tips**: type `!tatya tips` in chat for a random beginner tip (needs chat events; see Notes).

## Install

1. Download `TatyaPocketHelper.mcaddon` from the Releases page.
2. Open the file with Minecraft. It imports both packs.
3. Create or edit a world, then under **Add-ons** turn on both the behavior pack and the resource pack.
4. Get the compass with: `/give @s tatya:compass`
5. Hold the compass and use it (tap / right-click) to see where you died.

## Notes

- Requires Minecraft Bedrock 1.20.50 or newer.
- The chat tips use `chatSend`. On some versions this needs **Beta APIs** enabled in world Experiments. The compass works without it.
- This is an early version: it only remembers your most recent death, and only works inside the same dimension.

## Roadmap

- [ ] Craftable recipe for the compass
- [ ] Remember several death locations
- [ ] Hindi / Marathi tips
- [ ] A friendly "Tatya" NPC entity
- [ ] Custom `/tatya` commands

## Project layout

```
behavior_pack/   scripts, item definitions
resource_pack/   textures
```

## Contributing

Beginners are welcome. Open an issue with ideas or bugs, or send a pull request.

## License

MIT, see `LICENSE`.
