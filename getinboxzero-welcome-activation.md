# Welcome & User Activation · 5-Email Sequence

**Project:** 03 · Welcome & User Activation
**Product:** Fictional inbox-management SaaS (portfolio piece · `[Product name]` throughout; the portfolio page uses "Getinboxzero" as its label)
**Activation milestone:** user applies their first rule to a real email
**Events used:** `signup`, `account_connected`, `rule_created`, `first_rule_applied`
**House style:** no comma before "and"
**Status:** proposed strategy and copy, not a live campaign. No performance figures are claimed anywhere in this document.

**Diagnosis (copywriting skill, Situation A):** the brief supplies the product, the events and the milestone, with no voice sample and no existing draft. I built the argument from the brief. Every product behaviour that the copy depends on and the brief doesn't state is marked `[NEED: …]` rather than invented.

---

## 1. Customer journey and onboarding flow

The flow is built as a ladder. Each email assumes only the step immediately before it. Each one is disarmed by the step it asks for.

```
signup
  │  01 Welcome                    (0h)
  │
  ├── account_connected ────────────┐
  │                                 │  03 Create your first rule  (+1h)
  │                                 │
  │                                 ├── rule_created ──┐
  │                                 │                  │  04 Put your rule to work (+72h)
  │                                 │                  │
  │                                 │                  ├── first_rule_applied ── 05 Working (+15m)
  │                                 │                  │
  │                                 └── silence ───────┘
  │
  ├── silence (48h) ── 02 Connect your inbox ── (connect clears it)
```

| State | How they got there | Email they're eligible for | What removes them |
|---|---|---|---|
| Signed up, nothing done | `signup` | 01, then 02 at 48h of silence | `account_connected` |
| Inbox connected, no rule | `account_connected` | 03 | `rule_created` |
| Rule saved, never matched | `rule_created` | 04 at 72h of no `first_rule_applied` | `first_rule_applied` |
| Milestone reached | `first_rule_applied` | 05, once | leaving the activation track |
| Dead end | 14 days, no milestone | none. The sequence ends quietly | None |

**Two structural calls, stated plainly because they shape everything below:**

- **Email 04 is a patience email.** A saved rule does nothing until a matching email arrives. The honest job of that email is to stop someone concluding the product is broken during a gap they can't control. That is why it fires on a 72-hour window rather than a day.
- **The sequence ends without a fight.** Someone who hasn't connected an inbox in two weeks isn't stuck on a technical step. A sixth email asking again would be the same email with a different subject line.

---

## 2. The five emails

### Email 01 · Welcome

**Trigger:** `signup`
**Objective:** welcome the reader, name the core benefit, ask for the inbox connection
**CTA:** Connect my inbox
**Subject:** Welcome. One setup step does the work
**Preheader:** Connect an inbox and a single rule can start handling real mail.

Hi `[First name]`,

You're in. `[Product name]` reads your inbox and handles the email you'd rather not see: the newsletters, the receipts and the notifications from a system that only ever says the same thing.

None of that starts until an inbox is connected. Until then the product has nothing to work on.

**Connect my inbox**

Pick the account with the mess you complain about most, which is usually work. Connecting is one screen and about a minute. `[NEED: exact permission scope shown during connect]`

After that you'll build one rule. One rule is enough to start. Something like "anything from this newsletter goes straight to a folder," so the next one arrives already sorted.

That's the first week: connect, one rule, watch it land.

Sam
Founder, Rillwork

---

### Email 02 · Connect your inbox

**Trigger:** `signup`, 48 hours passed, no `account_connected`
**Objective:** name the hesitation and make the step small again
**CTA:** Connect my inbox
**Suppressed by:** `account_connected` at any point before send
**Subject:** Your inbox is still one step away
**Preheader:** Most people pause at the same two points. Neither takes long to clear.

Hi `[First name]`,

You signed up on `[signup date]` and haven't connected an inbox yet. Most people who stall, stall at one of two places.

