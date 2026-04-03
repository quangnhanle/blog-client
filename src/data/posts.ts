export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogAuthor {
  name: string;
  role: string;
  initials: string;
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  summary: string;
  publishedAt: string;
  readTime: string;
  heroLabel: string;
  paletteClassName: string;
  author: BlogAuthor;
  tags: string[];
  takeaways: string[];
  quote: string;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-a-calmer-reading-experience",
    category: "Editorial UX",
    title: "Designing a calmer reading experience from the very first scroll",
    summary:
      "A warm, editorial homepage built to help readers settle in quickly without losing the sharpness of a modern product UI.",
    publishedAt: "April 02, 2026",
    readTime: "6 min read",
    heroLabel: "Quiet focus",
    paletteClassName:
      "bg-gradient-to-br from-[#f4e0c7] via-[#f7ede0] to-[#eee6dc]",
    author: {
      name: "Minh Tran",
      role: "Product designer and editor",
      initials: "MT",
    },
    tags: ["Home page", "Typography", "Reading flow"],
    takeaways: [
      "Create a homepage rhythm with one featured story and a restrained grid.",
      "Use light and dark themes as atmosphere, not decoration.",
      "Let spacing and contrast guide the reading journey.",
    ],
    quote:
      "The best blog layouts make the reader feel invited before they feel impressed.",
    sections: [
      {
        heading: "A homepage should lower the temperature",
        paragraphs: [
          "When every block competes for attention, readers start skimming before they understand what the page is for. A calmer layout begins by choosing one clear focal point, then arranging the rest of the content around that center of gravity.",
          "That means fewer competing accents, more deliberate white space, and typography that keeps the pace steady from headline to description to metadata.",
        ],
      },
      {
        heading: "Why the first card matters",
        paragraphs: [
          "The featured story carries more than content. It signals the voice of the publication, the quality bar of the design system, and the emotional tone the rest of the page should follow.",
          "Once that anchor is strong, the remaining cards can be quieter. Their job is not to shout. Their job is to make choice feel easy.",
        ],
      },
      {
        heading: "Theme switching without visual noise",
        paragraphs: [
          "A good light and dark switch changes mood while preserving hierarchy. The goal is continuity. Headlines should still lead, metadata should still sit back, and decorative surfaces should stay secondary.",
          "That is why neutral palettes and soft borders work so well here: they make the theme feel intentional instead of theatrical.",
        ],
      },
    ],
  },
  {
    slug: "building-blog-cards-that-scale",
    category: "Components",
    title: "Building blog cards that stay useful as the content library grows",
    summary:
      "A reusable card pattern that supports featured stories, archives, and category rails without becoming a generic tile.",
    publishedAt: "March 26, 2026",
    readTime: "4 min read",
    heroLabel: "Flexible cards",
    paletteClassName:
      "bg-gradient-to-br from-[#d9e6de] via-[#edf4ef] to-[#dce7ea]",
    author: {
      name: "Le Quang Nhan",
      role: "Frontend engineer",
      initials: "LN",
    },
    tags: ["Cards", "Component systems", "Scale"],
    takeaways: [
      "A strong card works in a list, a grid, and a feature slot.",
      "Metadata should be scannable at a glance.",
      "Visual texture can live in the artwork without overpowering the copy.",
    ],
    quote:
      "Reusable components are only reusable when they still look intentional outside their first use case.",
    sections: [
      {
        heading: "Start with the reading order",
        paragraphs: [
          "Readers decide in seconds whether a card is worth opening. Category, title, summary, and time estimate need to land in a predictable order so the eye does not have to search.",
          "Once the structure is stable, subtle visual elements like surface tone, radius, and hover motion can add personality without breaking the scan path.",
        ],
      },
      {
        heading: "One component, multiple weights",
        paragraphs: [
          "Instead of making separate card systems for featured, standard, and archive views, it is often better to build one flexible shell and vary the proportions around it.",
          "That keeps the design language cohesive and makes future layouts easier to assemble from the same parts.",
        ],
      },
    ],
  },
  {
    slug: "shaping-a-blog-detail-page",
    category: "Page Design",
    title: "Shaping a blog detail page so long-form writing still feels airy",
    summary:
      "A detail template with strong heading rhythm, clear metadata, and enough breathing room to keep dense writing approachable.",
    publishedAt: "March 19, 2026",
    readTime: "7 min read",
    heroLabel: "Long-form clarity",
    paletteClassName:
      "bg-gradient-to-br from-[#e3d9f2] via-[#f2eef8] to-[#e6e0f8]",
    author: {
      name: "Gia Nguyen",
      role: "Content strategist",
      initials: "GN",
    },
    tags: ["Article", "Layouts", "Content design"],
    takeaways: [
      "Keep article width disciplined even on large screens.",
      "Use an aside for structure, not clutter.",
      "Carry the same brand feeling from list page to article page.",
    ],
    quote:
      "Long-form pages feel premium when every detail says there is enough room to think.",
    sections: [
      {
        heading: "Let the headline breathe",
        paragraphs: [
          "The title should be the strongest typographic object on the page, but it also needs support. Supporting summary text, author information, and publishing details create the runway that makes a large headline feel earned.",
          "If that supporting structure is too tight or too noisy, the page can feel like a social card stretched into an article.",
        ],
      },
      {
        heading: "Use the sidebar carefully",
        paragraphs: [
          "An article sidebar can be incredibly helpful when it summarizes the page rather than duplicating it. A short outline, a few tags, or a list of takeaways adds orientation without distraction.",
          "The moment the sidebar begins competing with the article body, the reading experience becomes fragmented.",
        ],
      },
      {
        heading: "A soft finish matters too",
        paragraphs: [
          "Readers do not only remember how a page opens. They remember whether the final section feels abrupt. Ending with a call to continue exploring related work keeps the page from dropping out underneath them.",
        ],
      },
    ],
  },
  {
    slug: "about-pages-that-feel-personal",
    category: "Brand",
    title: "About pages that feel personal without drifting away from the system",
    summary:
      "How to balance founder voice, credibility, and a polished component language on a simple about page.",
    publishedAt: "March 12, 2026",
    readTime: "5 min read",
    heroLabel: "Human signal",
    paletteClassName:
      "bg-gradient-to-br from-[#f5d6d0] via-[#faece8] to-[#f5e1d9]",
    author: {
      name: "An Bui",
      role: "Writer and product lead",
      initials: "AB",
    },
    tags: ["About", "Storytelling", "Trust"],
    takeaways: [
      "Credibility comes from clarity, not just credentials.",
      "Tone should match the product, not ignore it.",
      "A short, structured story is stronger than a wall of biography.",
    ],
    quote:
      "The strongest about pages sound like a person and behave like a product.",
    sections: [
      {
        heading: "Tell a story in modules",
        paragraphs: [
          "An about page often works best when it is broken into a few small chapters: what the team believes, what they build, and how they work with others.",
          "That structure keeps the page from becoming a resume dump while still giving readers enough information to trust the people behind the interface.",
        ],
      },
      {
        heading: "Keep the voice close to the interface",
        paragraphs: [
          "If the product feels refined and calm, the about page should not suddenly sound corporate or generic. The design system already establishes tone through spacing, type, and motion. The writing should reinforce that same personality.",
        ],
      },
    ],
  },
];

export const featuredPost = blogPosts[0];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
