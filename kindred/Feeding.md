# Feeding

A hungry vampire finds blood by itself, the way a colonist finds food. You can also right-click a
vessel and pick "Feed". This page covers where the blood comes from and what it costs.

A colony vampire has a **Vitae** bar on its command bar. It shows the pool in blood points, and the
mark on it is the feeding target: the vampire goes hunting when its blood drops below the mark and
keeps feeding until it is back there. It starts at 40% of the pool. Drag it up before a raid to have
blood for powers, or down when vessels are scarce. It can't go below the starving line (15%), and a
starving vampire feeds whatever the mark says.

## Sources

| Source | Blood | Notes |
|---|---|---|
| Willing colonists | Up to 3 points | Leaves mild blood loss that clears in about a day. The vessel gets the Kiss, a short pleasant daze |
| Prisoners | Up to 3 points | Feeding on someone who hasn't agreed is a sin at Humanity 8 |
| Sleeping or downed pawns | Up to 3 points | Only a Masquerade risk if an outsider sees |
| Animals | About half per point, scaled by size | Worth less from the 8th generation down, nothing from the 6th |
| Blood vials | 1 point each | Drawn at a medical bed. They keep four days, so store them in a freezer |
| Hemogen packs (Biotech) | 1 point each | Drunk as a thin vial: a little mood lost. They never spoil, so the AI takes vials first |
| Other Kindred | Full value | Each drink is a step toward a blood bond, and it can get a vampire hooked |
| Fresh corpses | Little | Costs Humanity |

Draining the last of a vessel's blood kills it. Careful feedings close their own wound. Frenzied
feeding and bites in a fight leave **fang marks**, which outsiders and hunters can read.

Each point taken also closes ordinary wounds for free, more for better blood, and the pool still
gets the whole drink. Aggravated wounds still need blood spent on them.

When "Feed" can't be picked, the right-click menu still shows it, greyed, with the reason: no blood
left, one more sip could kill, Prey Exclusion, a hateful mortal awake, or a vessel that won't hold
still.

Children are never fed on, ghouled or Embraced.

## Feeding on a sleeper

A sleeping vessel may wake when the fangs go in. Each time, the feeder rolls Dexterity plus its
Obfuscate dots against 6 (it goes in the roll log). A drunk vessel makes it easier, and a greedy
feeding or a drain harder. Mortals who crave the Kiss, ghouls and the feeder's own thralls don't
mind and get no roll.

| Result | What happens |
|---|---|
| Success | It sleeps through and remembers nothing |
| Failure | It wakes, but the Kiss holds it until the feeding ends. It remembers, as if fed on awake, and an outsider is a witness. Dominate 3's forgetting still works |
| Botch | It wakes screaming. The feeding stops, it witnessed the bite, and everyone asleep nearby wakes too |

