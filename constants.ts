import { Project } from './types';

const LOREM_IPSUM = "This project explores the relationship between digital interfaces and human intuition. Through a rigorous process of iteration and user testing, we arrived at a solution that feels both inevitable and surprising.";

export const ABOUT_DATA = {
  title: "Human-centeredness matters — it sees people as they truly are, not as perfect models.",
  description: "I am a Digital Media master's student at Georgia Tech with a background in architecture. I combine user research, visual storytelling, and coded prototypes to design interactive experiences across games, web interfaces, and VR/XR.",
  // You can change this URL to any image link you prefer
  imageUrl: "https://i.imgur.com/mzOlKIx.jpeg"
};

const NEW_PROJECTS: Project[] = [
  {
    id: 'l-same-table',
    title: 'Same Table, Next Time?',
    category: 'Expressive Computing · Course Project',
    description: 'An interactive postcard about the memories, small talk, and unspoken feelings shared around a restaurant table.',
    fullDescription: 'I think of eating together as an excuse for conversation and connection. In this p5.js narrative, one table stays in place as guests and their stories come and go: first a family celebrating a daughter’s next step, then the many lives suggested by an empty table.',
    imageUrl: '/projects/same-table/cover-square-original.png',
    year: 'Fall 2026',
    role: 'Designer, Developer, Writer',
    displaySize: 'medium',
    tools: ['JavaScript', 'p5.js', 'Illustration', 'Interactive Narrative'],
    externalUrl: 'https://same-table-next-time.netlify.app',
    externalUrlLabel: 'Experience the story',
    caseStudy: [
      { heading: 'Why a restaurant table?', body: 'My interest in cooking competitions and The Bear got me thinking about restaurants as more than places that serve food. Some of my most important memories happened around a dining table: family celebrations, reunions with old friends, and conversations about life-changing decisions. Sharing a meal can make a moment feel both comfortable and meaningful. Sometimes eating is just the excuse; the real point is the conversation and the time we spend together. That became the idea behind my postcard: people arrive, make memories, and leave, while the table stays for the next story.' },
      { heading: 'A small family story', body: 'For the interactive narrative, I drew inspiration from Modern Family’s humor and warmth in ordinary family life. I wrote a short sitcom about Emma’s family celebrating her acceptance into college at a restaurant they often visit. Her parents are proud and beginning to feel her absence; her younger brother Max is more focused on taking over her room. Near the end, he changes his mind and says she can leave her things there. He never says he will miss her. I wanted the affection to stay understated, as it often does in real families: hidden in jokes, awkward pauses, and everyday sentences.' },
      { heading: 'A postcard with two voices', body: 'The top half of the postcard holds the conversation everyone can hear. Hovering over or clicking a character changes the writing on the back to reveal their private thoughts and a handwritten signature, like a letter they wrote to someone at the table but never sent. Clicking or pressing Space advances the dialogue. These interactions let the audience see the same dinner from different perspectives without turning it into a branching plot. I also replaced the original stamp with a small cake illustration to connect the postcard to the meal.' },
      { heading: 'Turning an illustration into an interaction', body: 'My main design challenge was making a static illustration interactive without losing its visual identity. I kept the top-down composition and stationary table, with blurred figures moving around it. I considered adding more animation, but too much movement would pull attention away from the conversations and weaken the contrast between the table and the busy restaurant. Using the postcard’s own writing area for the unsent letters became the breakthrough: it gave the interaction a narrative purpose without introducing a separate game interface.' },
      { heading: 'Everyday traces as stories', body: 'ListeningCups: A Case of Data Tactility and Data Stories by Audrey Desjardins and Timea Tihanyi (2019) prompted me to think about ordinary objects and personal experience. A scratch on a table, a stain after dinner, a photograph, or a conversation can all feel like traces of someone’s life. My project does not use a dataset; instead, it uses interaction and visual storytelling to imagine a table as a container for memories and ask how many stories one place might hold.' },
      { heading: 'A table after everyone leaves', body: 'After Emma’s family leaves, couples, friends, and other families appear around the same table in a quickening montage. The scenes end with an empty table: this family’s dinner mattered deeply to them, but it was only one ordinary evening in the restaurant. The final postcard exchange returns to the project’s central question: “Same table next time?” “Of course.” “How many times have we said that?” The waiter smiled. “Enough for the table to remember.” I wanted the audience to imagine all the other stories that happened there but were never told.' }
    ],
    schematicImages: ['/projects/same-table/postcard-original.png', '/projects/same-table/interactive-postcard.jpg'],
    imageCaptions: ['The complete original postcard: restaurant illustration and the closing exchange that inspired the project.', 'Interactive p5.js postcard: the shared dinner above and the private writing space below.']
  },
  {
    id: 'l-the-pass',
    title: 'The Pass',
    category: 'Independent Game Prototype',
    description: 'Three tables. Two courses. Four minutes of hospitality.',
    fullDescription: 'A browser-based 3D hospitality game about balancing the mechanics of service with the people at each table. Run the floor alone with an assisted kitchen, or share the service in local co-op.',
    imageUrl: '/projects/the-pass/cover.jpg',
    year: '2026 — Present',
    role: 'Game Designer, Developer',
    status: 'Playable prototype · In development',
    displaySize: 'medium',
    tools: ['JavaScript', 'Three.js', 'Game Systems', 'Spatial Interaction'],
    externalUrl: '/demos/the-pass.html',
    externalUrlLabel: 'Play the browser prototype',
    caseStudy: [
      { heading: 'A complete service loop', body: 'Take orders, fire kitchen tickets, cook, collect plates at the pass, serve both courses, and clear the tables. The prototype compresses this loop into a four-minute service with three tables, making pacing and task order immediately visible.' },
      { heading: 'Listening is a spatial choice', body: 'Guest conversations can only be heard nearby. Moving between kitchen tasks and tables determines which fragments of a conversation the player encounters, bringing environmental storytelling into the service loop.' },
      { heading: 'Care alongside efficiency', body: 'Players can check in, pour water, and offer a small card. Guest-specific reviews respond to completed service, food quality, and pacing rather than rewarding repetitive gestures. Solo and same-keyboard co-op modes test different divisions of responsibility.' },
      { heading: 'Prototype scope', body: 'This version uses primitive 3D geometry, fixed guests, and text dialogue to explore the core systems. It is an in-development prototype, not a finished commercial release; the demo requires a desktop browser with WebGL.' }
    ],
    schematicImages: ['/projects/the-pass/service.jpg'],
    imageCaptions: ['The playable prototype: a shared restaurant floor, contextual service actions, and kitchen tickets.']
  }
];

