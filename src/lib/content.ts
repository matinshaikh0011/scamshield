import {
  ShieldCheck,
  Globe,
  Briefcase,
  Brain,
  Lock,
  Users,
  Bell,
  Sparkles,
  MessageCircle,
  Puzzle,
  Network,
  MousePointerClick,
  CreditCard,
  Reply,
  TrendingUp,
  Share2,
  type LucideIcon,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Platform", href: "#features" },
  { label: "Why ScamShield", href: "#why" },
  { label: "Families", href: "#families" },
  { label: "Vision", href: "#vision" },
];

export type TrustMoment = {
  icon: LucideIcon;
  moment: string;
  title: string;
  description: string;
};

export const trustMoments: TrustMoment[] = [
  {
    icon: MousePointerClick,
    moment: "Before clicking",
    title: "Understand the risks behind suspicious links.",
    description:
      "See where a link really leads and what it's asking for, so you click only when you're sure.",
  },
  {
    icon: CreditCard,
    moment: "Before paying",
    title: "Recognize manipulation before money changes hands.",
    description:
      "Spot the pressure and pretext behind a payment request, and move forward only when it's genuine.",
  },
  {
    icon: Reply,
    moment: "Before replying",
    title: "See through urgency and impersonation tactics.",
    description:
      "Know who's really on the other end before you respond with details you can't take back.",
  },
  {
    icon: TrendingUp,
    moment: "Before investing",
    title: "Evaluate opportunities with confidence.",
    description:
      "Weigh any opportunity against what trustworthy ones look like, and commit on your own terms.",
  },
  {
    icon: Share2,
    moment: "Before sharing",
    title: "Protect your data and identity.",
    description:
      "Understand what you're handing over and to whom, so your information stays yours.",
  },
];

export type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const howItWorks: Step[] = [
  {
    icon: Brain,
    title: "Detect",
    description:
      "ScamShield understands context and signals, reading language, senders, domains, and patterns the way an expert would, in seconds.",
  },
  {
    icon: Sparkles,
    title: "Explain",
    description:
      "Transparent reasoning anyone can understand. Every verdict shows the exact signals behind it, in plain language, with no black box.",
  },
  {
    icon: ShieldCheck,
    title: "Empower",
    description:
      "You remain in control with confidence. ScamShield informs the decision and recommends a next step, but the choice always stays yours.",
  },
];

export type Feature = {
  icon: LucideIcon;
  category: string;
  title: string;
  description: string;
  span?: boolean;
};

export const features: Feature[] = [
  {
    icon: MessageCircle,
    category: "Messaging",
    title: "Trust across every inbox",
    description:
      "From WhatsApp and SMS to email, ScamShield reads conversations in context to surface impersonation, urgency, and fraud before you respond.",
    span: true,
  },
  {
    icon: Globe,
    category: "Browsing",
    title: "Safe before you land",
    description:
      "Know what's behind a link or checkout page, with look-alike domains and impersonated brands flagged instantly.",
  },
  {
    icon: Briefcase,
    category: "Opportunities",
    title: "Jobs, deals & investments",
    description:
      "Vet offers, recruiters, and investments against the patterns of real fraud, so you commit only when it's genuine.",
  },
  {
    icon: Users,
    category: "Family",
    title: "Protection that extends",
    description:
      "Bring the same trust layer to parents, grandparents, and kids, with a gentle heads-up to a trusted contact when risk is high.",
  },
  {
    icon: Puzzle,
    category: "Extensions",
    title: "Trust where you already are",
    description:
      "Browser and mobile companions bring ScamShield into the apps and sites you use every day, no copy-paste required.",
  },
  {
    icon: Network,
    category: "Community Intelligence",
    title: "Stronger together",
    description:
      "Every check sharpens the network. Emerging scams reported by the community protect everyone in near real time.",
  },
];

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const whyScamShield: Benefit[] = [
  {
    icon: Sparkles,
    title: "Trust, made human",
    description:
      "Infrastructure usually hides in racks and data centers. Ours lives in the moment you hesitate, explaining risk the way a trusted friend would.",
  },
  {
    icon: Lock,
    title: "Neutral and private",
    description:
      "A trust layer only works if you can trust it. What you check is analyzed securely, never sold, and never used against you.",
  },
  {
    icon: ShieldCheck,
    title: "Always on, always current",
    description:
      "Scammers evolve daily, so the layer never sleeps. Our models retrain on emerging threats around the clock, for everyone at once.",
  },
];

export type FamilyPoint = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const familyProtection: FamilyPoint[] = [
  {
    icon: Users,
    title: "A circle of care, not surveillance",
    description:
      "Add the people you love under one plan. They stay independent, you stay reassured. No spying, just a shared safety net.",
  },
  {
    icon: Bell,
    title: "A gentle second opinion",
    description:
      "When something looks high-risk, ScamShield can quietly loop in a trusted family member before any money or details change hands.",
  },
  {
    icon: ShieldCheck,
    title: "Confidence in every conversation",
    description:
      "The next 'urgent' call or message won't end in regret. Your family pauses, checks, and moves on with calm certainty.",
  },
];

export type Footer = {
  groups: { title: string; links: NavLink[] }[];
};

export const footerGroups: Footer["groups"] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Features", href: "#features" },
      { label: "Family plans", href: "#families" },
      { label: "Pricing", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Scam library", href: "#" },
      { label: "Help center", href: "#" },
      { label: "Report a scam", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];
