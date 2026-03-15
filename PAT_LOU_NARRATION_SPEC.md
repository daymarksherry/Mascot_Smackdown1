# Mascot Smackdown: Pat & Lou Narration Spec
## Full content for narrator.ts replacement
## All 11 NESCAC schools — Pat/Lou dialogue format

---

## IMPLEMENTATION NOTES FOR CLAUDE CODE

Replace the existing narrator.ts beat pools with this content.
Every beat is a Pat/Lou dialogue exchange.
The engine selects from pools randomly — minimum 3 variants per beat.
School-specific content only fires when that school is in the matchup.
The `pick()` function already exists — use it on these pools.

Format for each beat:
```typescript
const BEAT_POOL = [
  `PAT: ...\nLOU: ...`,
  `PAT: ...\nLOU: ...`,
  // etc
]
```

Never drop raw data field values into output.
Never use third-person omniscient narration.
Everything goes through Pat and Lou.

---

## SHARED OPENING SEQUENCES

### NESCAC Banter (rotate, fire once per matchup before school intros)
```
POOL: NESCAC_BANTER
[
  "PAT: You know Lou, I think the NESCAC is one of the most underrated conferences in the country.\nLOU: Nobody outside New England knows it exists, Pat.\nPAT: Which is their loss.\nLOU: Which is absolutely their loss.",

  "LOU: Pat, can I say something?\nPAT: Go ahead.\nLOU: The NESCAC does not get enough coverage. We are genuinely doing important work here.\nPAT: I think that's right.\nLOU: I don't think anyone has told these schools that.\nPAT: I don't think anyone has told these schools that either.",

  "PAT: Lou, how many times have you covered the NESCAC?\nLOU: Enough times that I know how to pronounce all of them, Pat. Which puts me ahead of most of the country.\nPAT: That's a low bar.\nLOU: It is a low bar. And yet.",

  "LOU: You know what I respect about this conference, Pat?\nPAT: Tell me.\nLOU: These schools don't need you to know who they are. They're fine either way.\nPAT: That's either confidence or resignation.\nLOU: In New England, Pat, those are the same thing."
]
```

### Weather Openers (select based on weather roll)
```
POOL: WEATHER_OPENER — keyed by weather_id

crisp_cold:
  "LOU: It is cold here in [location] today, Pat. Properly cold. The kind of cold that clarifies things.\nPAT: Good day for this matchup.\nLOU: Every day is a good day for this matchup. But yes."

  "PAT: Cold out here in [location] today, Lou.\nLOU: It is. [Animal A] is going to find this more comfortable than [Animal B] and I think that matters."

  "LOU: Pat, it is cold here in [location] in a way that the NESCAC just — accepts. Nobody mentions it. It's just the conditions.\nPAT: These people are built for it.\nLOU: Some of these animals more than others."

sunny:
  "LOU: It is bright and clear here in [location] today, Pat. No excuses for either side.\nPAT: Clean conditions.\nLOU: Clean conditions. We'll see what they do with it."

  "PAT: Beautiful day here in [location].\nLOU: It is. Though I'll say — for one of these animals, the visibility is going to be more of a liability than an asset.\nPAT: We'll get to that.\nLOU: We will get to that."

windy:
  "LOU: The wind is doing something aggressive here in [location] today, Pat, and I think it is going to be a factor.\nPAT: How much of a factor?\nLOU: Depends entirely on how much surface area you're working with."

  "PAT: Windy out here, Lou.\nLOU: Actively windy, Pat. The kind of wind that has opinions about small things."

gray_threatening:
  "LOU: It is a gray afternoon here in [location], Pat. The kind of day this conference was built for.\nPAT: Feels right.\nLOU: It does feel right. The NESCAC does not require sunshine."

  "PAT: Overcast here in [location] today.\nLOU: The sky has not decided anything yet, Pat. Neither has anyone else. Let's see how this goes."

rainy:
  "LOU: It is raining here in [location], Pat. Steadily. The kind of rain that doesn't apologize.\nPAT: Footing is going to be an issue.\nLOU: Footing is going to be an issue for one of these animals significantly more than the other."

  "PAT: Wet conditions today, Lou.\nLOU: Wet conditions. The field is soft. Some of these animals were built for this. Some of them really weren't."

thunder:
  "LOU: Pat, there is weather happening here in [location] and I mean that in the serious sense of the word.\nPAT: Thunder?\nLOU: Thunder. And I'll say — one of the animals on this field today is going to find that energizing in a way that I can't fully explain."

  "PAT: Quite a storm rolling in here, Lou.\nLOU: It is. And I think it changes the complexion of this matchup in ways that are going to become apparent shortly."

humid:
  "LOU: It is humid here in [location] today, Pat, and that is going to sit differently on these two animals.\nPAT: How differently?\nLOU: We're about to find out."

  "PAT: Warm and humid out here today.\nLOU: Very. One of these animals was built for exactly this. One of them was absolutely not."
```

---

## SCHOOL-SPECIFIC POOLS

---

### POLAR BEAR — Bowdoin College

**PREGAME SCOUTING (Lou intro, fires in opening)**
```
[
  "LOU: I spent some time with the Bowdoin coaching staff before the game, Pat, and they told me the Polar Bear has been doing cold water training since August.\nPAT: Cold water training.\nLOU: Pat, it's a polar bear. That's just Tuesday for this animal. But they seemed to think it mattered.",

  "LOU: You know what I was told about the Polar Bear before this game, Pat?\nPAT: What's that?\nLOU: Nothing. Nobody said anything. Nobody made a fuss. That's very Bowdoin.\nPAT: The strong silent type.\nLOU: The strong silent type. From Maine.",

  "LOU: Pat, I want to say something about the Polar Bear before we get going.\nPAT: Go ahead.\nLOU: There are approximately twenty-six thousand polar bears left on earth.\nPAT: Lou —\nLOU: I'm just setting the scene, Pat. This animal carries that. Every single day. And then it shows up here and does this."
]
```

**OPENING PHYSICAL (how the Polar Bear enters)**
```
[
  "PAT: And here comes the Bowdoin Polar Bear —\nLOU: Pat, there is a particular quality to this animal's movement. It's not fast. It's not showy. It just — reduces the distance. Like the space between it and whatever it's looking at is a problem that needs solving, and it intends to solve it by continuing to move.\nPAT: No wasted motion.\nLOU: None whatsoever.",

  "PAT: The Polar Bear is on the field —\nLOU: Look at that, Pat. No ceremony. No entrance music in its head. It just walks out and finds the problem and moves toward it.\nPAT: Very direct.\nLOU: That's Maine, Pat. That's just Maine.",

  "PAT: Bowdoin's Polar Bear taking the field now —\nLOU: You know what I notice, Pat? It hasn't looked at the crowd once. It hasn't looked at the other animal. It's just — identified the general direction of the situation and started moving.\nPAT: Locked in.\nLOU: Locked in is one word for it."
]
```

**PHYSICAL ACTION (Polar Bear hitting/absorbing)**
```
[
  "PAT: And that connects — that's a real hit —\nLOU: The Polar Bear takes it the way the Arctic takes weather, Pat. Completely. Without complaint. Without any apparent change of plans.\nPAT: Just absorbs it.\nLOU: Absorbs it. Keeps moving. I've seen this animal get hit before and I have never once seen it look surprised.",

  "PAT: The Polar Bear swipes —\nLOU: Look at that arc, Pat. That is economical. There is no showmanship in that.\nPAT: Not performing.\nLOU: The Polar Bear is not performing. It is working. Those are different things.",

  "PAT: Big collision there —\nLOU: The Polar Bear leans its full mass into that exchange, Pat. There is a lot of mass. This turns out to matter.\nPAT: You can't argue with the physics.\nLOU: You cannot argue with the physics."
]
```

**OVERTHINK SPIRAL (Polar Bear down, pausing)**
```
[
  "PAT: And the Polar Bear goes down — Lou, something's happening here —\nLOU: Yeah. I've seen this before with this animal, Pat. The trainer told me before the game — when the Polar Bear gets this look, they just let it work through it.\nPAT: What's it working through?\nLOU: Pat, there are twenty-six thousand polar bears left on earth. The ice is retreating at thirteen percent per decade. I don't know exactly what is going through that animal's mind right now, but I have a feeling it is not entirely about this fight.\nPAT: That's a lot to carry into a matchup.\nLOU: It is. And every time I've seen it go to that place, it comes back out.\nPAT: You think it comes back out today?\nLOU: I think it does the arithmetic. And then it gets up.\n[Beat.]\nPAT: It's getting up.\nLOU: There it is.",

  "PAT: The Polar Bear has stopped, Lou. It's just — still.\nLOU: I know. The coach told me about this. He said sometimes in training they'll be running a drill and the Polar Bear will just — stop. And stand there. And you can't rush it.\nPAT: What's it thinking about?\nLOU: The coach said once he asked. The Polar Bear told him — and this is a quote, Pat — 'I'm doing the math.'\nPAT: The math.\nLOU: The math. I don't know what math. But it finishes. And then it moves.\nPAT: It's moving.\nLOU: There we go.",

  "PAT: Lou, that is an unusual pause for this animal —\nLOU: It is. You know what I noticed in warmups, Pat? The Polar Bear had something written on its water bottle. I couldn't make it all out. But I could see the words 'ice shelf' and a percentage.\nPAT: On its water bottle.\nLOU: On its water bottle. This animal is doing climate math before a fight, Pat. And somehow that makes it more dangerous, not less.\nPAT: Because it knows what's at stake.\nLOU: Because it always knows what's at stake."
]
```

