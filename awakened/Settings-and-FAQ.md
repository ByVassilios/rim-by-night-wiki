# Settings and FAQ

## Settings

Options, Mod settings, The Rim by Night, then Awakened on the rail down the left, which every Rim by
Night mod shares.

- **Awakening:** the odds of an Awakening, the mage cap before the season limit, the hunted stranger, and the Proscribed.
  With Royalty, **Awakening gives a psylink** (off by default) gives a colonist who Awakens a first psylink level, for psycast mods.
- **Paradox:** a dice offset, and Wisdom loss on or off.
- **Time:** game snapshots for the Time rewinds, and how often they're taken.
- **Beings:** ghost odds and spirits in Twilight.
- **Places:** Hallow odds, Hallow Mana and the long-term Nimbus.
- **Growth:** dramatic failures for Arcane Beats, and how much each Arcane Beat counts (25% to 200%).
- **Looks:** camera shake, sky flashes, and when a lasting spell's circle shows on the ground: always, when its mage is selected or the mouse is on it (and under Mage Sight of its Arcanum), or under Mage Sight only.
- **Spells and sight:** **Sensory range from sight** (24 x Sight, 12 to 36 cells; off, a flat 24), **Psycast links** (one switch for counters, sight, shields, combos with psycasts, path costs, eltex, the Hallow focus and neural heat, vanilla and VPE; off, spells and psycasts ignore each other) and **Spells break walls** (on, Forces, Matter and Space spells hit and target buildings; off, only the ground aim stays).
- **Consilium:** the Lex Magica on or off.
- **Hedge magic:** **Hedge magic** (on; off, nobody learns or casts it) and **Shapeshifters can learn hedge magic** (off; on, Garou and Fera learn it like anyone). See [Hedge magic](Hedge-Magic.md).
- **Event chances:** each event on or off, and how often.

## Vanilla Psycasts Expanded

Awakened reads VPE when it's loaded, with no hard dependency; it loads after VPE, Hemosage and Puppeteer. What VPE changes is in Psycasts and VPE on the [Spellcasting](Spellcasting.md#psycasts-and-vpe) page: counters by a path's Arcanum, sight that reads psycasters, Mental Shield against psychic psycasts, skeletons as the walking dead, skipdoors under Space, eltex as tass, 10% off a path's psyfocus, combos, and Supernal Dispellation ending a lasting psycast. If a VPE update changes what a patch looks for, it logs one warning and that part switches itself off. Nothing else breaks.

Core's settings also apply here: "Witness range", "Darkness hides acts", "Smoke hides acts", "The dead aren't alive", "The mindless are deaf" and "Psychic sensitivity on mind powers".

### Adding a psycast path

Each VPE path has an Arcanum, listed in a def, `MTA_PsycastPathArcana` (path defName to Arcanum). A path not listed counts as Prime. Another mod adds its path with one XML patch:

```xml
<Patch>
  <Operation Class="PatchOperationAdd">
    <xpath>/Defs/Awakened.PsycastPathArcanaDef[defName="MTA_PsycastPathArcana"]/entries</xpath>
    <value>
      <li><path>MyMod_Bloodsmith</path><arcanum>Life</arcanum></li>
    </value>
  </Operation>
</Patch>
```

`path` is the path's defName; `arcanum` is one of Death, Fate, Forces, Life, Matter, Mind, Prime, Space, Spirit or Time. Spirit isn't used by any path we ship. Put `MayRequire` on the patch's mod, and list the mod after VPE in `loadAfter`.

## In orbit

With Odyssey your colony can live in orbit. The World of Darkness stays on the ground: nobody from these mods
comes up uninvited unless "The World of Darkness reaches orbit" is on in Core's settings. Help you call still
comes, by drop pod, and leaves on Royalty's shuttle. Without Royalty it stays aboard until the ship lands. The
colony is whichever home holds most of your free colonists, so visitors go where your people are.

No Hallow forms on an orbit home or an asteroid. A sympathetic spell between orbit and the ground costs one more
Reach. There are no Sleepers up there to witness magic, and Banishers only come up with the setting on.

## FAQ

**Is it safe on my main save?**
It's in beta, so bugs are likely. Keep a backup of any save you add it to.

**Can I add it to a running game?**
Yes. Colonists start rolling for the Awakening from then on.

**How do I take it out?**
Use "Remove Awakened from this game" in the mod settings, save, then disable the mod.

**Do I need the other Rim by Night mods?**
Only Core. Kindred, Garou and Imbued add the other kinds.

**Can a vampire or a werewolf learn hedge magic?**
A vampire never. Garou and Fera only with "Shapeshifters can learn hedge magic" turned on.

**Why did my hedge spell botch?**
An obvious spell cast where a Sleeper can see always botches, whatever the dice would have said.

**Do I need to know the tabletop game?**
No. The grimoire explains the rules in game.

[← Awakened contents](README.md) · [The Rim by Night](../README.md)

---

<img src="img/dark-pack-logo.png" width="160" alt="Dark Pack logo">

This is not official World of Darkness material. Portions of the materials are the copyrights
and trademarks of Paradox Interactive AB, and are used with permission. All rights reserved. For
more information please visit worldofdarkness.com.
