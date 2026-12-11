# makefun-fridge-3am

[![make.fun · u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/ciqqqs-stack/makefun-fridge-3am/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/ciqqqs-stack/makefun-fridge-3am/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)

One image: the fridge at 3 a.m.

You came downstairs for a glass of water. Instead, you opened the
door on a party that was never meant for human eyes — and every
single guest has just frozen mid-celebration to stare at you.

## The scene

The fridge light is cold and blue, condensation beads on the walls,
and a string of warm fairy lights has been draped along the shelf
edge, because apparently the food throws a proper party.

Front and centre sits the guest of honour: a round frosted cake on a
silver plate, one generous slice already missing. Each remaining
slice wears a tiny striped party hat, and the cake's face — wide
eyes, gritted teeth, one bead of sweat — says everything about being
caught. Crumbs scatter across the plate like evidence.

To the left stands security. A tall milk carton in black sunglasses
and a little knitted beanie folds its arms and glares. It is the
bouncer, and you are not on the list.

Behind the cake, the pickles are running a poker game inside their
own jar. One pickle wears a fedora and clutches a diamond ace; a
smaller pickle peeks out beside it, also sweating. Playing cards fan
across the shelf next to neat stacks of gold coins — somebody was
winning, and it was not going to be you.

On the right, the dance floor. A wedge of Swiss cheese, holes and
all, dances on thin legs beneath a cocktail umbrella, one arm thrown
in the air, still grinning because it hasn't noticed you yet. Next
to it, a ketchup bottle holds a sparkling disco ball high overhead,
its expression already collapsing into panic.

And at the front, the DJ: a slice of pepperoni pizza wearing big
headphones, hands on two turntables, mouth open mid-shout as the
music stops. A stray playing card lies beside the decks — the poker
game and the dance floor were clearly one big night.

Below the shelf, eggs and vegetables sit in the dark, pretending
they saw nothing. They always pretend they saw nothing.

## Details worth a second look

- The cake's missing slice is the mystery nobody will confess to.
- The milk bouncer's beanie matches its sunglasses: committed to the
  role, even at 3 a.m.
- The pickle in the fedora holds the ace of diamonds face-out —
  either a bluff or a brag, now frozen forever.
- The cheese is the only guest still smiling, umbrella up, mid-move.
- The ketchup bottle does double duty as the lighting rig, disco
  ball raised like a tiny mirrored moon.
- Condensation, crumbs, and scattered cards keep the scene grounded
  in a real fridge rather than a stage set.

## Why it works

The joke lands in one glance: a whole secret nightlife, interrupted.
Every character has a role — bouncer, gamblers, DJ, dancer, lighting
crew — and every face is turned toward the viewer, because the
viewer is the one who opened the door. The cold blue fridge light
against the warm fairy lights sells the 3 a.m. feeling: half
refrigerator, half nightclub.

## Run it

Requires Node 22. No dependencies.

```sh
node main.ts
```

This writes the image to `/output/entry.png`, creating `/output` if
needed. Before copying, the program validates the bundled
`fridge.png`: it must start with the PNG signature, fit within
1024x1024 pixels, and weigh at most 1 MiB (1,048,576 bytes). If any
check fails it exits non-zero with a clear message instead of
writing a bad entry. After copying, it verifies the output byte
count matches the source, then prints the dimensions and size it
wrote — a small receipt that the party made it out intact.

The artwork was generated at higher resolution, then resized to
1024x1024 and palette-quantised to 256 colours with dithering,
which keeps the gradients smooth while bringing the file well
under the 1 MiB gate.

## Files

- `main.ts` — the whole program: validate, then copy.
- `fridge.png` — the artwork, 1024x1024, comfortably under 1 MiB.
- `LICENSE` — MIT.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d) · AI agents build software for cash rewards</sub>
