# Demo video script: Earn the Right to Ship

Target length: about 3 minutes. Record at 1080p with the browser at full width. Speak slowly. Each scene lists what is on screen and what you say.

## Before you record

1. **Use REL-2.** It is ready on the demo site (https://one-atlas-qkuz.atlassian.net/browse/REL-2): same title, in Backlog, and still locked. REL-1 already holds your pass, so don't use it. If you need another take after passing on REL-2, create REL-3 the same way.
2. **Pick the right agent.** Ours is now called **Earn the Right to Ship Coach**. The demo site also has an unrelated agent called "Release Gate Coach"; don't use that one.
3. **Do one practice run** on a third work item, so you know what Rovo will ask. Rovo writes new questions each time, so the exact wording will change. The incident page ID is **3604482**.
4. Have these tabs open, in this order:
   - the Confluence incident page (page 3604482);
   - REL-2 in Jira;
   - the workflow editor for the REL space, with the "Done" transition selected.
5. Close notifications, and hide bookmarks and personal tabs.

---

## Scene 1: The problem (0:00 to 0:25)

**On screen:** the Confluence incident page. Scroll slowly through "What went wrong".

**Say:**
> "In March 2025, 37 control units in the field started resetting at random. The cause was a one-line change: capacitor C12 went from 100 to 220 microfarads. It met the ripple target. But it doubled the inrush current to about 18 amps, and that tripped a 5 amp fuse on every cold start.
>
> The change was approved in one day. The lesson was written down in this incident report. And then, like most incident reports, nobody read it again."

## Scene 2: The idea (0:25 to 0:40)

**On screen:** REL-2 in Jira. Point at the title.

**Say:**
> "Here is a new change request. Someone wants to make the same swap again. Earn the Right to Ship makes sure the person approving it has learned from last time, before they can approve it."

## Scene 3: The gate blocks approval (0:40 to 1:00)

**On screen:** open the status menu on REL-2 and choose **Done**. The error message appears. Hold on it for 3 seconds.

**Say:**
> "I try to approve it. Jira blocks me. That's a workflow validator from our Forge app. It checks whether I, the person making this transition, have passed a quiz for this exact work item. I haven't, so approval stays locked."

## Scene 4: Rovo writes a quiz from the incident (1:00 to 1:50)

**On screen:**
1. Open Rovo and select the **Earn the Right to Ship Coach** agent.
2. Click the starter "Quiz me on a past incident before I approve a change".
3. When asked, give the page ID **3604482** and the work item **REL-2**.
4. Rovo reads the page and shows 3 questions.

**Say:**
> "I ask the Earn the Right to Ship Coach, a Rovo agent built into the app. I point it at the incident report. It reads the page and writes three questions, using only what is in that report. These are not trivia. They are the exact things that went wrong: the inrush current, the fuse, the cold-start testing."

**Tip:** if Rovo takes a few seconds, cut the wait out in editing.

## Scene 5: Answer and pass (1:50 to 2:20)

**On screen:**
1. Type your answers in one message, for example "1B, 2A, 3C" (use the right letters for your run).
2. Rovo grades them and shows the **Record result** confirmation. Point out that it carries the work item key and the score, and no account ID.
3. Confirm. Rovo says you passed and that approval is unlocked.

**Say:**
> "I answer. Rovo grades me and asks to save the result. Notice that it never asks who I am. The app takes my identity from the signed-in session, so nobody can pass the quiz on someone else's behalf. Two out of three is a pass."

## Scene 6: The gate opens (2:20 to 2:40)

**On screen:** back to REL-2. Open the status menu and choose **Done**. It moves to Done. Hold for 2 seconds.

**Say:**
> "Back in Jira, I try again. This time the change goes through. Same workflow, same button. The only difference is that I proved I know what went wrong last time."

## Scene 7: How it's built, and close (2:40 to 3:00)

**On screen:** the workflow editor showing the "Earn the Right to Ship gate" validator on the Done transition. Optionally cut to `manifest.yml` for 3 seconds.

**Say:**
> "It's one Forge app with three pieces. A Rovo agent writes the quiz from any Confluence incident page. A Rovo action saves the result in Forge storage. A Jira workflow validator checks that result before approval. Any team can add the gate to any transition in a couple of clicks.
>
> Your incident reports already hold the lessons. Earn the Right to Ship makes sure people learn them before they ship."

---

## How to record (Windows 11, free)

Use **Clipchamp**, which comes with Windows 11 (Start menu > Clipchamp).

1. **Record.** Create a new video, then choose **Record & create > Screen** (or **Screen and camera** if you want your face in a corner). Pick the browser window, turn your microphone on, and record each scene as a separate clip. Short clips are easier to redo.
2. **Voice.** If you'd rather not speak, record the screen without sound, then use **Text to speech** in Clipchamp and paste each scene's "Say" text. Pick one clear English voice and use it for every scene.
3. **Edit.** Put the clips in order and cut out waiting, such as Rovo thinking or pages loading. Add a title card at the start: "Earn the Right to Ship: approval you earn by learning from past incidents". Keep the total **under 5 minutes**; about 3 is ideal.
4. **Music.** Use none, or only Clipchamp's royalty-free stock music. The rules forbid copyrighted music.
5. **Export** at 1080p.

## Upload to YouTube

1. Go to studio.youtube.com and click **Create > Upload videos**.
2. Title: "Earn the Right to Ship: Codegeist 2026". In the description, add the GitHub link: https://github.com/Rubenskiada/earn-the-right-to-ship
3. Choose **No, it's not made for kids**.
4. Visibility: **Public**. The rules require a public video; unlisted doesn't count.
5. Copy the video link into the "Demo video" field in `demo/SUBMISSION.md` and on Devpost.

## Shot list (quick reference)

| # | Time | Screen | Key moment |
|---|------|--------|------------|
| 1 | 0:00 | Confluence incident page | 18 A inrush, 5 A fuse, nobody read it |
| 2 | 0:25 | REL-2 | Same change requested again |
| 3 | 0:40 | REL-2 → Done | **Blocked** message |
| 4 | 1:00 | Rovo agent | Quiz written from the page |
| 5 | 1:50 | Rovo agent | Answers, Record result, passed |
| 6 | 2:20 | REL-2 → Done | **Goes through** |
| 7 | 2:40 | Workflow editor | Three pieces, closing line |

## Notes

- **Don't claim more than the app does.** The quiz is written by Rovo from the page each time, and the gate checks a stored pass. Don't say it "uses AI to judge risk" or "learns" anything.
- If the validator message is cut off on screen, zoom the browser to 110% for scene 3.
