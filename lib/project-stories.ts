import type { projects } from "./projects";

type StorySection = {
  heading: string;
  paragraphs: string[];
  steps?: string[];
  code?: string;
  link?: { label: string; href: string };
};

type ProjectStory = {
  role: string;
  audience: string;
  status: string;
  year?: number;
  sections: StorySection[];
};

export const projectStories: Record<(typeof projects)[number]["slug"], ProjectStory> = {
  waitkit: {
    role: "Founder, designer and developer",
    audience: "Developers preparing a launch",
    status: "Live",
    year: 2026,
    sections: [
      {
        heading: "I launched DLog to nobody",
        paragraphs: [
          "I’d spent all that time building a journaling app. The day I finally had something people could use, I had nobody to tell.",
          "I started paying attention to how other developers launched their projects. By the time their apps were ready, some of them had already spent weeks talking to people who wanted to try them. I wanted to start doing that while I was still building.",
          "I went looking for a waitlist tool, couldn’t find one that fit, and gave myself a day to build my own. By the end of that day, the first version of WaitKit was online.",
        ],
      },
      {
        heading: "WaitKit’s first waitlist was its own",
        paragraphs: [
          "I used WaitKit to collect signups for WaitKit while I was still working on it. That meant I got to use both ends of the product, from putting the form on a page to deciding who should get an email when something was ready.",
          "Here’s how I’d use it for a new project today.",
        ],
        steps: [
          "Put a form on the landing page using the React hook, JavaScript SDK or REST API. WaitKit handles duplicate signups and confirmation emails.",
          "Share the page in a few places and check which links bring people in. I can also get a Telegram message whenever someone joins.",
          "Invite a smaller group to try the beta, then email the rest of the list when the product opens up. I can export the signups as CSV or JSON, too.",
        ],
        link: { label: "Read the integration guide", href: "https://docs.waitkit.dev" },
      },
      {
        heading: "The part I couldn’t ship in a day",
        paragraphs: [
          "I started with React and Vite. I later moved the website to Next.js so I could control how pages loaded, what search engines saw and what showed up when someone shared a link.",
          "By the time WaitKit was in beta, I had people using it and a much bigger question. How was I going to charge customers in Ethiopian birr?",
          "I could have written a payment workaround just for WaitKit. Instead, I started txsure, an open-source billing engine for bank transfers that other developers can host themselves. So far, launching one little journal has given me two more projects to work on.",
        ],
      },
    ],
  },
  omaclock: {
    role: "Creator and maintainer",
    audience: "Omarchy Linux users",
    status: "Available as a plugin",
    year: 2026,
    sections: [
      {
        heading: "I wanted the time on my wallpaper",
        paragraphs: [
          "A big clock, in a font I liked, sitting behind whatever I had open. When Omarchy released its shell plugin system, I finally had an excuse to make it. I’d never written QML or used Quickshell before.",
        ],
      },
      {
        heading: "My clock broke double-clicking",
        paragraphs: [
          "On Omarchy, I can double-click the desktop to change the wallpaper. With the clock running on Quickshell 0.3.x, that stopped working. The digits took up a small part of the screen, but the window drawing them covered the whole desktop.",
          "Putting that window on Hyprland’s bottom layer kept it behind my apps. I still had to tell it which part of the window should receive mouse input. The answer was none of it.",
        ],
        code: "mask: Region {}",
        link: { label: "See the click-through fix", href: "https://github.com/ubeyidah/omaclock/pull/3" },
      },
      {
        heading: "My first contributor put the controls in the bar",
        paragraphs: [
          "OmaClock’s first outside contribution came from @alyayman921. They added controls to the Omarchy bar so you could change the font, size, position and color without opening a config file.",
          "Today the clock picks up the text color from your status bar when you switch themes. You can also choose your own color, adjust the opacity or turn on seconds. The changes show up as you make them and stick around after a restart.",
        ],
        link: { label: "Read the original contribution", href: "https://github.com/ubeyidah/omaclock/pull/2" },
      },
    ],
  },
  dlog: {
    role: "Design and development",
    audience: "People who want to keep a short daily journal",
    status: "Offline",
    sections: [
      {
        heading: "What did I even do this year?",
        paragraphs: [
          "I kept seeing people post their year in review. Every time, I wished I’d written down just one thing a day. Even a sentence would have given me something to look back on.",
          "I started doing that in Notion. Then I got curious about what a whole app built around that one little habit would look like.",
        ],
      },
      {
        heading: "One line now, a year to look back on",
        paragraphs: [
          "In DLog you could write a memory, pick a mood and add a couple of tags. An entry could be as short as “Got the clock on my wallpaper working.”",
          "That’s enough detail to bring a day back. A tag could pull together the days you spent on a particular project, and the mood history and summary stats gave you a wider view of the year.",
          "Somewhere along the way, my one-sentence habit acquired a database, an authentication system and a typed API. I still find the size of that tech stack funny given how little I wanted to type each night.",
        ],
      },
      {
        heading: "The day I put it online",
        paragraphs: [
          "I’d thought through what someone would do on their first day in DLog. I hadn’t figured out how they’d hear about it. I put it online and nobody showed up.",
          "DLog is offline now. For my next launch I wanted a way to reach people who were already interested. That became WaitKit.",
        ],
      },
    ],
  },
  clario: {
    role: "Full-stack development and design",
    audience: "Course creators and students",
    status: "Open-source learning project",
    year: 2025,
    sections: [
      {
        heading: "I wanted to build both sides of a course",
        paragraphs: [
          "Clario was a project I gave myself to learn Next.js. I wanted to go all the way from an instructor creating an empty course to a student finishing the last lesson.",
          "On the instructor side, you organize lessons into chapters and publish the course. On the student side, you enroll, work through the lessons and come back later to pick up where you left off.",
        ],
      },
      {
        heading: "Where should “Continue” take you?",
        paragraphs: [
          "Say you finish lessons one and three and leave lesson two for later. When you come back, should the app send you to lesson four?",
          "In Clario you go back to lesson two. I take the lessons in chapter order and look for the first one you haven’t completed. That keeps a skipped lesson from disappearing behind the last one you opened. It also means you’ll keep coming back to a lesson you deliberately skipped.",
        ],
      },
      {
        heading: "What sits behind a checkmark",
        paragraphs: [
          "When you mark a lesson complete, the server looks up the course through the lesson’s chapter and checks that you’re actively enrolled. It then creates or updates one progress record for you and that lesson. Clicking twice can’t give you credit twice.",
          "I use those records to calculate the percentage on the dashboard and choose the next lesson. That little Continue button is a good place to start if you’re looking through the code to see how the pieces fit together.",
        ],
        link: { label: "Explore the dashboard query", href: "https://github.com/ubeyidah/Clario/blob/HEAD/app/data/student/get-enrolled-courses.ts" },
      },
    ],
  },
  nviron: {
    role: "Package author and maintainer",
    audience: "JavaScript and TypeScript developers",
    status: "Published on npm",
    year: 2025,
    sections: [
      {
        heading: "The bug was in my environment",
        paragraphs: [
          "In 2025 I lost a chunk of time debugging an app only to discover I’d given an environment variable the wrong value. I wanted the app to tell me that the moment it started.",
          "The first version was a helper function I wrote for myself. There was no Zod yet. I added it when I turned the helper into Nviron so the same rules that check the values could also tell TypeScript what comes out.",
        ],
      },
      {
        heading: "What happens if PORT is “hello”?",
        paragraphs: [
          "Here’s a small example. Environment variables arrive as strings. If PORT is “3000”, the app gets the number 3000. If it’s “hello”, validation fails as soon as this module loads.",
        ],
        code: `import { defineEnv, z } from "nviron";

const env = defineEnv({
  PORT: z.coerce.number().int().min(1).max(65535),
});

console.log(env.PORT); // TypeScript knows this is a number`,
      },
      {
        heading: "Why make it a package?",
        paragraphs: [
          "Zod already does the validation. The part I packaged was connecting a schema to the place an app gets its settings. In a Vite project, for example, you can point Nviron at import.meta.env and give it the VITE_ prefix.",
          "That helper ended up with its own monorepo, tests and documentation. Nviron was my first open-source project to reach 21 stars on GitHub. Four people have contributed to it across eight releases.",
        ],
        link: { label: "View Nviron on npm", href: "https://www.npmjs.com/package/nviron" },
      },
    ],
  },
  "unitwise-ethiopia": {
    role: "Student and developer",
    audience: "Ethiopian Grade 12 students",
    status: "Early project on GitHub",
    year: 2024,
    sections: [
      {
        heading: "The summer after Grade 11",
        paragraphs: [
          "I had Ethiopia’s Grade 12 entrance exam coming up, and I was learning how to build software. Somehow my plan for the summer became doing both at once.",
          "I wanted a way to sit down with my books and figure out what to study that day. “Study chemistry” still leaves you with a whole book to choose from. A particular unit gives you somewhere to start.",
        ],
      },
      {
        heading: "Starting with the chapter in front of me",
        paragraphs: [
          "I built UnitWise around the units in our textbooks. You could open a subject, find the chapter you were studying and see how many chapters you’d finished.",
          "The idea was to go from reviewing one unit to trying past entrance exam questions on it. Once you’d covered a few units, you could take a mock test and see what needed another pass.",
        ],
      },
      {
        heading: "I got a little carried away",
        paragraphs: [
          "If you look through the repo, you’ll find the study dashboard and an exam countdown. You’ll also find posts, likes, comments and a way to follow other people. Apparently I had time to build a social network into my study planner.",
          "This was one of my first full-stack projects. I’ve kept the code up on GitHub, including that very ambitious summer’s worth of ideas.",
        ],
      },
    ],
  },
  contactify: {
    role: "Design and mobile development",
    audience: "Older adults and their families",
    status: "Prototype on GitHub",
    year: 2024,
    sections: [
      {
        heading: "What if the photo took up most of the space?",
        paragraphs: [
          "On a phone’s contact list, the part you might recognize fastest is often a tiny circle next to a name. If the text is hard to read and the photo is too small to see, you can end up asking someone else to dial for you.",
          "I wanted to see how far I could get by flipping that layout around. I made the photo the main thing you scroll through.",
        ],
      },
      {
        heading: "Calling someone from the gallery",
        paragraphs: [
          "Find a familiar face, swipe right on the photo and tap the call button that appears. You can bookmark the people you call often so there are fewer faces to look through next time.",
          "There’s a trade-off here. The photos are easy to spot, but the call button stays hidden until you swipe. If I revisited Contactify, the first thing I’d want to see is whether someone could make that first call without me explaining the gesture.",
        ],
      },
      {
        heading: "My first mobile app",
        paragraphs: [
          "Contactify started as a web page you could install on your phone. I rebuilt it with React Native and Expo. That was my introduction to mobile development, right down to importing contacts from the phone and opening the dialer.",
        ],
      },
    ],
  },
  shelfy: {
    role: "Design and Windows development",
    audience: "Designers and developers working across multiple windows",
    status: "In development",
    sections: [
      {
        heading: "I just downloaded that screenshot",
        paragraphs: [
          "I’ll have Dribbble open on one monitor, Pinterest on another and a few screenshots saved for whatever I’m designing. Then I go to give an AI agent the references and I’m back in Downloads trying to remember which image was which.",
          "I wanted a little shelf that would stay on screen while I moved between windows. Every time I found something useful, I could drop it there and keep going.",
        ],
      },
      {
        heading: "One shelf for the task at hand",
        paragraphs: [
          "I’m building Shelfiy as a native Windows app in C#. I can drag files and folders onto the shelf and keep notes alongside them. A screenshot of a navigation bar makes a lot more sense next to a note about which part of it I liked.",
          "From there I can open a reference, reveal it in Explorer or copy it into the next step of my work. The files I need together might live in completely different folders.",
        ],
      },
      {
        heading: "The handoff I still want to build",
        paragraphs: [
          "Right now I’m the one moving things between the shelf and the agent. I want the agent to be able to pick up the references directly and put its work back on the same shelf. Then I could open a result right beside the screenshots that inspired it.",
          "Shelfiy is still in development. I plan to release it and open the source on GitHub.",
        ],
      },
    ],
  },
};
