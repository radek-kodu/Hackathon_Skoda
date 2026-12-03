// Lesson and resource content from the team’s Canva demo.
export const coreLessons = [
  {
    "id": "first-90-days",
    "title": "Your first 90 days as a supervisor",
    "category": "people",
    "level": 0,
    "duration": "5 min",
    "icon": "calendar-days",
    "intro": "Your first three months might be overwhelming. This app is here to help you during this crucial time. Being a leader at Skoda is about listening, learning the work, and building trust—not having every answer on day one.",
    "actions": [
      "Meet each team member and ask what helps them do their best work.",
      "Clarify your priorities and decision-making boundaries with your manager.",
      "Observe daily routines before changing a process."
    ],
    "questions": [
      {
        "q": "What is the strongest first step when joining a new team?",
        "answers": [
          "Change the workflow immediately",
          "Listen and learn how the team works",
          "Wait until someone asks for help"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "digital-tools",
    "title": "Digital tools + AI",
    "category": "operations",
    "level": 0,
    "duration": "8 min",
    "icon": "bot",
    "intro": "Knowing where to look saves you and your team hours every week. Three tools cover most of what a new leader needs: Škoda Space for information, ŠkoPilot for quick answers and AI help, and the HR apps for people admin.",
    "deck": {
      "label": "Onboarding · Digital tools + AI",
      "title": "Your digital toolkit",
      "lead": "Start in Škoda Space. Ask ŠkoPilot when you don’t know where something lives. Use the HR apps for anything about people, pay and shifts.",
      "tools": [
        {
          "b": "Š",
          "name": "Škoda Space",
          "sub": "The intranet and gateway to everything",
          "about": "The company’s employee portal: news, internal information, documents and links to the applications you use every day. Works on work computers and on mobile, including your own phone or tablet.",
          "use": [
            "Read company and plant news to share in your huddles",
            "Find documents, policies and internal guidelines",
            "Open your other apps (KOMPAS, eVýplatnice, HR Booking) from one place"
          ]
        },
        {
          "b": "AI",
          "name": "ŠkoPilot",
          "sub": "Škoda’s AI assistant, inside Škoda Space",
          "about": "Ask questions in Czech or English and it finds internal information, contacts, forms, processes and locations, plus everyday info like canteen menus and commuting routes. It replaces the earlier IVA chatbot.",
          "use": [
            "<b>ŠkoPilot</b> – quick answers: “Who do I contact about…?”, “Where is the form for…?”",
            "<b>ŠkoPilot Pro</b> – generative AI for working with content: drafting, summarising, building assistants",
            "<b>ŠkoPilot Clip</b> – select any text in a Windows app to translate, summarise or rewrite it",
            "Never paste personal data about team members or confidential information into AI tools beyond what company rules allow, and check AI answers before acting on them"
          ]
        },
        {
          "b": "HR",
          "name": "HR apps",
          "sub": "Self-service for people, pay and shifts",
          "about": "Most HR admin no longer needs a visit or a paper form. Point your team to the right app and they can sort it themselves.",
          "use": [
            "<b>KOMPAS</b> – HR self-service: organisation structure and internal jobs, personal and contact details, health-insurance changes, requests for social payments",
            "<b>eVýplatnice</b> – electronic payslips (sign in faster with a passkey)",
            "<b>eSměny</b> – view work schedules and shifts on mobile",
            "<b>HR Booking</b> – book an appointment with HR through Škoda Space when it needs a person"
          ]
        }
      ],
      "reco": "Show each new team member these three tools in their first week. It’s the fastest way to make them independent.",
      "note": "App names and features follow Škoda’s public employee news. What you can see depends on your role and permissions; your HR or IT team has the latest details."
    },
    "actions": [
      "Bookmark Škoda Space on your phone and check the news before your daily huddle.",
      "Try ŠkoPilot this week: ask it for one contact and one form you need.",
      "Walk each new hire through KOMPAS, eVýplatnice and eSměny in their first days."
    ],
    "questions": [
      {
        "q": "A team member asks where they can see their payslip for last month. Where do you send them?",
        "answers": [
          "ŠkoPilot Clip",
          "eVýplatnice",
          "HR Booking"
        ],
        "correct": 1,
        "why": "Payslips are electronic, in eVýplatnice. They can sign in quickly with a passkey."
      },
      {
        "q": "You need the right contact for a facility issue in another hall, but you don’t know who handles it. What’s the fastest option?",
        "answers": [
          "Ask ŠkoPilot in Škoda Space",
          "Open eSměny",
          "Wait for the next team meeting"
        ],
        "correct": 0,
        "why": "ŠkoPilot is built to find internal contacts, forms, processes and locations, in Czech or English."
      },
      {
        "q": "A long German email arrives from a supplier and you need the gist in Czech before a meeting in 5 minutes.",
        "answers": [
          "KOMPAS",
          "eVýplatnice",
          "ŠkoPilot Clip: select the text, then translate or summarise"
        ],
        "correct": 2,
        "why": "ŠkoPilot Clip works on selected text across Windows apps: translate, summarise or rewrite in seconds."
      },
      {
        "q": "A new hire moved house and changed health insurance. Where do they update this?",
        "answers": [
          "KOMPAS HR self-service",
          "ŠkoPilot Pro",
          "eSměny"
        ],
        "correct": 0,
        "why": "KOMPAS handles personal and contact details, health-insurance changes and requests for social payments."
      },
      {
        "q": "Someone on your shift wants to check which shifts they’re working next week, from their phone.",
        "answers": [
          "HR Booking",
          "eSměny",
          "Škoda Space news"
        ],
        "correct": 1,
        "why": "eSměny shows work schedules on mobile, so people don’t need to ask you each time."
      },
      {
        "q": "A team member has a complex personal situation that needs an HR specialist in person.",
        "answers": [
          "Paste the details into ŠkoPilot",
          "Book an appointment through HR Booking in Škoda Space",
          "Post it in the team chat"
        ],
        "correct": 1,
        "why": "Sensitive matters belong with a person. HR Booking gets them a proper appointment, and personal details stay out of AI tools."
      },
      {
        "q": "You want to draft a clear announcement about a new shift pattern and improve the wording.",
        "answers": [
          "ŠkoPilot Pro",
          "eVýplatnice",
          "KOMPAS"
        ],
        "correct": 0,
        "why": "ŠkoPilot Pro is the generative-AI platform for working with content. Review the draft before you send it."
      }
    ]
  },
  {
    "id": "first-one-on-one",
    "title": "Lead your first one-on-one",
    "category": "people",
    "level": 0,
    "duration": "6 min",
    "icon": "messages-square",
    "intro": "Collaborate on creating an individual development plan to allow members to prosper in their career",
    "actions": [
      "Review team member’s personal and professional goals",
      "Ask open questions, discuss challenges and listen before offering solutions.",
      "A useful one-on-one makes room for your team member’s to grow in their roles."
    ],
    "questions": [
      {
        "q": "Which question best opens a one-on-one?",
        "answers": [
          "Why haven’t you fixed this yet?",
          "What’s going well, and where do you need support?",
          "Are you finished with everything?"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "daily-huddle",
    "title": "Run a focused daily huddle",
    "category": "operations",
    "level": 1,
    "duration": "4 min",
    "icon": "clipboard-list",
    "intro": "A short huddle connects the team to today’s priorities and surfaces obstacles early.",
    "actions": [
      "State the most important outcome for the day.",
      "Confirm ownership and handoffs.",
      "Ask about blockers and safety concerns."
    ],
    "questions": [
      {
        "q": "What should a daily huddle make clear?",
        "answers": [
          "Only yesterday’s mistakes",
          "Today’s priority, roles, and risks",
          "Every future project"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "vacation-approvals",
    "title": "Vacation approvals",
    "category": "operations",
    "level": 1,
    "duration": "6 min",
    "icon": "tree-palm",
    "intro": "Approving vacation is not just admin. Well-rested people work safer, better and stay longer, and as a supervisor you plan leave within clear legal rules.",
    "deck": {
      "label": "Onboarding · Vacation",
      "title": "Why vacation matters",
      "lead": "Rest benefits both the employee and the team. Plan it, don’t just tolerate it.",
      "groups": [
        {
          "h": "Benefits for employees",
          "items": [
            "Helps <b>restore physical and mental energy</b> – less fatigue, lower risk of burnout",
            "Improves <b>health and immunity</b> – reduces long-term overload and sickness absence",
            "Increases <b>concentration and reduces errors</b> – a well-rested employee makes fewer mistakes and is able to focus better",
            "Supports <b>work-life balance</b> – more time for family, rest and hobbies"
          ]
        },
        {
          "h": "Benefits for the employer",
          "items": [
            "<b>Fewer errors, disagreements, and workplace accidents</b> – higher quality and safety",
            "Increases <b>performance and motivation</b> – well-rested employees work more consistently and reliably",
            "Reduces <b>turnover and sickness absence</b> – employees stay longer and are less frequently absent due to illness",
            "Improves <b>team atmosphere and cooperation</b> – less tension and fewer conflicts"
          ]
        }
      ],
      "reco": "Agree a vacation schedule with your team early in the year, so shifts stay covered and everyone gets real rest.",
      "note": "Legal points follow the Czech Labour Code. Your collective agreement and internal HR rules may give more, and always take precedence."
    },
    "actions": [
      "Agree the annual vacation schedule with your team early, and check shift coverage before approving.",
      "Confirm the dates in writing at least 14 days ahead, and record every approval in the attendance system.",
      "Make sure each person takes at least one block of two weeks, and watch for leave that is building up."
    ],
    "questions": [
      {
        "q": "Who has the final say on when vacation is taken?",
        "answers": [
          "The employee alone",
          "The employer, following the vacation schedule and considering the employee’s wishes",
          "Whoever asks first"
        ],
        "correct": 1,
        "why": "The employer sets the timing according to a written schedule, taking operational needs and the employee’s legitimate interests into account."
      },
      {
        "q": "How far in advance must the employer confirm vacation dates in writing?",
        "answers": [
          "At least 14 days, unless you both agree on a shorter time",
          "At least 1 day",
          "No notice is needed"
        ],
        "correct": 0,
        "why": "The Labour Code requires at least 14 days’ written notice, unless the employee agrees to a shorter period."
      },
      {
        "q": "How should annual leave be split?",
        "answers": [
          "Only single days, so the team is never short",
          "At least one block of two continuous weeks, unless agreed otherwise",
          "Always all at once"
        ],
        "correct": 1,
        "why": "A two-week block is the default for real recovery. Many single days spread out don’t give the same rest."
      },
      {
        "q": "A team member hasn’t used all their leave this year. What’s the right move?",
        "answers": [
          "Pay it out in cash",
          "Let it expire",
          "Plan it to be taken in the following year, as early as possible"
        ],
        "correct": 2,
        "why": "Leave carries over to the next year. Cash compensation is only allowed when employment ends."
      },
      {
        "q": "Can you cancel approved vacation because work got busy?",
        "answers": [
          "Yes, without any consequences",
          "Only in exceptional cases, and the employer must cover the costs it causes the employee",
          "Never, under any circumstances"
        ],
        "correct": 1,
        "why": "Changing approved leave is possible, but the employer must reimburse the employee’s costs (for example a cancelled trip). Plan coverage up front instead."
      }
    ]
  },
  {
    "id": "onboard-new-hire",
    "title": "Onboard a new hire",
    "category": "people",
    "level": 1,
    "duration": "5 min",
    "icon": "user-plus",
    "intro": "A new hire is more than a filled vacancy. Who you bring in, and how you choose them, shapes your team’s performance and atmosphere for a long time.",
    "deck": {
      "label": "Onboarding · New hire",
      "title": "The value of a new hire for the team",
      "lead": "It is not just about “filling a vacancy”, but also about the impact on team performance and team atmosphere.",
      "groups": [
        {
          "h": "Filling a position",
          "items": [
            "Ensures business continuity (without overloading existing team members)",
            "Maintains the quality of services and products"
          ]
        },
        {
          "h": "A new employee can bring",
          "items": [
            "New ideas, experience, and an outside-the-box perspective",
            "The opportunity for more effective workload distribution (relieving senior employees, sharing routine tasks)"
          ]
        },
        {
          "h": "What happens when the position remains vacant",
          "items": [
            "Increased stress, more mistakes, and a poorer team atmosphere",
            "Risk of further employee turnover caused by overload"
          ]
        }
      ],
      "reco": "Think strategically: “Who does the team really need?” rather than “Who can I hire the fastest?”"
    },
    "actions": [],
    "questions": [
      {
        "q": "What criteria should you use during candidate selection?",
        "answers": [
          "Personal sympathy",
          "Predefined assessment criteria",
          "General performance during the interview"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cross-team-hunt",
    "title": "Cross-team scavenger hunt",
    "category": "operations",
    "level": 2,
    "duration": "5 tasks",
    "icon": "map",
    "actions": [],
    "intro": "Get out from behind the desk. Meet and shadow people from other teams, then check what they tell you against Škoda Space and ŠkoPilot. Tick off each task and jot down what you learn.",
    "hunt": [
      {
        "kind": "Shadowing · HR & People",
        "title": "See an HR process up close",
        "task": "Sit in for 20–30 min with an HR colleague or admin lead on a routine process (vacation, overtime or appraisals).",
        "clue": "Spot one gotcha in how forms or approvals move between systems, and note one tip to avoid delays."
      },
      {
        "kind": "Meetup · Finance",
        "title": "Find your budget buddy",
        "task": "Have a 15-min coffee with someone from Finance or Controlling.",
        "clue": "Ask which team expenses trip up new supervisors, then confirm the sign-off rule in the guide or ŠkoPilot."
      },
      {
        "kind": "Shadowing · Neighbouring team",
        "title": "Follow a real handoff",
        "task": "Shadow a coworker from an upstream or downstream team during a handoff or daily sync.",
        "clue": "Notice where information gets lost, and note one contact or channel for cross-team bottlenecks."
      },
      {
        "kind": "Meetup · Safety & compliance",
        "title": "Check one rule that matters",
        "task": "Do a quick Q&A with a safety, compliance or legal contact (or a peer who has handled a case).",
        "clue": "Verify one labour-law or safety rule for daily routines, and confirm the exact escalation path."
      },
      {
        "kind": "ŠkoPilot + coworker",
        "title": "Docs vs. reality",
        "task": "Ask ŠkoPilot or search Škoda Space for a leadership principle or admin policy, then test it with a coworker from another team.",
        "clue": "Compare what the docs say with how it works in practice, and note how you’ll explain it to your team."
      }
    ]
  },
  {
    "id": "conflict-resolution",
    "title": "Problem and conflict resolution",
    "category": "policy",
    "level": 3,
    "duration": "7 min",
    "icon": "messages-square",
    "intro": "A problem is not the same as a conflict. Telling them apart is the first step: problems are solved with facts and process, conflicts with an impartial conversation and clear rules.",
    "deck": {
      "label": "Onboarding · Problem and conflict resolution",
      "title": "A problem is not the same as a conflict",
      "lead": "Name what you’re dealing with first. It decides how you respond.",
      "tools": [
        {
          "b": "C",
          "name": "Conflict",
          "sub": "Between people",
          "about": "",
          "use": [
            "Differences of opinion affect teamwork",
            "Makes communication more difficult",
            "Can spread if not addressed promptly",
            "Requires an impartial discussion and clear rules"
          ]
        },
        {
          "b": "P",
          "name": "Problem",
          "sub": "In the work",
          "about": "",
          "use": [
            "A specific deviation, task or work process",
            "Relates to quality, procedure or work organisation",
            "Can be described through facts and impact",
            "Requires identification of the cause and next step"
          ]
        }
      ],
      "reco": "Ask yourself: “Is this about people or about the work?” Often it’s both. Solve the problem with facts and handle the conflict with a fair conversation.",
      "note": "For harassment, discrimination or safety issues, follow your company’s policy and involve HR or your manager right away."
    },
    "actions": [],
    "checklist": {
      "title": "How to move forward",
      "sub": "Use this every time something goes wrong in the team.",
      "items": [
        {
          "t": "Name it",
          "d": "Is it a problem (the work), a conflict (people), or both?"
        },
        {
          "t": "Gather the facts",
          "d": "What happened, when, and what’s the impact? Separate facts from opinions."
        },
        {
          "t": "Act quickly",
          "d": "Address it within days, before it spreads or grows."
        },
        {
          "t": "Problem: find the cause",
          "d": "Ask “why?” until you reach the root, then agree one clear next step and an owner."
        },
        {
          "t": "Conflict: meet impartially",
          "d": "Talk privately, let each person speak, and don’t take sides."
        },
        {
          "t": "Agree clear rules",
          "d": "Write down what was agreed: who does what, by when."
        },
        {
          "t": "Escalate when needed",
          "d": "Harassment, discrimination or safety issues go to HR or your manager straight away."
        },
        {
          "t": "Follow up",
          "d": "Check in after a week or two. Is it solved? Is the atmosphere better?"
        }
      ]
    },
    "questions": [
      {
        "q": "A batch of parts failed the quality check twice this week. Is this a problem or a conflict?",
        "answers": [
          "A conflict",
          "A problem: describe the facts, find the cause, agree the next step",
          "Neither, ignore it"
        ],
        "correct": 1,
        "why": "It’s a specific deviation in quality that can be described through facts and impact."
      },
      {
        "q": "Two colleagues keep disagreeing about how shifts are split, and now they barely speak. What do you do first?",
        "answers": [
          "Wait for it to blow over",
          "Take one person’s side",
          "Talk to them together, impartially, and agree clear rules"
        ],
        "correct": 2,
        "why": "Conflicts spread if not handled quickly. An impartial discussion and clear rules stop that."
      },
      {
        "q": "A handover keeps going wrong and the two shift leads blame each other. What’s the best approach?",
        "answers": [
          "Treat it as both: fix the handover process and talk through the tension",
          "Only discipline whoever spoke up first",
          "Change the shifts without explanation"
        ],
        "correct": 0,
        "why": "There is a work problem (the handover) and a conflict (the blame). Handle each the right way."
      },
      {
        "q": "In a conflict conversation, what helps most?",
        "answers": [
          "Deciding who’s right before you meet",
          "Letting each person speak, sticking to facts, and agreeing next steps",
          "Discussing it in front of the whole team"
        ],
        "correct": 1,
        "why": "Impartiality and facts keep the conversation fair and focused on a way forward."
      },
      {
        "q": "A team member reports being treated unfairly because of their background. What do you do?",
        "answers": [
          "Handle it informally between the two people",
          "Tell them to toughen up",
          "Follow company policy and involve HR promptly"
        ],
        "correct": 2,
        "why": "Possible discrimination or harassment is not an ordinary conflict. It needs the formal process and HR."
      }
    ]
  },
  {
    "id": "meeting-budget",
    "title": "Creating a budget plan for the Pre-Christmas meeting",
    "category": "policy",
    "level": 4,
    "duration": "7 min",
    "icon": "gift",
    "intro": "December is hectic: deadlines, year-end targets and stress. A Christmas team meeting shouldn’t be just another task or simply a “party”. Plan it, budget it, and make it mean something.",
    "deck": {
      "label": "Onboarding · Pre-Christmas team meeting",
      "title": "Why it matters, and how to prepare",
      "lead": "The goal is real closure, real thanks and stronger relationships, whatever the budget.",
      "groups": [
        {
          "h": "Significance",
          "items": [
            "<b>Year-end closure ritual</b> – a clear end to the year, so people can switch off and rest over the holidays",
            "<b>Culture of gratitude</b> – a chance to thank each person, personally and publicly. Feeling appreciated is one of the strongest drivers of engagement",
            "<b>Stronger relationships</b> – a relaxed setting eases tensions built up during a demanding year"
          ]
        },
        {
          "h": "Preparation",
          "items": [
            "<b>Timing</b> – the turn of November and December, or the first week of December, is ideal",
            "<b>Your own preparation (most important)</b> – write down <b>one specific thing</b> each person contributed this year. Avoid generic lines like “Thank you all for your great work”",
            "<b>Format and venue</b> – with a budget, or without one"
          ]
        },
        {
          "h": "Building the budget plan",
          "items": [
            "<b>Confirm first:</b> check whether there is a team budget and its limit with your manager before you book anything",
            "<b>Cost per person:</b> divide the budget by headcount, and keep a small reserve for surprises",
            "<b>List every item:</b> venue, food and drinks, transport, small gifts or activities",
            "<b>Get approval and keep records:</b> get sign-off before you spend, and keep every receipt or invoice for Finance",
            "<b>No budget?</b> A potluck, a walk to the Christmas market or a thank-you round in the office works just as well"
          ]
        }
      ],
      "reco": "The budget sets the format, not the meaning. A sincere, specific thank-you costs nothing and matters most.",
      "note": "Spending limits, approval steps and rules on gifts and alcohol follow your company’s internal policy. Check with your manager or Finance before committing costs."
    },
    "actions": [
      "Ask your manager in November whether there is a budget, and what it is.",
      "Draft a simple plan: headcount, cost per person, items, and a small reserve.",
      "Write one specific thank-you per team member before the meeting."
    ],
    "questions": [
      {
        "q": "What should you do before booking a venue for the team meeting?",
        "answers": [
          "Book first and send the bill afterwards",
          "Confirm the budget and limit with your manager, then get approval",
          "Ask the team to pay and claim it back later"
        ],
        "correct": 1,
        "why": "Confirm the budget and get sign-off before committing any costs. Bills that arrive after the event, with no approval, cause problems."
      },
      {
        "q": "Your budget is CZK 6,000 for a team of 12. What’s a sensible way to plan?",
        "answers": [
          "About CZK 500 per person, keeping a small reserve within that",
          "Spend CZK 6,000 on the venue, then work out food",
          "Plan CZK 700 per person, as Finance will cover the rest"
        ],
        "correct": 0,
        "why": "Work from the cost per person (6,000 ÷ 12 = 500) and keep a reserve. Never plan above the approved budget."
      },
      {
        "q": "Which belongs in a simple budget plan?",
        "answers": [
          "Only the venue price",
          "Headcount, every cost item (venue, food, transport, gifts) and a reserve",
          "A rough guess written down after the event"
        ],
        "correct": 1,
        "why": "A full list of items and a reserve shows the real total and avoids surprises."
      },
      {
        "q": "After the event, what do you do with receipts and invoices?",
        "answers": [
          "Throw them away, the event is over",
          "Keep them and hand them to Finance according to the expense process",
          "Keep them only if the event went over budget"
        ],
        "correct": 1,
        "why": "Every cost needs a record. That keeps you compliant and makes next year’s planning easier."
      },
      {
        "q": "There is no budget this year. What’s the best approach?",
        "answers": [
          "Cancel the meeting",
          "Choose a no-cost format and keep the personal, specific thank-yous",
          "Pay for everything yourself without telling anyone"
        ],
        "correct": 1,
        "why": "The meaning comes from closure and gratitude, not money. A potluck or a Christmas-market walk still works."
      },
      {
        "q": "What is the most important part of your preparation?",
        "answers": [
          "Finding the most expensive venue",
          "Writing one specific contribution for each team member",
          "Ordering gifts in bulk"
        ],
        "correct": 1,
        "why": "Specific recognition beats a generic “thanks, everyone”, and it costs nothing."
      }
    ]
  }
];

export const toolkitResources = [
  {
    "source": "intra",
    "group": "Leadership & people",
    "icon": "guide",
    "title": "Supervisor handbook",
    "description": "Roles, responsibilities and decision rights for new team leaders",
    "meta": "PDF · Škoda Space › HR › Leadership",
    "keywords": "leader onboarding manager"
  },
  {
    "source": "intra",
    "group": "Leadership & people",
    "icon": "doc",
    "title": "Onboarding checklist for new hires",
    "description": "First day, first week and first month steps",
    "meta": "Checklist · Škoda Space › HR",
    "keywords": "new hire onboarding recruit"
  },
  {
    "source": "intra",
    "group": "Leadership & people",
    "icon": "form",
    "title": "Candidate assessment form",
    "description": "Predefined criteria to score every interview fairly",
    "meta": "Form · Škoda Space › Recruiting",
    "keywords": "interview selection hiring criteria"
  },
  {
    "source": "intra",
    "group": "Leadership & people",
    "icon": "doc",
    "title": "One-on-one and development plan template",
    "description": "Agenda and goals sheet for regular check-ins",
    "meta": "Template · Škoda Space › HR",
    "keywords": "1:1 one on one IDP growth"
  },
  {
    "source": "intra",
    "group": "Time, leave & pay",
    "icon": "app",
    "title": "KOMPAS – HR self-service",
    "description": "Personal details, internal jobs, health insurance changes",
    "meta": "App · Škoda Space › Apps",
    "keywords": "hr personal data"
  },
  {
    "source": "intra",
    "group": "Time, leave & pay",
    "icon": "doc",
    "title": "Vacation scheduling rules",
    "description": "Annual schedule, 14-day notice, two-week block",
    "meta": "Policy · Škoda Space › HR › Working time",
    "keywords": "holiday leave annual approval dovolená"
  },
  {
    "source": "intra",
    "group": "Time, leave & pay",
    "icon": "app",
    "title": "eSměny – shift schedules",
    "description": "See and plan team shifts on mobile",
    "meta": "App · Škoda Space › Apps",
    "keywords": "shift roster schedule"
  },
  {
    "source": "intra",
    "group": "Time, leave & pay",
    "icon": "app",
    "title": "eVýplatnice – electronic payslips",
    "description": "Monthly payslips; sign in with a passkey",
    "meta": "App · Škoda Space › Apps",
    "keywords": "pay salary payslip"
  },
  {
    "source": "intra",
    "group": "Safety & compliance",
    "icon": "guide",
    "title": "Health & safety at work guidelines",
    "description": "Hazard reporting, PPE and emergency procedures",
    "meta": "Policy · Škoda Space › Safety",
    "keywords": "BOZP accident injury risk"
  },
  {
    "source": "intra",
    "group": "Safety & compliance",
    "icon": "doc",
    "title": "Code of Conduct",
    "description": "How we work: integrity, respect and speaking up",
    "meta": "PDF · Škoda Space › Compliance",
    "keywords": "ethics behaviour conflict harassment"
  },
  {
    "source": "intra",
    "group": "Safety & compliance",
    "icon": "form",
    "title": "Team event expense claim",
    "description": "Budget approval and receipts for team meetings",
    "meta": "Form · Škoda Space › Finance",
    "keywords": "budget christmas party receipts costs"
  },
  {
    "source": "intra",
    "group": "Safety & compliance",
    "icon": "app",
    "title": "ŠkoPilot – AI assistant",
    "description": "Ask for contacts, forms and processes in CZ or EN",
    "meta": "App · Škoda Space",
    "keywords": "ai chatbot help search"
  },
  {
    "source": "web",
    "group": "Škoda websites",
    "icon": "web",
    "title": "Škoda Auto – corporate website",
    "description": "Company, models, sustainability and careers",
    "meta": "skoda-auto.com",
    "url": "https://www.skoda-auto.com",
    "keywords": "company website careers"
  },
  {
    "source": "web",
    "group": "Škoda websites",
    "icon": "news",
    "title": "Škoda Storyboard",
    "description": "Official news, press releases and stories",
    "meta": "skoda-storyboard.com",
    "url": "https://www.skoda-storyboard.com",
    "keywords": "news press media"
  },
  {
    "source": "web",
    "group": "Škoda websites",
    "icon": "news",
    "title": "Škoda Mobil",
    "description": "Employee magazine: people, plants and projects",
    "meta": "skodamobil.cz",
    "url": "https://www.skodamobil.cz",
    "keywords": "magazine employee news ai"
  },
  {
    "source": "web",
    "group": "Škoda websites",
    "icon": "news",
    "title": "Škoda Týdeník",
    "description": "Weekly employee newsletter",
    "meta": "skodatydenik.cz",
    "url": "https://www.skodatydenik.cz",
    "keywords": "weekly newsletter"
  },
  {
    "source": "web",
    "group": "Škoda websites",
    "icon": "web",
    "title": "Škoda Auto Czech Republic",
    "description": "Czech market website and local information",
    "meta": "skoda-auto.cz",
    "url": "https://www.skoda-auto.cz",
    "keywords": "czech cz"
  }
];
