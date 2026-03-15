import type { BattleResult, Beat, OpeningMove, School } from '../types.js';

// ─── Utility ─────────────────────────────────────────────────────────────────

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function dn(m: School): string {
  return m.mascotProperName || m.mascotName;
}

const SCHOOL_LOCATIONS: Record<string, string> = {
  BOW: 'Brunswick',
  AMH: 'Amherst',
  WIL: 'Williamstown',
  MID: 'Middlebury',
  WES: 'Middletown',
  COL: 'Waterville',
  HAM: 'Clinton',
  BAT: 'Lewiston',
  TRI: 'Hartford',
  TUF: 'Medford',
  CON: 'New London',
};

// ─── Shared pools ─────────────────────────────────────────────────────────────

const NESCAC_BANTER: string[] = [
  `PAT: You know Lou, I think the NESCAC is one of the most underrated conferences in the country.
LOU: Nobody outside New England knows it exists, Pat.
PAT: Which is their loss.
LOU: Which is absolutely their loss.`,

  `LOU: Pat, can I say something?
PAT: Go ahead.
LOU: The NESCAC does not get enough coverage. We are genuinely doing important work here.
PAT: I think that's right.
LOU: I don't think anyone has told these schools that.
PAT: I don't think anyone has told these schools that either.`,

  `PAT: Lou, how many times have you covered the NESCAC?
LOU: Enough times that I know how to pronounce all of them, Pat. Which puts me ahead of most of the country.
PAT: That's a low bar.
LOU: It is a low bar. And yet.`,

  `LOU: You know what I respect about this conference, Pat?
PAT: Tell me.
LOU: These schools don't need you to know who they are. They're fine either way.
PAT: That's either confidence or resignation.
LOU: In New England, Pat, those are the same thing.`,
];

const WEATHER_OPENERS: Record<string, string[]> = {
  crisp_cold: [
    `LOU: It is cold here in [location] today, Pat. Properly cold. The kind of cold that clarifies things.
PAT: Good day for this matchup.
LOU: Every day is a good day for this matchup. But yes.`,
    `PAT: Cold out here in [location] today, Lou.
LOU: It is. [Animal A] is going to find this more comfortable than [Animal B] and I think that matters.`,
    `LOU: Pat, it is cold here in [location] in a way that the NESCAC just — accepts. Nobody mentions it. It's just the conditions.
PAT: These people are built for it.
LOU: Some of these animals more than others.`,
  ],
  sunny: [
    `LOU: It is bright and clear here in [location] today, Pat. No excuses for either side.
PAT: Clean conditions.
LOU: Clean conditions. We'll see what they do with it.`,
    `PAT: Beautiful day here in [location].
LOU: It is. Though I'll say — for one of these animals, the visibility is going to be more of a liability than an asset.
PAT: We'll get to that.
LOU: We will get to that.`,
  ],
  windy: [
    `LOU: The wind is doing something aggressive here in [location] today, Pat, and I think it is going to be a factor.
PAT: How much of a factor?
LOU: Depends entirely on how much surface area you're working with.`,
    `PAT: Windy out here, Lou.
LOU: Actively windy, Pat. The kind of wind that has opinions about small things.`,
  ],
  gray_threatening: [
    `LOU: It is a gray afternoon here in [location], Pat. The kind of day this conference was built for.
PAT: Feels right.
LOU: It does feel right. The NESCAC does not require sunshine.`,
    `PAT: Overcast here in [location] today.
LOU: The sky has not decided anything yet, Pat. Neither has anyone else. Let's see how this goes.`,
  ],
  rainy: [
    `LOU: It is raining here in [location], Pat. Steadily. The kind of rain that doesn't apologize.
PAT: Footing is going to be an issue.
LOU: Footing is going to be an issue for one of these animals significantly more than the other.`,
    `PAT: Wet conditions today, Lou.
LOU: Wet conditions. The field is soft. Some of these animals were built for this. Some of them really weren't.`,
  ],
  thunder: [
    `LOU: Pat, there is weather happening here in [location] and I mean that in the serious sense of the word.
PAT: Thunder?
LOU: Thunder. And I'll say — one of the animals on this field today is going to find that energizing in a way that I can't fully explain.`,
    `PAT: Quite a storm rolling in here, Lou.
LOU: It is. And I think it changes the complexion of this matchup in ways that are going to become apparent shortly.`,
  ],
  humid: [
    `LOU: It is humid here in [location] today, Pat, and that is going to sit differently on these two animals.
PAT: How differently?
LOU: We're about to find out.`,
    `PAT: Warm and humid out here today.
LOU: Very. One of these animals was built for exactly this. One of them was absolutely not.`,
  ],
};

const WEATHER_TYPES = Object.keys(WEATHER_OPENERS);

// ─── School pools ─────────────────────────────────────────────────────────────

interface SchoolPool {
  pregame: string[];
  opening: string[];
  action: string[];
  overthink: string[];
  win: string[];
  loss: string[];
}