Anyone awake who sees the feeding is still a witness. [Tavern](Tavern.md#guests-as-vessels)
guests asleep in rented beds are the usual sleepers.

## Blood vials

- **Drawing blood** is a bill at a medical bed. The donor loses some blood, the colony gets a
  vial.
- **Grades.** A vial remembers its donor. Good looks, a sanguine temper, Tough and good mood raise
  the grade; ugliness, gloom, drug interest, bad health or bad mood lower it. Fine blood lifts the
  drinker's mood a little and thin blood dampens it. The points are the same.
- **What it carries.** A vial keeps its donor's drug high and disease. See below.
- **Blood wine.** A brewery bill turns five fine vials into five bottles. Wine keeps for 30 days
  and lifts the mood more. The AI drinks vials only, so give wine by order.
- **Kindred prisoners** are fed vials by wardens when the colony has them.
- **Patients.** A hungry vampire in bed, a colonist or a guest, is brought a blood vial or a hemogen pack by a
  doctor. A prisoner is too, unless it's set to be executed, released or questioned. Kindred vitae is never
  brought, since it bonds.
- **Offer your wrist.** A colonist who craves the Kiss or is devoted can right-click a vampire in bed and let it
  drink. A starving vampire drinks too deep, as it would anywhere.
- **Visitors.** Traders, visitors and caravans arrive with at least three quarters of their blood. A vampire
  that isn't the colony's, and isn't hostile, heals only when out of a fight and never below the hunger line, so
  it doesn't spend itself into a frenzy among its own people.

### Vials of vampire blood

A vial of Kindred vitae remembers whose blood it is. Its label names the donor, and its inspect line gives the
donor's clan, generation and the Discipline it lends. Vials from old saves and the black market are unknown.
They give the bare dose and never bond or teach.

- **Stacking.** Vials stack only with vials from the same donor in the same state (the same drug high and
  disease). Unknown vials stack with unknown ones.
- **Drinking one.** A ghoul that drinks a known vial counts it as a drink from that donor, as if fed from the
  vein: a step toward the bond, and the donor's Disciplines become learnable. If the donor is dead or no longer
  a vampire, only the lent Discipline is learned and no bond forms. An unknown vial only holds off withdrawal.
- **Bottling your own.** A vampire can bottle a point of its own blood. Right-click itself and pick **Bottle a
  point of your own vitae**. It costs one blood point and won't take the vampire down to the hungry line. The
  vial lands at its feet, naming it as donor. A downed vampire can still be bled for a vial, as before.
- **Price.** A known donor's vial costs more the lower the donor's generation: the blood market's price times
  one plus (13 minus the generation) divided by three. That's one and a third times for a 12th-generation
  donor, twice for a 10th and four times for a 4th. The 13th and later sell at the market price. Unknown vials
  keep today's price.
- **Hunters.** One Society of Leopold raider in five arrives dosed, and so does one hunter in five among
  Imbued's cells, when Imbued is loaded. Each carries an unknown vial in its pack. The dose lasts three days,
  gives Potence and a point of vitae, and never bonds the hunter to anyone.

## Biotech: hemogen

A sanguophage can be Embraced, and so can anyone else with the hemogenic gene. The vampire keeps its
genes and its hemogen powers, but it has one blood pool: the vitae. The hemogen bar is gone.

- **Costs.** 20 hemogen is a blood point, and every power costs at least one. Coagulate, Piercing
  spine and Longjump cost 1 point. Resurrect, which vanilla gives to no gene but a mod might, costs 5. Like a Discipline, a cost above the generation's
  per-turn limit is paid over a few turns.
- **Stronger in Kindred hands.** Piercing spine hits 12% harder for each dot of Potence, Longjump
  reaches a fifth further for each dot of Celerity, and Coagulate tends better with Medicine.
- **One button.** The hemogen powers share a single Hemogen tile on the bar, like a Discipline's.
- **Feeding.** Bloodfeed is gone from the bar. A vampire feeds through the Kindred menu, under
  the usual rules.
- **No drain.** Hemogenic and hemogen drain lose nothing; the nightly upkeep is the only cost.
- **Deathrest.** No need and no coma. A vampire assigned a deathrest casket sleeps the day in it,
  and at dusk every building that ran most of the day gives its bonus, as after a deathrest. The
  machines burn their hemogen packs every day. A hemopump adds a point to the pool and a hemogen
  amplifier adds a quarter to every feeding.
- **Trading blood.** A vampire drinks hemogen packs as thin vials. A hemogenic mortal drinks blood
  vials for 20 hemogen each, the same as a pack. When hungry it takes vials before packs, since
  vials spoil. Turning off its hemogen packs turns off vials too.
- **Ghouls** keep hemogen and borrowed vitae apart.

## The vessel pen

"Keep as vessel" is a prisoner interaction mode. Wardens bring food and nothing else: no
recruiting, no release. Hungry vampires pick from the pen by whoever has the least blood loss, so
the pen rotates by itself. Prisoners kept this way get a "kept as cattle" thought unless they've
come to like the Kindred. A long-held vessel can come round and be recruited later.

## What the blood carries

- **Drugs.** If the vessel is high, the vampire gets a share of the same high. It's the only way
  Kindred feel drugs. They never get tolerance or addiction from it.
- **Disease.** A sick vessel leaves the vampire carrying "tainted blood" for a few days. It shows
  in the health tab and has no symptoms, but each mortal fed on in that time may catch the
  disease.

### Resonance

Fresh blood keeps the vessel's feeling for half a day, and that strengthens a Discipline. A new
feeling replaces the old one. A middling mood gives nothing, and vials carry none.

| The vessel | Resonance | What it gives |
|---|---|---|
| Hurt in the last hour, or in an aggressive break | Choleric | Celerity and Potence a dot higher |
| Mood under 30% | Melancholic | Fortitude a dot higher |
| Asleep | Phlegmatic | A die more on Auspex and Dominate |
| Mood over 70% | Sanguine | A die more on Presence and blood sorcery |
| An animal | Animal | Animalism a dot higher and a die more on its powers |

The extra dot strengthens the Discipline's lasting effect, but never gives a power the vampire
doesn't have.

## How mortals feel about it

Your mortal colonists know what their neighbours are. Each one has a **regard** for Kindred:

| Regard | Mood near Kindred | What it means |
|---|---|---|
| Devoted | Good | Volunteers as a vessel, may ask to be ghouled or Embraced |
| Fascinated | Slightly good | Counts as a willing vessel |
| Uneasy | Slightly bad | The usual start |
| Fearful | Bad | Worse opinion of Kindred |
| Hateful | Very bad | Won't be fed on awake, and may try to kill a vampire |

Regard goes up with the Kiss, being saved by a vampire and long quiet stretches. It goes down
with unwilling feeding, a friend killed by a vampire, or seeing a frenzy. Traits push the
starting roll: psychopaths lean fascinated, kind pawns lean fearful.

A hateful mortal's mental break can turn into **"slay the monster"**: it goes after a vampire,
ideally one asleep by day, with fire or a stake. A warning thought shows well before this, so you
have time to exile, imprison, bond or win them over. A blood bond or ghouling sets regard to
devoted and keeps it there.

### Craving the Kiss

A mortal fed on often may come to crave it and become a **blood doll**. While fed regularly they
get a small mood bonus and offer themselves first. Without the Kiss they go into withdrawal for a
while, and the craving fades after about a quadrum. A doll wants feeding more often than is safe,
so set a blood-loss limit.

## Biting in combat

Every vampire has fangs as a melee attack. A bite on a standing enemy is unlikely; on a downed,
staked or held one it's the first choice. Each bite that lands drinks a point, up to three per
target per fight. Bites do aggravated damage to other Kindred. Frenzied vampires bite first.

Each point drunk this way makes the vampire **blooded** for a minute: +5 melee hit and blows 5% faster for each point,
stacking up to the vampire's blood per turn (one for most, more for low generations). Riding the Wave doubles both the
stacks and the cap.

## Hooked on Kindred vitae

Drinking another vampire's blood is a rush. Each time, the drinker rolls Self-Control. A failed
roll moves it toward needing more: a craving, then a habit, then a break where it goes looking
for Kindred blood. It fades with time away from it.

## On the road

- A caravan with any mortal or ghoul in it travels by day as usual. The Kindred ride covered.
- An all-Kindred caravan travels by night and rests through the day.
- A Gangrel in a caravan feeds its Kindred from game, so they need no blood that day.

### Hunting trips

A caravan with a Kindred can pick **Hunt** at any settlement that isn't hostile, once a night. A
known court's town has no Hunt button: its herd belongs to the court's Kindred.
Choose **careful** (less blood, low risk) or **greedy** (fills the pool, real risk). The roll uses
Wits and Streetwise, plus the vampire's best of Obfuscate, Presence, Dominate and Animalism.

| Result | What happens |
|---|---|
| Good | Fed, nobody the wiser |
| Poor | Fed a little |
| Failed | One of: a witness, a dead vessel (a sin), or lost goodwill |
| Botched | Two of those, and a hunter comes looking later |

Hunting the same settlement again in a season gets harder. Hunting in the city of a court you
haven't met yet is poaching. On empty land a caravan can hunt animals safely for a little blood.

Now and then a hunt ends in a letter with a choice instead: a local vampire who claims the herd, a
hunter who noticed, a mortal who wants to come along, a stranger with news. See
[Experience](Experience.md#hunting-trips).

[← Kindred contents](README.md) · [The Rim by Night](../README.md)

---

<img src="img/dark-pack-logo.png" width="160" alt="Dark Pack logo">

This is not official World of Darkness material. Portions of the materials are the copyrights
and trademarks of Paradox Interactive AB, and are used with permission. All rights reserved. For
more information please visit worldofdarkness.com.