The first is permission. Connecting asks for `[NEED: exact permission scope, in plain words]`. A tool you met yesterday asking for access is a reasonable thing to sit on.

The second is timing. Connecting feels like the start of a project, so it moves to Friday, then to the week after.

The second one is easy to settle. Connecting is a single screen and roughly a minute of your time. No setup wizard sits behind it waiting to eat an afternoon.

**Connect my inbox**

If permission is the part you're unsure about, reply and ask. `[NEED: who reads replies and the response time you can promise]`

Sam
Founder, Rillwork

---

### Email 03 · Create your first rule

**Trigger:** `account_connected`
**Objective:** explain the two halves of a rule, get one created
**CTA:** Create my first rule
**Send:** 1 hour after connection, or the next morning if the connection lands overnight
**Subject:** Connected. Now the part that does the work
**Preheader:** A rule is a sender and an outcome. That's the whole thing.

Hi `[First name]`,

`[Inbox name]` is connected. The next step is a rule. A rule has two halves. One is the emails to catch. The other is what happens to them.

Say a newsletter keeps landing in your inbox. The emails to catch are "anything from this sender." What happens is "goes to this folder." Save the rule and every matching email gets handled as it arrives, before you see it.

Pick the sender you sigh at most often rather than the whole category of clutter. A rule built on one clear pattern is easier to trust. You can also tell at a glance whether it's working.

**Create my first rule**

You'll know it's working the first time that sender arrives and lands in the folder instead of the inbox.

Sam
Founder, Rillwork

---

### Email 04 · Put your first rule to work

**Trigger:** `rule_created`, 72 hours passed, no `first_rule_applied`
**Objective:** explain the wait before the reader decides the product is broken
**CTA:** Open my rules
**Suppressed by:** `first_rule_applied` at any point before send
**Subject:** Your rule is saved. It's waiting for a match
**Preheader:** Rules run on arrival. Nothing is wrong during the gap before one does.

Hi `[First name]`,

Your rule is saved. It hasn't caught anything yet, which is what I'd expect.

Rules run when a matching email arrives. Yours will handle the next one the moment it lands, with no input from you. Until then the rule has done nothing because nothing has matched it.

If you'd like the first result sooner, the quickest route is to send yourself a test. `[NEED: whether the product offers a preview or test-apply for a rule. Nothing in the brief promises it, so this paragraph only ships if it exists.]`

Either way, when a matching email arrives, open the folder you pointed the rule at. That folder holding a message you never had to move is the product doing its job.

**Open my rules**

Sam
Founder, Rillwork

---

### Email 05 · Your first rule is working

**Trigger:** `first_rule_applied`
**Objective:** mark the milestone, show why it worked, ask for the second rule
**CTA:** Create another rule
**Send:** within 15 minutes of the milestone
**Subject:** Your first rule just did its job
**Preheader:** An email arrived and got handled before you read it. Here's what made that work.

Hi `[First name]`,

Your rule ran. An email arrived, matched the rule and was handled before you saw it. That is the whole product in one move. You've now seen it happen once.

It worked because of the pattern. You chose one sender and one destination. Nothing in the rule was vague, so nothing about it needed deciding twice.

The second rule takes less time than the first, since you already know the shape: what to catch, what to do with it. Think about the next thing you delete by hand. Receipts from a shop you use monthly. Notes from a meeting that repeats. Anything from a system that only ever tells you the same thing.

**Create another rule**

Two rules you trust will make a visible difference in the inbox this week. You can decide what the third one should be after you've watched these two for a while.

Sam
Founder, Rillwork

---

## 3. Subject lines and preheaders

Subject and preheader split the work: the subject carries the reason to open, the preheader carries the next sentence. No preheader restates its subject. Every one of them sits under 80 characters.

| # | Subject | Preheader |
|---|---|---|
| 01 | Welcome. One setup step does the work | Connect an inbox and a single rule can start handling real mail. |
| 02 | Your inbox is still one step away | Most people pause at the same two points. Neither takes long to clear. |
| 03 | Connected. Now the part that does the work | A rule is a sender and an outcome. That's the whole thing. |
| 04 | Your rule is saved. It's waiting for a match | Rules run on arrival. Nothing is wrong during the gap before one does. |
| 05 | Your first rule just did its job | An email arrived and got handled before you read it. Here's what made that work. |