**WIN**
```
[
  "PAT: Bowdoin wins tonight —\nLOU: You know how it wins up here, Pat?\nPAT: Tell me.\nLOU: Quietly. Nobody makes a fuss. You just keep doing the work until the other thing stops. And then you go home.\nPAT: That's very Maine.\nLOU: That's very Maine.",

  "PAT: And that is a Bowdoin victory —\nLOU: I'll say this about the Polar Bear, Pat. I have covered a lot of sports. I have never once seen this animal celebrate.\nPAT: Not a celebration guy.\nLOU: Not even a little. It wins and then it looks around for the next thing to do. Tonight there isn't a next thing. It doesn't quite know what to do with that.\nPAT: Humble.\nLOU: Genuinely humble. Which in this conference, Pat, is rarer than you'd think.",

  "PAT: Bowdoin takes it —\nLOU: Pat, Bowdoin's endowment is two point nine two billion dollars. This animal goes to a school with two point nine two billion dollars. And it wins like it's got nothing. Like it's got absolutely nothing and it worked for every inch of it.\nPAT: That's the thing about Bowdoin.\nLOU: That is the thing about Bowdoin."
]
```

**LOSS**
```
[
  "PAT: Bowdoin comes up short tonight —\nLOU: Pat, I'll tell you. There is a dignity to the way that animal loses that is either admirable or heartbreaking depending on how much you know about polar bear population trends.\nPAT: Lou —\nLOU: I mean it. Twenty-six thousand polar bears, Pat. And this one goes to a school with a two-point-nine-two billion dollar endowment. And somehow tonight, neither of those facts was available when it actually needed them.\nPAT: The Polar Bear is down.\nLOU: The Polar Bear is down. The number doesn't help. But it doesn't leave either.",

  "PAT: And that's the ballgame — Bowdoin loses tonight —\nLOU: You know what the Polar Bear does now, Pat?\nPAT: What's that?\nLOU: Goes back to Maine. The ocean is still there. The research islands are still there. Nobody makes a speech about it.\nPAT: Just back to work.\nLOU: Just back to work. That's the only way they know how to do it up there."
]
```

---

### MAMMOTH — Amherst College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, I have to be upfront about something before we get started.\nPAT: Go ahead.\nLOU: The Amherst Mammoth is, to be precise, extinct.\nPAT: Lou —\nLOU: I'm not editorializing. That is a factual condition. And yet here we are. I have stopped asking questions about it.",

  "LOU: I tried to interview the Mammoth before the game, Pat.\nPAT: How did that go?\nLOU: It walked out of whatever it came from, looked at me, looked at the field, and walked toward the field.\nPAT: Did it acknowledge you?\nLOU: It did not acknowledge me, Pat. I don't think it acknowledges the present era in any meaningful way.",

  "LOU: You know what I find remarkable about the Mammoth, Pat?\nPAT: What's that?\nLOU: It is ten thousand years late. Give or take. It missed the memo on its own disappearance. And it is completely unbothered by this.\nPAT: That's either confidence or ignorance.\nLOU: In this case, Pat, I believe it is simply the Mammoth."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Amherst Mammoth taking the field —\nLOU: Pat, I want you to watch this entrance carefully. This is an animal walking out of a world that no longer exists into a world that wasn't expecting it.\nPAT: And it doesn't appear to notice the discrepancy.\nLOU: It does not appear to notice the discrepancy. I find this extraordinary every single time.",

  "PAT: There's the Mammoth —\nLOU: Ten thousand years late, Pat. Give or take. And completely unbothered about it.\nPAT: Just — here.\nLOU: Just here. Somehow here. I have learned to accept this.",

  "PAT: Amherst is on the field —\nLOU: You know what strikes me every time I see the Mammoth, Pat? It walks out of whatever temporal situation it's in and just — surveys the field. Like it's checking whether anything has changed since the Pleistocene.\nPAT: Has anything changed?\nLOU: Apparently not enough to matter."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Mammoth moves —\nLOU: Those tusks sweep low, Pat. That is a gesture that was perfected in the Pleistocene and has not been updated since. Because it worked then. And it works now.\nPAT: Timeless technique.\nLOU: Genuinely timeless.",

  "PAT: And the Mammoth plants —\nLOU: Pat, the ground around that animal just made a small adjustment.\nPAT: The ground.\nLOU: The ground. I'm not being poetic. That is what happened. This is not a metaphor. This is physics.",

  "PAT: Big hit from the Mammoth —\nLOU: The Mammoth moves at a speed that was appropriate for its era, Pat. Which is not fast by modern standards. But the mass behind it is not a modern problem either. In a digital world, Pat, this is a very analog situation.\nPAT: Old school.\nLOU: Old school doesn't begin to cover it."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Mammoth is down, Lou — and it's gone still —\nLOU: I know that look, Pat. The coaching staff told me — when the Mammoth goes still like that, it's consulting something.\nPAT: Consulting what?\nLOU: Something ancient, Pat. Something internal. I asked once what it was thinking about. I was told — and I'm quoting here — 'things that are lost.'\nPAT: That's — heavy.\nLOU: It is heavy. But watch. It always comes back from it.\nPAT: The Mammoth is rising.\nLOU: A caveman somewhere in the Amherst alumni section just felt something stir. I guarantee it.",

  "PAT: And the Mammoth goes down — Lou, what's happening —\nLOU: It's been in worse, Pat.\nPAT: How do you know?\nLOU: Pat, it's been extinct. This is an improvement over extinct.\nPAT: Fair point.\nLOU: The Mammoth has been in a tar pit, Pat. Metaphorically. Literally. And it got out.\nPAT: It's getting up.\nLOU: Of course it's getting up. It always gets up.",

  "PAT: The Mammoth is on the ground, Lou, and there's something happening with its expression —\nLOU: The coaching staff told me about this, Pat. They said sometimes in practice the Mammoth goes somewhere. Somewhere old. They can't follow it there.\nPAT: Where does it go?\nLOU: Somewhere with different weather, Pat. Somewhere the ice is still there. It comes back, though. It always comes back.\nPAT: There it is.\nLOU: The Mammoth wins by being the last thing still standing in a world that wasn't built for it. This is not new."
]
```

**WIN**
```
[
  "PAT: Amherst wins tonight —\nLOU: The Mammoth wins by being the last thing still standing in a world that wasn't built for it, Pat. This is not new.\nPAT: It's done this before.\nLOU: Ten thousand years of evidence suggests yes.",

  "PAT: And that's it for Amherst —\nLOU: Watch this, Pat. The Mammoth is going to turn around and walk back into whatever temporal anomaly it came from.\nPAT: Unhurried.\nLOU: Unbothered. Extinct. Amherst wins.\nPAT: I never get tired of watching that exit.\nLOU: Nobody does.",

  "PAT: Amherst takes it tonight —\nLOU: The Mammoth surveys the field, Pat. With the serenity of something that has already outlasted an entire geological epoch and found the experience manageable.\nPAT: Manageable.\nLOU: That's the word it used in the post-game interview, Pat. 'Manageable.' I checked."
]
```

**LOSS**
```
[
  "PAT: And Amherst falls tonight —\nLOU: The Mammoth loses, Pat. It accepts this with the equanimity of something that has already died once and found the experience instructive.\nPAT: It has perspective.\nLOU: Extraordinary perspective.",

  "PAT: That's a loss for Amherst —\nLOU: The Ice Age ended too, Pat.\nPAT: Lou —\nLOU: I mean it as a compliment. These things happen. The Mammoth is, in some sense, used to it.\nPAT: That's either inspiring or devastating.\nLOU: In New England those are also the same thing."
]
```

---

### PURPLE COW — Williams College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, I want to address something before we start.\nPAT: Please.\nLOU: The Williams Purple Cow is purple.\nPAT: Lou —\nLOU: I know. But I think it needs to be said. It is purple. There is no explanation for the purple. I have been covering this animal for three years and no one has ever requested an explanation for the purple.",

  "LOU: You know what I asked the Williams coaching staff before the game, Pat?\nPAT: What did you ask?\nLOU: I asked if the Purple Cow had a game plan. A strategy.\nPAT: What did they say?\nLOU: They looked at me for a long time. And then one of them said, 'It's a cow, Lou.' And I think that's the answer.",

  "LOU: The Purple Cow, Pat. Williams College. Someone chose this animal to represent their institution and I have always found that remarkable.\nPAT: It's distinctive.\nLOU: It is purple, Pat. It has always been purple. No explanation has ever been requested and none has ever been offered. I find that either very confident or very something else."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Purple Cow takes the field —\nLOU: And the field doesn't quite know what to do with it, Pat. This is always the case. The Purple Cow has never noticed.\nPAT: Just arrives.\nLOU: Arrives at its own pace. Which is a cow's pace. Which is to say not fast. But the momentum behind it is harder to stop than it looks. There is a lot of cow, and all of it is moving with total conviction.",

  "PAT: There's Williams —\nLOU: It is purple, Pat.\nPAT: It is purple.\nLOU: I'm going to keep saying it because I think it's important context.",

  "PAT: The Purple Cow entering the field —\nLOU: You know what I notice, Pat? It looked at the grass when it came out.\nPAT: At the grass?\nLOU: Briefly considered it. Decided against it. Kept moving. The Purple Cow, Pat, prefers purple grass. Regular grass is beneath its consideration.\nPAT: That's either picky or principled.\nLOU: With Williams it's hard to tell."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Purple Cow drives forward —\nLOU: The skull is broad and low, Pat, and it has no interest in finesse. This is a cow. Finesse was never the plan.\nPAT: Just leans into it.\nLOU: Plants all four hooves and leans. The lean is extremely slow, Pat. And extremely final.",

  "PAT: Oh — purple milk — Lou —\nLOU: I — yes. That happened, Pat.\nPAT: I've never seen that before.\nLOU: I don't think anyone has. The Cow seems mildly surprised as well.\nPAT: Nobody was prepared for this.\nLOU: Nobody was prepared for this.",

  "PAT: The Purple Cow headbutts —\nLOU: With a commitment, Pat, that can only come from an animal that has genuinely never questioned whether headbutting is a good idea.\nPAT: No second thoughts.\nLOU: Zero second thoughts. This cow has never had a second thought in its life and tonight is not the night it starts."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Purple Cow is down, Lou —\nLOU: It's considering something, Pat.\nPAT: What's it considering?\nLOU: I don't know. I'm not sure it knows. The Williams coaching staff told me once — they said the Cow doesn't have a backup plan. It has the one plan. And sometimes the one plan hits a wall, and then there's a pause while the Cow determines that the one plan is still the plan.\nPAT: And then?\nLOU: And then it does the one plan again.\nPAT: The Cow is up.\nLOU: The one plan.",

  "PAT: And Williams goes down here —\nLOU: Pat, that is something purple and improbable pooling around the Cow right now.\nPAT: Is it — is the Cow okay?\nLOU: The Cow is fine, Pat. The purple is fine. The Cow has never been not fine. It's getting up.\nPAT: Just like that.\nLOU: The thing about the Purple Cow is it doesn't have a backup plan. It doesn't need one. It has always just done the one thing. And the one thing, eventually, works.",

  "PAT: Williams is on the ground here —\nLOU: I want to note something, Pat. The Cow is not panicking.\nPAT: It's not.\nLOU: The endowment is three point six six billion dollars, Pat. Somebody on the Williams board is watching this. The endowment is not panicking either.\nPAT: The endowment is staying calm.\nLOU: The endowment is always calm, Pat. And somehow the Cow knows this. And it gets up."
]
```

