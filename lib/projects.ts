const projectCatalog = [
  {
    slug: "omaclock",
    summary: "A clock for your Omarchy wallpaper that follows your theme and lets clicks pass through.",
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
    summary: "Collect signups on your own site, see where people came from and email them when you launch.",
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
      { name: "Turborepo", url: "https://turbo.build", iconKey: "Turborepo" },
      { name: "Redis", url: "https://redis.io", iconKey: "Redis" },
      { name: "Next.js", url: "https://nextjs.org", iconKey: "NextJs" },
      { name: "Sentry", url: "https://sentry.io", iconKey: "Sentry" },
    ],
    github: "https://github.com/ubeyidah/waitkit",
    githubPrivate: true,
    live: "https://waitkit.dev",
    livePrivate: false,
  },
  {
    slug: "dlog",
    summary: "A one-line daily journal for remembering the little things and looking back on your year.",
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
    github: "",
    githubPrivate: false,
    live: null,
    livePrivate: false
  },
  {
    slug: "clario",
    summary: "A place for instructors to publish courses and students to pick up where they left off.",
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
    summary: "Validate environment variables at startup and get typed values throughout your app.",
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
    summary: "A study planner for Ethiopia’s Grade 12 entrance exam, organized around textbook units.",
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
    summary: "A photo-first contact list for older adults who find it easier to recognize a face than read a name.",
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
    summary: "A floating Windows shelf for the files, screenshots and notes you need for one task.",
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
