import type { projects } from "./projects";

type ProjectStory = {
  role: string;
  audience: string;
  opening: string;
  decision: string;
  explanation: string;
  lesson: string;
  nextStep: string;
};

// Draft copy for the detail pages. Replace each entry with the author's account.
export const projectStories: Record<(typeof projects)[number]["slug"], ProjectStory> = {
  omaclock: {
    role: "Design and development",
    audience: "Omarchy users",
    opening: "Every time I switched to an empty workspace, I caught myself looking for the clock. The answer seemed simple until I tried putting a clock on the desktop. Suddenly I had another window to manage.",
    decision: "Where should a clock live?",
    explanation: "I tried a floating window first. It looked right in a screenshot, but the moment I opened my editor, the clock covered a corner of the file. Moving it behind the windows meant I could open a terminal, change workspaces, and come back to the clock without ever moving it.",
    lesson: "The best way to judge a desktop widget is to spend a day doing other things.",
    nextStep: "I’d try a handful of type sizes against busy wallpapers and see which ones stay readable at a glance.",
  },
  waitkit: {
    role: "Founder and developer",
    audience: "Developers launching products",
    opening: "I founded WaitKit to help developers manage a launch from the first signup to the first invitation. A developer can connect an existing form to a waitlist without building a separate backend.",
    decision: "Keep the signup form in the developer’s hands",
    explanation: "WaitKit provides a typed JavaScript SDK and a React hook. Developers can use either to submit an email address while keeping control of the form, error messages, and confirmation screen.",
    lesson: "The first useful report answers a question someone can act on. For me, that was “Who should get the next invitation?”",
    nextStep: "I’d add a preview of the exact audience for an email, with a short explanation of why each person is included.",
  },
  dlog: {
    role: "Interface design and development",
    audience: "People keeping a daily journal",
    opening: "On days when I had the most to write about, I often had the least energy to write. I wanted a journal that could hold a single sentence and still give me something worth revisiting a month later.",
    decision: "Give the first sentence some space",
    explanation: "I sketched a check-in with a mood picker, tags, and a writing prompt. It felt like a form. I moved the writing area to the top and let the other choices follow the entry. A note as short as “Walked home in the rain” felt complete on its own.",
    lesson: "A ten-second entry has to feel like a finished thought.",
    nextStep: "I’d like to try a weekly view that pairs a mood pattern with a few lines from the entries behind it.",
  },
  clario: {
    role: "Full-stack development",
    audience: "Instructors and students",
    opening: "I kept sketching the same course twice. In one sketch, an instructor was preparing the next lesson. In the other, a student was returning after a few days away. Both needed the same material in a different order.",
    decision: "Start each view with a different question",
    explanation: "For a student, the question was “Where did I stop?” For an instructor, it was “Who might need help?” I used those questions to decide where to place the next lesson, the roster, and the progress summary.",
    lesson: "A shared course can have two very different starting points.",
    nextStep: "I’d build a student preview so instructors could walk through a lesson exactly as their class will see it.",
  },
  nviron: {
    role: "Library and API design",
    audience: "JavaScript and TypeScript developers",
    opening: "A small configuration mistake sent me looking through application code for a bug. The value I thought was a number had arrived as a string. I wanted the app to tell me that while it was starting up.",
    decision: "Validate once at startup",
    explanation: "Take a port number. A developer needs to know whether it exists, whether it can become a number, and whether it falls in range. Putting those rules in one schema gives the rest of the app a value it can use directly.",
    lesson: "The most useful error names the setting that needs attention and explains what a valid value looks like.",
    nextStep: "I’d add a way to generate a sample environment file from the schema, with descriptions and safe example values.",
  },
  "unitwise-ethiopia": {
    role: "Product design and development",
    audience: "Ethiopian Grade 12 students",
    opening: "Imagine having twenty minutes to revise one chapter and a folder full of past papers. The first few minutes disappear into finding the right questions. I wanted to give that time back to students.",
    decision: "Organize practice around the syllabus",
    explanation: "I started with a single revision session. A student picks a unit, reviews the material, and tries a question from a previous exam. A full mock exam comes later, when the student wants to practice moving between topics.",
    lesson: "The way an exam is organized and the way someone studies for it can be very different.",
    nextStep: "I’d link each missed question in a mock exam back to the relevant unit so students have a clear place to resume.",
  },
  contactify: {
    role: "Mobile design and development",
    audience: "Older adults and their families",
    opening: "I started with a familiar moment. You know exactly who you want to call and can picture their face, but you have to scroll through a long list of small names to find them.",
    decision: "Make the face the starting point",
    explanation: "I tried several small portraits in a row. That fit more people on screen, but it made similar photos hard to tell apart. Giving each person a larger card left room for a readable name and a clear cue for the calling gesture.",
    lesson: "A large photo helps with recognition. The next action still needs to be easy to discover.",
    nextStep: "I’d compare the swipe gesture with a clearly labeled call button and watch where people hesitate or start a call by accident.",
  },
  shelfy: {
    role: "Product design and Windows development",
    audience: "People working with AI agents on Windows",
    opening: "Files for a project tend to end up in several places: the download folder, a work folder, and a message thread. When I need to hand something to an agent, I want the right files and notes close by.",
    decision: "Keep the handoff within reach",
    explanation: "Shelfiy pins a compact shelf to the screen. I can place a file, folder, or note there, then open it, reveal it in Explorer, or copy it while I’m working through a task. The screenshot shows the shelf next to an agent handoff and its MCP tools.",
    lesson: "A useful handoff needs both the artifact and enough context to know what to do with it.",
    nextStep: "I’d explore clearer previews for folders and notes, and make the handoff state easier to scan at a glance.",
  },
};
