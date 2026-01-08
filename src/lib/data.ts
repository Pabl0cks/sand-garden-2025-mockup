// Sand Garden 2025 - All statistics and content data
// Sand Garden is a subteam from BuidlGuidl going independent in 2026

export const brandInfo = {
    name: "Sand Garden",
    tagline: "Sand Garden team from BuidlGuidl",
    year: 2025,
};

export const stats = {
    hero: {
        developersReached: 92400,
        newBuildersOnboarded: 5700,
        growthYoY: 114,
    },

    speedrunEthereum: {
        uniqueVisitors: 92400,
        visitorGrowthYoY: 74,
        uniqueSignups: 5700,
        signupGrowthYoY: 114,
        challengeSubmissions: 5900,
        usersSubmitting: 2600,
        submissionGrowthYoY: 40,
        solidityGuides: 23,
        newChallenges: 5,
        organicTrafficIncrease: 100, // ~100% from Google Ads campaigns
    },

    scaffoldETH: {
        repositoriesCreated: 2243,
        reposToElectricCapital: 5000,
    },

    ctf: {
        uniqueVisitors: 4400,
        flagsMinted: 1645,
        flagsPerActiveUser: 5.36,
        teamsAtDevconnect: 30,
    },

    ensGrants: {
        uniqueVisitors: 4100,
        applications: 241,
        approved: 42,
        // Note: These are grants the platform processed, not grants Sand Garden gave
        // We only built the tech
    },

    ethereumJobBoard: {
        uniqueVisitors: 8100,
    },

    abiNinja: {
        uniqueVisitors: 20000,
    },

    burnerConnector: {
        npmDownloads: 78000,
    },
};

// Speedrun Ethereum - detailed features list (ordered by importance)
export const speedrunFeatures = [
    {
        title: "Launched SRE v2",
        description: "Complete rebuild with Scaffold-ETH 2",
        date: "April - May",
        highlight: true,
    },
    {
        title: "Challenge Extensions",
        description: "Migrated challenges for easier maintenance and SE-2 compatibility",
        date: "July",
    },
    {
        title: "23 Solidity Guides",
        description: "New educational content + Google Ads campaigns (~100% organic traffic increase)",
    },
    {
        title: "Builder Portfolio Pages",
        description: "Personal pages showcasing completed challenges and projects",
    },
    {
        title: "Side Quests System",
        description: "Additional learning paths beyond the core curriculum",
    },
    {
        title: "5 New Challenges",
        description: "Expanded the learning curriculum with new challenges",
    },
    {
        title: "BuidlGuidl v3 Migration",
        description: "Migrated old builds with proper categorization",
    },
    {
        title: "Feedback Gathering",
        description: "SRE impact surveys and platform feedback from Speedrunners",
    },
    {
        title: "Conversion Tracking",
        description: "Improved analytics and traffic source tracking",
    },
];

// Scaffold-ETH 2 - detailed features list (ordered by importance)
export const scaffoldFeatures = [
    {
        title: "create-eth v1 Launch",
        description: "Official launch - no more beta!",
        date: "July",
        highlight: true,
    },
    {
        title: "Scaffold-UI",
        description: "Monorepo with 3 npm packages (components, hooks, debug-contracts)",
        date: "Nov-Dec",
        highlight: true,
    },
    {
        title: "projects.scaffoldeth.io",
        description: "Usage stats dashboard tracking SE-2 adoption",
        date: "December",
    },
    {
        title: "AI-Enhanced DX",
        description: "llms.txt files + Cursor rules for easier 1-shot dapp building",
        date: "Mar-Apr",
    },
    {
        title: "5000+ Repos Tracked",
        description: "Built usage tracker, submitted to Electric Capital's open-dev-data",
        date: "Nov-Dec",
    },
    {
        title: "Spanish Video Series",
        description: '"How to build a dApp on Ethereum from scratch" in Spanish',
        date: "November",
    },
    {
        title: "Mastering Ethereum v2",
        description: "SE-2 featured in the book",
    },
    {
        title: "Technical Upgrades",
        description: "Tailwind v4, Daisy v5, Next 15 migration, IPFS upload support",
    },
    {
        title: "Docs Migration",
        description: "Migrated to viem framework for better style and AI compatibility",
    },
    {
        title: "Extension System",
        description: "Porto, x402, eip-5792 extensions + better docs for creators",
    },
];