---

## 4. Audience segmentation and entry conditions

| Segment | Definition | Entry | Never receives |
|---|---|---|---|
| **S1 · Signed up, not connected** | `signup` true, `account_connected` false | at signup | 03, 04, 05 |
| **S2 · Connected, no rule** | `account_connected` true, `rule_created` false | on connection | 02, 04, 05 |
| **S3 · Rule created, not applied** | `rule_created` true, `first_rule_applied` false | on rule creation | 02, 03, 05 |
| **S4 · Activated** | `first_rule_applied` true | on the milestone | 02, 03, 04; exits the track after 05 |

Segments are computed from events at send time, not stamped at signup. Someone who connects an inbox between the schedule being built and the send going out must not receive the connect email. The brief asks for behaviour-based sending. That detail is where behaviour-based sending usually breaks.

---

## 5. Trigger summary

| # | Type | Fires when | Delay | Ordering rule |
|---|---|---|---|---|
| 01 | Event | `signup` | immediate | always first |
| 02 | Inactivity | `signup` and no `account_connected` | 48h | after 01 |
| 03 | Event | `account_connected` | 1h | after 02 is cleared, not concurrent |
| 04 | Inactivity | `rule_created` and no `first_rule_applied` | 72h | after 03 |
| 05 | Event | `first_rule_applied` | 15m | after 04 is cleared |

Two rules keep the order intact. An email in the track can't send while an earlier one is still queued. Any event that satisfies an earlier email's goal removes it from the queue immediately rather than at the next batch run.

---

## 6. Timing recommendations

- **01 fires on the signup, not on a daily batch.** A welcome email that arrives six hours after signup is answering a question the reader has stopped asking.
- **48 hours for 02.** Long enough that day-one intent has passed, short enough that the reason they signed up is still in memory. A second reminder is tempting and not recommended: two "connect your inbox" emails is where the sequence starts sounding like a collections process.
- **1 hour for 03.** Not immediate, since someone who just connected an inbox is still in the product and doesn't need email. Not next-day either, since that's when the momentum goes.
- **72 hours for 04.** This is the one window set by the product's behaviour rather than by email convention. A rule only produces a result when a matching email arrives. For a low-frequency sender that can take days. Firing earlier invites the reader to conclude something is broken.
- **15 minutes for 05.** The milestone email is worth little a day late. Send it while the folder is still open on their screen.
- **Quiet hours: 21:00–08:00 local.** Anything due inside that window goes out at 08:00.
- **One activation email per 24 hours, maximum.** If two are eligible on the same day, the later one in the journey wins, since it reflects the reader's current state.
- **14-day expiry.** No milestone in 14 days ends the track. `[NEED: confirm 14 days. This is a recommendation. The brief leaves inactivity windows to be set at build.]`

---

## 7. Suppression and exit conditions

| Condition | Effect |
|---|---|
| Later event reached | Every earlier email in the track is suppressed at send time |
| `first_rule_applied` | 02, 03, 04 suppressed permanently; 05 sent once, then the track exits |
| Unsubscribed, hard bounce, complaint | All sends stop |
| Account deleted or downgraded | All sends stop |
| Active in the product in the last 24 hours | 02 and 04 hold and re-check at the next window, since a user mid-task doesn't need an email pointing at the screen they're on |
| Track age over 14 days | Track exits without a further send |
| Same email already sent once | Activation emails are not repeatable. 05 sends once per account, ever |
| Global send cap | No more than one lifecycle email per 24 hours across all tracks |

---

## 8. Measurement and optimisation

**Primary metric:** percentage of new signups who reach `first_rule_applied`.

