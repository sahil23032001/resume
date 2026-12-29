# Read the Room: discovery notes

An AI boardroom game for a PM portfolio. Audience: recruiters, hiring managers and PMs who arrive from LinkedIn, often on a phone, and give it about three minutes.

## Why the first version was dull

- **One reply was nearly always best.** Choices were labelled "toxic", "cold data" and "align", so the label gave away the answer.
- **Nothing to find out.** The whole problem was on screen at once. Real PM work is learning what people haven't said.
- **No people.** Four circles bounced. Nobody walked in, argued or voted.
- **The AI kept score but never spoke.** Groq returned four numbers, which is the job a language model is worst at.
- **Nothing to share.** A run ended in copied text.

## Ideas

**Product manager**
1. Being right and getting a yes are scored separately.
2. Everyone at the table has a private reason you only hear if you ask.
3. A 45-minute clock, so you can't ask everything.
4. Bring your own dilemma: describe a real problem and the room argues about it.
5. Six weeks later: see what the decision caused.

**Designer**
1. Doodle characters drawn in ballpoint, each with their own walk and habits.
2. People walk in, sit, interrupt each other and raise hands to vote.
3. Before you commit, see how you think each person will vote, but only for people you asked.
4. A result card and short clip made for LinkedIn.
5. The room remembers you in the next meeting.

**Engineer**
1. Groq plays the people. Plain rules count the votes.
2. Every live feature has a scripted version, so the game works when the server is asleep.
3. A canvas drawing engine, so the same scene can be played, saved as an image or recorded.
4. A test that plays every possible meeting to check the balance.
5. Structured replies from the model, checked and clamped on the server.

## The five that got built first

| Idea | Why it leads | What must be true |
|---|---|---|
| Private reasons plus a clock | It is the core of the game: discovery under a time limit | Players ask before they decide |
| Right answer and buy-in scored apart | It is the point a hiring manager remembers | Players see why a good idea lost the vote |
| Doodle people who walk in, argue and vote | It stops the scroll on LinkedIn | Movement reads clearly on a phone |
| Groq plays people, rules keep score | Same principle as CardIQ: the model writes, the rules decide | Replies come back in under about three seconds |
| Bring your own dilemma | Personal, and different for each visitor | Generated meetings are good enough to finish |

## Cheapest tests

1. Send it to five PMs and watch, without explaining. Do they ask someone before calling the vote?
2. Count the share of visitors who finish one meeting. Below half means the opening is too long.
3. Count second meetings. If few people start one, the ending isn't giving them a reason.

## Left out on purpose

Leaderboards (they reward replaying for the answer), accounts, and voice.