**WIN**
```
[
  "PAT: Williams wins tonight —\nLOU: The Purple Cow prevails by a margin so slim it will be debated in the Paresky Center for exactly one news cycle, Pat.\nPAT: Neither coach is satisfied.\nLOU: Neither coach is satisfied. The Purple Cow has already moved on.\nPAT: Somewhere —\nLOU: Somewhere, Pat, someone who chose Williams over Princeton feels briefly, completely vindicated. The feeling will dissipate when nobody on the group text seems to care. But for this moment — it's there.",

  "PAT: Williams takes it —\nLOU: It is purple, Pat. It has always been purple. Tonight, that was enough.\nPAT: Williams colors are purple and gold, Lou.\nLOU: They are. You know what the Cow would love right now, Pat?\nPAT: What's that?\nLOU: A gold ribbon. Just to feel complete.\nPAT: I think that's right.\nLOU: I think that's exactly right.",

  "PAT: Bowdoin — I mean Williams — Williams wins —\nLOU: The endowment, Pat. The three point six six billion dollar endowment absorbs the result with complete serenity.\nPAT: It knew all along.\nLOU: It always knows, Pat. We just watch."
]
```

**LOSS**
```
[
  "PAT: Williams falls tonight —\nLOU: The endowment absorbs it, Pat.\nPAT: Just — absorbs it.\nLOU: Like it absorbs everything. The Purple Cow is already thinking about Winter Study.\nPAT: Moves fast.\nLOU: It always moves on, Pat. That's the thing about Williams. The endowment is fine. The Cow is fine. Everyone will be fine.",

  "PAT: That's a loss for Williams —\nLOU: Somewhere, Pat, someone who chose Williams over Princeton is having a harder evening than they expected.\nPAT: The group text is quiet.\nLOU: The group text is very quiet. Nobody knows what to say.\nPAT: The Purple Cow has no comment.\nLOU: The Purple Cow is purple, Pat. It has always been purple. It does not understand why that was not enough tonight."
]
```

---

### PANTHER — Middlebury College

**PREGAME SCOUTING**
```
[
  "LOU: I tried to get a pregame interview with the Middlebury Panther, Pat.\nPAT: How did that go?\nLOU: It went in six languages, Pat. I had a translator for two of them. I had to get an interpreter for the others. The Panther was visibly annoyed that I needed an interpreter.\nPAT: Annoyed at you?\nLOU: Annoyed at the situation, Pat. I think in its mind the inability to follow along was my failure, not a language barrier.",

  "LOU: The coaching staff told me something interesting about the Panther before the game, Pat.\nPAT: What's that?\nLOU: They said in training, whenever it gets hard, whenever the Panther is really under pressure — it retreats into the frameworks.\nPAT: The frameworks?\nLOU: They said — and I'm quoting — 'I can't get a straight answer out of that animal without a twenty-minute detour through Foucault.'\nPAT: Through Foucault.\nLOU: Through Foucault. Every time, Pat.",

  "LOU: The Panther arrives, Pat, with the quiet confidence of a school that has never once questioned its own relevance.\nPAT: You can feel that from here.\nLOU: You absolutely can. I've been around a lot of confident animals in my career. This is a different register. This is not performing confidence. It simply has no framework for doubt."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: There's the Middlebury Panther —\nLOU: It came out of the shadow at the field's edge, Pat. The Panther prefers shadow. Operates in shadow. Is frankly most comfortable in shadow.\nPAT: And now it's in the middle of the field.\nLOU: And the shadow is just a memory. It moved so fast the shadow didn't make it.",

  "PAT: The Panther is on the field —\nLOU: Watch this, Pat. Watch the way it moves.\nPAT: It's already —\nLOU: It's already moving. It was moving before you finished noticing it. The Panther's default setting is fast, Pat. Not fast as an effort. Fast as a condition.",

  "PAT: Middlebury taking the field —\nLOU: The Panther is sleek, Pat.\nPAT: It is.\nLOU: The Panther knows it is sleek.\nPAT: Is that —\nLOU: Those are not separate facts, Pat. We should acknowledge both."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Panther moves —\nLOU: Feints left, Pat, goes right, and it's already behind the problem before the problem has resolved the feint.\nPAT: How does it do that?\nLOU: Speed is not an effort for this animal, Pat. It is a default setting.",

  "PAT: What a move —\nLOU: The Panther pounces and the arc of it is — Pat, there's no other word — beautiful.\nPAT: It is.\nLOU: The Panther is aware of this. You can tell.\nPAT: You think it knows how that looked?\nLOU: I think the Panther has always known exactly how it looks, Pat.",

  "PAT: The Panther rakes once —\nLOU: Withdraws. Assesses. This is a thinking fighter, Pat. And the thinking is fast.\nPAT: It's already planning the next move.\nLOU: It planned the next three moves before it made this one."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Panther is down, Lou — and something's shifted —\nLOU: Yeah. The coaching staff warned me about this, Pat. They said when the Panther gets into real trouble, it goes to the frameworks.\nPAT: The frameworks.\nLOU: Foucault, Pat. Every time. The coach told me — 'We can see it happening. There's a look. And then for about thirty seconds nothing happens because the Panther is working out whether power operates through systems or individuals and how that applies to getting hit.'\nPAT: Does it apply?\nLOU: It does not apply, Pat. That's the whole issue. And then the Panther figures that out and gets up.\nPAT: There's the recalibration.\nLOU: The Panther has four languages to think in. It just tried all of them.",

  "PAT: Middlebury is on the ground here —\nLOU: I know that look, Pat. That is the Foucault look.\nPAT: The Foucault look.\nLOU: Something shifts in the expression — not doubt exactly, more like a recalculation. The coach told me — 'Le pouvoir s'exerce, il ne se possède pas.' Power is exercised, not possessed. That's on the Panther's water bottle, Pat.\nPAT: Power is exercised not possessed.\nLOU: In French. On the water bottle. I don't know if it's helping right now.\nPAT: The Panther is up.\nLOU: The Panther is always up, Pat. Eventually.",

  "PAT: And the Panther slows — Lou, I haven't seen this from this animal —\nLOU: Not much, but enough, Pat. And here's the thing — the Panther knows someone noticed. It can tell.\nPAT: How can it tell?\nLOU: The Panther, Pat, always knows when it's being watched. And it resents it when the watching is for the wrong reasons.\nPAT: It prefers to be out of the limelight.\nLOU: It prefers to be exactly as visible as it chooses to be, Pat. Which right now is not this visible."
]
```