const SCHOOL_POOLS: Record<string, SchoolPool> = {

  BOW: {
    pregame: [
      `LOU: I spent some time with the Bowdoin coaching staff before the game, Pat, and they told me the Polar Bear has been doing cold water training since August.
PAT: Cold water training.
LOU: Pat, it's a polar bear. That's just Tuesday for this animal. But they seemed to think it mattered.`,
      `LOU: You know what I was told about the Polar Bear before this game, Pat?
PAT: What's that?
LOU: Nothing. Nobody said anything. Nobody made a fuss. That's very Bowdoin.
PAT: The strong silent type.
LOU: The strong silent type. From Maine.`,
      `LOU: Pat, I want to say something about the Polar Bear before we get going.
PAT: Go ahead.
LOU: There are approximately twenty-six thousand polar bears left on earth.
PAT: Lou —
LOU: I'm just setting the scene, Pat. This animal carries that. Every single day. And then it shows up here and does this.`,
    ],
    opening: [
      `PAT: And here comes the Bowdoin Polar Bear —
LOU: Pat, there is a particular quality to this animal's movement. It's not fast. It's not showy. It just — reduces the distance. Like the space between it and whatever it's looking at is a problem that needs solving, and it intends to solve it by continuing to move.
PAT: No wasted motion.
LOU: None whatsoever.`,
      `PAT: The Polar Bear is on the field —
LOU: Look at that, Pat. No ceremony. No entrance music in its head. It just walks out and finds the problem and moves toward it.
PAT: Very direct.
LOU: That's Maine, Pat. That's just Maine.`,
      `PAT: Bowdoin's Polar Bear taking the field now —
LOU: You know what I notice, Pat? It hasn't looked at the crowd once. It hasn't looked at the other animal. It's just — identified the general direction of the situation and started moving.
PAT: Locked in.
LOU: Locked in is one word for it.`,
    ],
    action: [
      `PAT: And that connects — that's a real hit —
LOU: The Polar Bear takes it the way the Arctic takes weather, Pat. Completely. Without complaint. Without any apparent change of plans.
PAT: Just absorbs it.
LOU: Absorbs it. Keeps moving. I've seen this animal get hit before and I have never once seen it look surprised.`,
      `PAT: The Polar Bear swipes —
LOU: Look at that arc, Pat. That is economical. There is no showmanship in that.
PAT: Not performing.
LOU: The Polar Bear is not performing. It is working. Those are different things.`,
      `PAT: Big collision there —
LOU: The Polar Bear leans its full mass into that exchange, Pat. There is a lot of mass. This turns out to matter.
PAT: You can't argue with the physics.
LOU: You cannot argue with the physics.`,
    ],
    overthink: [
      `PAT: And the Polar Bear goes down — Lou, something's happening here —
LOU: Yeah. I've seen this before with this animal, Pat. The trainer told me before the game — when the Polar Bear gets this look, they just let it work through it.
PAT: What's it working through?
LOU: Pat, there are twenty-six thousand polar bears left on earth. The ice is retreating at thirteen percent per decade. I don't know exactly what is going through that animal's mind right now, but I have a feeling it is not entirely about this fight.
PAT: That's a lot to carry into a matchup.
LOU: It is. And every time I've seen it go to that place, it comes back out.
PAT: You think it comes back out today?
LOU: I think it does the arithmetic. And then it gets up.
[Beat.]
PAT: It's getting up.
LOU: There it is.`,
      `PAT: The Polar Bear has stopped, Lou. It's just — still.
LOU: I know. The coach told me about this. He said sometimes in training they'll be running a drill and the Polar Bear will just — stop. And stand there. And you can't rush it.
PAT: What's it thinking about?
LOU: The coach said once he asked. The Polar Bear told him — and this is a quote, Pat — 'I'm doing the math.'
PAT: The math.
LOU: The math. I don't know what math. But it finishes. And then it moves.
PAT: It's moving.
LOU: There we go.`,
      `PAT: Lou, that is an unusual pause for this animal —
LOU: It is. You know what I noticed in warmups, Pat? The Polar Bear had something written on its water bottle. I couldn't make it all out. But I could see the words 'ice shelf' and a percentage.
PAT: On its water bottle.
LOU: On its water bottle. This animal is doing climate math before a fight, Pat. And somehow that makes it more dangerous, not less.
PAT: Because it knows what's at stake.
LOU: Because it always knows what's at stake.`,
    ],
    win: [
      `PAT: Bowdoin wins tonight —
LOU: You know how it wins up here, Pat?
PAT: Tell me.
LOU: Quietly. Nobody makes a fuss. You just keep doing the work until the other thing stops. And then you go home.
PAT: That's very Maine.
LOU: That's very Maine.`,
      `PAT: And that is a Bowdoin victory —
LOU: I'll say this about the Polar Bear, Pat. I have covered a lot of sports. I have never once seen this animal celebrate.
PAT: Not a celebration guy.
LOU: Not even a little. It wins and then it looks around for the next thing to do. Tonight there isn't a next thing. It doesn't quite know what to do with that.
PAT: Humble.
LOU: Genuinely humble. Which in this conference, Pat, is rarer than you'd think.`,
      `PAT: Bowdoin takes it —
LOU: Pat, Bowdoin's endowment is two point nine two billion dollars. This animal goes to a school with two point nine two billion dollars. And it wins like it's got nothing. Like it's got absolutely nothing and it worked for every inch of it.
PAT: That's the thing about Bowdoin.
LOU: That is the thing about Bowdoin.`,
    ],
    loss: [
      `PAT: Bowdoin comes up short tonight —
LOU: Pat, I'll tell you. There is a dignity to the way that animal loses that is either admirable or heartbreaking depending on how much you know about polar bear population trends.
PAT: Lou —
LOU: I mean it. Twenty-six thousand polar bears, Pat. And this one goes to a school with a two-point-nine-two billion dollar endowment. And somehow tonight, neither of those facts was available when it actually needed them.
PAT: The Polar Bear is down.
LOU: The Polar Bear is down. The number doesn't help. But it doesn't leave either.`,
      `PAT: And that's the ballgame — Bowdoin loses tonight —
LOU: You know what the Polar Bear does now, Pat?
PAT: What's that?
LOU: Goes back to Maine. The ocean is still there. The research islands are still there. Nobody makes a speech about it.
PAT: Just back to work.
LOU: Just back to work. That's the only way they know how to do it up there.`,
    ],
  },

  AMH: {
    pregame: [
      `LOU: Pat, I have to be upfront about something before we get started.
PAT: Go ahead.
LOU: The Amherst Mammoth is, to be precise, extinct.
PAT: Lou —
LOU: I'm not editorializing. That is a factual condition. And yet here we are. I have stopped asking questions about it.`,
      `LOU: I tried to interview the Mammoth before the game, Pat.
PAT: How did that go?
LOU: It walked out of whatever it came from, looked at me, looked at the field, and walked toward the field.
PAT: Did it acknowledge you?
LOU: It did not acknowledge me, Pat. I don't think it acknowledges the present era in any meaningful way.`,
      `LOU: You know what I find remarkable about the Mammoth, Pat?
PAT: What's that?
LOU: It is ten thousand years late. Give or take. It missed the memo on its own disappearance. And it is completely unbothered by this.
PAT: That's either confidence or ignorance.
LOU: In this case, Pat, I believe it is simply the Mammoth.`,
    ],
    opening: [
      `PAT: The Amherst Mammoth taking the field —
LOU: Pat, I want you to watch this entrance carefully. This is an animal walking out of a world that no longer exists into a world that wasn't expecting it.
PAT: And it doesn't appear to notice the discrepancy.
LOU: It does not appear to notice the discrepancy. I find this extraordinary every single time.`,
      `PAT: There's the Mammoth —
LOU: Ten thousand years late, Pat. Give or take. And completely unbothered about it.
PAT: Just — here.
LOU: Just here. Somehow here. I have learned to accept this.`,
      `PAT: Amherst is on the field —
LOU: You know what strikes me every time I see the Mammoth, Pat? It walks out of whatever temporal situation it's in and just — surveys the field. Like it's checking whether anything has changed since the Pleistocene.
PAT: Has anything changed?
LOU: Apparently not enough to matter.`,
    ],
    action: [
      `PAT: The Mammoth moves —
LOU: Those tusks sweep low, Pat. That is a gesture that was perfected in the Pleistocene and has not been updated since. Because it worked then. And it works now.
PAT: Timeless technique.
LOU: Genuinely timeless.`,
      `PAT: And the Mammoth plants —
LOU: Pat, the ground around that animal just made a small adjustment.
PAT: The ground.
LOU: The ground. I'm not being poetic. That is what happened. This is not a metaphor. This is physics.`,
      `PAT: Big hit from the Mammoth —
LOU: The Mammoth moves at a speed that was appropriate for its era, Pat. Which is not fast by modern standards. But the mass behind it is not a modern problem either. In a digital world, Pat, this is a very analog situation.
PAT: Old school.
LOU: Old school doesn't begin to cover it.`,
    ],
    overthink: [
      `PAT: The Mammoth is down, Lou — and it's gone still —
LOU: I know that look, Pat. The coaching staff told me — when the Mammoth goes still like that, it's consulting something.
PAT: Consulting what?
LOU: Something ancient, Pat. Something internal. I asked once what it was thinking about. I was told — and I'm quoting here — 'things that are lost.'
PAT: That's — heavy.
LOU: It is heavy. But watch. It always comes back from it.
PAT: The Mammoth is rising.
LOU: A caveman somewhere in the Amherst alumni section just felt something stir. I guarantee it.`,
      `PAT: And the Mammoth goes down — Lou, what's happening —
LOU: It's been in worse, Pat.
PAT: How do you know?
LOU: Pat, it's been extinct. This is an improvement over extinct.
PAT: Fair point.
LOU: The Mammoth has been in a tar pit, Pat. Metaphorically. Literally. And it got out.
PAT: It's getting up.
LOU: Of course it's getting up. It always gets up.`,
      `PAT: The Mammoth is on the ground, Lou, and there's something happening with its expression —
LOU: The coaching staff told me about this, Pat. They said sometimes in practice the Mammoth goes somewhere. Somewhere old. They can't follow it there.
PAT: Where does it go?
LOU: Somewhere with different weather, Pat. Somewhere the ice is still there. It comes back, though. It always comes back.
PAT: There it is.
LOU: The Mammoth wins by being the last thing still standing in a world that wasn't built for it. This is not new.`,
    ],
    win: [
      `PAT: Amherst wins tonight —
LOU: The Mammoth wins by being the last thing still standing in a world that wasn't built for it, Pat. This is not new.
PAT: It's done this before.
LOU: Ten thousand years of evidence suggests yes.`,
      `PAT: And that's it for Amherst —
LOU: Watch this, Pat. The Mammoth is going to turn around and walk back into whatever temporal anomaly it came from.
PAT: Unhurried.
LOU: Unbothered. Extinct. Amherst wins.
PAT: I never get tired of watching that exit.
LOU: Nobody does.`,
      `PAT: Amherst takes it tonight —
LOU: The Mammoth surveys the field, Pat. With the serenity of something that has already outlasted an entire geological epoch and found the experience manageable.
PAT: Manageable.
LOU: That's the word it used in the post-game interview, Pat. 'Manageable.' I checked.`,
    ],
    loss: [
      `PAT: And Amherst falls tonight —
LOU: The Mammoth loses, Pat. It accepts this with the equanimity of something that has already died once and found the experience instructive.
PAT: It has perspective.
LOU: Extraordinary perspective.`,
      `PAT: That's a loss for Amherst —
LOU: The Ice Age ended too, Pat.
PAT: Lou —
LOU: I mean it as a compliment. These things happen. The Mammoth is, in some sense, used to it.
PAT: That's either inspiring or devastating.
LOU: In New England those are also the same thing.`,
    ],
  },

  WIL: {
    pregame: [
      `LOU: Pat, I want to address something before we start.
PAT: Please.
LOU: The Williams Purple Cow is purple.
PAT: Lou —
LOU: I know. But I think it needs to be said. It is purple. There is no explanation for the purple. I have been covering this animal for three years and no one has ever requested an explanation for the purple.`,
      `LOU: You know what I asked the Williams coaching staff before the game, Pat?
PAT: What did you ask?
LOU: I asked if the Purple Cow had a game plan. A strategy.
PAT: What did they say?
LOU: They looked at me for a long time. And then one of them said, 'It's a cow, Lou.' And I think that's the answer.`,
      `LOU: The Purple Cow, Pat. Williams College. Someone chose this animal to represent their institution and I have always found that remarkable.
PAT: It's distinctive.
LOU: It is purple, Pat. It has always been purple. No explanation has ever been requested and none has ever been offered. I find that either very confident or very something else.`,
    ],
    opening: [
      `PAT: The Purple Cow takes the field —
LOU: And the field doesn't quite know what to do with it, Pat. This is always the case. The Purple Cow has never noticed.
PAT: Just arrives.
LOU: Arrives at its own pace. Which is a cow's pace. Which is to say not fast. But the momentum behind it is harder to stop than it looks. There is a lot of cow, and all of it is moving with total conviction.`,
      `PAT: There's Williams —
LOU: It is purple, Pat.
PAT: It is purple.
LOU: I'm going to keep saying it because I think it's important context.`,
      `PAT: The Purple Cow entering the field —
LOU: You know what I notice, Pat? It looked at the grass when it came out.
PAT: At the grass?
LOU: Briefly considered it. Decided against it. Kept moving. The Purple Cow, Pat, prefers purple grass. Regular grass is beneath its consideration.
PAT: That's either picky or principled.
LOU: With Williams it's hard to tell.`,
    ],
    action: [
      `PAT: The Purple Cow drives forward —
LOU: The skull is broad and low, Pat, and it has no interest in finesse. This is a cow. Finesse was never the plan.
PAT: Just leans into it.
LOU: Plants all four hooves and leans. The lean is extremely slow, Pat. And extremely final.`,
      `PAT: Oh — purple milk — Lou —
LOU: I — yes. That happened, Pat.
PAT: I've never seen that before.
LOU: I don't think anyone has. The Cow seems mildly surprised as well.
PAT: Nobody was prepared for this.
LOU: Nobody was prepared for this.`,
      `PAT: The Purple Cow headbutts —
LOU: With a commitment, Pat, that can only come from an animal that has genuinely never questioned whether headbutting is a good idea.
PAT: No second thoughts.
LOU: Zero second thoughts. This cow has never had a second thought in its life and tonight is not the night it starts.`,
    ],
    overthink: [
      `PAT: The Purple Cow is down, Lou —
LOU: It's considering something, Pat.
PAT: What's it considering?
LOU: I don't know. I'm not sure it knows. The Williams coaching staff told me once — they said the Cow doesn't have a backup plan. It has the one plan. And sometimes the one plan hits a wall, and then there's a pause while the Cow determines that the one plan is still the plan.
PAT: And then?
LOU: And then it does the one plan again.
PAT: The Cow is up.
LOU: The one plan.`,
      `PAT: And Williams goes down here —
LOU: Pat, that is something purple and improbable pooling around the Cow right now.
PAT: Is it — is the Cow okay?
LOU: The Cow is fine, Pat. The purple is fine. The Cow has never been not fine. It's getting up.
PAT: Just like that.
LOU: The thing about the Purple Cow is it doesn't have a backup plan. It doesn't need one. It has always just done the one thing. And the one thing, eventually, works.`,
      `PAT: Williams is on the ground here —
LOU: I want to note something, Pat. The Cow is not panicking.
PAT: It's not.
LOU: The endowment is three point six six billion dollars, Pat. Somebody on the Williams board is watching this. The endowment is not panicking either.
PAT: The endowment is staying calm.
LOU: The endowment is always calm, Pat. And somehow the Cow knows this. And it gets up.`,
    ],
    win: [
      `PAT: Williams wins tonight —
LOU: The Purple Cow prevails by a margin so slim it will be debated in the Paresky Center for exactly one news cycle, Pat.
PAT: Neither coach is satisfied.
LOU: Neither coach is satisfied. The Purple Cow has already moved on.
PAT: Somewhere —
LOU: Somewhere, Pat, someone who chose Williams over Princeton feels briefly, completely vindicated. The feeling will dissipate when nobody on the group text seems to care. But for this moment — it's there.`,
      `PAT: Williams takes it —
LOU: It is purple, Pat. It has always been purple. Tonight, that was enough.
PAT: Williams colors are purple and gold, Lou.
LOU: They are. You know what the Cow would love right now, Pat?
PAT: What's that?
LOU: A gold ribbon. Just to feel complete.
PAT: I think that's right.
LOU: I think that's exactly right.`,
      `PAT: Williams wins —
LOU: The endowment, Pat. The three point six six billion dollar endowment absorbs the result with complete serenity.
PAT: It knew all along.
LOU: It always knows, Pat. We just watch.`,
    ],
    loss: [
      `PAT: Williams falls tonight —
LOU: The endowment absorbs it, Pat.
PAT: Just — absorbs it.
LOU: Like it absorbs everything. The Purple Cow is already thinking about Winter Study.
PAT: Moves fast.
LOU: It always moves on, Pat. That's the thing about Williams. The endowment is fine. The Cow is fine. Everyone will be fine.`,
      `PAT: That's a loss for Williams —
LOU: Somewhere, Pat, someone who chose Williams over Princeton is having a harder evening than they expected.
PAT: The group text is quiet.
LOU: The group text is very quiet. Nobody knows what to say.
PAT: The Purple Cow has no comment.
LOU: The Purple Cow is purple, Pat. It has always been purple. It does not understand why that was not enough tonight.`,
    ],
  },

  MID: {
    pregame: [
      `LOU: I tried to get a pregame interview with the Middlebury Panther, Pat.
PAT: How did that go?
LOU: It went in six languages, Pat. I had a translator for two of them. I had to get an interpreter for the others. The Panther was visibly annoyed that I needed an interpreter.
PAT: Annoyed at you?
LOU: Annoyed at the situation, Pat. I think in its mind the inability to follow along was my failure, not a language barrier.`,
      `LOU: The coaching staff told me something interesting about the Panther before the game, Pat.
PAT: What's that?
LOU: They said in training, whenever it gets hard, whenever the Panther is really under pressure — it retreats into the frameworks.
PAT: The frameworks?
LOU: They said — and I'm quoting — 'I can't get a straight answer out of that animal without a twenty-minute detour through Foucault.'
PAT: Through Foucault.
LOU: Through Foucault. Every time, Pat.`,
      `LOU: The Panther arrives, Pat, with the quiet confidence of a school that has never once questioned its own relevance.
PAT: You can feel that from here.
LOU: You absolutely can. I've been around a lot of confident animals in my career. This is a different register. This is not performing confidence. It simply has no framework for doubt.`,
    ],
    opening: [
      `PAT: There's the Middlebury Panther —
LOU: It came out of the shadow at the field's edge, Pat. The Panther prefers shadow. Operates in shadow. Is frankly most comfortable in shadow.
PAT: And now it's in the middle of the field.
LOU: And the shadow is just a memory. It moved so fast the shadow didn't make it.`,
      `PAT: The Panther is on the field —
LOU: Watch this, Pat. Watch the way it moves.
PAT: It's already —
LOU: It's already moving. It was moving before you finished noticing it. The Panther's default setting is fast, Pat. Not fast as an effort. Fast as a condition.`,
      `PAT: Middlebury taking the field —
LOU: The Panther is sleek, Pat.
PAT: It is.
LOU: The Panther knows it is sleek.
PAT: Is that —
LOU: Those are not separate facts, Pat. We should acknowledge both.`,
    ],
    action: [
      `PAT: The Panther moves —
LOU: Feints left, Pat, goes right, and it's already behind the problem before the problem has resolved the feint.
PAT: How does it do that?
LOU: Speed is not an effort for this animal, Pat. It is a default setting.`,
      `PAT: What a move —
LOU: The Panther pounces and the arc of it is — Pat, there's no other word — beautiful.
PAT: It is.
LOU: The Panther is aware of this. You can tell.
PAT: You think it knows how that looked?
LOU: I think the Panther has always known exactly how it looks, Pat.`,
      `PAT: The Panther rakes once —
LOU: Withdraws. Assesses. This is a thinking fighter, Pat. And the thinking is fast.
PAT: It's already planning the next move.
LOU: It planned the next three moves before it made this one.`,
    ],
    overthink: [
      `PAT: The Panther is down, Lou — and something's shifted —
LOU: Yeah. The coaching staff warned me about this, Pat. They said when the Panther gets into real trouble, it goes to the frameworks.
PAT: The frameworks.
LOU: Foucault, Pat. Every time. The coach told me — 'We can see it happening. There's a look. And then for about thirty seconds nothing happens because the Panther is working out whether power operates through systems or individuals and how that applies to getting hit.'
PAT: Does it apply?
LOU: It does not apply, Pat. That's the whole issue. And then the Panther figures that out and gets up.
PAT: There's the recalibration.
LOU: The Panther has four languages to think in. It just tried all of them.`,
      `PAT: Middlebury is on the ground here —
LOU: I know that look, Pat. That is the Foucault look.
PAT: The Foucault look.
LOU: Something shifts in the expression — not doubt exactly, more like a recalculation. The coach told me — 'Le pouvoir s'exerce, il ne se possède pas.' Power is exercised, not possessed. That's on the Panther's water bottle, Pat.
PAT: Power is exercised not possessed.
LOU: In French. On the water bottle. I don't know if it's helping right now.
PAT: The Panther is up.
LOU: The Panther is always up, Pat. Eventually.`,
      `PAT: And the Panther slows — Lou, I haven't seen this from this animal —
LOU: Not much, but enough, Pat. And here's the thing — the Panther knows someone noticed. It can tell.
PAT: How can it tell?
LOU: The Panther, Pat, always knows when it's being watched. And it resents it when the watching is for the wrong reasons.
PAT: It prefers to be out of the limelight.
LOU: It prefers to be exactly as visible as it chooses to be, Pat. Which right now is not this visible.`,
    ],
    win: [
      `PAT: Middlebury wins tonight —
LOU: With an efficiency, Pat, that suggests the outcome was never seriously in question.
PAT: Which is exactly —
LOU: Which is exactly how Middlebury prefers to win. The Panther wins and does not celebrate, Pat.
PAT: Not a celebration animal.
LOU: Celebration implies surprise. The Panther was not surprised.`,
      `PAT: And that's Middlebury —
LOU: I think I heard something, Pat.
PAT: What did you hear?
LOU: From the far sideline. Very low. The observers near the Panther are reporting — I believe that is a purr, Pat.
PAT: A purr.
LOU: Quiet satisfaction. The Panther doesn't need you to see it. It just — is satisfied.`,
      `PAT: Middlebury takes it —
LOU: The Panther is already checking something on its phone, Pat.
PAT: What is it checking?
LOU: The Snow Bowl opening dates, Pat. The Middlebury Snow Bowl. It's already moved on.
PAT: Already on to the next thing.
LOU: The Panther was on to the next thing before this one ended.`,
    ],
    loss: [
      `PAT: Middlebury falls tonight —
LOU: The communications team, Pat, is going to have a hard time with this one.
PAT: How do you mean?
LOU: I tried to watch their last post-loss statement, Pat. I had to put on subtitles. They issued it in four languages.
PAT: Four languages.
LOU: Four languages and a land acknowledgment. It was thorough. This one might require five.`,
      `PAT: That's a loss for Middlebury —
LOU: The coach, Pat. I feel for the coach.
PAT: Why's that?
LOU: Because in about forty minutes the coach is going to have to sit across from the Panther and explain what happened. And the Panther is going to respond in Foucault.
PAT: Every time?
LOU: Every single time, Pat.`,
    ],
  },

  WES: {
    pregame: [
      `LOU: The Wesleyan Cardinal, Pat. I want to address the color situation before we get started.
PAT: Please.
LOU: It is very red. Aggressively red. And Pat, red is an extraordinary choice for a creature that needs to not be seen. The Cardinal has made this choice in every direction, at all times, without any apparent concern for the tactical implications.
PAT: It stands out.
LOU: It cannot not stand out, Pat. It is physically incapable of blending in.`,
      `LOU: Pat, I'll tell you what I know about the Cardinal going in.
PAT: Go ahead.
LOU: It darts in from the left side. Always the left. The coaching staff told me this. I asked if that was tactical.
PAT: What did they say?
LOU: They said, 'Yes and also that is its general orientation.'`,
      `LOU: Before the game, Pat, I noticed something about the Cardinal during warmups.
PAT: What did you notice?
LOU: There was a cranberry scone in the press area. Pat, I watched that bird clock the location of that scone from forty yards away.
PAT: It noticed the scone.
LOU: It noticed the scone, Pat. And it has been aware of it ever since. I think we should monitor this.`,
    ],
    opening: [
      `PAT: The Cardinal on the field —
LOU: Fast and red, Pat.
PAT: Very red.
LOU: Immediately visible to everyone including the opponent. Which is the fundamental problem with being a cardinal in any context. You cannot sneak up on anyone. You are always the most visible thing in the vicinity.
PAT: Tactical liability.
LOU: Significant tactical liability. And yet.`,
      `PAT: There's Wesleyan —
LOU: It darts in from the left side, Pat. As advertised.
PAT: Always the left.
LOU: Always the left. The opponent knows this. Knowing it and doing anything about it are different things.`,
      `PAT: The Cardinal entering the field — and I can hear it, Lou —
LOU: Cardinals have a distinctive sound, Pat. That is a cheep. A small, high, sharp cheep. Not particularly intimidating.
PAT: It's loud though.
LOU: For something this small, Pat, the volume is remarkable. Several people in the stands appear to be reconsidering their seating.`,
    ],
    action: [
      `PAT: The Cardinal pecks —
LOU: Fast, Pat. Precise. Pointed. The beak is the weapon and the beak is good. This would be more effective, Pat, if the Cardinal were not quite so visible while deploying it.
PAT: It's very red while it's doing it.
LOU: It is extremely red while it's doing it, Pat. There is no element of surprise.`,
      `PAT: The Cardinal swoops —
LOU: Genuine speed, Pat. Genuine altitude. Real aerial advantage. And then — a gust —
PAT: Oh —
LOU: And the trajectory becomes a negotiation, Pat. The Cardinal is adjusting mid-air.
PAT: With some fury.
LOU: With a fury that is disproportionate to the size of the bird producing it.`,
      `PAT: The Cardinal darts in and out — the opponent is hitting air, Lou —
LOU: This is the Cardinal's game, Pat. Move too fast to hit. Make the opponent exhaust itself on nothing. The Cardinal is very good at this.
PAT: Invisible almost.
LOU: Invisible would be easier if it weren't so red, Pat. But somehow it works anyway.`,
    ],
    overthink: [
      `PAT: And play has stopped — Lou, why has play stopped —
LOU: Pat. The scone.
PAT: The —
LOU: The cranberry scone from the press area, Pat. Someone has thrown it onto the field. It is sitting directly between the Cardinal and the opponent.
PAT: Is the Cardinal —
LOU: The Cardinal has stopped, Pat. There is a pause. The opponent has no idea why play has stopped. The Cardinal is making a decision.
PAT: What decision?
LOU: Pat, the Cardinal makes a move. Gets the scone. Opponent is still standing there confused.
PAT: Did that just work?
LOU: It worked, Pat. I don't know how it worked. But it worked.`,
      `PAT: The Cardinal is down, Lou — wet feathers —
LOU: Rain is an aerodynamic problem, Pat.
PAT: The Cardinal looks frustrated.
LOU: The Cardinal, Pat, is ideologically opposed to acknowledging aerodynamic problems. This is a tension it has to live with.
PAT: It's shaking itself off.
LOU: Coming back in from a different angle, Pat. This bird is not done.`,
      `PAT: The wind catches the Cardinal —
LOU: And redirects it, Pat. Fifteen degrees off course.
PAT: That's significant.
LOU: The Cardinal adjusts mid-air with a fury that is disproportionate to the size of the bird producing it.
PAT: Coming in from the new angle.
LOU: The Cardinal adapts, Pat. That is what it does.`,
    ],
    win: [
      `PAT: Wesleyan wins tonight —
LOU: The Cardinal wins, Pat, by being impossible to catch and impossible to take seriously until it is too late.
PAT: This is a recurring theme.
LOU: Every time, Pat.`,
      `PAT: And that's Wesleyan —
LOU: Foss Hill is going to erupt, Pat.
PAT: It is erupting.
LOU: The Cardinal did not do this for the approval.
PAT: But it's not displeased.
LOU: It is not displeased, Pat. It has landed on the field and is emitting some very loud, very high-pitched cheeps. And I believe — yes — it's going in search of that scone.
PAT: After all that.
LOU: After all that.`,
      `PAT: Wesleyan takes it —
LOU: The Cardinal wins, Pat, and immediately has opinions about the officiating.
PAT: Of course it does.
LOU: This is the Cardinal's nature, Pat. It won. And it still has opinions about the officiating.`,
    ],
    loss: [
      `PAT: Wesleyan falls tonight —
LOU: The Cardinal loses, Pat, and immediately interrogates the concept of winning.
PAT: Here we go.
LOU: There's going to be a long, honest piece in the Argus about this, Pat. I can already tell. Several hundred words. Forty-seven responses.
PAT: All passionate.
LOU: All genuine, Pat. That's the thing about Wesleyan. The Cardinal is processing this in public, which is the only way it knows how to process anything.`,
      `PAT: That's a loss for Wesleyan —
LOU: The Cardinal lands, Pat. Very red. Very visible. And begins working through what just happened.
PAT: Right there on the field.
LOU: Right there on the field, Pat, in real time, in public. Wesleyan loses. The Cardinal begins composing its thoughts. Foss Hill will hear about this tonight.`,
    ],
  },

  COL: {
    pregame: [
      `LOU: Pat, I want to tell you something about the Colby Mule before we get started.
PAT: Go ahead.
LOU: I tried to get a pregame interview.
PAT: How did it go?
LOU: The Mule found a spot on the field during warmups and stopped. I waited seventeen minutes, Pat. It did not move.
PAT: Did it acknowledge you?
LOU: Once. It looked at me. I took that as the interview.`,
      `LOU: The Mule, Pat. Colby College. I'll tell you something the coaching staff told me.
PAT: What's that?
LOU: They said — and I'm quoting directly — 'You mess with a mule, you got to expect to get kicked.'
PAT: That's their whole philosophy?
LOU: That is their whole philosophy, Pat. And you know what? It's worked.`,
      `LOU: Pat, here's what I know about the Colby Mule going in.
PAT: Hit me.
LOU: It does not have a plan.
PAT: No plan.
LOU: It has a stance, Pat. The stance is: here. Planted. Unmovable. For as long as necessary. And then at some point it kicks.
PAT: That's the whole game.
LOU: That is the entire game, Pat.`,
    ],
    opening: [
      `PAT: The Colby Mule entering the field —
LOU: And stopping, Pat.
PAT: Already stopping.
LOU: This is not hesitation. This is the Mule's entire tactical philosophy arriving at its opening position.
PAT: It found a spot.
LOU: It found a spot, Pat. The spot does not appear particularly strategic. The Mule has decided it is strategic. The Mule's decisions in this area are final.`,
      `PAT: There's Colby —
LOU: The Mule does not have a plan, Pat. It has a stance. The stance is: here. Planted. Unmovable. For as long as necessary.
PAT: I've covered a lot of sports.
LOU: And?
PAT: I've never seen an animal come in with less strategy and more commitment.`,
      `PAT: The Mule on the field — and Lou, I think it's already — is it digging in?
LOU: It's digging in, Pat. Before anything has happened. It is pre-digging-in.
PAT: I don't know what to do with that.
LOU: Neither does the opponent, Pat. That's rather the point.`,
    ],
    action: [
      `PAT: The opponent pushes — the Mule doesn't move —
LOU: The Mule was bred specifically to not move, Pat. This is not stubbornness in the conventional sense. This is engineering.
PAT: It absorbs it.
LOU: Completely. Without complaint. The Mule does not move, Pat.`,
      `PAT: And the Mule kicks —
LOU: There it is, Pat.
PAT: Where did that come from?
LOU: Nowhere, Pat. That is the point of the kick. It comes from nowhere, high and wide, and the arc of it is final in the way that mule kicks are final. Not elegant. Not clever. Just conclusive.
PAT: You mess with a mule.
LOU: You mess with a mule, Pat.`,
      `PAT: The Mule shoves back —
LOU: There is no technique to that, Pat.
PAT: None whatsoever.
LOU: There does not need to be. There is a lot of mule. The Mule shoves back with its full bulk and that is a complete sentence.`,
    ],
    overthink: [
      `PAT: The Mule is down, Lou —
LOU: The Mule gets up, Pat.
PAT: It's — yeah, it's getting up.
LOU: These are the same motion, Pat. Practically speaking. Separated only by a brief pause.
PAT: What does it do with the pause?
LOU: Nothing, Pat. The Mule reaches for Foucault — just kidding. The Mule reaches for its feet. This is faster.
PAT: No spiraling.
LOU: The Mule, Pat, does not spiral. This is its competitive advantage.`,
      `PAT: Colby is on the ground —
LOU: And getting up, Pat. Watch.
PAT: Is it — did it briefly consider —
LOU: I think for one moment, Pat, the Mule considered whether there was a philosophical dimension to this situation.
PAT: And?
LOU: And then it kicked and the philosophical dimension resolved itself.
PAT: The kick solves most things.
LOU: For the Mule, Pat, the kick solves most things.`,
      `PAT: The Mule is down and — is it thinking, Lou?
LOU: Briefly, Pat. The coach told me — sometimes the Mule goes down and there's a moment where you can see it wondering if there's a smarter approach.
PAT: Is there a smarter approach?
LOU: And then it kicks, Pat. Every time. The smarter approach is the kick.
PAT: There's the kick.
LOU: There's the kick.`,
    ],
    win: [
      `PAT: Colby wins tonight —
LOU: The Mule returns to its position, Pat.
PAT: Right back to the spot.
LOU: The field is emptying around it. The Mule remains planted, Pat. In case anyone wants to try again.
PAT: Does anyone ever try again?
LOU: Not usually, Pat. Not usually.`,
      `PAT: And Colby takes it —
LOU: The Mule wins by refusing the premise that it could lose, Pat. This is not courage. It is not strategy.
PAT: What is it?
LOU: The Mule simply did not consider the alternative.
PAT: That's something.
LOU: It really is, Pat.`,
      `PAT: Colby prevails —
LOU: The Mule is already at the gym, Pat.
PAT: Already.
LOU: The gym opens at five a.m. Someone was already there this morning before the Mule arrived, Pat.
PAT: Who was there before the Mule?
LOU: Nobody knows, Pat. Nobody has ever found out.`,
    ],
    loss: [
      `PAT: Colby falls tonight — and Lou, the Mule is not leaving the field —
LOU: No, Pat.
PAT: Officials are — they're going over there —
LOU: This happened in the regional semifinals three years ago, Pat. The Mule lost and stood there for twenty-two minutes. They eventually had to get the whole rugby team out there.
PAT: The rugby team.
LOU: The whole team, Pat. It took a while to resolve.
PAT: It's still not moving.
LOU: It is not moving. This is going to take a while.`,
      `PAT: That's a loss for Colby — and the Mule, Lou —
LOU: The Mule has been told to leave the field, Pat.
PAT: And?
LOU: The Mule does not immediately leave the field, Pat. This is a process. It will conclude eventually.
PAT: How long does it usually take?
LOU: Longer than you'd think, Pat. Longer than you'd think.`,
    ],
  },

  HAM: {
    pregame: [
      `LOU: Pat, Hamilton College. The Continental.
PAT: Alex.
LOU: They call the mascot Alex, Pat. After Alexander Hamilton. Who Hamilton College is named after. Yes, that Alexander Hamilton.
PAT: The musical.
LOU: The historical figure who inspired the musical. Yes.
PAT: This is a lot of lineage.
LOU: It is a lot of lineage, Pat, and the Continental carries every bit of it.`,
      `LOU: I spoke with the Hamilton coaching staff before the game, Pat.
PAT: What did they tell you?
LOU: They said the Continental opens with words. Always. This is its preference and also its warning.
PAT: Does it help?
LOU: The opponents usually find themselves convinced against their will, Pat. And then confused about how that happened.`,
      `LOU: Pat, I want to note something I observed in warmups.
PAT: Go ahead.
LOU: The Continental was writing something.
PAT: During warmups.
LOU: During warmups. I asked what it was writing. It said — and I'm quoting — 'A response to the situation.' I said what situation. It said, 'The situation that is about to occur.' Pat, it was writing the account before the event happened.
PAT: That's confidence.
LOU: That's Hamilton, Pat.`,
    ],
    opening: [
      `PAT: Hamilton's Continental on the field —
LOU: And already composing something, Pat.
PAT: What is it composing?
LOU: Either an opening argument or a letter to a future generation. Possibly both. The Continental does not distinguish between these activities.
PAT: Is that the tri-corner hat?
LOU: It is the tri-corner hat, Pat. And I'll tell you — if the wind picks up, that hat becomes a serious liability.`,
      `PAT: There's Hamilton —
LOU: Opens with words, Pat. As the coaching staff told me.
PAT: I can hear it from here.
LOU: The words are well-constructed, Pat. The opponent appears to be listening.
PAT: Against its will?
LOU: Against its will, Pat. Yes.`,
      `PAT: The Continental enters — and it's fast, Lou —
LOU: The Continental flanks left, Pat, with a speed that surprises everyone.
PAT: Including historians?
LOU: Including historians, Pat.`,
    ],
    action: [
      `PAT: The Continental is writing something —
LOU: Mid-fight, Pat.
PAT: Mid-fight.
LOU: This is either a distraction technique or compulsion, Pat. Either way it works. The opponent is watching the writing. The opponent has forgotten to move.
PAT: It's working.
LOU: The pen, as it turns out, is mightier than several things. The Continental has always believed this. Tonight it is proving it.`,
      `PAT: What a pivot —
LOU: The Continental pivots rhetorically, Pat. Abandons its opening position, adopts a stronger one, and pushes from there.
PAT: That's faster than it sounds.
LOU: It is always faster than it sounds, Pat.`,
      `PAT: The Continental flanks —
LOU: With a speed that surprises everyone, including historians, Pat.
PAT: You mentioned that.
LOU: It bears repeating.`,
    ],
    overthink: [
      `PAT: The Continental is down, Lou —
LOU: It's composing something, Pat.
PAT: Now?
LOU: It hit the ground and immediately started composing, Pat. I believe it's drafting a new Federalist Paper.
PAT: While it's down.
LOU: The coach told me — every time the Continental takes a real hit, it reaches for the Federalist Papers. Number fifty-one specifically.
PAT: 'If men were angels, no government would be necessary.'
LOU: That's the one, Pat. It cannot immediately apply it to the fight. But it gets up anyway.
PAT: It's getting up.
LOU: It is writing its way out of this in real time, Pat. This should not work. It is working. Hamilton would have understood this.`,
      `PAT: Hamilton is on the ground —
LOU: Down, Pat. Reaches for the Federalist Papers.
PAT: Every time?
LOU: Every single time. Number fifty-one. 'If men were angels, no government would be necessary.' The Continental cannot immediately apply this to the fight.
PAT: Does it matter?
LOU: It gets up anyway, Pat. The reasoning catches up later.`,
      `PAT: The Continental takes a hit and — Lou, it's writing something —
LOU: It composes an actual sentence about what just happened, Pat. This takes a few seconds.
PAT: Are the seconds worth it?
LOU: The seconds are always worth it for the Continental, Pat. That's the thing.`,
    ],
    win: [
      `PAT: Hamilton wins tonight —
LOU: The Continental is already drafting the account of it, Pat.
PAT: Already.
LOU: It started drafting during the final exchange. It will be the best-written win in this tournament.
PAT: Anyone going to read it?
LOU: No one outside Clinton, New York, Pat. No one outside Clinton, New York.`,
      `PAT: Hamilton takes it —
LOU: The account of the victory, Pat, is honestly going to be better than the victory.
PAT: Is that a problem?
LOU: This is the Hamilton condition, Pat. They've made peace with it.`,
      `PAT: And that's Hamilton —
LOU: You know what I noticed, Pat? The Continental never used the musket.
PAT: It has a musket?
LOU: It has a musket, Pat. And a sword. Never once considered either of them.
PAT: Went with words.
LOU: Always goes with words. Always works.`,
    ],
    loss: [
      `PAT: Hamilton falls tonight —
LOU: The loss is beautifully documented, Pat.
PAT: Already?
LOU: Already. Fourteen hundred words. The loss is still a loss.
PAT: Fourteen hundred words.
LOU: The Continental composes something about it that future generations will find instructive, Pat. The future generations will be a very small seminar.`,
      `PAT: That's a loss for Hamilton —
LOU: You know what I'll say about the Continental, Pat?
PAT: What's that?
LOU: It lost. And the account of the loss is going to be extraordinary. No one outside Clinton, New York will read it. That does not make it less extraordinary.
PAT: That's very Hamilton.
LOU: That is very Hamilton, Pat.`,
    ],
  },

  BAT: {
    pregame: [
      `LOU: Pat, the Bates Bobcat. I want to tell you something about this animal before we get started.
PAT: Go ahead.
LOU: I couldn't find it in warmups.
PAT: You couldn't find it.
LOU: It was there, Pat. I know it was there. I just couldn't locate it. And then I felt like something was watching me. And I looked around. And there it was. It had been there the whole time.
PAT: How long?
LOU: I don't know, Pat. I don't know.`,
      `LOU: The coaching staff told me something interesting about the Bobcat before the game, Pat.
PAT: What's that?
LOU: They said it's an opportunistic hunter. Adaptable. Very good at assessing pace and finding the weak link.
PAT: That sounds like a real animal.
LOU: It is a real animal, Pat. That's what makes it unusual in this conference.`,
      `LOU: The Bobcat comes out of Lewiston-Auburn, Pat.
PAT: Lewiston-Auburn, Maine.
LOU: LA, the locals call it, Pat. It is a city that has prepared this animal for conditions most of its opponents have never encountered.
PAT: Character-building.
LOU: The specific kind of character-building that comes from training somewhere nobody else wanted to train, Pat. And finding it useful.`,
    ],
    opening: [
      `PAT: The Bates Bobcat on the field — and Lou, I'm already having trouble tracking it —
LOU: The Bobcat is already in position by the time anyone looks for it, Pat. This is its talent. It is also its entire personality.
PAT: It's just — there.
LOU: It arrived without announcement. The opponent is still processing the entrance and the Bobcat is already somewhere else, assessing.`,
      `PAT: There's Bates —
LOU: The Bobcat comes out of Lewiston-Auburn with a specific energy, Pat.
PAT: What kind of energy?
LOU: The energy of something that has trained in conditions nobody else wanted to train in, Pat. And found it useful.`,
      `PAT: The Bobcat entering the field — Lou, it always goes left —
LOU: Always the left, Pat. The coaching staff confirmed this. I asked if it was tactical.
PAT: What did they say?
LOU: They said it likes to be in the left of most situations, Pat. Tactically and otherwise.`,
    ],
    action: [
      `PAT: The Bobcat closes the gap —
LOU: Before the gap knows it's closing, Pat. This is not speed so much as the absence of hesitation.
PAT: Instant.
LOU: The Bobcat does not waste time deciding, Pat. It assesses. It commits. It is already there.`,
      `PAT: And someone grabbed for the tail — wait —
LOU: There is no tail, Pat.
PAT: There's no tail?
LOU: Bobcats don't have tails, Pat. The Bobcat has been waiting for someone to try that.
PAT: The opponent is — confused.
LOU: The opponent is very confused, Pat. This is the Bobcat's favorite moment.`,
      `PAT: The Bobcat slashes —
LOU: Once, Pat. And withdraws before the opponent can locate the source. The opponent looks right.
PAT: The Bobcat is left.
LOU: The Bobcat is always left, Pat.`,
    ],
    overthink: [
      `PAT: The Bobcat is down, Lou —
LOU: And up, Pat.
PAT: Already?
LOU: The coaching staff told me — the Bobcat practices this, Pat. Not intentionally. Just by being from where it's from.
PAT: Lewiston.
LOU: Lewiston-Auburn, Pat. You go down. You get up. It's a reflex. The Bobcat is already finding the weak link for its next approach.`,
      `PAT: Bates takes a hit there —
LOU: The Bobcat absorbs it, Pat. With the matter-of-fact acceptance of something that grew up in Lewiston, Maine, and found it character-building.
PAT: It doesn't complain.
LOU: The Bobcat does not complain, Pat. It assesses. It adapts. It finds the next available weakness. This is what opportunistic hunters do.`,
      `PAT: The Bobcat is pressed into a corner, Lou —
LOU: That's the wrong place to press a Bobcat, Pat.
PAT: Why's that?
LOU: Because that's when they do the thing, Pat. The thing that bobcats do when pressed into corners.
PAT: What thing?
LOU: The opponent is currently finding out, Pat.`,
    ],
    win: [
      `PAT: Bates wins tonight —
LOU: The Bobcat is friendly about it, Pat.
PAT: Friendly.
LOU: Which is somehow the most unsettling part.
PAT: You'd expect —
LOU: You'd expect something, Pat. The Bobcat just — stops. When the fight is over, it stops. And waits to see if there's anything else.
PAT: Is there anything else?
LOU: There is not, Pat. Bates wins.`,
      `PAT: And that's Bates —
LOU: The Bobcat wins without making a production of it, Pat. It simply stops when the fight is over.
PAT: And now?
LOU: Now it offers the opponent a meal, Pat. Bowdoin has won awards for campus food. The Polar Bear extends the invitation.
PAT: That's — gracious.
LOU: That's Bowdoin, Pat.`,
      `PAT: Bates takes it —
LOU: They desperately wish, Pat, that someone outside of Maine could be persuaded to care.
PAT: Do they know we're covering it?
LOU: I think they know, Pat. I think that counts for something.`,
    ],
    loss: [
      `PAT: Bates falls tonight —
LOU: The Bobcat loses, Pat. It is genuinely fine about this.
PAT: Genuinely?
LOU: Genuinely fine. Which is either a character strength or a tell, Pat. I've never been able to figure out which.
PAT: Some would say the same about Bates generally.
LOU: Some would say the same, Pat.`,
      `PAT: That's a loss for Bates —
LOU: Nobody outside of Maine, Pat, is going to be persuaded to care about this result.
PAT: Is that a consolation?
LOU: In a loss, Pat, it absolutely is. Nobody's watching. Nobody's judging. Just get back up and do the work. Very Maine.
PAT: Very Maine.
LOU: Very Maine.`,
    ],
  },

  TRI: {
    pregame: [
      `LOU: Pat, the Trinity Bantam. Rooster. I need to tell you — it was crowing at five-thirty this morning.
PAT: Five-thirty.
LOU: In the morning, Pat. I was told this is every morning. Several of the other schools have filed complaints.
PAT: What happens with the complaints?
LOU: The Bantam crows, Pat. The complaints are noted.`,
      `LOU: I want to address the blazer before we start, Pat.
PAT: Please.
LOU: The Bantam is wearing a blazer.
PAT: I noticed.
LOU: It did not take it off for warmups, Pat. I asked the coaching staff if it would take it off for the match.
PAT: What did they say?
LOU: They said, 'No.'
PAT: Just — no.
LOU: Just no, Pat. The blazer is real. The blazer is not ironic. The Bantam is not aware that the blazer could be ironic.`,
      `LOU: Pat, here's what you need to know about the Bantam going in.
PAT: Hit me.
LOU: It is very small. It has a significant chip on its shoulder about being very small. And it has been sharpening its spurs since before dawn.
PAT: Since before dawn.
LOU: The Bantam woke up early, Pat. It always wakes up early. And there's nothing else to do at that hour, so.
PAT: So it sharpens the spurs.
LOU: It sharpens the spurs, Pat.`,
    ],
    opening: [
      `PAT: The Bantam enters — crowing, Lou —
LOU: It woke up early, Pat, and for the Bantam, it is always dawn somewhere. Several people in the stands are already irritated.
PAT: I can tell.
LOU: The Bantam does not register irritation, Pat. It crows. This is what it does.`,
      `PAT: There's the Trinity Bantam — Lou, is that a blazer —
LOU: It is a blazer, Pat.
PAT: It didn't take off the blazer.
LOU: It did not take off the blazer, Pat.
PAT: For the competition.
LOU: For the competition. The blazer is staying on, Pat. This is a preppy school. This is what a preppy school sends onto the field.
PAT: Remarkable.
LOU: Founded to rival Yale, Pat. Still at it.`,
      `PAT: The Bantam on the field — and it's very small, Lou —
LOU: The Bantam knows it's very small, Pat. It has a chip on its shoulder about being very small. It is very angry about being underestimated. And it is already inside the opponent's reach.
PAT: Already.
LOU: The opponent has not finished calculating whether something this small is worth taking seriously, Pat. It was worth taking seriously.`,
    ],
    action: [
      `PAT: The spurs connect —
LOU: They are sharp, Pat. The Bantam has been sharpening those spurs since five-thirty this morning, before anyone else was even awake.
PAT: The early preparation.
LOU: The coach told me — 'You get up that early and there's nothing else to do,' Pat. So it sharpens the spurs.`,
      `PAT: The Bantam crows —
LOU: At this volume, Pat. At this hour. In this context.
PAT: The opponent flinches.
LOU: The Bantam is already moving, Pat.`,
      `PAT: The Bantam pecks —
LOU: With a force that is insulting given the size differential, Pat.
PAT: The opponent didn't expect —
LOU: The opponent did not expect precision from something this angry, Pat. That is the recurring error.`,
    ],
    overthink: [
      `PAT: The Bantam goes airborne — not by choice —
LOU: Entirely by force, Pat. And lands — how far is that —
PAT: At least ten feet.
LOU: Ten feet, Pat. In the blazer which is now somewhat disheveled.
PAT: Is it —
LOU: It's brushing the mud off the blazer, Pat.
PAT: Now?
LOU: Priority one, Pat. Then it's going to hurl itself back at the opponent.
PAT: Here it comes.
LOU: With a force that has no business coming from something that just landed ten feet away in a disheveled blazer, Pat.`,
      `PAT: The Bantam is down and — Lou, what is that sound —
LOU: That is the sound of an incensed rooster, Pat.
PAT: I've never heard a rooster sound like that.
LOU: I don't think a rooster has been that mad before, Pat. The only word I can think of is incensed. That is an incensed cock-a-doodle-doo.
PAT: It's getting up.
LOU: Still making the sound, Pat. It's getting up still making the sound.`,
      `PAT: Wind catches the Bantam mid-approach —
LOU: Redirects it fifteen degrees, Pat.
PAT: Significant.
LOU: The Bantam adjusts mid-air with a fury, Pat, that is disproportionate to the size of the bird producing it.
PAT: Coming in from the new angle.
LOU: The Bantam adapts, Pat. It is small. It is furious. And it adapts.`,
    ],
    win: [
      `PAT: Trinity wins tonight —
LOU: The Bantam crows, Pat.
PAT: It's been crowing since dawn.
LOU: And will continue until someone makes it stop, Pat. No one has managed that yet.
PAT: Founded to rival Yale.
LOU: Founded to rival Yale, Pat. Still at it. Blazer slightly damaged. Still at it.`,
      `PAT: And that's Trinity —
LOU: The Bantam wins by ignoring its naysayers, Pat. This is the Trinity condition.
PAT: The Trinity condition.
LOU: Very small. Very blazered. Very won.`,
      `PAT: Trinity takes it —
LOU: The Bantam stands on the field, Pat. Very small. Blazer slightly damaged. Crowing.
PAT: Founded to rival Yale.
LOU: Founded to rival Yale, Pat. Still at it.`,
    ],
    loss: [
      `PAT: Trinity falls tonight —
LOU: The Bantam disputes this, Pat.
PAT: The result is — the result is final, Lou.
LOU: The Bantam disputes it, Pat. The dispute is loud. The dispute is ongoing.
PAT: It's still crowing.
LOU: It's going to be crowing for a while, Pat. I'd plan for that.`,
      `PAT: That's a loss for Trinity —
LOU: The Bantam, Pat, has filed something.
PAT: Filed what?
LOU: What exactly is unclear, Pat. The filing is energetic.
PAT: Is there a process for this?
LOU: There is now, Pat. The Bantam has created one.`,
    ],
  },

  TUF: {
    pregame: [
      `LOU: Pat, Tufts University. Jumbo. I want to address the origin story before we start.
PAT: Please.
LOU: Jumbo was purchased by P.T. Barnum in 1882. That is the most clarifying biographical detail in this entire tournament.
PAT: Tufts has had time to reconsider.
LOU: A hundred and forty years, Pat. They have chosen full commitment.
PAT: Respect.
LOU: I think it is, actually.`,
      `LOU: I tried to get a pregame comment from Jumbo, Pat.
PAT: How did that go?
LOU: The trunk swept in a wide arc, Pat. Part greeting, part threat assessment, part theatrical gesture.
PAT: Theatrical.
LOU: P.T. Barnum, Pat. It's in the DNA. Jumbo noted the crowd's response. Jumbo always notes the crowd's response.`,
      `LOU: Pat, some people have asked whether Tufts should even be in the NESCAC.
PAT: They're a university, not a liberal arts college.
LOU: Correct, Pat. I asked the Jumbo about this before the game.
PAT: What did it say?
LOU: The trunk moved, Pat. I interpreted it as 'the question has been heard and filed.'
PAT: Jumbo never forgets.
LOU: The elephant never forgets, Pat. That is not a metaphor. That is the actual cognitive situation.`,
    ],
    opening: [
      `PAT: Jumbo entering the field — Lou, how is it —
LOU: I'll tell you how it's getting in, Pat. There was not previously an opening in the field fence on that side.
PAT: There is now.
LOU: There is now, Pat. When something that large decides to be somewhere, the somewhere adjusts.`,
      `PAT: There's Jumbo —
LOU: The trunk sweeps out in a wide arc, Pat. Part greeting, part threat assessment, part theatrical gesture that P.T. Barnum would have recognized immediately.
PAT: The crowd is responding.
LOU: Jumbo notes the crowd's response, Pat. Jumbo always notes the crowd's response. This is the thing about Tufts — it wants to be respected. It is watching to see if it is being respected.`,
      `PAT: Tufts is on the field —
LOU: And Boston, Pat, is a train ride away.
PAT: What does that have to do with —
LOU: Harvard is on that train, Pat. Harvard does not know Tufts is on that train. Jumbo knows this. Jumbo thinks about this. Jumbo is on the field now and thinking about it still.`,
    ],
    action: [
      `PAT: The trunk connects —
LOU: Wide arc, Pat. Final. And slightly theatrical, which is appropriate for an animal with Jumbo's origins.
PAT: The showmanship.
LOU: The showmanship is not separate from the attack, Pat. It is the attack.`,
      `PAT: And Jumbo sits —
LOU: Pat.
PAT: What?
LOU: That is devastating.
PAT: It just — sat.
LOU: The consequence of that much mass arriving at that location, Pat. This is not a technique taught anywhere. But I'll tell you, it puts me in mind of something.
PAT: What's that?
LOU: The ringmaster, Pat. The old circus act — elephant sits on cue. I think Jumbo knows exactly what it's doing.`,
      `PAT: Jumbo sweeps low with the trunk —
LOU: Covers a surprising amount of field, Pat. Leaves very little room for a response.
PAT: Impressive range.
LOU: The trunk is a mid-range weapon, a greeting device, and a theatrical prop, Pat. It is doing a lot of work.`,
    ],
    overthink: [
      `PAT: And Jumbo is down — Lou, that takes a while —
LOU: The going-down takes a while, Pat. And makes a sound. The sound echoes.
PAT: The crowd is quiet.
LOU: And the getting-up is also going to take a while, Pat. The crowd stays quiet for both.
PAT: What's Jumbo thinking right now, Lou?
LOU: Pat, the elephant never forgets. That is not a figure of speech. That is the actual cognitive situation. Right now, Jumbo is remembering every time something like this has happened before. And how it ended.
PAT: And how did it end?
LOU: It ended with Jumbo getting up, Pat. Every time.
PAT: There it is.
LOU: There it is.`,
      `PAT: Jumbo takes a hit and — Lou, I spoke with the coaching staff —
LOU: So did I, Pat. They told me something interesting.
PAT: What's that?
LOU: They said no one holds a grudge longer than Jumbo, Pat. No one.
PAT: The elephant never forgets.
LOU: I asked the coach — has Jumbo ever let something go? The coach thought for a long time, Pat.
PAT: And?
LOU: And the coach said, 'Define letting go, Lou.' That was the answer, Pat.`,
      `PAT: Jumbo is on the ground —
LOU: And filing this moment away, Pat.
PAT: Filing it.
LOU: Comprehensively, Pat. The opponent will hear about this. Maybe not today. Maybe not this season. But the elephant never forgets.
PAT: That's — ominous.
LOU: It's meant to be, Pat.`,
    ],
    win: [
      `PAT: Tufts wins tonight —
LOU: Jumbo remembers this, Pat.
PAT: It does.
LOU: Jumbo will remember this for a very long time, Pat. The opponent is advised to keep this in mind.
PAT: Noted.
LOU: P.T. Barnum, somewhere, is satisfied, Pat.
PAT: Is that complicated?
LOU: That feeling, Pat, is very complicated.`,
      `PAT: And that's Tufts —
LOU: You know what I thought I heard from Jumbo, Pat?
PAT: What?
LOU: Right after the win. Very quietly. 'There's a sucker born every minute.'
PAT: Lou — that's a P.T. Barnum quote.
LOU: It is, Pat. Jumbo looked around immediately like it hadn't said anything.
PAT: The complicated legacy.
LOU: Very complicated legacy, Pat. Very complicated.`,
      `PAT: Tufts prevails —
LOU: The medical school is still there, Pat.
PAT: It is.
LOU: The Fletcher School is still there. The engineering program is still there. Tufts is a university, Pat, in a conference of colleges. And tonight it won.
PAT: Properly respected?
LOU: Getting there, Pat. Getting there.`,
    ],
    loss: [
      `PAT: Tufts comes up short tonight —
LOU: Jumbo will not forget this, Pat.
PAT: The elephant never forgets.
LOU: An elephant never forgets, Pat. The opponent should factor this into their planning for any future encounter.
PAT: Noted.
LOU: I mean it, Pat.`,
      `PAT: That's a loss for Tufts —
LOU: The medical school is still there, Pat.
PAT: It is.
LOU: The Fletcher School is still there. And I'll tell you something — I think Jumbo is already wondering why it's even in this conference.
PAT: The NESCAC.
LOU: Pat, Tufts is a university. Tonight it lost to a liberal arts college. I think we're going to see some reframing happening shortly.
PAT: Already?
LOU: The trunk is moving in a way that suggests active reframing, Pat. Yes.`,
    ],
  },

  CON: {
    pregame: [
      `LOU: Pat, Connecticut College. The Camel. I need to say something upfront.
PAT: Go ahead.
LOU: The Camel is not from Connecticut.
PAT: No.
LOU: Or North America, Pat.
PAT: Also no.
LOU: I asked the coaching staff how a preppy liberal arts college in New London, Connecticut ended up with a camel as its mascot.
PAT: What did they say?
LOU: They said, 'It's a long story, Lou.'
PAT: Is it?
LOU: They didn't tell it, Pat.`,
      `LOU: I noticed something on the Camel's water bottle before the game, Pat.
PAT: What was that?
LOU: A quote. 'One must imagine Sisyphus happy.' Albert Camus.
PAT: Camus. On the water bottle.
LOU: On the water bottle, Pat. I mention this because when the Camel goes still during this match — and I think it might — I want you to know what it might be thinking about.
PAT: Sisyphus.
LOU: Sisyphus, Pat.`,
      `LOU: The Coast Guard Academy is literally next door to Connecticut College, Pat.
PAT: Right next door.
LOU: Midshipmen in uniform. Walking around New London. And the Camel coexists with this every day, Pat. I asked the Camel if the Coast Guard ever seemed impressed.
PAT: What did it say?
LOU: It looked toward the Coast Guard Academy for a long moment, Pat. And then it looked at the field. I don't know what to make of that.`,
    ],
    opening: [
      `PAT: The Camel walking onto the field in New London —
LOU: Which is not where camels are from, Pat.
PAT: No.
LOU: And has never been where camels are from. The Camel appears to have accepted this.
PAT: Philosophical equanimity?
LOU: Bordering on unsettling, Pat.`,
      `PAT: There's Connecticut College —
LOU: Two humps, Pat. Wrong continent. Unclear origin story.
PAT: And yet here it is.
LOU: And yet here it is. The Camel has been asked, implicitly, by its environment every single day of its life why it is here, Pat. And it has made its peace with not having a clean answer.`,
      `PAT: The Camel on the field — Lou, the humps —
LOU: Create a silhouette, Pat, that nobody in the stands was quite prepared for.
PAT: Nobody prepared for the humps.
LOU: Nobody ever is, Pat. And I'll just say — I think there's something about the entrance angle and the camel toe situation —
PAT: Lou.
LOU: I'm just making an observation about the approach to the field, Pat.`,
    ],
    action: [
      `PAT: The Camel shoves with the neck —
LOU: Which is long, Pat. And has more force behind it than the geometry suggests.
PAT: Significant reach.
LOU: Significant reach, Pat.`,
      `PAT: And — it spits —
LOU: Pat, I want to note — you do not want to know what that spit is made of.
PAT: Lou —
LOU: The Camel was provoked, Pat. It had been storing that. A camel drinks, and then it holds reserves. And then when provoked —
PAT: The provocation has consequences.
LOU: The consequences are olfactory, Pat. Very significantly olfactory.`,
      `PAT: The Camel kneels —
LOU: Tactical choice or structural necessity, Pat. Hard to say.
PAT: And rises —
LOU: With a leverage that catches the opponent completely off-guard, Pat. The opponent did not know how to respond to a kneeling camel. This turns out to have been a critical gap in their preparation.`,
    ],
    overthink: [
      `PAT: The Camel is down, Lou — and it's kneeling —
LOU: Which is a problem, Pat.
PAT: How do you get a kneeling camel up?
LOU: You don't, Pat. That's rather the thing about kneeling camels. The opponent is standing there. It has no idea what to do with this.
PAT: Neither do the officials.
LOU: Neither do the officials, Pat. The Camel is — I think it's considering something.
PAT: The Camus?
LOU: Could be the Camus, Pat. 'One must imagine Sisyphus happy.' It's on the water bottle. The Camel considers this.
PAT: And?
LOU: And it gets up, Pat. The Camel gets up.`,
      `PAT: And the Camel goes still, Lou —
LOU: You know what I think it's doing, Pat?
PAT: Tell me.
LOU: I think it's consulting the water bottle quote, Pat. The Camus. The coach told me — sometimes in training, when things get hard, the Camel just stops and goes somewhere internal. They've learned to wait.
PAT: How long do they wait?
LOU: However long it takes, Pat. The Camel, built for deserts, has patience in reserves.`,
      `PAT: The Camel is losing ground, Lou —
LOU: And accepting it, Pat. With the serenity of something that has been out of its habitat for so long that habitat has become a flexible concept.
PAT: Philosophical.
LOU: The Camel has made its peace with a lot of things, Pat. This is one more.`,
    ],
    win: [
      `PAT: Conn College wins tonight —
LOU: The Camel is somewhat surprised, Pat.
PAT: It is?
LOU: It is pleased, Pat. And I think — yes — it's looking toward the Coast Guard Academy.
PAT: What do you think it's wondering?
LOU: I think it's wondering if those snobs at the Coast Guard will finally be impressed, Pat.
PAT: Will they be?
LOU: Unknown, Pat. Unknown.`,
      `PAT: And that's Connecticut College —
LOU: The Camel outlasts, Pat. This was always the plan.
PAT: It was?
LOU: The plan required patience, Pat. The Camel, built for crossing deserts, has patience in reserves. It always had patience in reserves.`,
      `PAT: Conn College prevails —
LOU: Pat, someone on Reddit gave Conn College a shoutout as 'rising' last week.
PAT: Rising.
LOU: The Camel has been waiting for this, Pat. I can tell from the expression.`,
    ],
    loss: [
      `PAT: Connecticut College falls tonight —
LOU: The Camel loses and reframes this thoughtfully, Pat.
PAT: Already.
LOU: The Honor Code requires honesty, Pat. The Camel is honest about what happened. And — I've seen this before — it is also somehow genuinely okay.
PAT: Genuinely?
LOU: Genuinely okay, Pat. The Arboretum is still there.
PAT: Seven hundred and fifty acres.
LOU: The Camel walks back into it, Pat. The Arboretum is genuinely beautiful. This is not nothing.`,
      `PAT: That's a loss for Conn College —
LOU: One must imagine Sisyphus happy, Pat.
PAT: Lou —
LOU: It's on the water bottle, Pat. I think the Camel is thinking about it right now.
PAT: Does it help?
LOU: The Camel gets up, Pat. Every time. So yes.`,
    ],
  },
};

