# Trial Conversion · 5-Email Sequence

**Project:** 04 · Trial Conversion
**Product:** Rillwork (workflow platform for growing teams)
**Trial:** 14 days, no card required (established in project 02, the lead capture case)
**Conversion goal:** trial user becomes a paying customer
**Voice:** Sam, Founder, Rillwork
**House style:** no comma before "and", no dashes
**Status:** proposed strategy and copy. No conversion figures are claimed anywhere in this document.

**Diagnosis (copywriting skill, Situation A):** the brief supplies the events and the goal but no draft and no voice sample. The argument is built from the brief and from the product truth already established in the Rillwork portfolio work. Anything the copy depends on that those two sources don't state is marked `[NEED: …]` rather than invented.

---

## 1. Customer journey and trial conversion flow

The flow has one milestone and one deadline. Every email sits between them. The milestone is the moment Rillwork stops being a task list and starts answering "where is that?" without anyone asking. The deadline is day 14.

```
trial_started
  │  01 Your trial has started              (immediate)
  │
  ├── board_activated ──────────────────────┐
  │                                         │  03 What you're getting  (24h after)
  │                                         │
  │                                         ├── upgraded ── exit
  │                                         │
  │                                         └── day 11 ── 04 Almost over
  │                                                          │
  │  silence (day 3) ── 02 Getting the most ── (activation clears it)
  │                                                          │
  └───────────── day 14, still on trial ───── 05 Ends today ─┘
```

| State | How they got there | Email they're eligible for | What removes them |
|---|---|---|---|
| Trial open, nothing in the board | `trial_started`, no tasks | 01, then 02 at day 3 of silence | first task added |
| Board has tasks, no statuses used | tasks exist, no status set | 02 | status set on any task |
| Board activated, not upgraded | 5 tasks carry a status, a blocker named | 03 | upgrade |
| Two weeks in, still on trial | day 11, no upgrade | 04 | upgrade |
| Final day | day 14, no upgrade | 05 | trial ends or upgrade |
| Upgraded | `upgraded` | none | leaves the track immediately |

**The one structural call:** the sequence is built around a single activation behaviour rather than around "used the product". Five tasks carrying a status is the line, because below that the board is a list and the product has not yet shown the reader anything. A user who has added one task and never set a status is treated as unactivated, since that is what they are.

---

## 2. The five emails

### Email 01 · Your trial has started

**Trigger:** `trial_started`
**Objective:** set the trial's terms, name the core benefit, ask for one task
**CTA:** Add your first task
**Subject:** Start with one task
**Preheader:** One task with an owner and a status is enough to see how this works.

Hi `[First name]`,

Your Rillwork trial runs for 14 days and there's no card on the account. If it turns out not to be right for your team, you don't need to cancel anything.

Rillwork gives your team one place to see where work stands. Every task has an owner, a status and a clear explanation of what's holding it up.

Instead of asking someone where something stands, you can look it up.

Start with one task you're already chasing. Something someone asked about this week and nobody could give a clear answer on.

**Add your first task**

Give it an owner and set its status. If someone else needs to move it forward, mark it as waiting and name who's holding it.

That's enough to see how Rillwork works. You don't need to organise the entire team's workload today.

Sam
Founder, Rillwork

---

### Email 02 · Are you getting the most out of your trial?

**Trigger:** `trial_started`, three days passed, board not activated
**Objective:** name what hasn't happened yet and ask for the smallest useful action
**CTA:** Open my board
**Suppressed by:** board activation at any point before send
**Subject:** A task needs more than a name
**Preheader:** Status is what turns a list of tasks into a picture of the week.

Hi `[First name]`,

You've had Rillwork for three days. There's a difference between having tasks on a board and being able to tell what's happening with them.

If you haven't added a task yet, start with one your team is already working on.

If you've added tasks but haven't assigned statuses, that's the next step.

Tasks can be working, waiting or blocked. Each status tells your team something different about the work and what needs to happen next.

A task marked as waiting should say who it's waiting on. A blocked task should explain what's holding it up.

**Open my board**

