# Run log: Scheduler and agent liveness watch, step 2 (in the app)

Story: `platform.CAP.scheduler_liveness_watch.L2-IN-THE-APP`. Accountable human: K.D.

| | |
|---|---|
| Date | Sunday 20 Dec 2026 |
| Done by | Q.N. (Forward Deployed Engineer), in the product only: no agent, no script, no browser console, no database. Read only |
| Time | 2:05 PM to 2:26 PM CT, **21 minutes** |
| Help | Claude kept the notes and suggested which filters to try. Every observation is from Q.N.'s own screens |

**Result: the capability cannot be completed in the product today.** The product can show the problem (step 1), but
the page it was recorded against no longer exists, and nothing in the product tells anyone.

## What was tried, and what happened

**1. The recorded page, `/admin/intelligence`.** The story names this as the page the capability was recorded
against. The link first showed the admin sign-in page. Q.N. signed in with his own account and opened it again:
the public site's **"404 Page Not Found"** ("The page you're looking for doesn't exist or has been moved.").
Gap 1.

**2. Tickets (System > Tickets).** Looking for any ticket raised about a silent or late agent. The board has no search
box; it filters by priority, type, source, creator and date range.
- The type list reads Inbox Case (339), Agent Action (23), Student Support (8) and Reese Outreach (1). That adds up
  to the 371 the board showed when the date filter was on Last 7 Days, so these counts are probably for that window.
  None is an alert, cron, health or scheduler type.
- With source **System** and **All Time**, the board shows **0 tickets**: total, open, critical and done are all 0.

A silent agent does not become a ticket. Gap 2.

**3. Automated Reports (System > Automated Reports).** Looking for a report that sends silent agents to someone. It
shows **0 reports**: "No reports registered yet. Reports register themselves to automated_reports the first time
they run." The page describes reports "sent on your behalf", so it may show only the viewer's own. Either way, no
report about silent agents is visible. Gap 3.

## Compared with step 1 ([scheduler_liveness_watch-L1-by-hand.md](scheduler_liveness_watch-L1-by-hand.md))

| | Step 1, by hand on Platform Operations | Step 2, the product's own routes |
|---|---|---|
| See which agents are silent | Yes, with judgment: 1 of 4 red rows really silent, 38 amber not measurable, 56 untracked | No: the recorded page is a 404, and no ticket or report lists them |
| Tell red rows that are false alarms from real ones | Yes, by checking each schedule against the 24-hour window by hand | Not attempted: there was nothing on these routes to judge |
| Tell someone (Ali and Kes, Q.N.'s choice) | Only by writing to them directly | No ticket, no report, no alert reaches anyone |
| Record that a check was done | No | No |

Nothing the product did here went beyond what the hand route did. The hand route got further, because Platform
Operations shows the gap even though it cannot send it.

## Named gaps

1. **The recorded page is gone.** Trying to open the capability's page: `/admin/intelligence` returned 404 when
   signed in. Whatever it showed is no longer reachable.
2. **No alert reaches the ticket board.** Trying to find a raised alert about a silent agent: Tickets, source System,
   All Time, returned 0 tickets.
3. **No report tells anyone.** Trying to find a scheduled report of silent agents: Automated Reports has none
   registered.
4. **The page that shows the gap cannot send it** (from step 1): Platform Operations, Fleet tab, has no way to tell
   anyone. That is the subject of the step 0.3 request (3c247412).

## What this means for step 3

An agent cannot be given a tool for something the product itself cannot do. The product can be **read** (the
registry rows and overrides behind the Fleet tab), and that is what tool 1, `read_timer_registry_entry`, does. It
cannot **tell** anyone. So the first release stays the one in the scope sheet: Ellis answers "is this timer
watched?" for K.D., and telling anyone beyond that waits for A.M.'s ruling on 3c247412.
