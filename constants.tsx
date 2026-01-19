import React from 'react';
import { AppData, ArchitectureTopic, BookData, Platform } from './types';

// Icons
export const Icons = {
  Search: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Upload: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>,
  Code: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  Shield: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>,
  Database: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  Server: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>,
  DollarSign: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Cpu: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>,
  Menu: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  ArrowRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  Sparkles: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
  Book: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  Globe: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Youtube: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
};

// --- DATA GENERATION ---

// We include domains to fetch real logos via Clearbit
const BASE_APPS = [
  { name: "Chrome", dev: "Google", tags: ["Browser", "Web"], domain: "google.com" },
  { name: "Firefox", dev: "Mozilla", tags: ["Browser", "Open Source"], domain: "mozilla.org" },
  { name: "VS Code", dev: "Microsoft", tags: ["Developer", "Tool"], domain: "code.visualstudio.com" },
  { name: "Spotify", dev: "Spotify AB", tags: ["Music", "Streaming"], domain: "spotify.com" },
  { name: "Discord", dev: "Discord Inc", tags: ["Chat", "Social"], domain: "discord.com" },
  { name: "Zoom", dev: "Zoom Video", tags: ["Meeting", "Video"], domain: "zoom.us" },
  { name: "Slack", dev: "Salesforce", tags: ["Business", "Chat"], domain: "slack.com" },
  { name: "VLC", dev: "VideoLAN", tags: ["Video", "Player"], domain: "videolan.org" },
  { name: "Obsidian", dev: "Dynalist", tags: ["Notes", "Productivity"], domain: "obsidian.md" },
  { name: "Notion", dev: "Notion Labs", tags: ["Productivity", "Office"], domain: "notion.so" },
  { name: "Figma", dev: "Figma", tags: ["Design", "Graphics"], domain: "figma.com" },
  { name: "Blender", dev: "Blender Foundation", tags: ["3D", "Design"], domain: "blender.org" },
  { name: "GIMP", dev: "GIMP Team", tags: ["Photo", "Editor"], domain: "gimp.org" },
  { name: "Audacity", dev: "Muse Group", tags: ["Audio", "Editor"], domain: "audacityteam.org" },
  { name: "HandBrake", dev: "HandBrake Team", tags: ["Converter", "Video"], domain: "handbrake.fr" },
  { name: "7-Zip", dev: "Igor Pavlov", tags: ["Utility", "Zip"], domain: "7-zip.org" },
  { name: "TeamViewer", dev: "TeamViewer", tags: ["Remote", "Utility"], domain: "teamviewer.com" },
  { name: "Dropbox", dev: "Dropbox Inc", tags: ["Cloud", "Storage"], domain: "dropbox.com" },
  { name: "Evernote", dev: "Evernote Corp", tags: ["Notes", "Productivity"], domain: "evernote.com" },
  { name: "WhatsApp", dev: "Meta", tags: ["Chat", "Social"], domain: "whatsapp.com" },
  { name: "Telegram", dev: "Telegram FZ", tags: ["Chat", "Secure"], domain: "telegram.org" },
  { name: "Signal", dev: "Signal Fdn", tags: ["Chat", "Privacy"], domain: "signal.org" },
  { name: "Docker", dev: "Docker Inc", tags: ["Dev", "Container"], domain: "docker.com" },
  { name: "Postman", dev: "Postman Inc", tags: ["Dev", "API"], domain: "postman.com" },
  { name: "Unity Hub", dev: "Unity", tags: ["Game Dev", "Engine"], domain: "unity.com" },
  { name: "TikTok", dev: "ByteDance", tags: ["Social", "Video"], domain: "tiktok.com" },
  { name: "Instagram", dev: "Meta", tags: ["Social", "Photo"], domain: "instagram.com" },
  { name: "Netflix", dev: "Netflix", tags: ["Entertainment", "Video"], domain: "netflix.com" },
  { name: "Adobe Reader", dev: "Adobe", tags: ["PDF", "Office"], domain: "adobe.com" },
  { name: "Word", dev: "Microsoft", tags: ["Office", "Docs"], domain: "microsoft.com" },
  { name: "Excel", dev: "Microsoft", tags: ["Office", "Sheet"], domain: "microsoft.com" },
  { name: "PowerPoint", dev: "Microsoft", tags: ["Office", "Slides"], domain: "microsoft.com" },
  { name: "Canva", dev: "Canva", tags: ["Design", "Photo"], domain: "canva.com" },
  { name: "CapCut", dev: "ByteDance", tags: ["Video", "Editor"], domain: "capcut.com" },
  { name: "Shazam", dev: "Apple", tags: ["Music", "Utility"], domain: "shazam.com" },
  { name: "Uber", dev: "Uber Tech", tags: ["Travel", "Map"], domain: "uber.com" },
  { name: "Google Maps", dev: "Google", tags: ["Travel", "Map"], domain: "maps.google.com" },
  { name: "Waze", dev: "Google", tags: ["Travel", "Map"], domain: "waze.com" },
  { name: "Duolingo", dev: "Duolingo", tags: ["Education", "Language"], domain: "duolingo.com" },
  { name: "Kindle", dev: "Amazon", tags: ["Books", "Reader"], domain: "amazon.com" }
];