**WIN**
```
[
  "PAT: Middlebury wins tonight —\nLOU: With an efficiency, Pat, that suggests the outcome was never seriously in question.\nPAT: Which is exactly —\nLOU: Which is exactly how Middlebury prefers to win. The Panther wins and does not celebrate, Pat.\nPAT: Not a celebration animal.\nLOU: Celebration implies surprise. The Panther was not surprised.",

  "PAT: And that's Middlebury —\nLOU: I think I heard something, Pat.\nPAT: What did you hear?\nLOU: From the far sideline. Very low. The observers near the Panther are reporting — I believe that is a purr, Pat.\nPAT: A purr.\nLOU: Quiet satisfaction. The Panther doesn't need you to see it. It just — is satisfied.",

  "PAT: Middlebury takes it —\nLOU: The Panther is already checking something on its phone, Pat.\nPAT: What is it checking?\nLOU: The Snow Bowl opening dates, Pat. The Middlebury Snow Bowl. It's already moved on.\nPAT: Already on to the next thing.\nLOU: The Panther was on to the next thing before this one ended."
]
```

**LOSS**
```
[
  "PAT: Middlebury falls tonight —\nLOU: The communications team, Pat, is going to have a hard time with this one.\nPAT: How do you mean?\nLOU: I tried to watch their last post-loss statement, Pat. I had to put on subtitles. They issued it in four languages.\nPAT: Four languages.\nLOU: Four languages and a land acknowledgment. It was thorough. This one might require five.",

  "PAT: That's a loss for Middlebury —\nLOU: The coach, Pat. I feel for the coach.\nPAT: Why's that?\nLOU: Because in about forty minutes the coach is going to have to sit across from the Panther and explain what happened. And the Panther is going to respond in Foucault.\nPAT: Every time?\nLOU: Every single time, Pat."
]
```

---

### CARDINAL — Wesleyan University

**PREGAME SCOUTING**
```
[
  "LOU: The Wesleyan Cardinal, Pat. I want to address the color situation before we get started.\nPAT: Please.\nLOU: It is very red. Aggressively red. And Pat, red is an extraordinary choice for a creature that needs to not be seen. The Cardinal has made this choice in every direction, at all times, without any apparent concern for the tactical implications.\nPAT: It stands out.\nLOU: It cannot not stand out, Pat. It is physically incapable of blending in.",

  "LOU: Pat, I'll tell you what I know about the Cardinal going in.\nPAT: Go ahead.\nLOU: It darts in from the left side. Always the left. The coaching staff told me this. I asked if that was tactical.\nPAT: What did they say?\nLOU: They said, 'Yes and also that is its general orientation.'",

  "LOU: Before the game, Pat, I noticed something about the Cardinal during warmups.\nPAT: What did you notice?\nLOU: There was a cranberry scone in the press area. Pat, I watched that bird clock the location of that scone from forty yards away.\nPAT: It noticed the scone.\nLOU: It noticed the scone, Pat. And it has been aware of it ever since. I think we should monitor this."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Cardinal on the field —\nLOU: Fast and red, Pat.\nPAT: Very red.\nLOU: Immediately visible to everyone including the opponent. Which is the fundamental problem with being a cardinal in any context. You cannot sneak up on anyone. You are always the most visible thing in the vicinity.\nPAT: Tactical liability.\nLOU: Significant tactical liability. And yet.",

  "PAT: There's Wesleyan —\nLOU: It darts in from the left side, Pat. As advertised.\nPAT: Always the left.\nLOU: Always the left. The opponent knows this. Knowing it and doing anything about it are different things.",

  "PAT: The Cardinal entering the field — and I can hear it, Lou —\nLOU: Cardinals have a distinctive sound, Pat. That is a cheep. A small, high, sharp cheep. Not particularly intimidating.\nPAT: It's loud though.\nLOU: For something this small, Pat, the volume is remarkable. Several people in the stands appear to be reconsidering their seating."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Cardinal pecks —\nLOU: Fast, Pat. Precise. Pointed. The beak is the weapon and the beak is good. This would be more effective, Pat, if the Cardinal were not quite so visible while deploying it.\nPAT: It's very red while it's doing it.\nLOU: It is extremely red while it's doing it, Pat. There is no element of surprise.",

  "PAT: The Cardinal swoops —\nLOU: Genuine speed, Pat. Genuine altitude. Real aerial advantage. And then — a gust —\nPAT: Oh —\nLOU: And the trajectory becomes a negotiation, Pat. The Cardinal is adjusting mid-air.\nPAT: With some fury.\nLOU: With a fury that is disproportionate to the size of the bird producing it.",

  "PAT: The Cardinal darts in and out — the opponent is hitting air, Lou —\nLOU: This is the Cardinal's game, Pat. Move too fast to hit. Make the opponent exhaust itself on nothing. The Cardinal is very good at this.\nPAT: Invisible almost.\nLOU: Invisible would be easier if it weren't so red, Pat. But somehow it works anyway."
]
```

**OVERTHINK SPIRAL / BIRDSEED MOMENT**
```
[
  "PAT: And play has stopped — Lou, why has play stopped —\nLOU: Pat. The scone.\nPAT: The —\nLOU: The cranberry scone from the press area, Pat. Someone has thrown it onto the field. It is sitting directly between the Cardinal and the opponent.\nPAT: Is the Cardinal —\nLOU: The Cardinal has stopped, Pat. There is a pause. The opponent has no idea why play has stopped. The Cardinal is making a decision.\nPAT: What decision?\nLOU: Pat, the Cardinal makes a move. Gets the scone. Opponent is still standing there confused.\nPAT: Did that just work?\nLOU: It worked, Pat. I don't know how it worked. But it worked.",

  "PAT: The Cardinal is down, Lou — wet feathers —\nLOU: Rain is an aerodynamic problem, Pat.\nPAT: The Cardinal looks frustrated.\nLOU: The Cardinal, Pat, is ideologically opposed to acknowledging aerodynamic problems. This is a tension it has to live with.\nPAT: It's shaking itself off.\nLOU: Coming back in from a different angle, Pat. This bird is not done.",

  "PAT: The wind catches the Cardinal —\nLOU: And redirects it, Pat. Fifteen degrees off course.\nPAT: That's significant.\nLOU: The Cardinal adjusts mid-air with a fury that is disproportionate to the size of the bird producing it.\nPAT: Coming in from the new angle.\nLOU: The Cardinal adapts, Pat. That is what it does."
]
```

**WIN**
```
[
  "PAT: Wesleyan wins tonight —\nLOU: The Cardinal wins, Pat, by being impossible to catch and impossible to take seriously until it is too late.\nPAT: This is a recurring theme.\nLOU: Every time, Pat.",

  "PAT: And that's Wesleyan —\nLOU: Foss Hill is going to erupt, Pat.\nPAT: It is erupting.\nLOU: The Cardinal did not do this for the approval.\nPAT: But it's not displeased.\nLOU: It is not displeased, Pat. It has landed on the field and is emitting some very loud, very high-pitched cheeps. And I believe — yes — it's going in search of that scone.\nPAT: After all that.\nLOU: After all that.",

  "PAT: Wesleyan takes it —\nLOU: The Cardinal wins, Pat, and immediately has opinions about the officiating.\nPAT: Of course it does.\nLOU: This is the Cardinal's nature, Pat. It won. And it still has opinions about the officiating."
]
```

**LOSS**
```
[
  "PAT: Wesleyan falls tonight —\nLOU: The Cardinal loses, Pat, and immediately interrogates the concept of winning.\nPAT: Here we go.\nLOU: There's going to be a long, honest piece in the Argus about this, Pat. I can already tell. Several hundred words. Forty-seven responses.\nPAT: All passionate.\nLOU: All genuine, Pat. That's the thing about Wesleyan. The Cardinal is processing this in public, which is the only way it knows how to process anything.",

  "PAT: That's a loss for Wesleyan —\nLOU: The Cardinal lands, Pat. Very red. Very visible. And begins working through what just happened.\nPAT: Right there on the field.\nLOU: Right there on the field, Pat, in real time, in public. Wesleyan loses. The Cardinal begins composing its thoughts. Foss Hill will hear about this tonight."
]
```

---

