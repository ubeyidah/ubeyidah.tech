const projectCatalog = [
  {
    slug: "omaclock",
    summary: "An Omarchy clock that follows your theme and stays behind your windows.",
    details: [
      "I wanted to see the time on an empty desktop without keeping a clock window open. OmaClock renders on the bottom Hyprland layer, so my apps always sit above it.",
      "The widget uses QML and Quickshell to follow the active Omarchy theme. Switching themes changes the clock along with the rest of the desktop.",
    ],
    title: "OmaClock",
    type: "Desktop",
    featured: true,
    image: "/projects/omaclock.png",
    technologies: [
      { name: "QML", url: "https://doc.qt.io/qt-6/qmlapplications.html", iconKey: "Qml" },
      { name: "Quickshell", url: "https://quickshell.org", iconKey: "Quickshell" },
      { name: "Hyprland", url: "https://hyprland.org", iconKey: "Hyprland" },
    ],
    github: "https://github.com/ubeyidah/omaclock",
    githubPrivate: false,
    live: "https://omarchyplugins.com/plugin.html?id=ubeyidah.omaclock",
    livePrivate: false,
  },
  {
    slug: "waitkit",
    summary: "Collect waitlist signups, track referrals, and send launch emails.",
    details: [
      "I built WaitKit so developers can add a signup form without setting up a separate backend. A typed JavaScript SDK and a React hook connect the form to a waitlist.",
      "Once signups come in, the dashboard breaks them down by location, device, and referral source. Teams can use those groups to send targeted launch emails.",
    ],
    title: "WaitKit",
    type: "Web",
    featured: true,
    image: "/projects/waitkit-light-v2.png",
    darkImage: "/projects/waitkit-dark-v2.png",
    technologies: [
      { name: "Express", url: "https://expressjs.com", iconKey: "Express" },
      { name: "React", url: "https://react.dev", iconKey: "React" },
      { name: "TypeScript", url: "https://typescriptlang.org", iconKey: "TypeScript" },
      { name: "Tailwind", url: "https://tailwindcss.com", iconKey: "Tailwind" },
      { name: "Prisma", url: "https://prisma.io", iconKey: "Prisma" },
      { name: "PostgreSQL", url: "https://postgresql.org", iconKey: "PostgreSQL" },
      { name: "Zod", url: "https://zod.dev", iconKey: "Zod" },
      { name: "Resend", url: "https://resend.com", iconKey: "Resend" },
      { name: "Bun", url: "https://bun.sh", iconKey: "Bun" },
      { name: "Turborepo", url: "https://turbo.build", iconKey: "Turborepo" },
      { name: "Redis", url: "https://redis.io", iconKey: "Redis" },
      { name: "Vite", url: "https://vite.dev", iconKey: "Vite" },
      { name: "Sentry", url: "https://sentry.io", iconKey: "Sentry" },
    ],
    github: "https://github.com/ubeyidah/waitkit",
    githubPrivate: true,
    live: "https://waitkit.dev",
    livePrivate: false,
  },
  {
    slug: "dlog",
    summary: "Keep a daily journal and spot patterns in your mood.",
    details: [
      "I designed DLog around a short daily check-in. Write down a memory, record a mood, and add tags while the details are fresh.",
      "The journal keeps entries organized by tag. Mood history and summary statistics make it easier to spot recurring patterns across days.",
    ],
    title: "DLog",
    type: "Web",
    featured: true,
    image: "/projects/dlog-light-v2.png",
    technologies: [
      {
        name: "Next.js",
        url: "https://nextjs.org",
        iconKey: "NextJs"
      },
      {
        name: "TypeScript",
        url: "https://typescriptlang.org",
        iconKey: "TypeScript"
      },
      {
        name: "Tailwind CSS",
        url: "https://tailwindcss.com",
        iconKey: "Tailwind"
      },
      {
        name: "tRPC",
        url: "https://trpc.io",
        iconKey: "Trpc"
      },
      {
        name: "React Query",
        url: "https://tanstack.com/query",
        iconKey: "ReactQuery"
      },
      {
        name: "Prisma",
        url: "https://prisma.io",
        iconKey: "Prisma"
      },
      {
        name: "Shadcn/ui",
        url: "https://ui.shadcn.com",
        iconKey: "Shadcn"
      },
      { name: "Better Auth", url: "https://better-auth.com", iconKey: "BetterAuth" },
      {
        name: "Bun",
        url: "https://bun.sh",
        iconKey: "Bun"
      }
    ],
    github: "https://github.com/ubeyidah/dlog",
    githubPrivate: false,
    live: "https://dlog.live",
    livePrivate: false
  },
  {
    slug: "clario",
    summary: "Publish courses, teach online, and track student progress.",
    details: [
      "Clario brings course creation and enrollment together. Instructors publish lessons, manage their rosters, and send notifications to students.",
      "Students work through interactive lessons and see their progress. Instructors can follow activity through course analytics.",
    ],
    title: "Clario",
    type: "Web",
    featured: true,
    image: "/projects/clario-light.png",
    darkImage: "/projects/clario-dark.png",
    technologies: [
      { name: "Next.js", url: "https://nextjs.org", iconKey: "NextJs" },
      { name: "TypeScript", url: "https://typescriptlang.org", iconKey: "TypeScript" },
      { name: "React Query", url: "https://tanstack.com/query", iconKey: "ReactQuery" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com", iconKey: "Tailwind" },
      { name: "Shadcn/ui", url: "https://ui.shadcn.com", iconKey: "Shadcn" },
      { name: "PostgreSQL", url: "https://postgresql.org", iconKey: "PostgreSQL" },
      { name: "Prisma", url: "https://prisma.io", iconKey: "Prisma" },
      { name: "Resend", url: "https://resend.com", iconKey: "Resend" },
      { name: "pnpm", url: "https://pnpm.io", iconKey: "Pnpm" },
      { name: "Better Auth", url: "https://better-auth.com", iconKey: "BetterAuth" },
      { name: "Zod", url: "https://zod.dev", iconKey: "Zod" }
    ],
    github: "https://github.com/ubeyidah/clario",
    githubPrivate: false,
    live: "https://clario.pro.et",
    livePrivate: false
  },
  {
    slug: "nviron",
    summary: "Catch missing or invalid environment variables at startup.",
    details: [
      "Environment variables arrive as strings, even when an application expects a number or a specific set of values. Nviron uses Zod schemas to describe what each variable should contain.",
      "The same schema validates the environment and supplies types to the application. This keeps configuration checks in one place.",
    ],
    title: "Nviron",
    type: "Developer Tools",
    featured: true,
    image: "/projects/nviron-light.png",
    darkImage: "/projects/nviron.png",
    technologies: [
      { name: "Next.js", url: "https://nextjs.org", iconKey: "NextJs" },
      { name: "TypeScript", url: "https://typescriptlang.org", iconKey: "TypeScript" },
      { name: "Node.js", url: "https://nodejs.org", iconKey: "NodeJS" },
      { name: "Zod", url: "https://zod.dev", iconKey: "Zod" },
      { name: "pnpm", url: "https://pnpm.io", iconKey: "Pnpm" },
      { name: "Turborepo", url: "https://turbo.build", iconKey: "Turborepo" },
      { name: "Vitest", url: "https://vitest.dev", iconKey: "Vitest" }
    ],
    github: "https://github.com/ubeyidah/nviron",
    githubPrivate: false,
    live: "https://nviron.vercel.app",
    livePrivate: false,
  },
  {
    slug: "unitwise-ethiopia",
    summary: "Grade 12 exam practice for Ethiopia",
    details: [
      "I built UnitWise Ethiopia for students preparing for their Grade 12 exams. Students can choose a unit, review the lesson, and practice with past exam questions.",
      "Mock tests bring the units together. Progress tracking helps students decide which topics to revisit next.",
    ],
    title: "UnitWise Ethiopia",
    type: "Web",
    featured: false,
    image: "/projects/unit-wise-ethiopia.png",
    technologies: [
      { name: "React", url: "https://reactjs.org", iconKey: "React" },
      { name: "Node.js", url: "https://nodejs.org", iconKey: "NodeJS" },
      { name: "Express.js", url: "https://expressjs.com", iconKey: "Express" },
      { name: "MongoDB", url: "https://mongodb.com", iconKey: "MongoDB" },
      { name: "npm", url: "https://npmjs.com", iconKey: "Npm" },
      { name: "React Native", url: "https://reactnative.dev", iconKey: "ReactNative" }
    ],
    github: "https://github.com/ubeyidah/unit-wise-ethiopia",
    githubPrivate: false,
    live: null,
    livePrivate: true,
  },
  {
    slug: "contactify",
    summary: "Photo dialing for older adults",
    details: [
      "I designed Contactify for older adults who find it easier to recognize a face than read through a list of names. Each contact gets a large photo card.",
      "A swipe starts a call directly from the card. The mobile app uses React Native and Expo.",
    ],
    title: "Contactify",
    type: "Mobile",
    featured: false,
    image: "/projects/contactify.png",
    technologies: [
      { name: "React Native", url: "https://reactnative.dev", iconKey: "ReactNative" },
      { name: "Expo", url: "https://expo.dev", iconKey: "Expo" },
      { name: "TypeScript", url: "https://typescriptlang.org", iconKey: "TypeScript" },
      { name: "NativeWind", url: "https://nativewind.dev", iconKey: "Tailwind" },
      { name: "npm", url: "https://npmjs.com", iconKey: "Npm" },
      { name: "Node.js", url: "https://nodejs.org", iconKey: "NodeJS" }
    ],
    github: "https://github.com/ubeyidah/contactify",
    githubPrivate: false,
    live: null,
    livePrivate: true,
  },
  {
    slug: "shelfy",
    summary: "Share files and notes with AI agents from a native Windows shelf.",
    details: [
      "Shelfiy keeps a small shelf pinned to the screen so files and context are close at hand during work with an AI agent. Add a file, folder, or note to the shelf, then open it, reveal it in Explorer, or copy it for the next step.",
      "I built Shelfiy in C# as a native Windows app.",
    ],
    title: "Shelfiy",
    type: "Desktop",
    featured: true,
    image: "/projects/shelfiy-light.png",
    technologies: [
      { name: "C#", url: "https://learn.microsoft.com/dotnet/csharp/" },
      { name: "Windows", url: "https://www.microsoft.com/windows" },
    ],
    github: "",
    githubPrivate: false,
    live: null,
    livePrivate: true,
  }
] as const;

const defaultProjectOrder = ["waitkit", "omaclock", "clario", "dlog", "shelfy", "nviron"];

export const projects = [...projectCatalog].sort((a, b) => {
  const aIndex = defaultProjectOrder.indexOf(a.slug);
  const bIndex = defaultProjectOrder.indexOf(b.slug);

  if (aIndex === -1 && bIndex === -1) return 0;
  if (aIndex === -1) return 1;
  if (bIndex === -1) return -1;
  return aIndex - bIndex;
});