export const scaffoldTimelineItems = [
    {
        date: "March",
        title: "llms.txt for AI compatibility",
        description: "Made docs more AI-compatible with llm-full.txt files",
    },
    {
        date: "April",
        title: "Cursor rules for DX",
        description: "Custom rules for easier 1-shot dapp development",
    },
    {
        date: "July",
        title: "create-eth v1 official launch",
        description: "No more beta! Production-ready scaffolding tool",
    },
    {
        date: "November",
        title: "Spanish video series",
        description: '"Build a dApp on Ethereum" tutorial in Spanish',
    },
    {
        date: "Nov-Dec",
        title: "Scaffold-UI launch",
        description: "3 npm packages: components, hooks, debug-contracts",
    },
    {
        date: "December",
        title: "projects.scaffoldeth.io",
        description: "SE-2 usage stats dashboard launched",
    },
];

export const ctfEvents = [
    {
        name: "Bangkok (S1)",
        date: "Devcon SEA",
        location: "Bangkok, Thailand",
        status: "Opened as permanent live platform (January 2025)",
    },
    {
        name: "Buenos Aires (S2)",
        date: "Devconnect Argentina",
        location: "Buenos Aires, Argentina",
        status: "Created new CTF, 30 teams competed (November)",
    },
];

export const ctfFeatures = [
    "Opened Devcon CTF as permanent live platform (January)",
    "Created new CTF for Devconnect Argentina (November)",
    "30 teams competed at Devconnect",
    "Now choose S1 (Bangkok) or S2 (Buenos Aires)",
];

// Workshops and Events
export const devconnectHighlights = {
    title: "Builder Bootcamp at Devconnect",
    location: "Buenos Aires, Argentina",
    date: "November 2025",
    duration: "4 days",
    description: "Full-time schedule of workshops, talks, and building sessions",
    workshops: [
        "Unveiling Scaffold UI",
        "Leveraging AI to build on Ethereum",
        "Capture the Flag Competition",
    ],
};

export const otherEvents = [
    {
        name: "aigentsbcn",
        date: "February 2025",
        description: "Created website and helped with event organization",
    },
];

// ENS Builder Grants - Platform we built (not grants we give)
export const ensGrantsFeatures = [
    {
        title: "Milestone-Based USDC Grants",
        description: "New feature allowing phased grant distribution",
        highlight: true,
    },
    {
        title: "Enhanced Admin Workflow",
        description: "Improved tooling for ETH grants management",
    },
];

export const ensGrantsStats = {
    visitors: 4100,
    applications: 241,
    approved: 42,
    note: "Platform built by Sand Garden for ENS",
};

// Arbitrum Collaboration
export const arbitrumProjects = [
    {
        title: "DevCreds",
        description: "Developer reputation dapp",
        status: "Work in Progress",
        link: "https://dev-creds.vercel.app/",
    },
    {
        title: "Governance Dashboard",
        description: "Arbitrum governance tools",
        status: "Work in Progress",
    },
];

// Ecosystem Contributions (ordered by importance)
export const ecosystemProjects = [
    {
        title: "Ethereum Job Board",
        description: "Launched in collaboration with Geode Labs",
        stat: "8,100 unique visitors",
        link: "https://www.ethereumjobboard.com",
        icon: "Briefcase",
    },
    {
        title: "ethereum.org",
        description: "Collectibles site for contributors + SRE/SE-2 featured on /developers",
        stat: "Featured on ethereum.org",
        link: "https://ethereum.org/developers/",
        icon: "Globe",
    },
    {
        title: "Abi Ninja",
        description: "Maintenance and small features",
        stat: "~20k unique visitors",
        link: "https://abi.ninja",
        icon: "Sword",
    },
    {
        title: "Burner Connector",
        description: "Maintenance + EIP-5792 compatibility",
        stat: "78k npm downloads",
        link: "https://npmjs.com/package/burner-connector",
        icon: "Flame",
    },
];

export const farcasterExperiments = [
    {
        title: "Advent Calendar",
        description: "Miniapp game exploring the ecosystem post-Devconnect",
    },
    {
        title: "Snowman / Not Snowman",
        description: "Fun spinoff game",
    },
    {
        title: "Bubble Tap",
        description: "Interactive miniapp game",
    },
];

// Personal/Side Projects
export const sideProjects = [
    {
        title: "Hackathon Projects",
        description: "Web3 hackathon projects website by Pablo",
        link: "https://hackathonprojects.dev/",
        date: "March 2025 + December 2025 data update",
    },
];

// Summary stats for closing (without ENS grant amounts)
export const closingStats = {
    developersReached: 92400,
    challengeSubmissions: 5900,
    repositoriesCreated: 2243,
    flagsMinted: 1645,
    // Note: Not including ENS grant amounts - we built the platform, not gave the grants
};