// ─── Narration ────────────────────────────────────────────────────────────────

export function narrate(result: BattleResult, openingMove: OpeningMove = 'physical'): Beat[] {
  const { winner, loser } = result;
  const location = SCHOOL_LOCATIONS[winner.id] ?? 'the field';
  const weatherType = pick(WEATHER_TYPES);

  function resolve(s: string): string {
    return s
      .replace(/\[location\]/g, location)
      .replace(/\[Animal A\]/g, dn(winner))
      .replace(/\[Animal B\]/g, dn(loser));
  }

  const wPool = SCHOOL_POOLS[winner.id];
  const lPool = SCHOOL_POOLS[loser.id];

  // Beat 1 — SCENE: NESCAC banter + weather
  const weatherPool = WEATHER_OPENERS[weatherType];
  const sceneContent = [
    pick(NESCAC_BANTER),
    weatherPool?.length ? resolve(pick(weatherPool)) : '',
  ].filter(Boolean).join('\n\n');

  // Beat 2 — ENTRANCE: both schools' pregame scouting
  const entranceParts: string[] = [];
  if (wPool) entranceParts.push(pick(wPool.pregame));
  if (lPool) entranceParts.push(pick(lPool.pregame));
  const entranceContent = entranceParts.join('\n\n');

  // Beat 3 — FIRST EXCHANGE: opening-move-influenced action
  // PHYSICAL → winner sets physical tone; PSYCHOLOGICAL → loser tries first; CHAOS → random
  let exchangeContent = '';
  if (openingMove === 'physical' && wPool) {
    exchangeContent = pick(wPool.opening);
  } else if (openingMove === 'psychological' && lPool) {
    exchangeContent = pick(lPool.opening);
  } else {
    // chaos or fallback: randomly pick from either pool
    const opts = [wPool && pick(wPool.opening), lPool && pick(lPool.opening)].filter(Boolean) as string[];
    exchangeContent = pick(opts.length ? opts : ['PAT: They meet.\nLOU: Something happens.\nPAT: Yes.']);
  }

  // Beat 4 — THE TROPE: always fire overthink from the higher-ranked (better) school
  const higherRanked = winner.stats.ranking <= loser.stats.ranking ? winner : loser;
  const tropePool = SCHOOL_POOLS[higherRanked.id];
  const tropeContent = tropePool?.overthink.length
    ? pick(tropePool.overthink)
    : (wPool?.overthink.length ? pick(wPool.overthink) : '');

  // Beat 5 — WINNER CALL (also the winner screen)
  const winnerParts: string[] = [];
  if (wPool) winnerParts.push(pick(wPool.win));
  if (lPool) winnerParts.push(pick(lPool.loss));
  const winnerContent = winnerParts.join('\n\n');

  const beats: Beat[] = [
    { id: 'scene',    content: sceneContent },
    { id: 'entrance', content: entranceContent },
    { id: 'exchange', content: exchangeContent },
    ...(tropeContent ? [{ id: 'trope' as const, content: tropeContent }] : []),
    { id: 'winner',   content: winnerContent, isWinner: true, winner },
  ];

  return beats;
}
