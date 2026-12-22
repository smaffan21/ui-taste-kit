# UX rules

How the app should behave and feel. The visual tokens and components are in [design/design-system.html](../design/design-system.html); this file covers behaviour, layout and copy. Each rule links to its decision in [DECISIONS.md](../DECISIONS.md).

**Status:** Proposed (2026-11-04). Confirm or change during the pilot.

## Who we are designing for

A parent on their phone, usually in a hurry: on the school run, before bed, or between meetings. They open the app to answer one question: *is there anything I need to do or remember for the kids?* They should get the answer in about five seconds and close the app.

Three things matter more than anything else:

1. **Nothing important is missed.** When the app is unsure, it says so instead of guessing quietly.
2. **The app can be trusted.** Every item shows where it came from, and every mistake is easy to fix.
3. **It is calm.** No guilt, no noise, no notification for every email.

---

## 1. Theme (D-055)

- Light mode is the primary theme and the default.
- Dark mode is an opt-in setting (Settings → Appearance). It does not switch on automatically from the phone's setting.
- Design, review and screenshot everything in light mode first. Dark mode must still pass the contrast checks.

## 2. Today is time-aware (D-056)

Parents prepare the night before, so Today changes with the time of day.

| Time | Today shows, in this order |
| --- | --- |
| Before 15:00 | Connection problem (if any) → **Needs doing** (overdue first, then due today, then routines) → any **question** that blocks today or tomorrow → today's events → **Get ready** |
| From 15:00, or once nothing is left to do today | The same, then **For tomorrow**: tomorrow's events as a timetable, each with the bag to pack per child (D-137) |

The header is the title "Today", the date, and **one sentence that names the most urgent thing** ("The museum trip payment is overdue. Pack Maya's sports kit tonight."). There is no greeting and no stat tiles. There is no "Updated just now" stamp either: when everything is healthy the header says nothing about syncing (D-113).

Each block is a bold section heading on the ground with its container 8pt below it, and blocks sit 24pt apart, so the eye finds the blocks before it reads a word (D-113).

**The three blocks look different on purpose (D-072, D-113)**, so priority is visible without decoration:

| Block | Shape | Why |
| --- | --- | --- |
| Needs doing | One white card with a thin edge, rows split by thin rules, round checkbox per row | Actions to tick off. |
| A question | A pale blue field with the question and one-tap answers | The only place the accent fills an area: it needs a decision |
| For tomorrow | A white card laid out as a timetable: time on the left, each event's "bag" as tickable pack items | Preparation, read in the evening. The time column tells it apart from Needs doing. |

Inside Needs doing, the order is the priority. Only an overdue item gets colour: its round checkbox is red and its meta line says "Overdue · was due Mon" in red. Every other checkbox is a grey ring with 3:1 contrast, so the place to tap is plain. "Due today" is bold ink. No row carries a pill and no row has a coloured edge.

- **Get ready** (D-137) lists things to prepare ahead: a costume to buy, food to make, a form to sign. An item shows from the day its window opens ("3 days before") until it is done or its day comes, with a plain reason: "Buy ahead · needed Mon 7 Dec". A window that would open at the weekend opens on the Friday before; "Day before" stays the day before. It is one white card like Needs doing; tasks tick off, events open their details.
- The item screen shows **Get ready: 3 days before** with Change. The app suggests it from what the school asked (pack, make, buy, form, booking); a caregiver's change becomes the family's default for that kind.
- The cut-off time is a family setting with 15:00 as the default.
- Sections with nothing in them are hidden, not shown empty. If every section is empty, show the "Nothing due today" empty state with the last sync time.
- Today never scrolls into next week. That belongs in Upcoming. The one exception is Get ready, which can name a day next week because the preparation is for today.

## 3. Uncertain items near a deadline still show on Today (D-057)

- Items waiting in Review normally stay out of Today and Upcoming.
- **Exception:** a review item whose possible date is within the next 2 days also shows on Today as a question block ("Costume for the Year 3 play: Maya or Leo?") with the answers as buttons. A deadline must never be missed just because the app was unsure which child it was for.
- Answering a review question takes one tap, from either Today or Review.
- A question asks one thing at a time. When the app was unsure of two things (the child and the day), answering the first shows the second on the same card, and the last answer adds the item (D-118).
- **Not for us** removes the question without adding anything, with Undo in the toast. An answer adds the item; if it was wrong, dismiss or edit it from its detail screen.
- When part of an email couldn't be read, Review asks the family to check that email themselves, with one answer: "I've checked it".
- The Review tab puts questions about the next 2 days first, under **Needed soon**, then the rest. Its count is the number of questions waiting.

## 4. Completing, dismissing and undo (D-058)