Try it with three tasks. Give each one an owner and the status that actually reflects its progress.

A board of tasks with no statuses is a list. A board with context tells you where the work stands without another round of messages.

Sam
Founder, Rillwork

---

### Email 03 · Your team can see where things stand

**Trigger:** day 7, board activated, no `upgraded`
**Objective:** connect product usage to team value and introduce the paid plan
**CTA:** See the plans
**Suppressed by:** `upgraded`
**Subject:** Your team can see where things stand
**Preheader:** What a shared board changes, plus what happens when the trial ends.

Hi `[First name]`,

You've started putting real work into Rillwork.

That's where the product starts becoming useful beyond the person who created the tasks.

The people who used to ask where something was can now look. Tasks that are waiting or blocked show what's holding them up and who needs to move them forward.

Your team has a shared view of the work instead of relying on someone to keep everyone updated.

Your trial ends in seven days. A paid plan keeps that board available beyond day 14, with your existing tasks and statuses intact. `[NEED: confirm actual post-trial behaviour]`

**See the plans**

If you haven't invited your teammates yet, start with the two people who most often ask for updates or hold up work.

The more of the team that uses the board, the less information has to travel through you.

Sam
Founder, Rillwork

---

### Email 04 · Before your Rillwork trial ends

**Trigger:** day 11 of the trial, no `upgraded`
**Objective:** state the end date plainly, explain what changes, answer the hesitation
**CTA:** Choose a plan
**Suppressed by:** `upgraded`
**Subject:** Before your Rillwork trial ends
**Preheader:** Three things teams weigh up in the last three days.

Hi `[First name]`,

Your Rillwork trial ends on `(trial_end_date)`, three days from today.

Before you decide whether to continue, here are three things worth considering.

**"We'll set it up properly later."**

You've already started. The tasks, owners and statuses on your board are the beginning of that setup. Continuing means building on what's there rather than starting the process again.

`[NEED: confirm what happens to existing data after expiry]`

**"The team won't use it."**

You don't need the entire team to adopt a new workflow overnight. Start with the two people who regularly coordinate work with you. Give them a reason to check the board instead of asking for updates.

`[NEED: seats included per plan]`

**"It costs more than it saves."**

Rillwork costs `[NEED: confirmed price and billing period]`. The value is in the time your team spends chasing updates, finding out who's responsible and figuring out what's holding up a task.

`[NEED: a substantiated product benefit or customer evidence, if any exists]`

If the board is making those conversations less necessary, it's worth considering what that saves your team over time.

**Choose a plan**

Your trial has three days left. Take a look at the plans before it ends.

Sam
Founder, Rillwork

---

### Email 05 · Your Rillwork trial ends today

**Trigger:** day 14, no `upgraded`
**Objective:** convert engaged users and give inactive ones a pressure-free exit
**CTA:** Keep my board
**Suppressed by:** `upgraded`
**Subject:** Your Rillwork trial ends today
**Preheader:** Two paths: keep the board, or let the trial close on its own.

Hi `[First name]`,

Your Rillwork trial ends today at `[NEED: exact cutoff time in the recipient's timezone]`.

`[NEED: confirmed explanation of what happens to the board, existing tasks, access and data after expiry]`

**`[Conditional: For engaged users]`**

You've spent the last two weeks building a board with real tasks, owners and statuses. If it's been useful, **Keep my board** keeps that work available beyond the trial.

**`[Conditional: For users who haven't meaningfully activated]`**

If you haven't had the chance to put Rillwork to use, that's okay. You don't need to make a decision just because the trial is ending.

There's no card on the account, so nothing will be charged automatically.

Thanks for giving Rillwork a try.

Sam
Founder, Rillwork

---

## 3. Subject lines and preheaders

| # | Subject | Preheader |
|---|---|---|
| 01 | Start with one task | One task with an owner and a status is enough to see how this works. |
| 02 | A task needs more than a name | Status is what turns a list of tasks into a picture of the week. |
| 03 | Your team can see where things stand | What a shared board changes, plus what happens when the trial ends. |
| 04 | Before your Rillwork trial ends | Three things teams weigh up in the last three days. |
| 05 | Your Rillwork trial ends today | Two paths: keep the board, or let the trial close on its own. |