### MULE — Colby College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, I want to tell you something about the Colby Mule before we get started.\nPAT: Go ahead.\nLOU: I tried to get a pregame interview.\nPAT: How did it go?\nLOU: The Mule found a spot on the field during warmups and stopped. I waited seventeen minutes, Pat. It did not move.\nPAT: Did it acknowledge you?\nLOU: Once. It looked at me. I took that as the interview.",

  "LOU: The Mule, Pat. Colby College. I'll tell you something the coaching staff told me.\nPAT: What's that?\nLOU: They said — and I'm quoting directly — 'You mess with a mule, you got to expect to get kicked.'\nPAT: That's their whole philosophy?\nLOU: That is their whole philosophy, Pat. And you know what? It's worked.",

  "LOU: Pat, here's what I know about the Colby Mule going in.\nPAT: Hit me.\nLOU: It does not have a plan.\nPAT: No plan.\nLOU: It has a stance, Pat. The stance is: here. Planted. Unmovable. For as long as necessary. And then at some point it kicks.\nPAT: That's the whole game.\nLOU: That is the entire game, Pat."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Colby Mule entering the field —\nLOU: And stopping, Pat.\nPAT: Already stopping.\nLOU: This is not hesitation. This is the Mule's entire tactical philosophy arriving at its opening position.\nPAT: It found a spot.\nLOU: It found a spot, Pat. The spot does not appear particularly strategic. The Mule has decided it is strategic. The Mule's decisions in this area are final.",

  "PAT: There's Colby —\nLOU: The Mule does not have a plan, Pat. It has a stance. The stance is: here. Planted. Unmovable. For as long as necessary.\nPAT: I've covered a lot of sports.\nLOU: And?\nPAT: I've never seen an animal come in with less strategy and more commitment.",

  "PAT: The Mule on the field — and Lou, I think it's already — is it digging in?\nLOU: It's digging in, Pat. Before anything has happened. It is pre-digging-in.\nPAT: I don't know what to do with that.\nLOU: Neither does the opponent, Pat. That's rather the point."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The opponent pushes — the Mule doesn't move —\nLOU: The Mule was bred specifically to not move, Pat. This is not stubbornness in the conventional sense. This is engineering.\nPAT: It absorbs it.\nLOU: Completely. Without complaint. The Mule does not move, Pat.",

  "PAT: And the Mule kicks —\nLOU: There it is, Pat.\nPAT: Where did that come from?\nLOU: Nowhere, Pat. That is the point of the kick. It comes from nowhere, high and wide, and the arc of it is final in the way that mule kicks are final. Not elegant. Not clever. Just conclusive.\nPAT: You mess with a mule.\nLOU: You mess with a mule, Pat.",

  "PAT: The Mule shoves back —\nLOU: There is no technique to that, Pat.\nPAT: None whatsoever.\nLOU: There does not need to be. There is a lot of mule. The Mule shoves back with its full bulk and that is a complete sentence."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Mule is down, Lou —\nLOU: The Mule gets up, Pat.\nPAT: It's — yeah, it's getting up.\nLOU: These are the same motion, Pat. Practically speaking. Separated only by a brief pause.\nPAT: What does it do with the pause?\nLOU: Nothing, Pat. The Mule reaches for Foucault — just kidding. The Mule reaches for its feet. This is faster.\nPAT: No spiraling.\nLOU: The Mule, Pat, does not spiral. This is its competitive advantage.",

  "PAT: Colby is on the ground —\nLOU: And getting up, Pat. Watch.\nPAT: Is it — did it briefly consider —\nLOU: I think for one moment, Pat, the Mule considered whether there was a philosophical dimension to this situation.\nPAT: And?\nLOU: And then it kicked and the philosophical dimension resolved itself.\nPAT: The kick solves most things.\nLOU: For the Mule, Pat, the kick solves most things.",

  "PAT: The Mule is down and — is it thinking, Lou?\nLOU: Briefly, Pat. The coach told me — sometimes the Mule goes down and there's a moment where you can see it wondering if there's a smarter approach.\nPAT: Is there a smarter approach?\nLOU: And then it kicks, Pat. Every time. The smarter approach is the kick.\nPAT: There's the kick.\nLOU: There's the kick."
]
```

**WIN**
```
[
  "PAT: Colby wins tonight —\nLOU: The Mule returns to its position, Pat.\nPAT: Right back to the spot.\nLOU: The field is emptying around it. The Mule remains planted, Pat. In case anyone wants to try again.\nPAT: Does anyone ever try again?\nLOU: Not usually, Pat. Not usually.",

  "PAT: And Colby takes it —\nLOU: The Mule wins by refusing the premise that it could lose, Pat. This is not courage. It is not strategy.\nPAT: What is it?\nLOU: The Mule simply did not consider the alternative.\nPAT: That's something.\nLOU: It really is, Pat.",

  "PAT: Colby prevails —\nLOU: The Mule is already at the gym, Pat.\nPAT: Already.\nLOU: The gym opens at five a.m. Someone was already there this morning before the Mule arrived, Pat.\nPAT: Who was there before the Mule?\nLOU: Nobody knows, Pat. Nobody has ever found out."
]
```

**LOSS**
```
[
  "PAT: Colby falls tonight — and Lou, the Mule is not leaving the field —\nLOU: No, Pat.\nPAT: Officials are — they're going over there —\nLOU: This happened in the regional semifinals three years ago, Pat. The Mule lost and stood there for twenty-two minutes. They eventually had to get the whole rugby team out there.\nPAT: The rugby team.\nLOU: The whole team, Pat. It took a while to resolve.\nPAT: It's still not moving.\nLOU: It is not moving. This is going to take a while.",

  "PAT: That's a loss for Colby — and the Mule, Lou —\nLOU: The Mule has been told to leave the field, Pat.\nPAT: And?\nLOU: The Mule does not immediately leave the field, Pat. This is a process. It will conclude eventually.\nPAT: How long does it usually take?\nLOU: Longer than you'd think, Pat. Longer than you'd think."
]
```

---

### CONTINENTAL — Hamilton College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, Hamilton College. The Continental.\nPAT: Alex.\nLOU: They call the mascot Alex, Pat. After Alexander Hamilton. Who Hamilton College is named after. Yes, that Alexander Hamilton.\nPAT: The musical.\nLOU: The historical figure who inspired the musical. Yes.\nPAT: This is a lot of lineage.\nLOU: It is a lot of lineage, Pat, and the Continental carries every bit of it.",

  "LOU: I spoke with the Hamilton coaching staff before the game, Pat.\nPAT: What did they tell you?\nLOU: They said the Continental opens with words. Always. This is its preference and also its warning.\nPAT: Does it help?\nLOU: The opponents usually find themselves convinced against their will, Pat. And then confused about how that happened.",

  "LOU: Pat, I want to note something I observed in warmups.\nPAT: Go ahead.\nLOU: The Continental was writing something.\nPAT: During warmups.\nLOU: During warmups. I asked what it was writing. It said — and I'm quoting — 'A response to the situation.' I said what situation. It said, 'The situation that is about to occur.' Pat, it was writing the account before the event happened.\nPAT: That's confidence.\nLOU: That's Hamilton, Pat."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: Hamilton's Continental on the field —\nLOU: And already composing something, Pat.\nPAT: What is it composing?\nLOU: Either an opening argument or a letter to a future generation. Possibly both. The Continental does not distinguish between these activities.\nPAT: Is that the tri-corner hat?\nLOU: It is the tri-corner hat, Pat. And I'll tell you — if the wind picks up, that hat becomes a serious liability.",

  "PAT: There's Hamilton —\nLOU: Opens with words, Pat. As the coaching staff told me.\nPAT: I can hear it from here.\nLOU: The words are well-constructed, Pat. The opponent appears to be listening.\nPAT: Against its will?\nLOU: Against its will, Pat. Yes.",

  "PAT: The Continental enters — and it's fast, Lou —\nLOU: The Continental flanks left, Pat, with a speed that surprises everyone.\nPAT: Including historians?\nLOU: Including historians, Pat."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Continental is writing something —\nLOU: Mid-fight, Pat.\nPAT: Mid-fight.\nLOU: This is either a distraction technique or compulsion, Pat. Either way it works. The opponent is watching the writing. The opponent has forgotten to move.\nPAT: It's working.\nLOU: The pen, as it turns out, is mightier than several things. The Continental has always believed this. Tonight it is proving it.",

  "PAT: What a pivot —\nLOU: The Continental pivots rhetorically, Pat. Abandons its opening position, adopts a stronger one, and pushes from there.\nPAT: That's faster than it sounds.\nLOU: It is always faster than it sounds, Pat.",

  "PAT: The Continental flanks —\nLOU: With a speed that surprises everyone, including historians, Pat.\nPAT: You mentioned that.\nLOU: It bears repeating."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Continental is down, Lou —\nLOU: It's composing something, Pat.\nPAT: Now?\nLOU: It hit the ground and immediately started composing, Pat. I believe it's drafting a new Federalist Paper.\nPAT: While it's down.\nLOU: The coach told me — every time the Continental takes a real hit, it reaches for the Federalist Papers. Number fifty-one specifically.\nPAT: 'If men were angels, no government would be necessary.'\nLOU: That's the one, Pat. It cannot immediately apply it to the fight. But it gets up anyway.\nPAT: It's getting up.\nLOU: It is writing its way out of this in real time, Pat. This should not work. It is working. Hamilton would have understood this.",

  "PAT: Hamilton is on the ground —\nLOU: Down, Pat. Reaches for the Federalist Papers.\nPAT: Every time?\nLOU: Every single time. Number fifty-one. 'If men were angels, no government would be necessary.' The Continental cannot immediately apply this to the fight.\nPAT: Does it matter?\nLOU: It gets up anyway, Pat. The reasoning catches up later.",

  "PAT: The Continental takes a hit and — Lou, it's writing something —\nLOU: It composes an actual sentence about what just happened, Pat. This takes a few seconds.\nPAT: Are the seconds worth it?\nLOU: The seconds are always worth it for the Continental, Pat. That's the thing."
]
```