- Tapping the round checkbox completes a task at once. No confirmation dialog.
- Every completion, dismissal and cancellation shows a toast with **Undo** for 5 seconds.
- Completed items stay on Today until midnight, faded and struck through, so the other parent can see what has been done.
- Imported items are never deleted. They can be dismissed ("Not relevant") and move to History. Open rows on Today show a bare x for this (D-088).
- A caregiver can cancel an event from its detail screen, for example when the school says so on another channel. Tasks are dismissed, not cancelled. A caregiver's cancellation can be taken back with **Not cancelled**; the school's can't (D-092).
- Documents on a task (a form to sign, the signed copy) show only while it is open. Completing, dismissing or cancelling it hides them at once; Undo or reopening within 7 days brings them back, and after that the copies added in the app are deleted (D-121).
- Swipe gestures (swipe right to complete, left for more actions) are shortcuts only. Every action also has a visible button.
- Destructive settings actions (disconnect an inbox, remove a child) use a confirmation sheet that names exactly what will happen.

## 5. Show who did what (D-059)

Both parents share one view, so the app shows who acted:

- "Done by Sam · 8:12" on completed items.
- "Added by Alex" on manual items. Imported items show the school and email instead.
- Changes by the other parent sync live while the app is open. Pull to refresh is a fallback.
- Assigning a task to one parent is **not** in v1. Note it as a possible follow-up if the pilot asks for it.

## 6. Every imported item explains itself (D-060)

- Every imported item shows a small source line: school name plus a mail icon, or a paperclip if it came from an attachment.
- The item detail screen shows the original sentence with the key words highlighted, the email sender and date, and a link to the attachment page.
- Words that come from the email are shown as written. Anything the app worked out for itself (a resolved date, a guessed child) is labelled, e.g. "Date worked out from 'next Friday'".
- Correction buttons ("Wrong child", "Wrong date", "Not relevant", "Duplicate") are on the detail screen, not hidden in a menu.

## 7. Changes are visible (D-061)

When a later email changes an item:

- The item shows an **"Updated"** badge for 48 hours.
- The old value is shown struck through next to the new one, e.g. ~~Tue 11 Nov~~ Wed 12 Nov.
- Item history records the change with the source email.
- If the parent had already edited the item, the app does not overwrite it. It sends a conflict to Review ("The school changed the date. Keep yours or use theirs?").
- A cancelled event stays visible until its original date, shown as "Cancelled", so nobody turns up anyway.

## 8. Links and payments (D-062)

- Links to payment sites and school portals open in an in-app browser.
- Opening a link never marks the task as done.
- When the parent returns from the link, the app asks once: **"Did you finish this?"** with *Yes, mark done* and *Not yet*.

## 9. Notifications (D-063, D-109, proposes an answer to D-102)

Fewer, better notifications. Defaults:

| Notification | Default |
| --- | --- |
| Morning briefing | 07:00 on school days. One notification summarising today. Skipped if there is nothing to do. |
| Evening "for tomorrow" | 19:00, only if tomorrow has a deadline, event or kit to pack |
| Deadline reminder | Sent when the item's "Remind me" says (D-109). Otherwise deadlines appear in the briefings. |
| Change alert | Sent at once only if something on today or tomorrow is changed or cancelled |
| Needs review | Included in the briefing, never sent on its own |
| Connection broken | Once, when an inbox has failed to sync for 6 hours |

- At most 3 notifications a day, plus change alerts for today or tomorrow.
- Nothing between 21:00 and 07:00 except change alerts for something happening before 09:00 the next morning.
- Notification text says what to do, e.g. "Maya: PE kit and trip money today". Never "You have 3 new items".

### Reminder lead times (D-109)

- There is no Notifications tab.
- Each item has a **Remind me** choice: On the day, Day before, 3 days before, A week before. It is the same lead time as Get ready on Today (D-137).
- Reminder settings hold a default for each kind of item: task deadline, event, payment. A new item takes the default for its kind.
- These reminders count towards the daily cap and respect the quiet hours above.

## 10. Words and dates (D-064)

- Plain language. The words used are: task, event, update, done, dismissed, cancelled, needs review. Never use internal terms like extracted, confidence, ingest or SLA.
- No guilt: "Overdue · was due Mon", not "You missed this".
- No exclamation marks except in onboarding success.
- Dates:
  - Today / Tomorrow / Yesterday.
  - Weekday name for the next 6 days ("Thursday").
  - After that, short date with weekday ("Mon 17 Nov").
  - Add the year only if it is not this school year.
- Times and date order follow the phone's region settings.
- Every child-specific item shows the child's name, not just their colour.
- Arabic and English mix (D-132). App wording is English for now; an Arabic title, name, school or sender inside one of its sentences is isolated so the sentence reads left to right and the Arabic keeps its order ("حصة سباحة: Tomorrow?"). Text shown on its own (notes, quotes, the original) starts on its own side.

## 11. Upcoming layout (D-065, D-110)

