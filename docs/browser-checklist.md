# Supervisor Start browser checklist

This checklist covers the [newer Canva prototype](https://puffin-8chlw7.my.canva.site/copy-of-supervisor-onboarding-app-mockup). Chrome ran the full local journey at 1366 × 840 and repeated registration, Fabia, the first badge, Scala and sign-in persistence at 390 × 844 and 320 × 640. The published prototype was inspected using a synthetic account seeded in an isolated browser. No registration was submitted to Canva during the comparison.

## Sign-in and profile

| Control | Expected behavior | Observed locally in Chrome |
| --- | --- | --- |
| Log in and Register tabs, Create an account and Log in shortcuts | Switch forms and expose the appropriate fields. | Verified both forms and both shortcuts. |
| Company email and password | Open a registered account. Show an error for an incorrect password or unknown account. | Successful login restored the right profile. Error tests kept the form open. |
| Registration name, team, email, password and Yes/No selector | Create a synthetic account and show the expected starting level. | Registered two accounts with different teams and starting levels. The greeting and account card used the correct profile. The stored credential was a salted verifier. |
| Canva Sheet registration payload | Send name, email, team, starting point and timestamp when a sheet is connected. | A browser stub received the five fields. Live sheet delivery is unverified. Passwords and verifiers were absent from the payload. |
| Header avatar, Profile and Sign out | Open a dedicated Profile with the signed-in user’s details and return to login on sign-out. | Verified the name, email, team, starting point and current level on desktop and at 320px. Signing out cleared the session and hid the account details. |
| Weekly check-in | Open after seven days. Require a mood and offer optional support choices and a note, plus dismissal and a 24-hour reminder. | Checked the timing, choices, reminder, dismissal and local submission in Chrome. The pop-up fit at desktop, 390px and 320px widths. |

## Home, progress and My path

| Control | Expected behavior | Observed locally in Chrome |
| --- | --- | --- |
| Home, My path, Contacts and Toolkit navigation | Open the matching screen. | Visited all four destinations. |
| Your progress and Back to home | Open the five-level overview and return to Home. | All five level cards appeared. Back returned to the current account’s Home. |
| Start your journey, Complete your journey and final journey button | Open the next available module, then lead to My path after completion. | New accounts started at the 90-day guide. Experienced accounts started at the daily huddle. The final car button opened My path. |
| See all, three category cards, Explore the guide, and featured one-on-one | Open the matching catalogue, topic or lesson. | Tested the full catalogue, three topic shortcuts, the guide and the featured lesson. |
| Fabia, Scala, Octavia, Superb and Peaq | Expand and collapse each group, display module-level progress and explain locked items. | Toggled every group. The module counts were 3, 3, 1, 1 and 1. Locked rows stayed in place and showed the prerequisite. |
| Scala starting point and pop-up | Mark Fabia complete when joining as an experienced team member and show “Level-1 already completed. Keep going!” once. | Started at Scala with 0 of 6 required lessons and the Fabia badge. Acknowledging the pop-up kept it dismissed on refresh and after signing back in. |
| Browse learning | Open the full catalogue. | Opened All topics from My path. |

## Catalogue and lessons

| Control | Expected behavior | Observed locally in Chrome |
| --- | --- | --- |
| All topics, People, Operations and Compliance | Filter while preserving level order. | Matched the exact expected lists of 9, 3, 4 and 2 lessons. Digital tools + AI was Fabia, and Onboard a new hire was Scala. |
| Nine lesson rows and Back | Show each lesson’s own content, gate locked rows and return to the entry page. | Opened all nine distinct lessons from All topics and their matching filters. Back retained the filter and returned to Home or My path when opened there. |
| Quick Check answers | Allow retries and count each completed lesson once. | Clicked all 81 choices across the four single-question and four multi-question lessons. Verified that wrong answers added zero, repeated correct answers still counted once, and progress survived reload. |
| Vacation approvals video | Play the optional MP4 above the written lesson and allow seeking. | Played, sought, and paused the 2:34 video in Chrome at desktop and phone widths. A temporary copy without the MP4 showed the fallback message and retained the text and Quick Check. |
| Continue learning, View my path and See my rewards | Open the next available module, the path, or the finished journey’s rewards. | Followed the ordered sequence through all five levels. The next level became available after every module in its predecessor was completed. |
| Cross-team scavenger hunt | Toggle five tasks and save each notes field. | Clicked all five task controls, entered notes in every field and reopened the lesson to verify its saved 5 / 5 state and notes. |
| Conflict checklist | Toggle eight items and persist the count. | Clicked every item, unchecked one, refreshed at 7 / 8 and restored 8 / 8. |
| Imported team-manual lesson | Show the extracted paragraph and count the quiz in the overall total. | Browser-tested with a synthetic DOCX generated by `make ingest`. The completion counted without advancing Fabia. |

## Rewards and Contacts

| Control | Expected behavior | Observed locally in Chrome |
| --- | --- | --- |
| Five garage badges | Explain the status of each reward. | Clicked all five locked badges, an earned Superb badge and the credited Fabia badge of an experienced account. |
| Badge celebration Keep going | Acknowledge one celebration and continue the lesson. | Dismissed all five earned badge celebrations. |
| Final voucher, Close, and Contact your facility head | Show a 100-point voucher, six-digit code and coffee-and-merch copy. Close the pop-up or open the Facility head card. | Verified both controls, the Contacts destination, and the same code after refresh and sign-in. |
| Contacts navigation | Show the manager, People team, Safety lead and Facility head cards. | Verified all four cards. |

## Toolkit

| Control | Expected behavior | Observed locally in Chrome |
| --- | --- | --- |
| All, Škoda Space, Škoda websites and Quick reference | Show the corresponding set of resources. | Verified 21, 12, 5 and 4 entries. |
| Search and Clear search | Filter within the current tab, show no matches when appropriate and restore results. | Searched for “vacation,” switched to an empty website result, and cleared the query. |
| Škoda Space demo entries | Show the message for the selected resource. | Verified all 12 messages. |
| Public site links | Open the intended URLs in new tabs. | Verified all five URLs for Škoda Auto, Škoda Storyboard, Škoda Mobil, Škoda Týdeník and Škoda Auto Czech Republic. |

## Differences and limits

- The checkout uses demo `@example.test` accounts on the current device. It keeps earlier guest progress separate. The published Canva prototype is the reference for account behavior.
- The local app uses the prototype’s hero, level photos and car-part artwork. Font sizing, the full-height mobile frame and the native celebration dialog differ slightly from the published preview.
- Live company authentication, Canva Sheet delivery, actual Slack documents and cafeteria redemption were outside the browser fixture. The Sheet stub, synthetic DOCX and on-screen demo voucher verified the local paths.