const BASE_GAMES = [
  { name: "Minecraft", dev: "Mojang", tags: ["Adventure", "Survival"], domain: "minecraft.net" },
  { name: "Roblox", dev: "Roblox Corp", tags: ["MMO", "Sandbox"], domain: "roblox.com" },
  { name: "Among Us", dev: "Innersloth", tags: ["Social", "Strategy"], domain: "innersloth.com" },
  { name: "Stardew Valley", dev: "ConcernedApe", tags: ["RPG", "Farming"], domain: "stardewvalley.net" },
  { name: "Terraria", dev: "Re-Logic", tags: ["Adventure", "Sandbox"], domain: "terraria.org" },
  { name: "Fortnite", dev: "Epic Games", tags: ["Battle Royale", "Action"], domain: "fortnite.com" },
  { name: "PUBG", dev: "Krafton", tags: ["Shooter", "Battle Royale"], domain: "pubg.com" },
  { name: "Genshin Impact", dev: "HoYoverse", tags: ["RPG", "Anime"], domain: "genshin.hoyoverse.com" },
  { name: "League of Legends", dev: "Riot Games", tags: ["MOBA", "Strategy"], domain: "leagueoflegends.com" },
  { name: "Valorant", dev: "Riot Games", tags: ["FPS", "Shooter"], domain: "playvalorant.com" },
  { name: "CS:GO 2", dev: "Valve", tags: ["FPS", "Action"], domain: "counter-strike.net" },
  { name: "Dota 2", dev: "Valve", tags: ["MOBA", "Strategy"], domain: "dota2.com" },
  { name: "Cyberpunk 2077", dev: "CD Projekt", tags: ["RPG", "Sci-Fi"], domain: "cyberpunk.net" },
  { name: "Witcher 3", dev: "CD Projekt", tags: ["RPG", "Adventure"], domain: "thewitcher.com" },
  { name: "GTA V", dev: "Rockstar", tags: ["Open World", "Action"], domain: "rockstargames.com" },
  { name: "Red Dead 2", dev: "Rockstar", tags: ["Adventure", "Western"], domain: "rockstargames.com" },
  { name: "Elden Ring", dev: "FromSoftware", tags: ["RPG", "Hardcore"], domain: "bandainamcoent.com" },
  { name: "Hades", dev: "Supergiant", tags: ["Roguelike", "Action"], domain: "supergiantgames.com" },
  { name: "Hollow Knight", dev: "Team Cherry", tags: ["Indie", "Platformer"], domain: "hollowknight.com" },
  { name: "Celeste", dev: "Maddy Makes", tags: ["Indie", "Platformer"], domain: "celestegame.com" },
  { name: "Subnautica", dev: "Unknown Worlds", tags: ["Survival", "Sci-Fi"], domain: "unknownworlds.com" },
  { name: "Apex Legends", dev: "Respawn", tags: ["Battle Royale", "FPS"], domain: "ea.com" },
  { name: "Call of Duty", dev: "Activision", tags: ["FPS", "War"], domain: "callofduty.com" },
  { name: "Overwatch 2", dev: "Blizzard", tags: ["FPS", "Hero"], domain: "overwatch.blizzard.com" },
  { name: "Hearthstone", dev: "Blizzard", tags: ["Card", "Strategy"], domain: "hearthstone.blizzard.com" },
  { name: "Clash of Clans", dev: "Supercell", tags: ["Strategy", "Mobile"], domain: "supercell.com" },
  { name: "Clash Royale", dev: "Supercell", tags: ["Strategy", "Card"], domain: "supercell.com" },
  { name: "Candy Crush", dev: "King", tags: ["Casual", "Puzzle"], domain: "king.com" },
  { name: "Pokemon GO", dev: "Niantic", tags: ["Adventure", "AR"], domain: "pokemongolive.com" },
  { name: "Asphalt 9", dev: "Gameloft", tags: ["Racing", "Cars"], domain: "gameloft.com" }
];