- One list grouped by day: Tomorrow, then each date that has something.
- Within a day: all-day items first, then timed events by time, then deadlines.
- A sticky week header ("This week", "Next week", "Later") helps with scrolling.
- Open items with no date go last, under "No date yet". Cancelled events stay until their date. A task ticked early stays until midnight, faded (D-089).
- The child filter at the top applies to Today, Upcoming, Updates and History, and stays the same when switching tabs.
- On Today and Upcoming, whole-family items are grouped under **For everyone**, whichever child is picked (D-110).
- Tapping a day in Upcoming opens that day.

## 12. Onboarding gets to value fast (D-066, D-096)

Goal: the parent sees real items from their own email within 3 minutes.

1. Pick a language: English or العربية, asked in both. Tasks, events and things to bring are written in it, and the original is one tap away on the item ("Show original"). Changeable in Settings (D-132).
2. Add children: name, school, and optionally year/class and the school's email domain. Two fields per child are required; a domain typed here is approved for the school straight away, so its mail needs no suggestion step (D-136).
3. Two plain choices: Connect Gmail (automatic), with one sentence on what read access means, or Forward emails yourself, which shows the shared address and Copy (D-096, D-138). Setting up automatic forwarding is left to Settings.
4. Start the import at once and show live progress ("Checked 48 emails · found 12 items").
5. While it runs, show suggested school senders to approve. Only senders that match a school the family entered, or a known school platform, are suggested (D-136).
6. Show results: "Here's what we found" with clear items and a few review questions.
7. Last, and skippable: invite the other parent and set briefing times.

Never ask for anything the app could work out or ask later.

## 13. Loading, offline and failure (D-067)

- While loading, show the final layout with flat grey bars where the text will go. No shimmer and no full-screen spinner.
- When everything is healthy, show nothing about syncing (D-113). Banners appear only when something is wrong.
- Offline: show cached data with a small "Offline · last updated 08:10" line. Completions are queued and sync later.
- A broken inbox connection always shows a banner on Today with the last successful sync and a Reconnect button (UI-1, INB-6).
- Errors say what happened and what to do, in one sentence each.

## 14. Accessibility (D-068)

- All text supports the phone's text-size setting up to 200%. Rows reflow and never cut off titles. Titles wrap to at most 2 lines, then end in an ellipsis.
- Tab labels stay on one line. At large text sizes a label shrinks just enough to fit its column, so a word is never cut off.
- Touch targets are at least 44×44pt.
- Status is never shown by colour alone. It always has an icon and a word.
- Screen readers read a row as one sentence: "Pay for museum trip, for Maya, overdue, was due Monday".
- Respect the phone's reduce-motion setting.

## 15. Haptics (D-069)

- A light tap when a task is completed.
- A success haptic when the last item of the day is done.
- A warning haptic before a destructive confirmation.
- No haptics on scrolling, tab switching or opening screens.

## 16. Screen structure (D-070, D-108)

- Bottom tab bar: **Today · Upcoming · Add · Updates · Review**. Review shows a count badge.
- History and Settings open from icons in the Today header.
- Item detail opens as a full screen. Quick edits (change child, change date) use a bottom sheet.
- **Add** sits in the centre of the tab bar as a filled button that is part of the bar, never floating over the list. It opens a sheet: Add a file or PDF, Paste text, Task, Event, Routine. It replaces the header + (D-108).
- **Routine** repeats a task or an event on chosen weekdays, Monday to Friday ticked to start, from a first day to an optional last day. An event routine can have things to bring on each day ("PE kit" on Tuesdays), which go in that day's bag. Each day shows on Today and Upcoming as an ordinary row, and ticking it completes that day only. Days appear up to the end of next week (D-125).
- **Add a file or PDF** offers Take a photo, Choose a photo and Choose a file, then shows the file's name and kind. **Paste text** is one large field. Both ask "Who is it about?" (only with two or more children; "Not sure, or more than one" is the default unless a child filter is on) and have one button, **Read it**. Limits and refusals are said under the button in plain words, and nothing typed or picked is lost (D-133).
- After **Read it**, a calm **Reading it…** screen: a small spinner, "This usually takes a minute or two. You can leave this screen", and where things will go. When done it says what it found ("3 items in Upcoming, 1 thing to check in Review"), lists the saved items to open, and offers Open Review when something waits there. Leaving early loses nothing (D-133).

## 17. No template devices (D-071)

Generated interfaces share a set of habits that carry no information. We never use them. The full list, with what replaces each one, is in the "What we never do" section of the design system page. The short version:

- No coloured bar down one side of a card or quote. Priority comes from order and words.
- No gradients, glows, or shadows on anything that isn't floating (toast, sheet, menu).
- No icons inside tinted circles or squares.
- No greeting banner or stat tiles.
- No status pill on every row; colour only on the exception.
- No violet. The one blue covers actions, selection and questions.
- No tiny uppercase labels, no emoji, no shimmer.