export const LARGE_PROJECTS: Project[] = [
  {
    id: 'l-classroom',
    title: 'Question Parking Lot',
    category: 'Georgia Tech CS 6750 HCI · Group Project',
    description: 'Bookmark a confusing moment now. Ask about it when you are ready.',
    fullDescription: 'A classroom tool for questions students do not ask in the moment. During a lecture, one click saves the current slide and time. After class, students return to that moment, write a question when they can say what they need, and choose to keep it private, share it anonymously, or share it with their name. Each shared question becomes a car in a parking lot sorted by topic, where the instructor groups questions and publishes a reply, and only the student decides when a question is resolved. I came up with the concept, interviewed education faculty, built the prototype, and tested it with a student and an HCI expert.',
    imageUrl: '/projects/hci/d4/cover.png',
    year: 'September — December 2026',
    role: 'Concept, Research, Prototype & Evaluation Lead',
    status: 'Interactive prototype · User and expert tested · In progress',
    displaySize: 'large',
    tools: ['Observation', 'Interviews', 'Expert Interviews', 'Figma Prototyping', 'Web Prototyping', 'Think-aloud Testing', 'Expert Evaluation', 'Questionnaire Design', 'Heuristic Evaluation'],
    externalUrl: '/case-studies/question-parking-lot.html',
    externalUrlLabel: 'Read the full case study',
    extraLinks: [
      { label: 'Live prototype · Student', url: 'https://question-parking-lot-evaluation-yiwang.larronwang.chatgpt.site/#student' },
      { label: 'Live prototype · Instructor', url: 'https://question-parking-lot-evaluation-yiwang.larronwang.chatgpt.site/#instructor' },
      { label: 'Figma prototype · Student', url: 'https://www.figma.com/proto/CQxlXj2BGaYYTSDvdYpBt9?node-id=37-157&page-id=35%3A2071&starting-point-node-id=37%3A157&scaling=scale-down' },
      { label: 'Figma prototype · Instructor', url: 'https://www.figma.com/proto/CQxlXj2BGaYYTSDvdYpBt9?node-id=53-717&page-id=35%3A2071&starting-point-node-id=53%3A717&scaling=scale-down' }
    ],
    caseStudy: [
      { heading: 'My role', body: 'This was a four-person team project. I came up with the Question Parking Lot concept. In D1 I ran classroom observations and student interviews; in D2 I ran the brainstorming and wrote the proposal. After D2 I interviewed education faculty on my own, and for D3 I designed and built the whole Figma prototype: three hubs and about 40 overlays, plus one of the four expert reviews. For D4 I turned the design into a working browser prototype, moderated a think-aloud session with a student and an evaluation with an HCI expert, and transcribed, translated and analysed both. Teammates ran further D1 research, made the affinity diagram and journey map, and ran three of the D3 reviews.' },
      { heading: 'Quiet does not mean disengaged', body: 'Our classroom research found that participation included note-taking, private thinking, peer discussion and questions after class. Students stayed quiet for three reasons: asking in front of others felt risky, they often knew they were lost before they could say where, and the lecture moved on before they could ask. The student I tested with in D4 said the same thing in their own words: “I feel embarrassed raising my hand, and I do not want to slow down the class.” The goal was never more questions, but an easier way to ask and to answer.' },
      { heading: 'What the faculty told me', body: 'Our D2 concept asked students to tap “I understand” or “I have a question” during class, with a live alert for the instructor. The education faculty I interviewed changed that. They framed engagement around competence, value, belonging and autonomy; warned that students often cannot form a question in the moment and will not come back without a reason; asked for slide context rather than bare timestamps, consent before any AI sorting, and answers written by the instructor; and pointed out that receiving an answer is not the same as understanding it.' },
      { heading: 'Two workspaces, one learning loop', body: 'The design keeps one main surface for each moment of the course. During class, the slides stay in front: one click saves the slide and time, and an optional quick reason (Concept unclear, Need an example, Need a reference, Not sure yet) records what the student needed. After class, the parking lot is home. Reviewing a moment, writing a private draft, choosing an audience, reading a reply and choosing a next step all open as overlays on top of it, so nobody loses their place.' },
      { heading: 'Who sees what', body: 'A private draft stays with the student and creates no car. An anonymous question shows the instructor the question and slide but not the name; a named question shows the name to the instructor only. Automated topic grouping is a separate opt-in. Classmates see topics and statuses, never another student’s text. Instructors see bookmarks only as opt-in counts per slide, which point them to the parts of a lecture that need another pass.' },
      { heading: 'Testing it with people', body: 'D3 used four inspections of the Figma prototype and produced 17 rated findings. For D4 I needed people. I moderated two sessions on the browser build: a 30-minute think-aloud with a lecture-course student who rarely raises a hand (four tasks, from bookmarking to follow-up), and a 46-minute session with a second-year MS HCI student acting as expert evaluator across both roles, with an error sheet, a seven-item questionnaire and an interview.' },
      { heading: 'What the sessions showed', body: 'Capture worked: both participants bookmarked in seconds, and the expert rated saving a moment, recovering context and telling drafts from submitted questions 5 out of 5. Two problems mattered more. The student felt their privacy was protected, yet believed classmates could read their anonymous question and see their name on the named one, so comfort and understanding have to be tested separately. The expert missed the reply count and asked why reading a reply took an extra click; that task scored 3 out of 5. “Help me clarify” was read as explaining the slide rather than helping write the question.' },
      { heading: 'What comes next', body: 'Five refinements, ranked by their effect on the core loop: show replies in context with an unread entry and an inline preview; state the audience beside every submit action and on the submitted question; rename “Help me clarify” for what it does; make learning next steps concrete; and lighten instructor workload with shared topic replies, TA support and similar-question counts. One student and one expert cannot show how common these problems are, so the next round needs more students, real instructors and a delayed return visit.' }
    ],
    schematicImages: [
      '/projects/hci/d4/fig-timeline.png',
      '/projects/hci/affinity.png',
      '/projects/hci/journey-map.png',
      '/projects/hci/d3-fig-d2-vs-d3.png',
      '/projects/hci/d4/fig-faculty.png',
      '/projects/hci/d4/fig-workspaces.png',
      '/projects/hci/d4/screen-during-class.jpg',
      '/projects/hci/d4/ui-my-bookmarks.jpg',
      '/projects/hci/d4/ui-review-moment.jpg',
      '/projects/hci/d4/ui-who-can-see.jpg',
      '/projects/hci/d4/screen-parking-lot.jpg',
      '/projects/hci/d4/fig-states.png',
      '/projects/hci/d4/ui-insights.jpg',
      '/projects/hci/d4/ui-group-respond.jpg',
      '/projects/hci/d4/ui-preview.jpg',
      '/projects/hci/d4/ui-response.jpg',
      '/projects/hci/d4/ui-next-step.jpg',
      '/projects/hci/d4/ui-resolve.jpg',
      '/projects/hci/d3-fig-blueprint.png',
      '/projects/hci/d3-fig-findings.png',
      '/projects/hci/d4/fig-evalplan.png',
      '/projects/hci/d4/fig-scorecard.png',
      '/projects/hci/d4/fig-audience.png',
      '/projects/hci/d4/ui-answered-question.jpg',
      '/projects/hci/d4/fig-methods.png',
      '/projects/hci/d4/fig-priorities.png'
    ],
    imageCaptions: [
      'The project from D1 to D4. Yellow tags mark the parts I did.',
      'Team affinity diagram synthesizing D1 observations and interviews.',
      'Team journey map: from noticing confusion to resolving or losing a question.',
      'What changed between the D2 concept and the D3 prototype.',
      'Faculty input and where each piece shows up in the build. Names withheld.',
      'Two main workspaces; every other step opens as an overlay.',
      'During class: one click saves the slide and time; a quick reason is optional.',
      'My bookmarks keeps each saved moment with its slide, time and reason.',
      'Reviewing a saved moment: the slide stays beside the draft, which only the student can see.',
      'Choosing an audience. Each option says what the instructor and classmates will see.',
      'After class: every shared question is a car, parked by topic. The student’s own car is outlined.',
      'The life of a question, from saved moment to answered, and the three ways forward.',
      'Instructor insights: opt-in bookmark counts per slide and topics to revisit.',
      'Instructor review: original questions beside the reply, grouped by topic.',
      'Preview before publishing, with the questions the reply will go to.',
      'The reply, in the same thread as the question and its slide.',
      'Choosing a next step. Reading an answer does not resolve the question.',
      'Only the student can mark a question resolved.',
      'D3 service blueprint: what the student, the system and the instructor do from before class to after the reply.',
      'D3 inspection findings on Nielsen’s 0–4 scale. Yellow rows come from my review.',
      'D4 method: a student think-aloud and an expert evaluation on the browser prototype.',
      'D4 results: task ease and errors, and the expert questionnaire.',
      'Felt safe, misunderstood: what the interface says versus what the student believed.',
      'The answered question. The reply sat behind one more click, which the expert questioned.',
      'What each evaluation method revealed.',
      'Five refinements for the next iteration, ranked by effect on the core loop.'
    ],
    gallery: [
      { layout: 'wide', images: [0], kicker: 'Process', title: 'Four deliverables, one question', text: 'From classroom observation to a tested, working prototype in one semester. I led the concept, ran the faculty interviews, built every version of the prototype and ran the D4 evaluation.' },
      { layout: 'row', images: [1, 2], kicker: 'D1 · Research', title: 'Quiet does not mean disengaged', text: 'Observations and interviews showed students who were following closely but could not, or would not, ask in the moment: asking felt risky, the question was not formed yet, and the lecture moved on.', quote: 'I feel embarrassed raising my hand, and I do not want to slow down the class.' },
      { layout: 'image-left', images: [3], imageSpan: 7, kicker: 'D2 → D3', title: 'From a live alarm to a saved moment', text: 'The first concept flagged confusion to the instructor in real time. Faculty feedback showed that students often cannot judge or phrase their confusion in the moment, so the redesign separates capturing a moment from asking about it.' },
      { layout: 'image-right', images: [4], imageSpan: 7, kicker: 'Faculty interviews', title: 'What learning experts asked for', text: 'Agency, context, a reason to come back, consent before automation, and human answers. I traced each recommendation to a screen before building, and kept them separate from the test results.' },
      { layout: 'wide', images: [5], kicker: 'Information architecture', title: 'Two workspaces, everything else on top', text: 'The slides during class and the parking lot after class are the only two main surfaces. Every other step is an overlay, so a student can always see where a question came from.' },
      { layout: 'image-left', images: [6], imageSpan: 7, kicker: 'During class', title: 'One click, then back to listening', text: 'Bookmark saves the slide and time. Four optional reasons take a second more, and Skip for now is always there. The student estimated three to five seconds.', quote: 'It only took two mouse clicks.' },
      { layout: 'row', images: [7, 8, 9], kicker: 'After class', title: 'Recover, write, then choose an audience', text: 'The saved moment comes back with its slide. The student can write a private draft, mark it figured out, or continue to a sharing screen where each option says exactly who sees what.' },
      { layout: 'wide', images: [10], kicker: 'The parking lot', title: 'Every shared question is a car', text: 'Cars park by topic. A question mark means parked, dots mean under review, a check means answered. The student’s own car is outlined, and example cars are marked and never counted.' },
      { layout: 'image-right', images: [11], imageSpan: 7, kicker: 'Interaction model', title: 'Answered is not resolved', text: 'Each state is visible to the student, nothing reaches the instructor until the student picks an audience, and only the student can close a question.' },
      { layout: 'row', images: [12, 13, 14], kicker: 'Instructor', title: 'Group, answer, preview', text: 'Instructors see opt-in counts per slide, not comprehension scores. They group questions by topic, read the original wording, write one reply for several students and preview it before it goes out.' },
      { layout: 'row', images: [15, 16, 17], kicker: 'Follow-through', title: 'A reply opens the next step', text: 'The reply sits in the question’s thread with its slide. The student then chooses: I can explain it, I need practice, or I’m still confused, which sends a follow-up to the same thread.' },
      { layout: 'row', images: [18, 19], kicker: 'D3 · Inspection', title: 'Seventeen findings before any user', text: 'Two cognitive walkthroughs and two heuristic reviews of the Figma prototype ranked 17 findings. The most serious: after submitting, nothing in view said who could see the question.' },
      { layout: 'image-left', images: [20], imageSpan: 7, kicker: 'D4 · Method', title: 'A student and an expert', text: 'I moderated both sessions on the browser build, then transcribed, translated and coded every incident by stage: capture, context, visibility, reply discovery and follow-through.' },
      { layout: 'wide', images: [21], kicker: 'D4 · Results', title: 'Ease and agreement, per task', text: 'Saving and recovering a moment scored 5 out of 5 from both participants. The response task scored 3, and the expert’s main improvement was the reply indicator. Ratings are from single participants and are not a usability score.' },
      { layout: 'image-right', images: [22], imageSpan: 7, kicker: 'Key finding', title: 'Feeling safe is not understanding', text: 'The student rated privacy highly and called submitting very easy, but described the wrong audience for both an anonymous and a named question. The sharing screen needs a short audience line, and the next test needs to ask who sees what before explaining it.', quote: 'My privacy is protected because the professor and my classmates do not know which questions came from me.' },
      { layout: 'image-left', images: [23], imageSpan: 5, kicker: 'Reply discovery', title: 'One click too many', text: 'The expert expected a highlighted reply, like the new-question cue on the instructor side, and then had to press Read instructor response to see it. The fix: an unread-reply entry and a preview inside the question.', quote: 'Why do I have to click Read instructor response again to see the reply?' },
      { layout: 'image-right', images: [24], imageSpan: 7, kicker: 'Reflection', title: 'Each method showed a different layer', text: 'Inspection predicted the audience problem. The think-aloud showed it happening behind a “very easy” rating. The expert linked it to hierarchy, workload and scale. The faculty defined what the tool should support in the first place.' },
      { layout: 'wide', images: [25], kicker: 'Next iteration', title: 'Five refinements, ranked', text: 'Proposed, not yet built or retested. Next round: more students, practicing instructors and TAs, a short lecture trial for interruption, and a delayed return visit to see whether the saved context still makes sense.' }
    ]
  },
  {
    id: 'l1',
    title: "Auditor's Cut",
    category: "Personal Project",
    description: "A new movie-watching framework.",
    fullDescription: "By leveraging VR, 360° panoramic displays, and eye-tracking technology, I aim to revolutionize traditional viewing experiences. In my project Auditor's Cut, users' real-time unconscious gazes shape the film's narrative, creating a game-like interactive encounter.",
    imageUrl: "https://i.imgur.com/fLbm7Aw.png",
    year: "September 2024-March 2025",
    role: "Programmer, Designer",
    displaySize: 'large',
    videoUrl: "https://i.imgur.com/YkwywXC.mp4", 
    videoLabel: "Demo Testing Video",
    videoPosition: 'after',
    schematicImages: [
      "https://i.imgur.com/R61O79S.jpeg",
      "https://i.imgur.com/iWuoRXj.jpeg",
      "https://i.imgur.com/OqiRfFS.jpeg",
      "https://i.imgur.com/HMYi5m5.jpeg",
      "https://i.imgur.com/ZRvuAbo.jpeg",
      "https://i.imgur.com/3HKVaXq.jpeg"
    ]
  },
  {
    id: 'l2',
    title: "GRUMPIES",
    category: "Personal Project",
    description: "An elevator simulation game.",
    fullDescription: `In GRUMPIES, players take on the role of a building administrator, arranging for passengers to ride the elevator while considering factors such as passengers’ patience, occupations, and interpersonal relationships.`,
    imageUrl: "https://i.imgur.com/usjxY6H.png",
    year: "July - November 2025",
    role: "Programmer, Game Designer, Artist",
    displaySize: 'large',
    videoUrl: "https://i.imgur.com/o2tprTa.mp4",
    videoLabel: "Game Trailer",
    videoPosition: 'before',
    downloadUrl: "https://larronw.itch.io/grumpies",
    schematicImages: [
      "https://i.imgur.com/IaNSXFC.jpeg",
      "https://i.imgur.com/kbOGcHG.jpeg",
      "https://i.imgur.com/dEiGAnK.jpeg",
      "https://i.imgur.com/EpudbM7.jpeg",
      "https://i.imgur.com/af5cum9.jpeg",
      "https://i.imgur.com/nh0vUwO.jpeg"
    ]
  },
  {
    id: 'l-last-atlas',
    title: 'The Last Atlas',
    category: 'Georgia Tech Expressive Computing · Final Project',
    description: 'A pixel-art world rebuilt by the temperature, humidity and light around you.',
    fullDescription: 'The Last Atlas is a game-like experience in which a little wizard carries a lantern through a world that has fallen into darkness. He cannot rebuild it alone: an Arduino reads the temperature, humidity and light of the room you are in, and every World Pulse turns those readings into new land. The digital world also asks something back. Dying flowers, a dying tree and a burning forest only recover when you carry the sensors somewhere more humid or cooler, so the game changes where you go in real life.',
    imageUrl: '/projects/the-last-atlas/cover.jpg',
    year: 'Fall 2026',
    role: 'Solo — Concept, Programming, Pixel Art, Hardware',
    displaySize: 'large',
    status: 'Playable prototype · Arduino + p5.js',
    tools: ['p5.js', 'Arduino', 'DHT11 Temperature & Humidity Sensor', 'Light Sensor', 'Pixel Art', 'Physical Computing'],
    videoUrl: 'https://youtu.be/nP0I2OrmhnE',
    videoLabel: 'Project Video',
    videoPosition: 'before',
    externalUrl: 'https://editor.p5js.org/larronwang/full/J4-4TgwDn',
    externalUrlLabel: 'Open the p5.js project',
    extraLinks: [
      { label: 'Watch on YouTube', url: 'https://youtu.be/nP0I2OrmhnE' }
    ],
    caseStudy: [
      { heading: 'A world inside a speck of dust', body: 'The idea came from science fiction about worlds nested inside other worlds: the marble galaxy at the end of Men in Black, and Horton Hears a Who!, where an elephant’s actions decide the fate of a city on a speck of dust. I wanted the same relationship between a room and a digital world. Boktai, which read real sunlight through a sensor in its cartridge, showed me that the physical environment itself can be the controller.' },
      { heading: 'From Perfect Spot to a game', body: 'The project began as Perfect Spot, an earlier Arduino exercise: a DHT11 temperature and humidity sensor, a light sensor and an LCD that helped compare places by how comfortable they were. For the theme Body / Environmental Entanglements I noticed that finding a comfortable spot is already a bodily act. We move somewhere warmer when we feel cold without checking a number. So instead of finding the best spot, each place could build a different part of another world.' },
      { heading: 'World Pulse: readings become land', body: 'The world starts almost completely dark; the wizard’s lantern lights only a few tiles. Pressing Space releases a World Pulse, a circular wave that creates land from the current temperature, humidity and light. Cooler readings grow snowfields and glaciers, higher humidity grows rivers, wetlands and forests, warmer and drier air grows grassland, dunes and desert, and low light turns forests dark. The landscapes are not a climate model. A classroom chilled by air conditioning is not a snowfield, but snow is a way to show how that room felt.' },
      { heading: 'Relative, not absolute', body: 'I first tested the idea in Python with simulated data, then built a simulation mode in p5.js with adjustable values before connecting the real sensors. Real readings barely moved between the places I could reach, so absolute climate thresholds made most landscapes impossible. I recalibrated the system to respond to small, relative changes in the local environment. That decision taught me that data carries no visual meaning on its own: the link between a reading and a snowy landscape is a design choice.' },
      { heading: 'The digital world asks you to move', body: 'Up to this point the room controlled the screen, but not the other way round. I added things that need a different environment to recover: wilted flowers that bloom again with more humidity, a dying tree that regrows its leaves, a forest fire that goes out somewhere cooler or more humid. There are no task menus or extra buttons. Seeing fire makes you think of cooling and moisture, and the game becomes a reason to notice the difference between your bedroom and the hallway.' },
      { heading: 'An atlas of places you have been', body: 'Every piece of land a pulse creates stays, and together they form a World Map. Players can pin markers such as Bedroom, Kitchen or Garden, so the map becomes a record of environmental encounters rather than geography. The name holds three meanings: an atlas as a collection of maps, Atlas the Titan carrying the heavens, and the last record of a world that was lost and slowly rebuilt.' },
      { heading: 'What I learned', body: 'Deborah Lupton’s Feeling Your Data and Desjardins and Tihanyi’s ListeningCups shaped how I read the project. A sensor can say a room is 21°C, but not how cold someone feels there; three sensors cannot measure comfort or memory. The landscapes are my interpretations, and the stories come from the player who connects a snowfield to a cold classroom. Collecting data was also not neutral: once a dying tree needed humidity, the same readings changed what I paid attention to and where I went.' },
      { heading: 'What comes next', body: 'Players still steer the wizard with a keyboard. Next I want to move the experience onto a phone and use GPS, so walking across the Georgia Tech campus moves the wizard and builds a campus of forests, rivers and glaciers instead of buildings and roads. That brings new problems, indoor positioning accuracy and location privacy, and players would need to choose which places are recorded.' }
    ],
    schematicImages: [
      '/projects/the-last-atlas/world-pulse.jpg',
      '/projects/the-last-atlas/arduino-sensors.jpg',
      '/projects/the-last-atlas/glacier.jpg',
      '/projects/the-last-atlas/wetland-hallway.jpg',
      '/projects/the-last-atlas/desert-pulse.jpg',
      '/projects/the-last-atlas/sprite-states.png',
      '/projects/the-last-atlas/dying-tree-humidity.jpg',
      '/projects/the-last-atlas/fire-out.jpg',
      '/projects/the-last-atlas/big-map.jpg',
      '/projects/the-last-atlas/world-map-labels.jpg'
    ],
    imageCaptions: [
      'The first World Pulse: a ring of new land spreads out from the wizard’s lantern into the darkness.',
      'The hardware: Arduino, DHT11 temperature and humidity sensor, light sensor and LCD.',
      'A cooler place turns the next pulse into snowfields and glacier.',
      'Higher humidity in a real place (inset) grows rivers and wetland.',
      'Warmer, drier air builds grassland and dunes.',
      'The living elements, drawn in code: before, changing, and after the right conditions are found.',
      'A dying tree. Moving somewhere more humid (inset) brings its leaves back.',
      'A forest fire burns until the player finds somewhere cooler or more humid.',
      'After many pulses: rivers, forests, bridges, and a fire still burning in the corner.',
      'The World Map. Each patch of land is pinned to the real place it came from, from bedroom to garden.'
    ],
    gallery: [
      { layout: 'image-right', images: [0], imageSpan: 7, kicker: 'Darkness', title: 'A world that starts with a lantern', text: 'The wizard can only see a few tiles around him. Each press of Space sends a World Pulse outward, and the land it leaves behind depends on the room the player is standing in.' },
      { layout: 'image-left', images: [1], imageSpan: 5, kicker: 'Hardware', title: 'Three sensors, carried from room to room', text: 'An Arduino with a DHT11 and a light sensor sends temperature, humidity and light to p5.js. It began as Perfect Spot, a small device for comparing how comfortable different places are.', quote: 'Finding a comfortable spot is already a very physical experience.' },
      { layout: 'row', images: [2, 3, 4], kicker: 'Readings become land', title: 'Same wizard, different rooms', text: 'Cooler air grows snowfields and glacier, humid air grows rivers and wetland, warm dry air grows grassland and dunes. The thresholds follow small, relative changes, because the rooms I could reach differ by only a few degrees.' },
      { layout: 'image-left', images: [5], imageSpan: 4, kicker: 'Living things', title: 'Before, changing, after', text: 'Every element that can recover has three states, all drawn in code. The game never says what to do: a fire suggests cooling, a wilted flower suggests water.', quote: 'The digital world is no longer just receiving data. It is also giving people reasons to act differently.' },
      { layout: 'row', images: [6, 7], kicker: 'The world asks back', title: 'Move to make it recover', text: 'A dying tree regrows its leaves when the player carries the sensors somewhere more humid. A forest fire keeps burning until they find somewhere cooler. Sitting still in front of the screen is not enough.' },
      { layout: 'image-left', images: [8], imageSpan: 7, kicker: 'After many pulses', title: 'A patchwork of places', text: 'Rivers, forests and bridges from different rooms sit side by side. Nothing a pulse creates is erased, so the world keeps a trace of everywhere the player has been.' },
      { layout: 'image-right', images: [9], imageSpan: 6, kicker: 'The Atlas', title: 'A map of environmental encounters', text: 'The World Map pins each patch of land to the real place it came from. It is not geography: a cold classroom might become a glacier, a steamy bathroom a wetland.', quote: 'What was that place like? Why did I feel that way there?' }
    ]
  },
  {
    id: 'l3',
    title: "Borderline",
    category: "Course Project",
    description: "A two-player strategy board game.",
    fullDescription: `Borderline is a hidden-placement strategy board game for two players with a border-crossing theme, where one player takes on the role of the smuggler and the other plays as the border patrol, unfolding an intense game of escape and capture.

`,
    imageUrl: "https://i.imgur.com/Nl7zVLz.png",
    year: " March - June 2025",
    role: "Game Designer, Artist",
    displaySize: 'large',
    schematicImages: [
      "https://i.imgur.com/kbOBZOi.jpeg",
      "https://i.imgur.com/7QvL8Oq.png",
      "https://i.imgur.com/RFcydvJ.jpeg",
      "https://i.imgur.com/joYkrPH.jpeg",
      "https://i.imgur.com/s3E8Iu9.jpeg",
      "https://i.imgur.com/l5Nwidf.jpeg"
    ]
  },
  {
    id: 'l4',
    title: "Fermentation for a Harvest Year",
    category: "Group Project (First Author), Award-Winning Work",
    description: "A Sustainable Rural Field Toilet Solution.",
    fullDescription: `This is an innovative approach to address the difficulty of accessing toilets in the rural fields of Northeast China. Utilizing locally abundant straw bales as the primary construction material, it creates an easily disassembled and reusable toilet solution for rural areas.`,
    imageUrl: "https://i.imgur.com/08UY3KU.png",
    year: "June - December 2024",
    role: "Designer, Artist",
    designAdvisor: "Shanchao Xin",
    displaySize: 'large',
    schematicImages: [
      "https://i.imgur.com/Mr4jt2u.jpeg",
      "https://i.imgur.com/JAZcYrU.jpeg",
      "https://i.imgur.com/fRNkdtC.jpeg",
      "https://i.imgur.com/N75EL6f.jpeg",
      "https://i.imgur.com/KL2AiYA.jpeg"
    ]
  }
];