const SAMSUNG_APPS = [
  { name: "Samsung Notes", dev: "Samsung Electronics", tags: ["Productivity", "Notes"], domain: "samsung.com" },
  { name: "Samsung Health", dev: "Samsung Electronics", tags: ["Health", "Fitness"], domain: "samsung.com" },
  { name: "Samsung Internet", dev: "Samsung Electronics", tags: ["Browser", "Web"], domain: "samsung.com" },
  { name: "SmartThings", dev: "Samsung Electronics", tags: ["IoT", "Home"], domain: "smartthings.com" },
  { name: "Samsung Members", dev: "Samsung Electronics", tags: ["Support", "Community"], domain: "samsung.com" },
  { name: "Galaxy Store", dev: "Samsung Electronics", tags: ["Store", "Apps"], domain: "samsung.com" },
  { name: "Smart Switch", dev: "Samsung Electronics", tags: ["Utility", "Transfer"], domain: "samsung.com" },
  { name: "Samsung Wallet", dev: "Samsung Electronics", tags: ["Finance", "Payment"], domain: "samsung.com" },
  { name: "PENUP", dev: "Samsung Electronics", tags: ["Art", "Drawing"], domain: "samsung.com" },
  { name: "Samsung Global Goals", dev: "Samsung Electronics", tags: ["Charity", "Education"], domain: "samsung.com" },
  { name: "Samsung Kids", dev: "Samsung Electronics", tags: ["Kids", "Education"], domain: "samsung.com" },
  { name: "Samsung Flow", dev: "Samsung Electronics", tags: ["Productivity", "Connectivity"], domain: "samsung.com" },
  { name: "Galaxy Wearable", dev: "Samsung Electronics", tags: ["Utility", "Wearable"], domain: "samsung.com" },
  { name: "Samsung TV Plus", dev: "Samsung Electronics", tags: ["Entertainment", "Video"], domain: "samsung.com" },
  { name: "Samsung Calculator", dev: "Samsung Electronics", tags: ["Utility", "Tool"], domain: "samsung.com" }
];

const PLATFORMS: Platform[] = ['Windows', 'macOS', 'Android', 'iOS'];

const generateMockApps = (): AppData[] => {
  const allApps: AppData[] = [];
  const TOTAL_PER_PLATFORM = 100;

  PLATFORMS.forEach((platform) => {
    for (let i = 0; i < TOTAL_PER_PLATFORM; i++) {
      let baseItem;
      let isGame = false;

      // Special handling for Samsung Experience on Android
      if (platform === 'Android' && i < SAMSUNG_APPS.length) {
        baseItem = SAMSUNG_APPS[i];
      } else {
        // Normal generation logic
        isGame = i % 2 === 0;
        const sourceList = isGame ? BASE_GAMES : BASE_APPS;
        const sourceIndex = Math.floor(i / 2) % sourceList.length;
        baseItem = sourceList[sourceIndex];
      }
      
      const isSamsung = platform === 'Android' && i < SAMSUNG_APPS.length;
      let name = baseItem.name;
      
      // We don't want "Chrome 2" or "Minecraft 3" in the display if we want it to look "real"
      // But we need unique IDs. We will keep the name real but maybe add variations in metadata
      // The user requested "real not first second and third".
      // So we will just cycle the real names. In a real list, you might see "Chrome Beta", "Chrome Dev".
      // For this specific request, we will keep the name CLEAN.
      // To allow 100 apps, we will just repeat the catalog but they will look identical (like different versions).
      
      // Actually, let's just cycle through them.
      
      const rating = (3.5 + Math.random() * 1.5).toFixed(1);
      const downloadsVal = Math.floor(Math.random() * 500) + 1;
      const downloadsUnit = Math.random() > 0.5 ? 'M' : 'K';
      const version = `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 20)}.${Math.floor(Math.random() * 10)}`;
      
      // USE REAL LOGO SERVICE (Clearbit)
      // Fallback to picsum if domain is missing
      const appIcon = baseItem.domain 
          ? `https://logo.clearbit.com/${baseItem.domain}?size=200`
          : `https://picsum.photos/seed/${name.replace(/\s/g,'')}${platform}/200/200`;

      allApps.push({
        id: `${platform.toLowerCase()}-${i}-${name.replace(/\s/g, '-')}`,
        name: name,
        developer: baseItem.dev,
        version: version,
        platform: platform,
        iconUrl: appIcon,
        rating: parseFloat(rating),
        downloads: `${downloadsVal}${downloadsUnit}+`,
        shortDescription: isSamsung
           ? `Official ${name} app for Galaxy devices.`
           : (isGame 
              ? `Experience the thrill of ${name} on ${platform}.` 
              : `The essential ${baseItem.tags[0]} tool for your workflow.`),
        description: isGame
          ? `${name} brings immersive gameplay to ${platform}. Join millions of players in this award-winning ${baseItem.tags.join('/')} experience. Features stunning graphics, multiplayer modes, and regular updates.`
          : `${name} is the leading ${baseItem.tags[0]} application for ${platform}. Boost your productivity and creativity with industry-standard tools and a user-friendly interface used by professionals worldwide.`,
        tags: baseItem.tags,
        lastUpdated: `${Math.floor(Math.random() * 30) + 1} days ago`,
        screenshots: [
          `https://picsum.photos/seed/${name}shot1/800/450`,
          `https://picsum.photos/seed/${name}shot2/800/450`
        ],
        size: `${Math.floor(Math.random() * 500) + 20} MB`
      });
    }
  });

  return allApps;
};

