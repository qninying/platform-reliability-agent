# Step 0.3: what is missing (Scheduler and agent liveness watch)

Story: `platform.CAP.scheduler_liveness_watch.L0-ASK-FOR-A-SCREEN`. Accountable human: K.D.

| | |
|---|---|
| Date | 19 Dec 2026 |
| Done by | Q.N. (Forward Deployed Engineer) |
| Front door answer | **Partly** (step 0.1, rechecked 18 Dec) |
| Request | Tab Board change, filed 19 Dec 2026, 7:15 PM CT. The title was cut off on filing at "...add a read-only 'New sinc", so the full text and the route were added as a reply on the row (20 Dec, 9:07 AM CT). Status on filing: Decision, ball with A.M. or K.D. Change request id `3c247412-ec82-4d63-ae7b-7ce65fad9850`. Basecamp ticket opened by A.M. on 19 Dec under Intern Requests > Change Requests, assigned to A.M. and Q.N., due Wed 23 Dec |
| Owed by | A.M.: a ruling, and a screen if the ruling says the current one is not enough |

## What the product already does

System > Platform Operations (`/admin/system/operations`), Fleet tab, shows every timer the registry claims and
every timer in the source. On 18 Dec it read "145 timers in the source, 92 of them watched by nothing", with each
unwatched timer offering the registry row it would need, "for a person to accept or reject".

## What is not settled, and is not the builder's to settle

The capability's outcome is "somebody is told when a scheduled agent stops running". The Fleet tab shows the gap
to whoever opens it, but it tells nobody, and it shows only today's figures. The figure has moved from 84 (24 Nov)
to 91 (2 Dec) to 92 (18 Dec), and the page cannot say which timers are new since the last look. Whether a page you
have to open counts as being told is A.M.'s call.

## The request (buildable)

1. **Ruling:** does the Fleet tab at `/admin/system/operations` count as telling K.D.? If yes, say so, and the
   capability's first release is Ellis's answer plus that page.
2. **If no, one screen:** a "New since last look" panel on the same Fleet tab, listing timers that became unwatched,
   and registry rows that went silent, since a date the viewer picks. Each line gives the timer, the call site and
   the date it was first seen. Read only.

It does not ask for the capability to exist: most of it already does. It asks whether the part that exists is enough.

## Second candidate, started while this waits

**Incident trace and error triage** (Ellis task 3). The failure set was started on 14 Dec from the Failures tab on
the same page: 90 days of failures read, one entry confirmed (a Reese code error, run `7a14c151`). It was proposed
to K.D. on the Tab Board on 15 Dec with Cron health alerting.

## The ruling (21 Dec)

A.M. ruled on 21 Dec, 10:18 AM CT: **no**. A page someone has to open does not count as telling K.D. He asked for
two additions before the request goes further: how first-seen dates get recorded, since the Fleet tab holds only
today's figures, and how K.D. is told without opening the page.

Q.N. replied on the request the same day:

1. **First-seen dates:** a daily snapshot at a fixed time writes one row per timer (date, timer or "unnamed", call
   site, watched or not) and, for registry rows, whether the row went silent. First seen is the first snapshot date
   a timer shows as unwatched or a row as silent. A missed day makes the next snapshot record "on or before" that
   date, never a guessed one. Read only.
2. **Telling K.D.:** a weekly Monday email built from the snapshot, listing timers newly unwatched, rows newly
   silent and any that recovered, each with timer, call site and first-seen date. It is sent even when nothing is
   new, so a missing email shows the job itself has stopped. The Fleet tab stays as the full list.

Whether a newly unwatched timer matters, and what to do about it, stays with K.D. The request is back with A.M.