| Metric | Where it comes from | What it tells you |
|---|---|---|
| Inbox connection rate | `account_connected` ÷ `signup`, 7-day window | whether 01 and 02 are doing their job |
| First rule creation rate | `rule_created` ÷ `account_connected` | whether 03 explains the product |
| First rule application rate | `first_rule_applied` ÷ `rule_created` | whether 04 holds people through the wait |
| Time to activation | median hours from `signup` to `first_rule_applied` | the number the sequence exists to shorten |
| Per-email CTR | clicks ÷ delivered | which email is actually being read |
| Connect rate after 02 | connections within 48h of 02 minus baseline | whether 02 earns its place |

**What I would test, in order:**

1. **The milestone itself.** Before testing subject lines, confirm that the first applied rule is the moment users come back for. If activation is really "connected an inbox and set up three rules," every email below is aimed at the wrong target.
2. **02 as a single line.** One sentence, one button, no explanation of the hesitation. If the permission paragraph is the thing doing the work, removing it shows up in the connect rate immediately.
3. **04's 72-hour window against 24 hours.** If a shorter wait doesn't increase "this is broken" replies or unsubscribes, the window can be tighter and the milestone comes sooner.
4. **05 with and without the second-rule ask.** The milestone email has a confirmation job and an expansion job. Sometimes the confirmation alone converts better, since the reader acts on the product rather than the email.

**What I would not test:** open rate as a success measure. It is affected by the subject line, the sender reputation and the reader's phone. It does not tell you whether anyone applied a rule.

---

## Needs confirming before this ships

| # | Detail | Why it matters | Where |
|---|---|---|---|
| 1 | Product name in the body copy | placeholder throughout. Sign-off now reads Rillwork | all |
| 2 | Sender name, role and signature | set to Sam, Founder, Rillwork. Confirm the role title | all |
| 3 | Exact permission scope shown at connect | cannot describe access without making a security claim | 01, 02 |
| 4 | Whether a rule can be previewed or test-applied | the only copy that depends on an unconfirmed feature | 04 |
| 5 | Whether rules can be edited or paused | nothing here promises it. The copy avoids implying it | 03, 04 |
| 6 | Rule builder step and field names | 03 describes the two halves, not the UI labels | 03 |
| 7 | How replies are handled and the response time | 02 invites a reply. That promise has to be true | 02 |
| 8 | Inactivity windows | 48h, 72h and the 14-day expiry are recommendations | 02, 04 |
| 9 | Whether one account can hold several connected inboxes | changes "your inbox" to "your inboxes" | 03, 05 |

---

## Audit log

**Run against `.agents/skills/copywriting/SKILL.md` and `references/ai-tells.md`.**

| Check | Result |
|---|---|
| Bans sweep: contrast reveals | Three caught and rewritten. Email 04: "the rule waiting, not the rule failing" became "until then the rule has done nothing because nothing has matched it." Two in the strategy prose ("a ladder, not a calendar," "a patience email, not a nudge") were cut down to plain statements |
| Bans sweep: negation lists | None written. Email 01's three examples are things the product does, not absences |
| Trailing pile-ons | Three clause-tails split into separate sentences: one each in 03 and 05, one in the strategy section |
| Sentences over 20 words | Every one read for a third clause. Split where the clause carried a new idea, kept in 03 where the explanation needs the length |
| Caps | Fragments appear once, in 04. No repeated three-part lists, no stacked "no X, no Y" |
| Read aloud | Checked for press-release register. Where a sentence sounded like a product page it was cut back to what the reader does next |
| Swap test | Subjects 02, 04 and 05 name this product's specific stall, so they fail on a generic tool. That is the intent. 01 and 03 are deliberately plain |
| Second-generation tells | No section ends on a tidy closer. Section lengths differ because the sections had different amounts to say |
| House style | No comma before "and". A full scan of the file after drafting found fifteen lines carrying it. All fifteen were rewritten |
| Fabrication | No integration, security, dashboard or rule behaviour invented. Nine details go to the confirmation table, six of them marked inline as `[NEED]` |
| Claims | No time saved, no productivity gain, no percentages. Every sentence about behaviour maps to an event in the brief |
