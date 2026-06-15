import {
  MessageCircle,
  Mail,
  Globe,
  Briefcase,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type Severity = "critical" | "warning" | "safe";

export type DemoScenario = {
  id: string;
  tab: string;
  icon: LucideIcon;
  /** Label shown above the input, e.g. the channel being checked. */
  source: string;
  input: string;
  severity: Severity;
  verdict: string;
  confidence: number;
  flags: string[];
  recommendation: string;
};

/**
 * The Hero demo cycles through these to show ScamShield working across many
 * trust contexts, not just one. Each scenario drives the same premium UI.
 */
export const demoScenarios: DemoScenario[] = [
  {
    id: "whatsapp",
    tab: "WhatsApp",
    icon: MessageCircle,
    source: "Forwarded WhatsApp message",
    input:
      "Hi Mom, I dropped my phone and this is my new number. I'm in trouble and need you to pay a bill urgently. Can you send it now?",
    severity: "critical",
    verdict: "Critical risk",
    confidence: 96,
    flags: [
      "Classic 'family emergency' impersonation",
      "New unknown number, urgent money request",
      "Pressure to act before verifying",
    ],
    recommendation:
      "Do not send money. Call your family member on their known number first.",
  },
  {
    id: "email",
    tab: "Email",
    icon: Mail,
    source: "Email from “Security Team”",
    input:
      "Dear customer, your SBI account will be blocked today. Verify immediately: sbi-secure-login.xyz",
    severity: "critical",
    verdict: "Critical risk",
    confidence: 97,
    flags: [
      "Urgency tactics detected",
      "Suspicious domain mismatch",
      "Requests immediate action",
      "Matches known phishing patterns",
    ],
    recommendation: "Do not click. Verify using official channels.",
  },
  {
    id: "websites",
    tab: "Websites",
    icon: Globe,
    source: "Checkout page URL",
    input: "https://paypa1-secure-checkout.com/verify-account?id=82193",
    severity: "critical",
    verdict: "Critical risk",
    confidence: 94,
    flags: [
      "Look-alike domain spoofing PayPal",
      "Domain registered 4 days ago",
      "No verified business record",
    ],
    recommendation:
      "Don't enter payment details. Visit the brand's official site directly.",
  },
  {
    id: "jobs",
    tab: "Job Offers",
    icon: Briefcase,
    source: "Recruiter message on LinkedIn",
    input:
      "Congratulations! You're hired as a remote data entry agent, $4,500/week. Send a $250 onboarding fee to receive your equipment.",
    severity: "warning",
    verdict: "High risk",
    confidence: 89,
    flags: [
      "Upfront fee requested before work",
      "Pay far above market for the role",
      "No interview or verifiable employer",
    ],
    recommendation:
      "Never pay to get hired. Verify the company through official channels.",
  },
  {
    id: "investments",
    tab: "Investments",
    icon: TrendingUp,
    source: "Investment opportunity",
    input:
      "Guaranteed 35% monthly returns with zero risk. Limited spots in our private crypto fund. Deposit today before the pool closes.",
    severity: "critical",
    verdict: "Critical risk",
    confidence: 98,
    flags: [
      "'Guaranteed' returns with 'zero risk'",
      "Artificial urgency and scarcity",
      "Hallmarks of a Ponzi scheme",
    ],
    recommendation:
      "Walk away. Legitimate investments never guarantee returns.",
  },
];