export const MOCK_APPS: AppData[] = generateMockApps();

export const generateMockBooks = (): BookData[] => {
    const books: BookData[] = [];
    const count = 100; // Simulated 10,000 via UI text
    
    // A single realistic looking dictionary cover placeholder
    // In a real app we'd scan ISBNs.
    const dictionaryCover = "https://placehold.co/400x600/8B0000/FFFFFF?text=Uzbek-English+Dictionary";
    
    for(let i = 0; i < count; i++) {
        const id = i + 1;
        // Generate realistic varying titles so it's not just "Vol 1"
        const titles = [
            "Complete Uzbek-English Dictionary",
            "Modern Uzbek Vocabulary",
            "English for Uzbek Speakers",
            "Uzbek Grammar & Usage",
            "Pocket Uzbek Dictionary",
            "Advanced English-Uzbek Lexicon",
            "Uzbek Literature Classics",
            "Business English (Uzbek Ed.)",
            "Technical Dictionary: Uzbek-English",
            "Uzbek Phrasebook for Travelers"
        ];
        const randomTitle = titles[i % titles.length];
        
        books.push({
            id: `book-${id}`,
            title: i < titles.length ? randomTitle : `${randomTitle} - Vol. ${Math.ceil((i+1)/10)}`,
            author: "State Language Commission",
            language: "Uzbek / English",
            coverUrl: dictionaryCover
        });
    }
    return books;
};

export const MOCK_BOOKS: BookData[] = generateMockBooks();

export const ARCHITECTURE_TOPICS: ArchitectureTopic[] = [
  {
    id: 'stack',
    title: 'Tech Stack',
    icon: <Icons.Code />,
    summary: 'React, Node.js, and Modern Frameworks',
    details: 'Frontend: React or Next.js for SSR (SEO is crucial for download sites). Tailwind CSS for styling. \nBackend: Node.js (Express/NestJS) or Go for high-concurrency downloads. \nCDN: Cloudflare is non-negotiable for caching and DDOS protection.'
  },
  {
    id: 'db',
    title: 'Database Design',
    icon: <Icons.Database />,
    summary: 'Relational + NoSQL Hybrid',
    details: 'SQL (PostgreSQL) for structured data: Users, File Metadata (version, size, hash), and Relationships. \nNoSQL (Redis) for high-speed caching of "Top Downloads" lists and session management. \nSchema: `Files` table linked to `Versions` table to maintain history.'
  },
  {
    id: 'storage',
    title: 'File Storage',
    icon: <Icons.Server />,
    summary: 'Object Storage (S3/R2)',
    details: 'Do not store files on your web server. Use Object Storage like AWS S3, Google Cloud Storage, or Cloudflare R2 (zero egress fees). \nStructure: `/apps/{app_id}/{version}/{filename}`. \nUse presigned URLs for secure, time-limited download links.'
  },
  {
    id: 'security',
    title: 'Security',
    icon: <Icons.Shield />,
    summary: 'Malware Scanning & Rate Limiting',
    details: 'Integration with VirusTotal API to scan every upload. Compute SHA-256 hashes for file integrity. Implement strict Rate Limiting (Nginx or Cloudflare) to prevent bot scraping. Use CSP headers to prevent XSS.'
  },
  {
    id: 'monetization',
    title: 'Monetization',
    icon: <Icons.DollarSign />,
    summary: 'Ads, Premium, & API',
    details: '1. Display Ads (Google AdSense/Header Bidding). \n2. Promoted Listings (Developers pay to be featured). \n3. Premium API (Sell access to your file metadata database). \n4. "High Speed" download tier for premium users.'
  }
];