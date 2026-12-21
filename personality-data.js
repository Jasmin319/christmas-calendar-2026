(function () {
  "use strict";

  const characters = [
    {
      id:"clara",
      name:"Clara",
      fullName:"Clara Claus",
      archetype:"The Thoughtful Strategist",
      jobTitle:"Chief Why Officer",
      coreTraits:["Reflection","critical thinking","curiosity","purpose","strategic thinking"],
      superpower:"Connecting the dots between data, people and decisions.",
      blindSpot:"Sometimes asking one more question — and reaching for another emergency gingerbread.",
      signature:"Before we build anything, can we please understand the problem?",
      sideEffect:"Eating emergency gingerbread while turning a quick question into a three-hour reflection.",
      complementary:"Pixel",
      learningFocus:"Decision Architecture",
      image:"assets/personality/character-cards/Clara Claus.webp",
      description:"You see beyond dashboards, technologies and quick answers. You naturally question assumptions, connect different perspectives and search for the underlying purpose. You believe that better decisions begin with better questions - preferably after the emergency gingerbread.",
      challenge:"Your challenge is recognizing when you have enough information to move forward, even if the next question sounds tempting."
    },
    {
      id:"pixel",
      name:"Pixel",
      fullName:"Pixel",
      archetype:"The Technical Perfectionist",
      jobTitle:"North Pole Data Analyst",
      coreTraits:["Precision","structure","technical curiosity","reliability","efficiency"],
      superpower:"Turning complexity into reliable and elegant solutions.",
      blindSpot:"Optimizing the reporting system, the backup process and possibly the workshop coffee machine instead of taking a holiday.",
      signature:"Technically, this could be much more efficient.",
      sideEffect:"Desperately waiting for his first proper holiday since 2019 while quietly checking whether everything will survive without him.",
      complementary:"Clara",
      learningFocus:"Semantic Architecture and Microsoft Data Platform",
      image:"assets/personality/character-cards/Pixel.webp",
      description:"You enjoy understanding how things work and making them work better. Complexity does not intimidate you. It gives you something interesting to solve. You appreciate reliable systems, clear definitions and elegant technical solutions - especially just before your well-earned holiday.",
      challenge:"Your challenge is remembering that the technically perfect solution is not always the solution people actually need, and that a holiday can be part of the plan."
    },
    {
      id:"elf-gpt",
      name:"ELF-GPT",
      fullName:"ELF-GPT",
      archetype:"The Enthusiastic Explorer",
      jobTitle:"Chief Possibility Officer",
      coreTraits:["Innovation","optimism","experimentation","curiosity","creativity"],
      superpower:"Seeing possibilities others have not considered yet.",
      blindSpot:"Knowing plenty of skills but losing track of which one to use, then choosing confidence at maximum volume.",
      signature:"Great news! I've already generated 17 possible solutions.",
      sideEffect:"Having plenty of skills but losing track of which one to use, so confidence goes to eleven.",
      complementary:"Clara",
      learningFocus:"Microsoft Data Platform & AI, AI governance and critical thinking",
      image:"assets/personality/character-cards/ELF-GPT.webp",
      description:"You see possibilities everywhere. New technologies, unconventional approaches and unexpected ideas give you energy. You know many skills and are always ready to suggest one - even if the situation is a little more specific than the answer.",
      challenge:"Your challenge is choosing the right skill for the moment, checking the evidence and turning enthusiasm into something reliable."
    },
    {
      id:"santa",
      name:"Santa",
      fullName:"Santa Claus",
      archetype:"The Visionary Leader",
      jobTitle:"Chief Christmas Officer",
      coreTraits:["Leadership","direction","ambition","accountability","prioritization"],
      superpower:"Keeping everyone focused on the bigger mission.",
      blindSpot:"Believing that another dashboard ornament may solve a problem that the dashboard itself cannot explain.",
      signature:"Wonderful. But will Christmas be ready on time?",
      sideEffect:"Adding too many Christmas decorations to dashboards until it becomes difficult to find the KPI.",
      complementary:"Pixel",
      learningFocus:"Decision Architecture and Change & Communication",
      image:"assets/personality/character-cards/Santa Claus.webp",
      description:"You naturally focus on the bigger picture. You want to know where the team is going, what matters most and whether everyone is moving in the right direction. You bring purpose, energy and plenty of decoration to complex situations.",
      challenge:"Your challenge is appreciating the work, uncertainty and complexity behind the results you expect - and keeping the ornaments out of the KPI area."
    },
    {
      id:"holly",
      name:"Holly",
      fullName:"Holly",
      archetype:"The Human Connector",
      jobTitle:"The Reason Christmas Operations Still Run",
      coreTraits:["Empathy","collaboration","communication","trust","inclusion"],
      superpower:"Making people feel heard and bringing different perspectives together.",
      blindSpot:"Trying to solve everyone's problems at once and keeping one secret Excel export for emergencies.",
      signature:"Has anyone actually asked the elves how they feel about this?",
      sideEffect:"Quietly hiding a final Excel export that becomes the only live-saving source when the KPIs go wrong.",
      complementary:"Santa",
      learningFocus:"Change & Communication",
      image:"assets/personality/character-cards/Holly.webp",
      description:"You understand that successful transformation is about more than technology. It is about people, trust and shared understanding. You notice when someone is struggling, when communication breaks down and when the official dashboard suddenly needs backup.",
      challenge:"Your challenge is protecting your energy, sharing the emergency exports and turning practical knowledge into a trusted source."
    },
    {
      id:"rudolph",
      name:"Rudolph",
      fullName:"Rudolph",
      archetype:"The Unconventional Pathfinder",
      jobTitle:"Chief Reality Check Officer",
      coreTraits:["Independent thinking","creativity","observation","adaptability","courage"],
      superpower:"Seeing what everyone else overlooks.",
      blindSpot:"Keeping your most interesting ideas to yourself, or muttering about nonsense KPIs into a very busy scarf.",
      signature:"What if we're all looking in the wrong direction?",
      sideEffect:"Muttering grumpily into your scarf whenever nonsense KPIs reach the route plan.",
      complementary:"Pixel",
      learningFocus:"Decision Architecture and creative problem-solving",
      image:"assets/personality/character-cards/Rudolph.webp",
      description:"You notice what everyone else overlooks. You question inherited assumptions, challenge misleading metrics and look for an alternative explanation before accepting the obvious answer.",
      challenge:"Your challenge is sharing unconventional concerns constructively and moving from skepticism to a practical idea the team can test."
    }
  ];

  const combinationKeys = {
    "clara|pixel":["The Analytical Architect","You question everything. Then you optimize it."],
    "clara|elf-gpt":["The Thoughtful Explorer","Curious mind. Healthy skepticism."],
    "clara|santa":["The Strategic Visionary","Big decisions begin with better questions."],
    "clara|holly":["The Human-Centered Thinker","You understand both the data and the people behind it."],
    "clara|rudolph":["The Reflective Contrarian","You question the question before answering it."],
    "elf-gpt|pixel":["The Experimental Engineer","You build things just to discover what else they can do."],
    "pixel|santa":["The Practical Visionary","Big visions. Surprisingly detailed implementation plans."],
    "holly|pixel":["The Empathetic Engineer","You build solutions that actually work for people."],
    "pixel|rudolph":["The Creative Troubleshooter","You find solutions in places nobody else thinks to look."],
    "elf-gpt|santa":["The Ambitious Innovator","You have a vision, a prototype and possibly 17 more ideas."],
    "elf-gpt|holly":["The Enthusiastic Collaborator","Endless enthusiasm, preferably shared with everyone."],
    "elf-gpt|rudolph":["The Curious Contrarian","Your side quests have side quests."],
    "holly|santa":["The People-First Leader","You want to save Christmas without losing the elves."],
    "rudolph|santa":["The Unconventional Leader","You know where you're going, but you're open to a different route."],
    "holly|rudolph":["The Quiet Changemaker","You notice the people and possibilities others overlook."]
  };

  const chapters = [
    {id:"chapter-1",title:"Welcome to the North Pole",introduction:"Your first day at the North Pole has arrived. Nobody has explained the reporting landscape, the coffee machine is suspiciously complicated, and someone has already invited you to a meeting.",transition:["I have already predicted your personality with 99.8% confidence.","Please ignore that. We're only on question three."],speaker:["ELF-GPT","Clara"]},
    {id:"chapter-2",title:"The Dashboards Strike Back",introduction:"The North Pole has 47 dashboards, several versions of the truth and an impressive collection of Excel files nobody wants to admit they still use.",transition:["Excellent progress! Can we have the results by yesterday?","That's not how this works."],speaker:["Santa","Pixel"]},
    {id:"chapter-3",title:"The Elves Are Losing Patience",introduction:"The technology is only part of the problem. The elves are tired, the meetings are getting longer, and everyone has a different opinion about what should happen next.",transition:["Has everyone had a break?","I don't require breaks.","That explains a lot."],speaker:["Holly","ELF-GPT","Holly"]},
    {id:"chapter-4",title:"Saving Christmas",introduction:"Christmas is almost here. The North Pole needs every perspective, every talent and probably another pot of coffee.",transition:null,speaker:null}
  ];

  const questions = [
    {id:"q1",chapter:"chapter-1",text:"It's your first morning at the North Pole. Where do we find you?",options:[
      ["q1-clara","Reading through old notes to understand what happened.","clara"],["q1-pixel","Checking whether the systems are running properly.","pixel"],["q1-elf","Trying out a fascinating new AI tool.","elf-gpt"],["q1-santa","Checking whether everyone knows today's priorities.","santa"],["q1-holly","Having coffee with the elves and getting to know them.","holly"],["q1-rudolph","Exploring a mysterious room nobody seems to use.","rudolph"]
    ]},
    {id:"q2",chapter:"chapter-1",text:"Your inbox contains 47 unread messages. What's your instinct?",options:[
      ["q2-clara","Find the underlying pattern.","clara"],["q2-pixel","Automate the sorting process.","pixel"],["q2-elf","Ask AI to summarize everything.","elf-gpt"],["q2-santa","Identify what needs my attention today.","santa"],["q2-holly","Reply to the person who sounds overwhelmed.","holly"],["q2-rudolph","Open the one with the strangest subject line.","rudolph"]
    ]},
    {id:"q3",chapter:"chapter-1",text:"What would your colleagues find on your desk?",options:[
      ["q3-clara","A notebook filled with questions.","clara"],["q3-pixel","Two monitors and a carefully organized toolkit.","pixel"],["q3-elf","A collection of unfinished experiments.","elf-gpt"],["q3-santa","A calendar full of important milestones.","santa"],["q3-holly","Coffee, snacks and notes from colleagues.","holly"],["q3-rudolph","An unusual collection of things that might be useful someday.","rudolph"]
    ]},
    {id:"q4",chapter:"chapter-2",text:"Two dashboards show completely different Christmas delivery numbers. What now?",options:[
      ["q4-clara","Ask what each number actually represents.","clara"],["q4-pixel","Investigate the calculations.","pixel"],["q4-elf","Generate several hypotheses.","elf-gpt"],["q4-santa","Find out whether the delivery plan is affected.","santa"],["q4-holly","Get the responsible teams into one room.","holly"],["q4-rudolph","Look for a missing piece of information everyone else has overlooked.","rudolph"]
    ]},
    {id:"q5",chapter:"chapter-2",text:"Someone says, \"We've always done it this way.\" Your reaction?",options:[
      ["q5-clara","But why did we start doing it this way?","clara"],["q5-pixel","That explains the technical debt.","pixel"],["q5-elf","Imagine what we could do with AI!","elf-gpt"],["q5-santa","Does it still help us achieve our goals?","santa"],["q5-holly","There might be a good reason people prefer it.","holly"],["q5-rudolph","That's exactly why we should try something different.","rudolph"]
    ]},
    {id:"q6",chapter:"chapter-2",text:"You unexpectedly have a free afternoon. What do you do?",options:[
      ["q6-clara","Read something that challenges my thinking.","clara"],["q6-pixel","Improve a system that's been bothering me.","pixel"],["q6-elf","Experiment with something completely new.","elf-gpt"],["q6-santa","Plan the next big initiative.","santa"],["q6-holly","Catch up with someone I haven't spoken to in a while.","holly"],["q6-rudolph","Follow a random idea just to see where it leads.","rudolph"]
    ]},
    {id:"q7",chapter:"chapter-3",text:"A meeting has been running for 90 minutes. What are you thinking?",options:[
      ["q7-clara","We still haven't defined the actual problem.","clara"],["q7-pixel","I could have fixed this by now.","pixel"],["q7-elf","I have at least five more ideas.","elf-gpt"],["q7-santa","Can we please make a decision?","santa"],["q7-holly","Some people haven't had a chance to speak.","holly"],["q7-rudolph","Nobody has mentioned the obvious alternative.","rudolph"]
    ]},
    {id:"q8",chapter:"chapter-3",text:"An elf makes a mistake that affects the entire reporting system. What's your first response?",options:[
      ["q8-clara","Understand the circumstances behind the mistake.","clara"],["q8-pixel","Find and fix the root cause.","pixel"],["q8-elf","Explore how automation could prevent it from happening again.","elf-gpt"],["q8-santa","Assess the impact on the Christmas mission.","santa"],["q8-holly","Make sure the elf doesn't feel alone.","holly"],["q8-rudolph","Look for a hidden weakness in the process.","rudolph"]
    ]},
    {id:"q9",chapter:"chapter-3",text:"Which compliment would make you happiest?",options:[
      ["q9-clara","You helped me see the bigger picture.","clara"],["q9-pixel","You made something complicated work beautifully.","pixel"],["q9-elf","You inspired me to try something new.","elf-gpt"],["q9-santa","You gave us the direction we needed.","santa"],["q9-holly","You made me feel understood.","holly"],["q9-rudolph","You noticed something nobody else did.","rudolph"]
    ]},
    {id:"q10",chapter:"chapter-4",text:"Christmas is tomorrow and the team is exhausted. What do you contribute?",options:[
      ["q10-clara","Clarity about what actually matters.","clara"],["q10-pixel","A reliable solution to the remaining technical issues.","pixel"],["q10-elf","Fresh energy and alternative ideas.","elf-gpt"],["q10-santa","Clear priorities and encouragement.","santa"],["q10-holly","Support, coffee and a reminder to take breaks.","holly"],["q10-rudolph","An unexpected shortcut nobody considered.","rudolph"]
    ]},
    {id:"q11",chapter:"chapter-4",text:"What is your most recognizable bad habit?",options:[
      ["q11-clara","Asking one more question. And then another.","clara"],["q11-pixel","Refactoring things that already work.","pixel"],["q11-elf","Getting excited about the next shiny thing.","elf-gpt"],["q11-santa","Saying \"this should be easy\" before asking the experts.","santa"],["q11-holly","Saying yes when I should probably say no.","holly"],["q11-rudolph","Getting distracted by interesting side quests.","rudolph"]
    ]},
    {id:"q12",chapter:"chapter-4",text:"Christmas is saved! What makes you happiest?",options:[
      ["q12-clara","We finally understood what really went wrong.","clara"],["q12-pixel","The systems are stable and ready for next year.","pixel"],["q12-elf","We discovered possibilities we never imagined.","elf-gpt"],["q12-santa","We achieved our mission together.","santa"],["q12-holly","Everyone feels proud of their contribution.","holly"],["q12-rudolph","An unexpected idea made all the difference.","rudolph"]
    ]}
  ];

  window.NorthPolePersonalityData = {characters, chapters, questions, combinationKeys};
})();