**WIN**
```
[
  "PAT: Hamilton wins tonight —\nLOU: The Continental is already drafting the account of it, Pat.\nPAT: Already.\nLOU: It started drafting during the final exchange. It will be the best-written win in this tournament.\nPAT: Anyone going to read it?\nLOU: No one outside Clinton, New York, Pat. No one outside Clinton, New York.",

  "PAT: Hamilton takes it —\nLOU: The account of the victory, Pat, is honestly going to be better than the victory.\nPAT: Is that a problem?\nLOU: This is the Hamilton condition, Pat. They've made peace with it.",

  "PAT: And that's Hamilton —\nLOU: You know what I noticed, Pat? The Continental never used the musket.\nPAT: It has a musket?\nLOU: It has a musket, Pat. And a sword. Never once considered either of them.\nPAT: Went with words.\nLOU: Always goes with words. Always works."
]
```

**LOSS**
```
[
  "PAT: Hamilton falls tonight —\nLOU: The loss is beautifully documented, Pat.\nPAT: Already?\nLOU: Already. Fourteen hundred words. The loss is still a loss.\nPAT: Fourteen hundred words.\nLOU: The Continental composes something about it that future generations will find instructive, Pat. The future generations will be a very small seminar.",

  "PAT: That's a loss for Hamilton —\nLOU: You know what I'll say about the Continental, Pat?\nPAT: What's that?\nLOU: It lost. And the account of the loss is going to be extraordinary. No one outside Clinton, New York will read it. That does not make it less extraordinary.\nPAT: That's very Hamilton.\nLOU: That is very Hamilton, Pat."
]
```

---

### BOBCAT — Bates College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, the Bates Bobcat. I want to tell you something about this animal before we get started.\nPAT: Go ahead.\nLOU: I couldn't find it in warmups.\nPAT: You couldn't find it.\nLOU: It was there, Pat. I know it was there. I just couldn't locate it. And then I felt like something was watching me. And I looked around. And there it was. It had been there the whole time.\nPAT: How long?\nLOU: I don't know, Pat. I don't know.",

  "LOU: The coaching staff told me something interesting about the Bobcat before the game, Pat.\nPAT: What's that?\nLOU: They said it's an opportunistic hunter. Adaptable. Very good at assessing pace and finding the weak link.\nPAT: That sounds like a real animal.\nLOU: It is a real animal, Pat. That's what makes it unusual in this conference.",

  "LOU: The Bobcat comes out of Lewiston-Auburn, Pat.\nPAT: Lewiston-Auburn, Maine.\nLOU: LA, the locals call it, Pat. It is a city that has prepared this animal for conditions most of its opponents have never encountered.\nPAT: Character-building.\nLOU: The specific kind of character-building that comes from training somewhere nobody else wanted to train, Pat. And finding it useful."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Bates Bobcat on the field — and Lou, I'm already having trouble tracking it —\nLOU: The Bobcat is already in position by the time anyone looks for it, Pat. This is its talent. It is also its entire personality.\nPAT: It's just — there.\nLOU: It arrived without announcement. The opponent is still processing the entrance and the Bobcat is already somewhere else, assessing.",

  "PAT: There's Bates —\nLOU: The Bobcat comes out of Lewiston-Auburn with a specific energy, Pat.\nPAT: What kind of energy?\nLOU: The energy of something that has trained in conditions nobody else wanted to train in, Pat. And found it useful.",

  "PAT: The Bobcat entering the field — Lou, it always goes left —\nLOU: Always the left, Pat. The coaching staff confirmed this. I asked if it was tactical.\nPAT: What did they say?\nLOU: They said it likes to be in the left of most situations, Pat. Tactically and otherwise."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Bobcat closes the gap —\nLOU: Before the gap knows it's closing, Pat. This is not speed so much as the absence of hesitation.\nPAT: Instant.\nLOU: The Bobcat does not waste time deciding, Pat. It assesses. It commits. It is already there.",

  "PAT: And someone grabbed for the tail — wait —\nLOU: There is no tail, Pat.\nPAT: There's no tail?\nLOU: Bobcats don't have tails, Pat. The Bobcat has been waiting for someone to try that.\nPAT: The opponent is — confused.\nLOU: The opponent is very confused, Pat. This is the Bobcat's favorite moment.",

  "PAT: The Bobcat slashes —\nLOU: Once, Pat. And withdraws before the opponent can locate the source. The opponent looks right.\nPAT: The Bobcat is left.\nLOU: The Bobcat is always left, Pat."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Bobcat is down, Lou —\nLOU: And up, Pat.\nPAT: Already?\nLOU: The coaching staff told me — the Bobcat practices this, Pat. Not intentionally. Just by being from where it's from.\nPAT: Lewiston.\nLOU: Lewiston-Auburn, Pat. You go down. You get up. It's a reflex. The Bobcat is already finding the weak link for its next approach.",

  "PAT: Bates takes a hit there —\nLOU: The Bobcat absorbs it, Pat. With the matter-of-fact acceptance of something that grew up in Lewiston, Maine, and found it character-building.\nPAT: It doesn't complain.\nLOU: The Bobcat does not complain, Pat. It assesses. It adapts. It finds the next available weakness. This is what opportunistic hunters do.",

  "PAT: The Bobcat is pressed into a corner, Lou —\nLOU: That's the wrong place to press a Bobcat, Pat.\nPAT: Why's that?\nLOU: Because that's when they do the thing, Pat. The thing that bobcats do when pressed into corners.\nPAT: What thing?\nLOU: The opponent is currently finding out, Pat."
]
```

**WIN**
```
[
  "PAT: Bates wins tonight —\nLOU: The Bobcat is friendly about it, Pat.\nPAT: Friendly.\nLOU: Which is somehow the most unsettling part.\nPAT: You'd expect —\nLOU: You'd expect something, Pat. The Bobcat just — stops. When the fight is over, it stops. And waits to see if there's anything else.\nPAT: Is there anything else?\nLOU: There is not, Pat. Bates wins.",

  "PAT: And that's Bates —\nLOU: The Bobcat wins without making a production of it, Pat. It simply stops when the fight is over.\nPAT: And now?\nLOU: Now it offers the opponent a meal, Pat. Bowdoin has won awards for campus food. The Polar Bear extends the invitation.\nPAT: That's — gracious.\nLOU: That's Bowdoin, Pat.",

  "PAT: Bates takes it —\nLOU: They desperately wish, Pat, that someone outside of Maine could be persuaded to care.\nPAT: Do they know we're covering it?\nLOU: I think they know, Pat. I think that counts for something."
]
```

**LOSS**
```
[
  "PAT: Bates falls tonight —\nLOU: The Bobcat loses, Pat. It is genuinely fine about this.\nPAT: Genuinely?\nLOU: Genuinely fine. Which is either a character strength or a tell, Pat. I've never been able to figure out which.\nPAT: Some would say the same about Bates generally.\nLOU: Some would say the same, Pat.",

  "PAT: That's a loss for Bates —\nLOU: Nobody outside of Maine, Pat, is going to be persuaded to care about this result.\nPAT: Is that a consolation?\nLOU: In a loss, Pat, it absolutely is. Nobody's watching. Nobody's judging. Just get back up and do the work. Very Maine.\nPAT: Very Maine.\nLOU: Very Maine."
]
```

---

### BANTAM — Trinity College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, the Trinity Bantam. Rooster. I need to tell you — it was crowing at five-thirty this morning.\nPAT: Five-thirty.\nLOU: In the morning, Pat. I was told this is every morning. Several of the other schools have filed complaints.\nPAT: What happens with the complaints?\nLOU: The Bantam crows, Pat. The complaints are noted.",

  "LOU: I want to address the blazer before we start, Pat.\nPAT: Please.\nLOU: The Bantam is wearing a blazer.\nPAT: I noticed.\nLOU: It did not take it off for warmups, Pat. I asked the coaching staff if it would take it off for the match.\nPAT: What did they say?\nLOU: They said, 'No.'\nPAT: Just — no.\nLOU: Just no, Pat. The blazer is real. The blazer is not ironic. The Bantam is not aware that the blazer could be ironic.",

  "LOU: Pat, here's what you need to know about the Bantam going in.\nPAT: Hit me.\nLOU: It is very small. It has a significant chip on its shoulder about being very small. And it has been sharpening its spurs since before dawn.\nPAT: Since before dawn.\nLOU: The Bantam woke up early, Pat. It always wakes up early. And there's nothing else to do at that hour, so.\nPAT: So it sharpens the spurs.\nLOU: It sharpens the spurs, Pat."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Bantam enters — crowing, Lou —\nLOU: It woke up early, Pat, and for the Bantam, it is always dawn somewhere. Several people in the stands are already irritated.\nPAT: I can tell.\nLOU: The Bantam does not register irritation, Pat. It crows. This is what it does.",

  "PAT: There's the Trinity Bantam — Lou, is that a blazer —\nLOU: It is a blazer, Pat.\nPAT: It didn't take off the blazer.\nLOU: It did not take off the blazer, Pat.\nPAT: For the competition.\nLOU: For the competition. The blazer is staying on, Pat. This is a preppy school. This is what a preppy school sends onto the field.\nPAT: Remarkable.\nLOU: Founded to rival Yale, Pat. Still at it.",

  "PAT: The Bantam on the field — and it's very small, Lou —\nLOU: The Bantam knows it's very small, Pat. It has a chip on its shoulder about being very small. It is very angry about being underestimated. And it is already inside the opponent's reach.\nPAT: Already.\nLOU: The opponent has not finished calculating whether something this small is worth taking seriously, Pat. It was worth taking seriously."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The spurs connect —\nLOU: They are sharp, Pat. The Bantam has been sharpening those spurs since five-thirty this morning, before anyone else was even awake.\nPAT: The early preparation.\nLOU: The coach told me — 'You get up that early and there's nothing else to do,' Pat. So it sharpens the spurs.",

  "PAT: The Bantam crows —\nLOU: At this volume, Pat. At this hour. In this context.\nPAT: The opponent flinches.\nLOU: The Bantam is already moving, Pat.",

  "PAT: The Bantam pecks —\nLOU: With a force that is insulting given the size differential, Pat.\nPAT: The opponent didn't expect —\nLOU: The opponent did not expect precision from something this angry, Pat. That is the recurring error."
]
```