export const MEDIUM_PROJECTS: Project[] = [
  ...NEW_PROJECTS,
  {
    id: 'm-calendar',
    title: 'Yiyang’s Calendar',
    category: 'Georgia Tech CS 6456 User Interface Software · Individual Project',
    description: 'A desktop calendar you can drag, draw on and flip like paper.',
    fullDescription: 'Yiyang’s Calendar is a Java Swing desktop calendar built up over a semester of assignments, from an empty window with controls to custom-painted day and month views, stroke gestures and an interactive page-turn animation. Every view is drawn by hand in Java2D rather than assembled from stock components, so each interaction (dragging out a new event, moving one, drawing a check mark to tag it, pulling a page across to change the month) had to be designed, hit-tested and painted from scratch.',
    imageUrl: '/projects/calendar/cover.jpg',
    year: 'Fall 2026',
    role: 'Solo — Interaction Design & Java Development',
    displaySize: 'medium',
    status: 'Course project · Java desktop app',
    tools: ['Java 21', 'Swing', 'Java2D', '$1 Unistroke Recognizer', 'Gesture Interaction', 'Animation'],
    caseStudy: [
      { heading: 'What it is', body: 'A desktop calendar in Java Swing, built alone across the semester’s assignments: first the window, controls and menus, then a custom day view, a custom month view, pen-style gestures and finally animation. I designed and wrote it myself. The toolbar icons were generated with AI, and gesture matching uses the published $1 Unistroke Recognizer by Wobbrock, Wilson and Li.' },
      { heading: 'Two buttons, two vocabularies', body: 'The left mouse button does direct manipulation and the right button draws commands. A right-press within 12 px of a page edge grabs the page instead of starting a stroke. Keeping every input on exactly one path meant a gesture can never move an event by accident, and dragging never triggers a command.' },
      { heading: 'A day view you can draw into', body: 'The day view paints a 24-hour grid. Dragging across empty time shows a gray preview snapped to 15 minutes; on release, the appointment dialog opens with the start and end already filled in. Events can be dragged to a new time without changing their length, and overlapping events split the column so none of them hides another.' },
      { heading: 'A month view that stays readable', body: 'The month grid lists each day’s events by start time. When a day has more than fits, the last row becomes “+N more” instead of overflowing the cell. Events can be dragged from one date cell to another.' },
      { heading: 'Commands as strokes', body: 'Right-button strokes go to the $1 recognizer, and each match acts on the event or date under the start of the stroke: brackets turn the page, delete removes an event, a circle clears a day, star, check, x and pigtail toggle the Vacation, School, Work and Family tags, caret and v move an event an hour, and a zig-zag copies it across the week or down the month. Before $1 runs, my own scratch-out heuristic looks for at least two left–right reversals with four times more horizontal than vertical travel, and deletes every event the stroke crosses. The recognized name and score show in the status bar, so the user always knows what the system understood.' },
      { heading: 'Turning the page', body: 'Previous and Next don’t swap the view instantly. The current page and the target page are both rendered offscreen, then each frame paints the target underneath, the current page clipped to what is left, and a 40 px paper fold at the moving edge. Buttons play the turn over 1000 ms on a 16 ms timer. For the graduate feature, the user can right-drag a page edge: progress follows the cursor, releasing before halfway snaps back, and at or past halfway the turn completes, with the remaining time scaled to the distance left.' },
      { heading: 'What I learned', body: 'Building every view by hand made the hidden work of a toolkit visible: hit-testing, snapping, overlap layout, repaint timing. The most important design decision was not a visual one but the input routing, deciding which button and which part of the screen owns which action, so that direct manipulation, gestures and animation never compete for the same mouse event.' }
    ],
    schematicImages: [
      '/projects/calendar/fig-input.png',
      '/projects/calendar/day.jpg',
      '/projects/calendar/drag-create.jpg',
      '/projects/calendar/dialog.jpg',
      '/projects/calendar/day-after-create.jpg',
      '/projects/calendar/gesture-check.jpg',
      '/projects/calendar/gesture-result.jpg',
      '/projects/calendar/fig-gestures.png',
      '/projects/calendar/month.jpg',
      '/projects/calendar/pageturn-month-a.jpg',
      '/projects/calendar/january.jpg',
      '/projects/calendar/pageturn-month-drag.jpg',
      '/projects/calendar/pageturn-day.jpg',
      '/projects/calendar/fig-pageturn.png'
    ],
    imageCaptions: [
      'Input routing: the left button manipulates, the right button draws commands or grabs the page.',
      'The day view. Overlapping events split the column; tags sit under each title.',
      'Dragging across empty time: a gray preview snapped to 15 minutes.',
      'On release, the dialog opens with the dragged start and end already filled in.',
      'The new event on the grid.',
      'A check mark drawn with the right button over “Climbing”.',
      'Recognized as “check” (score 0.9077): the School tag is added.',
      'The gesture vocabulary and the scratch-out heuristic.',
      'The month view. Busy days collapse into “+N more”.',
      'Pressing Next: December turns away to reveal January.',
      'The turn completes on January 2027.',
      'Right-dragging the page edge. Released before halfway, it snaps back to December.',
      'The same page turn in the day view, moving to the next day.',
      'How the turn is rendered and timed.'
    ],
    gallery: [
      { layout: 'wide', images: [0], kicker: 'Interaction model', title: 'One mouse, two vocabularies', text: 'Every input has exactly one owner. Left-drag creates and moves events. Right-drag draws a command, unless it starts at a page edge, where it turns the page.' },
      { layout: 'image-right', images: [1], imageSpan: 7, kicker: 'Day view', title: 'Painted by hand', text: 'A 24-hour grid drawn in Java2D. Events that overlap share the column side by side instead of stacking on top of each other.' },
      { layout: 'row', images: [2, 3, 4], kicker: 'Direct manipulation', title: 'Drag out the time, then name it', text: 'The preview snaps to 15 minutes as you drag. Letting go opens the dialog with the times already set, so the user only types a title.' },
      { layout: 'row', images: [5, 6], kicker: 'Gestures', title: 'Draw a check, get a tag', text: 'The stroke starts on the event it should act on. The status bar reports what was recognized and how confident the match was.' },
      { layout: 'wide', images: [7], kicker: 'Vocabulary', title: 'Twelve strokes', text: 'Navigation, deletion, tagging, rescheduling and repeating, plus a scratch-out heuristic that runs before the recognizer.' },
      { layout: 'image-left', images: [8], imageSpan: 7, kicker: 'Month view', title: 'Readable when busy', text: 'Events are sorted by start time in each cell. When a day is full, the last row becomes “+N more”, and any event can be dragged to another date.' },
      { layout: 'row', images: [9, 10], kicker: 'Animation', title: 'Next turns the page', text: 'The old month peels away over one second and January is revealed underneath. The date only changes once the turn has finished.' },
      { layout: 'row', images: [11, 12], kicker: 'Graduate feature', title: 'Pull the page yourself', text: 'Right-drag either edge and the page follows the cursor. Let go before halfway and it falls back; past halfway it completes. It works in both views.' },
      { layout: 'wide', images: [13], kicker: 'Under the hood', title: 'Two offscreen pages and a fold', text: 'Both pages are rendered offscreen before the animation starts, so each frame is just two images, a clip and a gradient.' }
    ]
  },
  {
    id: 'm-snapshot',
    title: 'Snapshot',
    category: 'Georgia Tech LMC 6650 · Team Game Project',
    description: 'A grandmother gets the house ready for a birthday. Her camera sees what she cannot.',
    fullDescription: 'Snapshot is a first-person narrative game in Godot 4, made by an eight-person student team. You play Diane, a grandmother in her eighties preparing her house for her granddaughter’s birthday: bake the cake, hang the banner and balloons, set the table. What Diane sees is not always what is there. Her old Polaroid camera always shows the truth, and the photographs slowly reveal how far her perception has drifted. I was a game developer on the team and took part in the early story and concept discussions. I built half of the kitchen gameplay, all of the banner, balloon and table-setting gameplay, and the rules that decide when each task is finished. I also wrote the final in-game instructions, led the final round of debugging, and modelled and textured some of the items.',
    imageUrl: '/projects/snapshot/cover.jpg',
    year: 'Fall 2026',
    role: 'Game Developer · Team of 8',
    displaySize: 'medium',
    status: 'Playable in the browser · Godot 4 · Team project',
    externalUrl: '/play/snapshot/index.html',
    externalUrlLabel: 'Play in Browser',
    tools: ['Godot 4', 'GDScript', 'Jolt Physics', 'Dialogic', 'First-person Interaction', '3D Modeling & Texturing', 'Automated Scene Tests'],
    caseStudy: [
      { heading: 'The premise', body: 'Diane is in her eighties but feels about sixty. A voicemail says the family is coming tonight, and she sets out to prepare a party for her granddaughter Amber’s eighth birthday. Amber is turning twenty-three. The game never says this outright at first. It lets the player do ordinary chores in an ordinary 1970s house, and lets the gap open up between what Diane believes she has made and what is actually on the table.' },
      { heading: 'The camera never lies', body: 'Every object that can mislead Diane has a partner: sugar and flour, salt and pepper, eggs and butter, and four pairs of banner letters. Each round randomly swaps some of these pairs. Diane’s eyes see the partner’s art; the Polaroid camera renders the real object. A cake baked from swapped jars looks perfect in the room and collapsed in the photo. A banner that reads HAPPY BIRTHDAY can come back from the camera as PYHHA DITRPBYA. The photos collect in a scrapbook, which becomes the record of what really happened.' },
      { heading: 'Ordinary tasks carry the story', body: 'From the first design document, the team wanted mundane, slightly tactile tasks rather than puzzles with a single right answer. Mistakes are allowed. A task can be finished but wrong, and the evening still moves on: the ending waits until all three activities are finished, and needs at least two of them to be correct. Getting something wrong does not end the game; it becomes part of what the family finds when they arrive.' },
      { heading: 'From concept to gameplay', body: 'I joined the early discussions about the story and the game concept: what Diane should be doing on this evening, and how her failing perception could be played rather than told. That shaped the gameplay I then built. The rule that a task can be finished but wrong came out of those talks, and I turned it into the game’s mechanics.' },
      { heading: 'My part as a game developer', body: 'Beyond a lot of everyday debugging, I built about half of the kitchen gameplay, including the cake-decorating steps. I built all of the decoration gameplay: the banners and every balloon. I also built all of the table-setting gameplay. Across the game I designed and coded the core mechanic of finishing tasks: what counts as done, what counts as correct, and when the evening can end. Near the end I led the final debugging pass and wrote the final in-game instructions that guide the player through each task. On the art side, I modelled and textured some of the items in the house.' },
      { heading: 'The hands of the game', body: 'Much of my work is the part the player physically uses. A three-state reticle goes from a hollow ring, to an open hand over anything usable, to a brief closed fist on pickup. One shared hand socket means the player can never hold two conflicting things. Ingredients float when looked at and return to their place when put back. A recipe tin opens a readable card. On top of these I built three activities: a banner-and-balloon wall (13 pennants from a box, 10 balloons inflated on a pump), a table setting (stacks from a china cabinet, nine layers at each of four seats, plus name cards), and the layered cake-decorating steps, with small in-world hints such as hover names and arrows after the cake leaves the oven.' },
      { heading: 'Rules that forgive, and wait', body: 'I wrote the logic that judges the evening. “Finished” and “correct” are tracked separately for the cake, the banners and the table. The game checks every half second. When everything is finished and at least two tasks are correct, the closing cutscene starts, but only once any open recipe card or dialogue has closed, and never twice in one round. The cake is judged by the recipe that actually went into its pan, so stirring the mixer again afterwards cannot change it.' },
      { heading: 'Testing a game by script', body: 'Because so much of the game is state that changes as you play, I wrote scene tests that drive the real player through each flow: following the recipe from the jars to the oven and the frosting, building the banner wall, setting all four seats, checking that every kitchen object can be reached, and playing through the real completion cutscene camera by camera. They cover edge cases that are slow to check by hand, such as a tenth balloon still in the player’s hand, which must not count as finished. I ran them after each change to catch regressions before they reached the rest of the team.' },
      { heading: 'Play it', body: 'The game runs in a desktop browser with a keyboard and mouse; the first load is about 120 MB. Move with WASD or the arrow keys and look with the mouse. Press C to raise the camera, G to open the gallery, and Esc to pause. Click once inside the game window to lock the mouse.' },
      { heading: 'Team and credits', body: 'Snapshot is a team project. The other programmers built the player controller, the photo camera and its perception swap, the scrapbook, the cutscenes, and the menus and settings. Our artists drew every 2D sprite and modelled the house, with some item models and textures from me, and our writers wrote Diane, Amber and the family’s script. The screenshots here were captured in Godot during development.' },
      { heading: 'What I learned', body: 'Interaction code in a narrative game is not neutral plumbing. Whether a wrong cake still counts as finished, or whether the story waits for the player to close a card, decides how the player feels about Diane’s mistakes. Writing these rules down in a shared document, and in tests, let the writers, artists and programmers agree on what the game should forgive.' }
    ],
    schematicImages: [
      '/projects/snapshot/fig-pairs.png',
      '/projects/snapshot/menu.jpg',
      '/projects/snapshot/opening.jpg',
      '/projects/snapshot/first-pov.jpg',
      '/projects/snapshot/cake-eye.jpg',
      '/projects/snapshot/cake-photo.jpg',
      '/projects/snapshot/banner-eye.jpg',
      '/projects/snapshot/banner-photo.jpg',
      '/projects/snapshot/hover.jpg',
      '/projects/snapshot/recipe.jpg',
      '/projects/snapshot/balloon.jpg',
      '/projects/snapshot/table.jpg',
      '/projects/snapshot/scrapbook.jpg',
      '/projects/snapshot/candles.jpg',
      '/projects/snapshot/turning-23.jpg',
      '/projects/snapshot/eight-again.jpg',
      '/projects/snapshot/amber.jpg',
      '/projects/snapshot/bad-end.jpg'
    ],
    imageCaptions: [
      'The perception system: every misleading object has a partner, and the photo camera always shows the real one.',
      'The title screen.',
      'The opening: Diane on why she loves taking pictures.',
      'First steps in the house, in first person.',
      'The cake as Diane sees it.',
      'The same cake through the Polaroid camera, baked with the sugar and flour swapped.',
      'The banner wall as Diane sees it.',
      'The same wall in the photo: the letters she hung are not the letters she read.',
      'Hover names appear over ingredients, and the reticle becomes an open hand.',
      'The recipe card from the recipe tin.',
      'Hanging the last balloon on the decoration wall.',
      'A finished table: charger, plate, cutlery, glass and name card at every seat.',
      'Photographs collect in Diane’s scrapbook.',
      'The scrapbook prompts the first doubt.',
      'The family arrives.',
      'A closing scene from the script.',
      'Amber’s voicemail in the ending.',
      'An alternate ending from the script.'
    ],
    gallery: [
      { layout: 'wide', images: [1], kicker: 'The game', title: 'A birthday, prepared alone', text: 'A first-person game set in one hand-drawn 1970s house. Three ordinary jobs, one evening, and an old Polaroid camera.' },
      { layout: 'row', images: [2, 3], kicker: 'Opening', title: 'One frame at a time', text: 'Diane introduces herself through photography. The player then walks into the house with nothing but a camera and a list of things to get ready.' },
      { layout: 'row', images: [4, 5], kicker: 'Core mechanic', title: 'Look, then take a picture', quote: 'In the room the cake is perfect. In the photo, it collapses.' },
      { layout: 'row', images: [6, 7], kicker: 'Core mechanic', title: 'HAPPY BIRTHDAY, or PYHHA DITRPBYA', text: 'Letters are hung by what Diane reads. The camera shows which letters she actually picked up.' },
      { layout: 'wide', images: [0], kicker: 'System', title: 'One house, two sets of art', text: 'Seven swappable pairs, decided at random each round. The eye camera shows the partner’s art, and the photo camera shows the truth.' },
      { layout: 'row', images: [8, 9, 10], kicker: 'What I built', title: 'The hands of the game', text: 'Hover names, the reticle that becomes a hand, the recipe card, and balloons that are inflated on a pump before they can be hung.' },
      { layout: 'image-left', images: [11], imageSpan: 7, kicker: 'What I built', title: 'Setting the table', text: 'Stacks come out of the china cabinet in order. Each of four seats needs all nine layers and the right name card, so the table tests memory directly: who sits where.' },
      { layout: 'image-right', images: [12], imageSpan: 6, kicker: 'Scrapbook', title: 'The photos stay', text: 'Every picture goes into the scrapbook. When the preparations are done, Diane opens it, and the evening begins to come apart.' },
      { layout: 'row', images: [13, 14], kicker: 'Story', title: '“She’s turning 23.”', text: 'The closing sequence is driven by the completion rules I wrote: it starts only when every task is finished, and waits for open cards and dialogue to close.' },
      { layout: 'row', images: [15, 16, 17], kicker: 'Endings', title: 'Despite everything, it’s still you', text: 'The family stays. The script ends on Amber’s message, asking her grandmother to save her a seat so they can finish what needs doing together.' }
    ]
  },
  {
    id: 'm1',
    title: "Finder",
    category: "Personal Project",
    description: "A population census software. ",
    fullDescription: `Finder is a software designed to enhance the accuracy of population censuses and foster social connections among similar demographic groups. Tailored for an aging society, it is particularly suitable for elderly populations and also serves to promote social interaction.`,
    imageUrl: "https://i.imgur.com/IwI6SR6.png",
    year: "September - December 2025",
    role: "Programmer, UI/UX Designer",
    displaySize: 'medium',
    externalUrl: "https://finderapp-c2pmdpd0r-larronwangs-projects.vercel.app",
    externalUrlLabel: "view app",
    schematicImages: [
      "https://i.imgur.com/P1MijqJ.jpeg",
      "https://i.imgur.com/1YqHduW.jpeg"
    ]
  },
  {
    id: 'm2',
    title: "E/R City Lounge",
    category: "Course Project",
    description: "A Large-Scale Architectural Design Integrating Commerce and Culture.",
    fullDescription: `E/R stands for Extension and Reception. The project is situated along the Haihe River in Tianjin, serving as both an extension of the riverside facade and an urban "living room," embodying a welcoming and hospitable role for the city.`,
    imageUrl: "https://i.imgur.com/2Od82Kz.png",
    year: "March - June 2024",
    role: "Designer",
    displaySize: 'medium',
    schematicImages: [
      "https://i.imgur.com/3H5Pb2S.jpeg",
      "https://i.imgur.com/0tq1ue6.jpeg"
    ]
  },
  {
    id: 'm3',
    title: "Real-Life Onsen Retreat",
    category: "Award-Winning Work",
    description: "A Hot Spring Center Translated Through Cinema.",
    fullDescription: `This design interprets the core theme of the film "The Butterfly Effect"—that a small choice can lead to vastly different outcomes—into the spatial experience of a hot spring center, creating a labyrinthine sense of branching paths. Simultaneously, it provides a relaxing bathing sanctuary for the migrant population working in Beijing.`,
    imageUrl: "https://i.imgur.com/uC0QQVX.png",
    year: "November - December 2023",
    role: "Designer",
    designAdvisor: "Ying Zou",
    displaySize: 'medium',
    schematicImages: [
      "https://i.imgur.com/q4rFMGV.jpeg"
    ]
  },
  {
    id: 'm4',
    title: "3DCP Bridge",
    category: "Group Project, Course Project",
    description: "An experimental construction of an optimized 3DCP bridge.",
    fullDescription: `A Digitally-Designed, Segmented 3D-Printed Concrete Bridge Assembled Without Internal Steel Reinforcement. Through computational design, the form, thickness, handrails, and internal support of the bridge have been iteratively optimized.`,
    imageUrl: "https://i.imgur.com/aDQx5Xh.png",
    year: "March - June 2025",
    role: "Designer",
    designAdvisor: "Xuehai Bai，Ye Zhang",
    displaySize: 'medium',
    schematicImages: [
      "https://i.imgur.com/VuOzNbo.jpeg"
    ]
  }
];

