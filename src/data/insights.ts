// Insights list, matching am-masons.com/insights (newest first).
// Each article's full text lives in src/content/insights/<slug>.md.
// thumbnail is optional: posts without one show a branded placeholder.

export type Insight = {
  id: string;
  title: string;
  slug: string;
  date: string;
  author: string;
  thumbnail?: string;
  excerpt: string;
  metaTitle?: string;
  metaDescription?: string;
};

export const insightsIntro = [
  "Workplace and Corporate Real Estate decisions increasingly sit at the intersection of business strategy, employee experience, operational performance, cost, and risk.",
  "The purpose of these insights is not simply to comment on industry trends, but to share practical perspectives drawn from real operating environments, where leadership intent, operational realities, and long-term outcomes must align.",
  "Each article reflects how AM Masons Advisory approaches workplace decisions: deliberately, independently, and with a focus on clarity before execution.",
];

export const insights: Insight[] = [
  {
    id: "ai-in-workplace-strategy-and-facilities-management",
    title: "AI in Workplace Strategy and Facilities Management",
    slug: "ai-in-workplace-strategy-and-facilities-management",
    metaTitle: "AI in Workplace Strategy and FM: Where It Adds Value Today",
    metaDescription: "Where AI delivers real value in workplace and facilities management, from lease abstraction and occupancy to service requests and digital twins, and why it still needs expert checking.",
    date: "5 Jan 2027",
    thumbnail: "/images/insights/ai-workplace-fm.webp",
    author: "Syed Rashid Masood Rizvi",
    excerpt:
      "Every day brings a new AI product for workplace and facilities management, usually sold as a way to do the same work with less time and fewer people...",
  },
  {
    id: "real-estate-accounting-explained",
    title: "Real Estate Accounting, Explained by Someone Who Doesn't Enjoy It",
    slug: "real-estate-accounting-explained",
    metaTitle: "Real Estate Accounting Explained: IFRS 16, ASPE, ASC 842",
    metaDescription: "How IFRS 16 changed the way leases look in the accounts, what it did to EBITDA, how ASPE and ASC 842 differ in Canada, and what the statements still miss.",
    date: "24 Nov 2026",
    thumbnail: "/images/insights/real-estate-accounting.webp",
    author: "Syed Rashid Masood Rizvi",
    excerpt:
      "I enjoy almost everything about corporate real estate and workplace. The one part I have never enjoyed is the accounting...",
  },
  {
    id: "you-bought-the-company-you-also-bought-its-leases",
    title: "You Bought the Company. You Also Bought Its Leases.",
    slug: "you-bought-the-company-you-also-bought-its-leases",
    metaTitle: "Real Estate in M&A Integration: The Leases You Bought",
    metaDescription: "Why lease portfolios get missed in M&A, the risk of integrating too slowly or too fast, and how a combined lease tracker drives the first 100 days.",
    date: "17 Nov 2026",
    thumbnail: "/images/insights/inherited-leases.webp",
    author: "Syed Rashid Masood Rizvi",
    excerpt:
      "Deals are back. Each one was priced on what the target brings. The leases usually got a schedule. Rarely a plan...",
  },
  {
    id: "you-cut-the-headcount-you-kept-the-floors",
    title: "You Cut the Headcount. You Kept the Floors.",
    slug: "you-cut-the-headcount-you-kept-the-floors",
    metaTitle: "Office Space After Layoffs: What to Do With Empty Floors",
    metaDescription: "Why surplus office space outlasts layoffs, the three ways out of a lease, and how designing core and ancillary space builds optionality before you sign.",
    date: "10 Nov 2026",
    thumbnail: "/images/insights/kept-the-floors.webp",
    author: "Syed Rashid Masood Rizvi",
    excerpt:
      "Layoff announcements all read the same way: leaner teams, lower costs, sharper focus. Almost none of them mention the office...",
  },
  {
    id: "your-lease-expires-in-24-months",
    title: "Your Lease Expires in 24 Months. Your Leverage Expires Now.",
    slug: "your-lease-expires-in-24-months",
    metaTitle: "Office Lease Renewal: When to Start Negotiating",
    metaDescription: "Why waiting for the renewal letter costs tenants their leverage, how early to start by footprint size, and the Class A versus suburban trade-off in a tightening office market.",
    date: "26 Oct 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/lease-leverage.webp",
    excerpt:
      "Few companies know how their space is actually used. Even fewer know when their lease ends. In a tightening market, that gap is getting expensive...",
  },
  {
    id: "mandate-first-math-later",
    title: "Mandate First, Math Later",
    slug: "mandate-first-math-later",
    metaTitle: "Mandate First, Math Later | Return to Office Space Planning",
    metaDescription: "Why return to office mandates fail when space assessment and change management come after the announcement, and the sequence that gets RTO right.",
    date: "19 Oct 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/mandate-first.webp",
    excerpt:
      "Six years after offices emptied, return to office is still front-page news. That alone should tell us something about how mandates are being made...",
  },
  {
    id: "you-cant-hand-over-what-you-dont-know",
    title: "You Can't Hand Over What You Don't Know",
    slug: "you-cant-hand-over-what-you-dont-know",
    metaTitle: "Facilities Vendor Transition: Planning the Handover",
    metaDescription: "Why facilities vendor transitions fail on day one, and how to sequence offboarding, onboarding and validation so critical services never drop.",
    date: "13 Oct 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/cant-hand-over.webp",
    excerpt:
      "Day three of a new facilities contract. 2am. A pipe lets go above the sixth floor. Why vendor transitions fail on day one, and how to sequence them...",
  },
  {
    id: "the-service-you-get-is-the-service-you-define",
    title: "The Service You Get Is the Service You Define",
    slug: "the-service-you-get-is-the-service-you-define",
    metaTitle: "Facilities SLAs and KPIs: Define the Service You Want",
    metaDescription: "Why an IFM scorecard can be all green while the office is unusable, and how to define facilities SLAs, KPIs and escalation before you change vendors.",
    date: "8 Oct 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/service-you-define.webp",
    excerpt:
      "Why an IFM scorecard can be all green while the office was unusable, and why changing vendors often changes less...",
  },
  {
    id: "a-relocation-is-not-a-leasing-decision",
    title: "A Relocation Is Not a Leasing Decision",
    slug: "a-relocation-is-not-a-leasing-decision",
    metaTitle: "Office Relocation Strategy: It's Not a Leasing Decision",
    metaDescription: "How a growing company should sequence an office relocation: space need, floorplate fit, cost strategy and design brief before a lease is signed.",
    date: "16 Sep 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/relocation.webp",
    excerpt:
      "By Syed Rashid Masood Rizvi, Founder, AM Masons Advisory. 18 years leading global workplace and physical security portfolios at Procter &...",
  },
  {
    id: "the-case-for-a-fractional-real-estate",
    title: "The Case for a Fractional Real Estate and Workplace Director",
    slug: "the-case-for-a-fractional-real-estate-and-workplace-director",
    metaTitle: "The Case for a Fractional Real Estate and Workplace Director",
    metaDescription: "When a growing company outgrows ad hoc office management, a fractional real estate and workplace director brings senior expertise without a full-time hire.",
    date: "25 Aug 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/fractional.webp",
    excerpt:
      "Every growing company reaches the same inflection point. The office that once worked perfectly well, functional, unpretentious, managed loosely by...",
  },
  {
    id: "is-this-office-right-for-us",
    title: "Is this office right for us?",
    slug: "is-this-office-right-for-us",
    metaTitle: "Is This Office Right for Us? | Workplace Space Review",
    metaDescription: "What walking an office floor reveals that floor plans don't: empty collaboration areas, overbooked meeting rooms and space that no longer fits the work.",
    date: "5 Aug 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/office-right.webp",
    excerpt:
      "I am often asked to walk through an office and give a view. I never turn it down. Floor plans...",
  },
  {
    id: "standardize-the-platform-localize-the-experience",
    title: "Standardize the Platform, Localize the Experience",
    slug: "standardize-the-platform-localize-the-experience",
    metaTitle: "Global Workplace Standards: Standardize vs Localize",
    metaDescription: "Why pure workplace standardization erodes employee experience, and a three-layer model: standardize the platform, localize identity, flex services locally.",
    date: "15 Jul 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/standardize.webp",
    excerpt:
      "I spent 18 years running global workplace services, responsible for 180 sites and working across more than 20 markets...",
  },
  {
    id: "the-camera-was-offline-for-three-weeks",
    title: "The Camera Was Offline for Three Weeks and Nobody Noticed",
    slug: "the-camera-was-offline-for-three-weeks-and-nobody-noticed",
    metaTitle: "Physical Security Monitoring Gaps Nobody Notices",
    metaDescription: "Physical security fails between disconnected vendors. Why CCTV, access control and monitoring need one owner accountable for the whole system.",
    date: "11 May 2026",
    author: "Syed Rashid Masood Rizvi",
    thumbnail: "/images/insights/camera-offline.webp",
    excerpt:
      "Physical security in most organizations sits quietly in the operations budget, usually owned by a Facilities team stretched across a...",
  },
];