**OVERTHINK SPIRAL / BANTAM DOWN**
```
[
  "PAT: The Bantam goes airborne — not by choice —\nLOU: Entirely by force, Pat. And lands — how far is that —\nPAT: At least ten feet.\nLOU: Ten feet, Pat. In the blazer which is now somewhat disheveled.\nPAT: Is it —\nLOU: It's brushing the mud off the blazer, Pat.\nPAT: Now?\nLOU: Priority one, Pat. Then it's going to hurl itself back at the opponent.\nPAT: Here it comes.\nLOU: With a force that has no business coming from something that just landed ten feet away in a disheveled blazer, Pat.",

  "PAT: The Bantam is down and — Lou, what is that sound —\nLOU: That is the sound of an incensed rooster, Pat.\nPAT: I've never heard a rooster sound like that.\nLOU: I don't think a rooster has been that mad before, Pat. The only word I can think of is incensed. That is an incensed cock-a-doodle-doo.\nPAT: It's getting up.\nLOU: Still making the sound, Pat. It's getting up still making the sound.",

  "PAT: Wind catches the Bantam mid-approach —\nLOU: Redirects it fifteen degrees, Pat.\nPAT: Significant.\nLOU: The Bantam adjusts mid-air with a fury, Pat, that is disproportionate to the size of the bird producing it.\nPAT: Coming in from the new angle.\nLOU: The Bantam adapts, Pat. It is small. It is furious. And it adapts."
]
```

**WIN**
```
[
  "PAT: Trinity wins tonight —\nLOU: The Bantam crows, Pat.\nPAT: It's been crowing since dawn.\nLOU: And will continue until someone makes it stop, Pat. No one has managed that yet.\nPAT: Founded to rival Yale.\nLOU: Founded to rival Yale, Pat. Still at it. Blazer slightly damaged. Still at it.",

  "PAT: And that's Trinity —\nLOU: The Bantam wins by ignoring its naysayers, Pat. This is the Trinity condition.\nPAT: The Trinity condition.\nLOU: Very small. Very blazered. Very won.",

  "PAT: Trinity takes it —\nLOU: The Bantam stands on the field, Pat. Very small. Blazer slightly damaged. Crowing.\nPAT: Founded to rival Yale.\nLOU: Founded to rival Yale, Pat. Still at it."
]
```

**LOSS**
```
[
  "PAT: Trinity falls tonight —\nLOU: The Bantam disputes this, Pat.\nPAT: The result is — the result is final, Lou.\nLOU: The Bantam disputes it, Pat. The dispute is loud. The dispute is ongoing.\nPAT: It's still crowing.\nLOU: It's going to be crowing for a while, Pat. I'd plan for that.",

  "PAT: That's a loss for Trinity —\nLOU: The Bantam, Pat, has filed something.\nPAT: Filed what?\nLOU: What exactly is unclear, Pat. The filing is energetic.\nPAT: Is there a process for this?\nLOU: There is now, Pat. The Bantam has created one."
]
```

---

### JUMBO — Tufts University

**PREGAME SCOUTING**
```
[
  "LOU: Pat, Tufts University. Jumbo. I want to address the origin story before we start.\nPAT: Please.\nLOU: Jumbo was purchased by P.T. Barnum in 1882. That is the most clarifying biographical detail in this entire tournament.\nPAT: Tufts has had time to reconsider.\nLOU: A hundred and forty years, Pat. They have chosen full commitment.\nPAT: Respect.\nLOU: I think it is, actually.",

  "LOU: I tried to get a pregame comment from Jumbo, Pat.\nPAT: How did that go?\nLOU: The trunk swept in a wide arc, Pat. Part greeting, part threat assessment, part theatrical gesture.\nPAT: Theatrical.\nLOU: P.T. Barnum, Pat. It's in the DNA. Jumbo noted the crowd's response. Jumbo always notes the crowd's response.",

  "LOU: Pat, some people have asked whether Tufts should even be in the NESCAC.\nPAT: They're a university, not a liberal arts college.\nLOU: Correct, Pat. I asked the Jumbo about this before the game.\nPAT: What did it say?\nLOU: The trunk moved, Pat. I interpreted it as 'the question has been heard and filed.'\nPAT: Jumbo never forgets.\nLOU: The elephant never forgets, Pat. That is not a metaphor. That is the actual cognitive situation."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: Jumbo entering the field — Lou, how is it —\nLOU: I'll tell you how it's getting in, Pat. There was not previously an opening in the field fence on that side.\nPAT: There is now.\nLOU: There is now, Pat. When something that large decides to be somewhere, the somewhere adjusts.",

  "PAT: There's Jumbo —\nLOU: The trunk sweeps out in a wide arc, Pat. Part greeting, part threat assessment, part theatrical gesture that P.T. Barnum would have recognized immediately.\nPAT: The crowd is responding.\nLOU: Jumbo notes the crowd's response, Pat. Jumbo always notes the crowd's response. This is the thing about Tufts — it wants to be respected. It is watching to see if it is being respected.",

  "PAT: Tufts is on the field —\nLOU: And Boston, Pat, is a train ride away.\nPAT: What does that have to do with —\nLOU: Harvard is on that train, Pat. Harvard does not know Tufts is on that train. Jumbo knows this. Jumbo thinks about this. Jumbo is on the field now and thinking about it still."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The trunk connects —\nLOU: Wide arc, Pat. Final. And slightly theatrical, which is appropriate for an animal with Jumbo's origins.\nPAT: The showmanship.\nLOU: The showmanship is not separate from the attack, Pat. It is the attack.",

  "PAT: And Jumbo sits —\nLOU: Pat.\nPAT: What?\nLOU: That is devastating.\nPAT: It just — sat.\nLOU: The consequence of that much mass arriving at that location, Pat. This is not a technique taught anywhere. But I'll tell you, it puts me in mind of something.\nPAT: What's that?\nLOU: The ringmaster, Pat. The old circus act — elephant sits on cue. I think Jumbo knows exactly what it's doing.",

  "PAT: Jumbo sweeps low with the trunk —\nLOU: Covers a surprising amount of field, Pat. Leaves very little room for a response.\nPAT: Impressive range.\nLOU: The trunk is a mid-range weapon, a greeting device, and a theatrical prop, Pat. It is doing a lot of work."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: And Jumbo is down — Lou, that takes a while —\nLOU: The going-down takes a while, Pat. And makes a sound. The sound echoes.\nPAT: The crowd is quiet.\nLOU: And the getting-up is also going to take a while, Pat. The crowd stays quiet for both.\nPAT: What's Jumbo thinking right now, Lou?\nLOU: Pat, the elephant never forgets. That is not a figure of speech. That is the actual cognitive situation. Right now, Jumbo is remembering every time something like this has happened before. And how it ended.\nPAT: And how did it end?\nLOU: It ended with Jumbo getting up, Pat. Every time.\nPAT: There it is.\nLOU: There it is.",

  "PAT: Jumbo takes a hit and — Lou, I spoke with the coaching staff —\nLOU: So did I, Pat. They told me something interesting.\nPAT: What's that?\nLOU: They said no one holds a grudge longer than Jumbo, Pat. No one.\nPAT: The elephant never forgets.\nLOU: I asked the coach — has Jumbo ever let something go? The coach thought for a long time, Pat.\nPAT: And?\nLOU: And the coach said, 'Define letting go, Lou.' That was the answer, Pat.",

  "PAT: Jumbo is on the ground —\nLOU: And filing this moment away, Pat.\nPAT: Filing it.\nLOU: Comprehensively, Pat. The opponent will hear about this. Maybe not today. Maybe not this season. But the elephant never forgets.\nPAT: That's — ominous.\nLOU: It's meant to be, Pat."
]
```

