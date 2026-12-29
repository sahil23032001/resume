# Sahil Jain, product manager portfolio

The site is plain HTML, CSS and JavaScript with no build step. Live at https://sahiljain23.netlify.app

## Read the Room

A boardroom game about product decisions, at `game.html`. You're the PM. Five people want different things and you have 45 minutes. Ask, show evidence, say your piece, then call the vote.

![A result card from the game](assets/images/read-the-room.png)

**The idea:** the AI plays the people, and plain rules count the votes. The model writes what people say and may nudge each person's trust by one step. It never decides who wins, so every vote can be explained and tested.

| File | What it does |
|---|---|
| `boardroom/scenarios.js` | Six of the meetings, as data |
| `boardroom/story.js` | The Lalaji meeting, the twists and the visitors who walk across the table |
| `boardroom/lalaji.js` | Six more Lalaji episodes |
| `boardroom/lalaji-main.js` | The main game: twelve short scenes, one answer each |
| `boardroom/ask-lalaji.js` | Ask Lalaji for leave, work from home, a comp-off or a raise. Groq plays him, the rules count the signatures |
| `boardroom/rules.js` | Time, trust, votes and scoring |
| `boardroom/doodles.js` | Draws and animates the room on a canvas |
| `boardroom/boardroom.js` | Runs the game |
| `boardroom/balance.test.js` | Plays every possible meeting to check that the easy answer is a trap and the best one has to be earned |
| `server/index.js` | Talks to Groq |
| `docs/read-the-room-discovery.md` | Product thinking behind it |

If the server is asleep or Groq is down, the game uses scripted replies and still plays to the end.

### Run it

```
python3 -m http.server 8000          # the site, at localhost:8000/game.html
node boardroom/balance.test.js       # the balance check
GROQ_API_KEY=... node server/index.js
```

### Server settings

| Variable | Default |
|---|---|
| `GROQ_API_KEY` | needed for live replies |
| `GROQ_MODEL` | `openai/gpt-oss-20b`, for replies and coaching |
| `GROQ_WRITER_MODEL` | `openai/gpt-oss-120b`, for writing new meetings |
| `ALLOWED_ORIGIN` | `*`. Set it to the site's address in production |

Fonts: Kalam and Schibsted Grotesk, both under the SIL Open Font License.