export const SMALL_PROJECTS: Project[] = [
  {
    id: 's0',
    title: "Return to the North: Virtual Archaeology of Electronic Orbits",
    category: "SIGGRAPH 2025 Art Gallery · Group Work",
    description: "VR/XR-Based Interactive Virtual Narrative Space",
    fullDescription: "A 6DoF XR narrative work shown in the SIGGRAPH 2025 Art Gallery in Vancouver and published in its proceedings. Visitors ride a virtual railway through fragments of four northern Chinese cities, rebuilt from archive images with 3D Gaussian splatting and photogrammetry. I joined the team as a 3D modeler, building models for the exhibition videos.",
    status: "Exhibited · SIGGRAPH 2025 Art Gallery, Vancouver · Paper in ACM proceedings",
    tools: ["XR / VR", "3D Gaussian Splatting", "Photogrammetry", "3D Modeling", "Multiplayer VR"],
    externalUrl: "https://dl.acm.org/doi/10.1145/3721249.3731637",
    externalUrlLabel: "Read the Paper (ACM)",
    extraLinks: [{ label: "Project Site", url: "https://studioaniverse.github.io/re2north/" }],
    caseStudy: [
      { heading: "The premise", body: "Railways shaped how the cities of northern China look and how people lived in them. The same lines that connected these towns also carried their resources away, and left many of them isolated. The work argues that the isolation now continues online: as large AI models filter cultural images, places with less economic weight fade from the data. The digital network ends up living off what is left of the industrial one." },
      { heading: "Electronic orbits", body: "The piece answers with a hopeful future archaeology. Virtual railway tracks, the electronic orbits of the title, link these scattered data islands into one distributed narrative space. Train travel once changed how people perceived modern space and time, and the closed carriage became an early model of an immersive environment. Here the railway becomes the thread that carries the visitor through the whole work." },
      { heading: "Rebuilding four cities", body: "The team gathered thousands of images of four northern Chinese cities from public media, historical prints and personal archives. These were rebuilt as 3D scenes with Gaussian splatting and photogrammetry: city squares, an amusement park, and sites such as a People's Commune. The scenes are cut together as a spatial montage, so visitors explore city histories that are partly real and partly imagined." },
      { heading: "The experience", body: "It is a 6DoF XR work that runs in single-player or multiplayer mode, with up to four visitors sharing the ride. Every part of the story unfolds along the track. The visitor becomes a kind of modern flâneur, wandering through a cyber city where past and present are spliced together." },
      { heading: "My part", body: "I joined from July to October 2025 as a 3D modeler on the exhibition design. I built 3D models used in the exhibition videos shown above, working within the team's visual direction." },
      { heading: "Where it was shown", body: "The work was selected for the SIGGRAPH 2025 Art Gallery in Vancouver (August 10 to 14, 2025). Its artwork paper appears in the SIGGRAPH Art Gallery '25 proceedings, published by ACM." }
    ],
    imageUrl: "https://i.imgur.com/wMOeRcK.jpeg",
    year: "July - October 2025",
    role: "3D Modeler",
    designAdvisor: "Yin Bing",
    displaySize: 'small',
    videoUrl: '/projects/return-to-the-north/video-1.mp4',
    videoPoster: '/projects/return-to-the-north/video-1-poster.jpg',
    videoLabel: 'Introduction Video · Part 1',
    videoCaption: 'Introduction video · 4:20 · No sound',
    videoPosition: 'before',
    extraVideos: [
      { label: 'Introduction Video · Part 2', url: '/projects/return-to-the-north/video-2.mp4', poster: '/projects/return-to-the-north/video-2-poster.jpg', caption: 'Introduction video · 1:38 · With sound' }
    ],
    schematicImages: [
      "https://i.imgur.com/keQZ0sW.png",
      "https://i.imgur.com/aTUKwip.jpeg"
    ]
  },
  {
    id: 's1',
    title: "City Bookcase",
    category: "Course Project，Award-Winning Work",
    description: "A Second-hand Bookstore Design Centered on the Reconstruction of an Ancient Pagoda.",
    fullDescription: "City Bookcase is a second-hand bookstore built around the reconstruction of Beijing's Wansong Laoren Pagoda, aiming to recreate the ambiance of a traditional second-hand bookshop through the simplest spatial arrangement.",
    imageUrl: "https://i.imgur.com/i4iL3rp.jpeg",
    year: "March - May 2023",
    role: "Designer",
    designAdvisor: "Xinnan Zhang",
    displaySize: 'small',
    schematicImages: [
      "https://i.imgur.com/Jo2bhIb.png",
      "https://i.imgur.com/RlqbNkn.jpeg"
    ]
  },
  {
    id: 's2',
    title: "Boundless",
    category: "Group Project (First Author)，Course Project",
    description: "Design for the Cultural Center of Xianju, Zhejiang.",
    fullDescription: "This is a large-scale cultural center project. The Boundless scheme employs undulating floor slabs to create an urban plaza, dissolving the boundaries between the building and the street as well as the vertical spatial divisions within the structure itself.",
    imageUrl: "https://i.imgur.com/3Dg4C6G.png",
    year: "September - December 2024",
    role: "Designer",
    designAdvisor: "Kai Zhou， Xinnan Zhang",
    displaySize: 'small',
    schematicImages: [
      "https://i.imgur.com/Z970pde.png",
      "https://i.imgur.com/7rZE8yt.png",
      "https://i.imgur.com/w7hJ7fB.png",
      "https://i.imgur.com/HhigEQq.png"
    ]
  },
  {
    id: 's3',
    title: "X-Factor",
    category: "Group Project (First Author)，Course Project",
    description: "A Mobile Toilet for Rural Markets.",
    fullDescription: "X-Factor is a foldable, mobile toilet designed for rural markets. Its interior is divided into two halves: one serves as the toilet space, while the other functions as a vending stall. The exterior cladding can be unfolded to create a display wall for merchandise.",
    imageUrl: "https://i.imgur.com/bCMw2fj.png",
    year: "June 2024",
    role: "Designer",
    designAdvisor: "Shanchao Xin",
    displaySize: 'small',
    schematicImages: [
      "https://i.imgur.com/qOWQpV5.png",
      "https://i.imgur.com/ykOJXhP.png",
      "https://i.imgur.com/nD8QsU2.png"
    ]
  },
  {
    id: 's4',
    title: "Duchamp Art Center",
    category: "Course Project",
    description: "A Customized Art Center Design.",
    fullDescription: "Taking the anti-artistic and rebellious nature of artist Duchamp as a conceptual thread, this scheme translates the core of his art into architectural form to design a medium-sized art center dedicated to exhibiting his works.",
    imageUrl: "https://i.imgur.com/HtGwVgk.png",
    year: "September - November 2023",
    role: "Designer",
    designAdvisor: "Di Wang",
    displaySize: 'small',
    schematicImages: [
      "https://i.imgur.com/zOdjfAC.jpeg",
      "https://i.imgur.com/StNyy8f.png",
      "https://i.imgur.com/1gxqAC3.png"
    ]
  },
  {
    id: 's5',
    title: "The Stratagem of the Empty City",
    category: "Course Project",
    description: "International Student Apartment Design.",
    fullDescription: "With the imagery of a Walled City as its concept, this scheme features a sunken plaza as the entry point and a central entertainment hub block, creating an integrated apartment building designed for international students that combines living and recreational functions.",
    imageUrl: "https://i.imgur.com/N6Tpb0J.jpeg",
    year: "May - June 2023",
    role: "Designer",
    designAdvisor: "Jun Ren",
    displaySize: 'small',
    schematicImages: [
      "https://i.imgur.com/NUdl02d.jpeg"
    ]
  }
];

export const ALL_PROJECTS = [...LARGE_PROJECTS, ...MEDIUM_PROJECTS, ...SMALL_PROJECTS];
export const KEY_PROJECTS = LARGE_PROJECTS;
export const MINOR_PROJECTS = [...MEDIUM_PROJECTS, ...SMALL_PROJECTS];

// Groups for the spread-out project index below the album deck
export const PROJECT_GROUPS: { id: string; label: string; ids: string[] }[] = [
  { id: 'hci', label: 'HCI & Interaction', ids: ['l-classroom', 'l1', 'm-calendar', 'm1', 's0', 'l-same-table'] },
  { id: 'games', label: 'Games', ids: ['l-the-pass', 'l2', 'l-last-atlas', 'l3', 'm-snapshot'] },
  { id: 'architecture', label: 'Architecture', ids: ['l4', 'm2', 'm3', 'm4', 's1', 's2', 's3', 's4', 's5'] },
];