Subject and preheader split the work. The subject carries the reason to open and the preheader carries the next sentence. No preheader restates its subject.

---

## 4. Audience segmentation and entry conditions

| Segment | Definition | Entry | Never receives |
|---|---|---|---|
| **T1 · Trial opened, board empty** | `trial_started`, zero tasks | on trial start | 03, 04, 05 before expiry window |
| **T2 · Tasks added, no statuses** | tasks exist, zero statuses set | on first task | 03 |
| **T3 · Board activated** | 5 or more tasks with a status, at least one blocker named | on activation, then day 7 for 03 | 02 |
| **T4 · Deadline window** | day 11, no upgrade | day-based, capped by state | 02, 03 after entry |
| **T5 · Final day** | day 14, no upgrade | day-based | 02, 03, 04 |
| **T6 · Upgraded** | `upgraded` | any point | every email in this track |

T1 and T2 split the same email on the same copy with one conditional line, since the reader's problem is the same: nothing has produced a result yet. T4 and T5 are the only day-based sends in the sequence, because a deadline is the one thing that genuinely is a date.

---

## 5. Trigger summary

| # | Type | Fires when | Delay | Ordering rule |
|---|---|---|---|---|
| 01 | Event | `trial_started` | immediate | always first |
| 02 | Inactivity | trial open, board not activated | day 3 | only if 01 is done |
| 03 | Date | day 7, board activated, no upgrade | 09:00 local | never to a reader who arrived from 02 without activating |
| 04 | Date | day 11, no upgrade | 09:00 local | after 03 is cleared |
| 05 | Date | day 14, no upgrade | 08:00 local | after 04 is cleared |

An email in the track cannot send while an earlier one is still queued. Any event that satisfies an earlier email's goal removes it from the queue immediately rather than at the next batch run.

---

## 6. Timing recommendations

- **01 fires on the trial start, not on a batch.** The reader is in the product. An email that arrives six hours later is answering a question they've stopped asking.
- **Day 3 for 02.** Long enough for a first session to have happened, early enough that the trial is still 11 days and the reader hasn't written it off.
- **Day 7 for 03.** The reader has had a week with the product and their tasks are real by now. Earlier and the board belongs to one person, which is the opposite of the argument this email makes.
- **Day 11 for 04.** Three days is enough to make a decision and short enough that the deadline is real. Earlier than day 9 and the email reads as a nudge rather than information.
- **08:00 local on day 14 for 05.** Morning, before the day fills up, on the day the decision is actually forced.
- **Quiet hours 21:00 to 08:00 local.** Anything due inside the window goes at 08:00.
- **One trial email per 24 hours, maximum.** No exceptions for the deadline emails.

`[NEED: confirm the 14-day trial length and that the deadline emails follow the account's own start date rather than a fixed calendar.]`

---

## 7. Suppression and exit conditions

| Condition | Effect |
|---|---|
| Upgraded at any point | Every email in the track stops immediately, including 05 on the final day |
| Board activated | 02 is suppressed permanently |
| Trial extended by support | 04 and 05 shift to the new end date. 04 does not send if the extension leaves fewer than 3 days |
| Trial cancelled by the user | All sends stop |
| Unsubscribed, hard bounce, complaint | All sends stop |
| Account inactive in the product for 7 days | 03 holds, since a milestone email to someone who has stopped opening the product is a deadline email in disguise |
| Same email sent once | Deadline emails are never repeated. 04 does not resend if the trial is extended past it |
| Global send cap | No more than one lifecycle email per 24 hours across all tracks |
| Team member of an upgraded account | Suppressed, even without their own upgrade event |

---

## 8. Measurement and optimisation

**Primary metric:** percentage of eligible trial users who upgrade to a paid plan.