**WIN**
```
[
  "PAT: Tufts wins tonight —\nLOU: Jumbo remembers this, Pat.\nPAT: It does.\nLOU: Jumbo will remember this for a very long time, Pat. The opponent is advised to keep this in mind.\nPAT: Noted.\nLOU: P.T. Barnum, somewhere, is satisfied, Pat.\nPAT: Is that complicated?\nLOU: That feeling, Pat, is very complicated.",

  "PAT: And that's Tufts —\nLOU: You know what I thought I heard from Jumbo, Pat?\nPAT: What?\nLOU: Right after the win. Very quietly. 'There's a sucker born every minute.'\nPAT: Lou — that's a P.T. Barnum quote.\nLOU: It is, Pat. Jumbo looked around immediately like it hadn't said anything.\nPAT: The complicated legacy.\nLOU: Very complicated legacy, Pat. Very complicated.",

  "PAT: Tufts prevails —\nLOU: The medical school is still there, Pat.\nPAT: It is.\nLOU: The Fletcher School is still there. The engineering program is still there. Tufts is a university, Pat, in a conference of colleges. And tonight it won.\nPAT: Properly respected?\nLOU: Getting there, Pat. Getting there."
]
```

**LOSS**
```
[
  "PAT: Tufts comes up short tonight —\nLOU: Jumbo will not forget this, Pat.\nPAT: The elephant never forgets.\nLOU: An elephant never forgets, Pat. The opponent should factor this into their planning for any future encounter.\nPAT: Noted.\nLOU: I mean it, Pat.",

  "PAT: That's a loss for Tufts —\nLOU: The medical school is still there, Pat.\nPAT: It is.\nLOU: The Fletcher School is still there. And I'll tell you something — I think Jumbo is already wondering why it's even in this conference.\nPAT: The NESCAC.\nLOU: Pat, Tufts is a university. Tonight it lost to a liberal arts college. I think we're going to see some reframing happening shortly.\nPAT: Already?\nLOU: The trunk is moving in a way that suggests active reframing, Pat. Yes."
]
```

---

### CAMEL — Connecticut College

**PREGAME SCOUTING**
```
[
  "LOU: Pat, Connecticut College. The Camel. I need to say something upfront.\nPAT: Go ahead.\nLOU: The Camel is not from Connecticut.\nPAT: No.\nLOU: Or North America, Pat.\nPAT: Also no.\nLOU: I asked the coaching staff how a preppy liberal arts college in New London, Connecticut ended up with a camel as its mascot.\nPAT: What did they say?\nLOU: They said, 'It's a long story, Lou.'\nPAT: Is it?\nLOU: They didn't tell it, Pat.",

  "LOU: I noticed something on the Camel's water bottle before the game, Pat.\nPAT: What was that?\nLOU: A quote. 'One must imagine Sisyphus happy.' Albert Camus.\nPAT: Camus. On the water bottle.\nLOU: On the water bottle, Pat. I mention this because when the Camel goes still during this match — and I think it might — I want you to know what it might be thinking about.\nPAT: Sisyphus.\nLOU: Sisyphus, Pat.",

  "LOU: The Coast Guard Academy is literally next door to Connecticut College, Pat.\nPAT: Right next door.\nLOU: Midshipmen in uniform. Walking around New London. And the Camel coexists with this every day, Pat. I asked the Camel if the Coast Guard ever seemed impressed.\nPAT: What did it say?\nLOU: It looked toward the Coast Guard Academy for a long moment, Pat. And then it looked at the field. I don't know what to make of that."
]
```

**OPENING PHYSICAL**
```
[
  "PAT: The Camel walking onto the field in New London —\nLOU: Which is not where camels are from, Pat.\nPAT: No.\nLOU: And has never been where camels are from. The Camel appears to have accepted this.\nPAT: Philosophical equanimity?\nLOU: Bordering on unsettling, Pat.",

  "PAT: There's Connecticut College —\nLOU: Two humps, Pat. Wrong continent. Unclear origin story.\nPAT: And yet here it is.\nLOU: And yet here it is. The Camel has been asked, implicitly, by its environment every single day of its life why it is here, Pat. And it has made its peace with not having a clean answer.",

  "PAT: The Camel on the field — Lou, the humps —\nLOU: Create a silhouette, Pat, that nobody in the stands was quite prepared for.\nPAT: Nobody prepared for the humps.\nLOU: Nobody ever is, Pat. And I'll just say — I think there's something about the entrance angle and the camel toe situation —\nPAT: Lou.\nLOU: I'm just making an observation about the approach to the field, Pat."
]
```

**PHYSICAL ACTION**
```
[
  "PAT: The Camel shoves with the neck —\nLOU: Which is long, Pat. And has more force behind it than the geometry suggests.\nPAT: Significant reach.\nLOU: Significant reach, Pat.",

  "PAT: And — it spits —\nLOU: Pat, I want to note — you do not want to know what that spit is made of.\nPAT: Lou —\nLOU: The Camel was provoked, Pat. It had been storing that. A camel drinks, and then it holds reserves. And then when provoked —\nPAT: The provocation has consequences.\nLOU: The consequences are olfactory, Pat. Very significantly olfactory.",

  "PAT: The Camel kneels —\nLOU: Tactical choice or structural necessity, Pat. Hard to say.\nPAT: And rises —\nLOU: With a leverage that catches the opponent completely off-guard, Pat. The opponent did not know how to respond to a kneeling camel. This turns out to have been a critical gap in their preparation."
]
```

**OVERTHINK SPIRAL**
```
[
  "PAT: The Camel is down, Lou — and it's kneeling —\nLOU: Which is a problem, Pat.\nPAT: How do you get a kneeling camel up?\nLOU: You don't, Pat. That's rather the thing about kneeling camels. The opponent is standing there. It has no idea what to do with this.\nPAT: Neither do the officials.\nLOU: Neither do the officials, Pat. The Camel is — I think it's considering something.\nPAT: The Camus?\nLOU: Could be the Camus, Pat. 'One must imagine Sisyphus happy.' It's on the water bottle. The Camel considers this.\nPAT: And?\nLOU: And it gets up, Pat. The Camel gets up.",

  "PAT: And the Camel goes still, Lou —\nLOU: You know what I think it's doing, Pat?\nPAT: Tell me.\nLOU: I think it's consulting the water bottle quote, Pat. The Camus. The coach told me — sometimes in training, when things get hard, the Camel just stops and goes somewhere internal. They've learned to wait.\nPAT: How long do they wait?\nLOU: However long it takes, Pat. The Camel, built for deserts, has patience in reserves.",

  "PAT: The Camel is losing ground, Lou —\nLOU: And accepting it, Pat. With the serenity of something that has been out of its habitat for so long that habitat has become a flexible concept.\nPAT: Philosophical.\nLOU: The Camel has made its peace with a lot of things, Pat. This is one more."
]
```

**WIN**
```
[
  "PAT: Conn College wins tonight —\nLOU: The Camel is somewhat surprised, Pat.\nPAT: It is?\nLOU: It is pleased, Pat. And I think — yes — it's looking toward the Coast Guard Academy.\nPAT: What do you think it's wondering?\nLOU: I think it's wondering if those snobs at the Coast Guard will finally be impressed, Pat.\nPAT: Will they be?\nLOU: Unknown, Pat. Unknown.",

  "PAT: And that's Connecticut College —\nLOU: The Camel outlasts, Pat. This was always the plan.\nPAT: It was?\nLOU: The plan required patience, Pat. The Camel, built for crossing deserts, has patience in reserves. It always had patience in reserves.",

  "PAT: Conn College prevails —\nLOU: Pat, someone on Reddit gave Conn College a shoutout as 'rising' last week.\nPAT: Rising.\nLOU: The Camel has been waiting for this, Pat. I can tell from the expression."
]
```

**LOSS**
```
[
  "PAT: Connecticut College falls tonight —\nLOU: The Camel loses and reframes this thoughtfully, Pat.\nPAT: Already.\nLOU: The Honor Code requires honesty, Pat. The Camel is honest about what happened. And — I've seen this before — it is also somehow genuinely okay.\nPAT: Genuinely?\nLOU: Genuinely okay, Pat. The Arboretum is still there.\nPAT: Seven hundred and fifty acres.\nLOU: The Camel walks back into it, Pat. The Arboretum is genuinely beautiful. This is not nothing.",

  "PAT: That's a loss for Conn College —\nLOU: One must imagine Sisyphus happy, Pat.\nPAT: Lou —\nLOU: It's on the water bottle, Pat. I think the Camel is thinking about it right now.\nPAT: Does it help?\nLOU: The Camel gets up, Pat. Every time. So yes."
]
```

---

## IMPLEMENTATION INSTRUCTIONS FOR CLAUDE CODE

1. Replace all existing content in narrator.ts with this Pat/Lou format
2. Each school's pools are keyed to the school ID (BOW, AMH, WIL, etc.)
3. The `pick()` function already exists — use it to randomly select from each pool
4. Beat sequence per matchup:
   - NESCAC_BANTER (pick 1, shared pool)
   - WEATHER_OPENER (pick 1, keyed to weather roll)
   - School A PREGAME_SCOUTING (pick 1)
   - School B PREGAME_SCOUTING (pick 1)
   - School A or B OPENING_PHYSICAL (pick 1 each, winner first)
   - PHYSICAL_ACTION x2 (pick from winner and loser pools)
   - OVERTHINK_SPIRAL if triggered (pick 1 from higher-ranked school)
   - WIN pool (pick 1 from winner)
   - LOSS pool (pick 1 from loser)

5. Never concatenate raw data field values into output strings
6. Format final output with line breaks between Pat/Lou exchanges
7. Strip "PAT:" and "LOU:" labels if desired for cleaner UI — 
   or display them for clarity. User preference.