| Metric | What it tells you |
|---|---|
| Trial-to-paid conversion rate | the number the sequence exists to move |
| Activation rate during trial | whether the emails get anyone to the milestone |
| Feature adoption rate | whether statuses and blockers are used, not just tasks |
| Upgrade CTA click-through, per email | which email is doing the persuading |
| Time to conversion | whether converting users decide early or on day 14 |
| Conversion rate by segment | which segment the sequence actually serves |
| Trials expiring without conversion | the leak at the end of the funnel |

**What I'd test first.** The brief's own note is the right place to start: product engagement is assumed to predict purchase intent. That assumption is untested. Before testing subject lines, I would look at which actions separate the users who upgrade from the users who don't. If activation at 5 tasks doesn't predict conversion, the milestone this sequence is built on is wrong. Everything below it would then be optimisation of the wrong moment.

After that, in this order:

1. **Behaviour-based messaging against generic reminders.** The brief asks for this comparison and it is the one that justifies the architecture rather than improving it.
2. **Value-focused 03 against deadline-focused 03.** The milestone email is the only one with a choice of argument. If value framing wins there, it should probably replace some of 04's deadline framing.
3. **04 at day 11 against day 9.** A deadline email that arrives too early spends its urgency for nothing.
4. **CTA wording on 05: "Keep my board" against "Choose a plan."** The first is framed around loss and the second around commitment. They are not interchangeable.

**What I would not test:** open rate. It moves with the subject line and the reader's phone. It tells you nothing about a purchase decision.

---

## Needs confirming before this ships

| # | Detail | Why it matters | Where |
|---|---|---|---|
| 1 | What happens at expiry, exactly | the brief asks for accurate post-trial access. Every deadline email depends on it | 04, 05 |
| 2 | Plan names, price and what each includes | 03 and 04 both point at a decision that needs a number | 03, 04, 05 |
| 3 | Seats included per plan | the "will the team use it" answer is half finished without it | 03, 04 |
| 4 | Whether the trial can be extended | who can extend it changes suppression and the day-11 send | 04, 05 |
| 5 | The activation threshold | 5 tasks with a status is my recommendation, not a product fact | 02, 03 |
| 6 | Exact cutoff time and timezone on day 14 | a deadline email that names the wrong hour is worse than one that names none | 05 |
| 7 | Whether teammates on a paid account count as upgraded | determines suppression for a whole segment | all |
| 8 | Any result you can stand behind for the cost objection | the copy must not imply a saving it cannot support | 04 |
| 9 | Whether the product can show a per-account activity count | the conditional lines in 03 and 05 depend on it | 03, 05 |

---

## Audit log

**Run against `.agents/skills/copywriting/SKILL.md` and `references/ai-tells.md`.**

| Check | Result |
|---|---|
| Bans sweep: contrast reveals | Two caught in drafting. 03 originally read "not a feature you configure, a thing that answers questions," and 02 read "it isn't a nicer to-do list." Both replaced with statements of what the product does |
| Bans sweep: negation lists | One caught in 04's hesitation block and rewritten as three separate quoted objections, since a list of "no X, no Y" would have been the fourth tell in a row |
| Trailing pile-ons | 03 and 04 each had a sentence with three comma clauses. Both split |
| Sentences over 20 words | Every one read for a third clause. The expiry paragraph in 04 is deliberately left unwritten rather than padded |
| Caps | No repeated fragments, no stacked threes. Three hesitations in 04 is a real count of three |
| Swap test | 02, 03 and 05 name a status field and a board, which no generic trial tool has. 01 and 04 are deliberately plain, since their job is terms and dates |
| Second-generation tells | Removed two tidy closers: "The best trial ends in a decision" and "Your board should outlive the trial." Neither survived the read-aloud test |
| House style | No comma before "and". Scanned after drafting and every instance rewritten. No dashes anywhere in the copy |
| Urgency | No countdown language, no "last chance", no discount. 05 says the trial ends today because it does |
| Fabrication | No plan names, prices, seat counts, expiry behaviour or conversion figures invented. Nine details go to the confirmation table |
| Claims | No time saved, no productivity gain, no percentage. Every sentence about the product maps to something established in the lead capture case or the brief |
