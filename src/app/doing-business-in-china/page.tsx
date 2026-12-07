import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const URL = "https://www.central-orbit.com/doing-business-in-china";
const PUBLISHED = "2026-12-07";
const UPDATED = "2026-12-07";

export const metadata: Metadata = {
  title: "Doing Business in China: A Practical Guide",
  description:
    "How to do business in China: entry models (distributor, WFOE, JV), regulation, IP and trademarks, data rules, tax, finding partners, sales channels and business culture. A practical guide from 27 years on the ground in Beijing.",
  keywords: [
    "doing business in China",
    "how to do business in China",
    "China market entry",
    "China business guide",
    "setting up a business in China",
    "WFOE China",
    "China distributor",
    "China business culture",
  ],
  alternates: { canonical: "/doing-business-in-china" },
  openGraph: {
    title: "Doing Business in China: A Practical Guide",
    description:
      "Entry models, regulation, IP, data rules, tax, partners, channels and culture: what international companies need to know before selling in China.",
    type: "article",
    locale: "en_US",
    siteName: "Central Orbit",
    url: URL,
    images: "/opengraph-image",
    publishedTime: PUBLISHED,
    modifiedTime: UPDATED,
  },
  twitter: {
    card: "summary_large_image",
    title: "Doing Business in China: A Practical Guide",
    description:
      "What international companies need to know before selling in China.",
  },
};

const toc = [
  { id: "overview", label: "Why China, and is it right for you?" },
  { id: "entry-models", label: "Choosing a market entry model" },
  { id: "regulation", label: "Regulation and market access" },
  { id: "ip", label: "Protecting your IP and brand" },
  { id: "data", label: "Data, cybersecurity and your website" },
  { id: "tax", label: "Tax, invoicing and moving money" },
  { id: "partners", label: "Finding and managing partners" },
  { id: "channels", label: "Sales channels and digital ecosystem" },
  { id: "culture", label: "Business culture and negotiation" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "roadmap", label: "A step-by-step roadmap" },
  { id: "faq", label: "FAQ" },
];

const entryModels = [
  {
    model: "Export via distributor or agent",
    bestFor: "Testing demand with limited investment",
    control: "Low",
    commitment: "Low",
    note: "Fastest route to first orders. You depend on the partner for pricing, coverage and customer relationships, so contract terms and KPIs matter.",
  },
  {
    model: "Cross-border e-commerce (CBEC)",
    bestFor: "Consumer brands testing online demand",
    control: "Medium",
    commitment: "Low to medium",
    note: "Sell to Chinese consumers through platforms such as Tmall Global or JD Worldwide without a local entity, within the cross-border retail rules and positive list.",
  },
  {
    model: "Representative office (RO)",
    bestFor: "Market research, liaison and supporting partners",
    control: "Medium",
    commitment: "Medium",
    note: "Cannot invoice customers or carry out direct profit-making activity. Useful as a presence, not as a sales engine.",
  },
  {
    model: "Wholly foreign-owned enterprise (WFOE / FIE)",
    bestFor: "Companies committed to selling, servicing or producing locally",
    control: "High",
    commitment: "High",
    note: "A Chinese limited liability company owned by the foreign investor. It can hire, invoice in RMB and sign local contracts. Requires registered capital, local accounting and ongoing compliance.",
  },
  {
    model: "Joint venture (JV)",
    bestFor: "Restricted sectors, or where a partner brings licences or customers",
    control: "Shared",
    commitment: "High",
    note: "Can unlock access and relationships, but governance, IP and exit terms must be negotiated carefully up front.",
  },
  {
    model: "Licensing or OEM manufacturing",
    bestFor: "Technology or brands with a strong local partner",
    control: "Low to medium",
    commitment: "Low to medium",
    note: "Generates royalties or supply without operating locally. Strong IP registration and contracts are essential.",
  },
];

const faqs = [
  {
    question: "Can a foreign company do business in China without a local entity?",
    answer:
      "Yes. Many companies start by exporting through a Chinese distributor or agent, selling through cross-border e-commerce platforms, or licensing to a local partner. None of these requires a Chinese company. You need a local entity, usually a wholly foreign-owned enterprise, once you want to hire staff directly, invoice Chinese customers in RMB, or run sales, service or manufacturing yourself.",
  },
  {
    question: "What is a WFOE in China?",
    answer:
      "A WFOE (wholly foreign-owned enterprise) is a Chinese limited liability company fully owned by foreign investors. Since the Foreign Investment Law took effect in 2020 it is formally one type of foreign-invested enterprise (FIE) and is governed by the same Company Law as domestic companies. It can hire employees, sign contracts, issue official invoices (fapiao) and receive RMB revenue.",
  },
  {
    question: "Which industries are restricted for foreign investment in China?",
    answer:
      "Restrictions are set out in the Special Administrative Measures for Foreign Investment Access, known as the Negative List, which is updated periodically. Sectors not on the list are open to foreign investment on the same terms as domestic companies. Telecom value-added services, some media, education and certain resource sectors have historically carried restrictions. Always check the current edition for your activity.",
  },
  {
    question: "How do I protect my trademark in China?",
    answer:
      "Register it in China with the China National Intellectual Property Administration (CNIPA) before you start marketing or talking to partners. China is a first-to-file country, so whoever registers first generally owns the mark. Register your brand in Latin characters and a Chinese-language version, cover the relevant classes and subclasses, and record the marks with China Customs.",
  },
  {
    question: "How long does it take to start selling in China?",
    answer:
      "With a distributor or cross-border e-commerce, first orders can come within a few months, provided the product does not need lengthy registration. Products that need certification or registration, such as cosmetics, medical devices, food or regulated electronics, often take 6 to 18 months to reach revenue. Setting up a WFOE typically takes a few months on top of that.",
  },
  {
    question: "Is it safe to do business in China?",
    answer:
      "Thousands of international companies operate profitably in China. The main risks are commercial and legal rather than physical: IP misuse, partner disputes, payment risk, regulatory change and geopolitical exposure such as export controls and tariffs. They are managed with registered IP, vetted partners, Chinese-language contracts with clear dispute resolution, secure payment terms and current advice on regulation.",
  },
  {
    question: "Do I need to speak Chinese to do business in China?",
    answer:
      "No, but you need people who do. Contracts, product registrations, customer communication and most online platforms operate in Chinese, and the Chinese-language version of a contract usually governs in a local dispute. Successful foreign companies rely on trusted bilingual staff, partners or advisers who understand both the language and the commercial context.",
  },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 font-heading text-2xl md:text-3xl font-bold text-primary mt-16 mb-5 flex items-center gap-3"
    >
      <span className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full shrink-0" />
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-heading text-xl font-semibold text-text mt-8 mb-3">
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-text-light leading-relaxed text-lg mb-4">{children}</p>;
}

function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-text-light leading-relaxed text-lg mb-4 marker:text-primary">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function DoingBusinessInChinaGuide() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Doing Business in China: A Practical Guide for International Companies",
    description: metadata.description,
    mainEntityOfPage: URL,
    url: URL,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    inLanguage: "en",
    image: "https://www.central-orbit.com/opengraph-image",
    about: [
      { "@type": "Thing", name: "Doing business in China" },
      { "@type": "Thing", name: "China market entry" },
    ],
    author: {
      "@type": "Organization",
      name: "Central Orbit",
      url: "https://www.central-orbit.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Central Orbit",
      url: "https://www.central-orbit.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.central-orbit.com/favicon.svg",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.central-orbit.com" },
      { "@type": "ListItem", position: 2, name: "China", item: "https://www.central-orbit.com/china" },
      { "@type": "ListItem", position: 3, name: "Doing Business in China Guide", item: URL },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-accent/40 z-0" />
        <div className="mx-auto max-w-4xl px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-white">China</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Guide</span>
          </nav>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Doing Business in China: A Practical Guide
          </h1>
          <p className="mt-6 text-xl text-white font-light max-w-3xl">
            What international companies need to decide, prepare and get right before selling in China, from the entry model and regulation to partners, channels and culture.
          </p>
          <p className="mt-6 text-sm text-white/80">
            By the Central Orbit team in Beijing &middot; Updated{" "}
            <time dateTime={UPDATED}>December 2026</time>
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-16">
        {/* Key takeaways */}
        <div className="rounded-lg border-2 border-accent/40 bg-accent/5 p-8">
          <p className="font-heading font-semibold text-primary text-lg mb-4">
            Key takeaways
          </p>
          <UL
            items={[
              "China rewards companies with a clear reason to win there: a product with a real advantage, a defined customer and patience to build relationships.",
              "You do not need a Chinese company to start. Most firms begin with a distributor, cross-border e-commerce or licensing, and set up a WFOE once demand is proven.",
              "Register your trademarks in China before you market or meet partners. China is first-to-file.",
              "Check early whether your product needs registration or certification (CCC, NMPA, GACC). It often sets the timeline.",
              "Choose partners on evidence, not introductions alone, and sign Chinese-language contracts with clear performance terms and dispute resolution.",
            ]}
          />
        </div>

        {/* TOC */}
        <nav aria-label="Contents" className="mt-10 rounded-lg border border-border p-8">
          <p className="font-heading font-semibold text-text mb-4">Contents</p>
          <ol className="grid md:grid-cols-2 gap-x-8 gap-y-2 list-decimal pl-5 text-text-light">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:text-primary transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <H2 id="overview">Why China, and is it right for you?</H2>
        <P>
          China is the world&apos;s second-largest economy, its largest manufacturing base and, for many categories, the largest single market, from industrial automation and energy equipment to cosmetics and consumer goods. It is also one of the most competitive. Domestic companies move fast, price aggressively and increasingly lead on technology, so &ldquo;foreign&rdquo; is no longer an advantage on its own.
        </P>
        <P>Before committing budget, answer four questions honestly:</P>
        <UL
          items={[
            <><strong className="text-text">Why will a Chinese customer choose you?</strong> Technology, quality, safety, brand trust or a niche local suppliers do not serve.</>,
            <><strong className="text-text">Who exactly buys?</strong> State-owned enterprises, private manufacturers, multinationals in China, distributors or consumers on specific platforms each require a different approach.</>,
            <><strong className="text-text">Can you be price-competitive after duties, logistics and channel margins?</strong> Landed cost often surprises first-time exporters.</>,
            <><strong className="text-text">Do you have the commitment?</strong> Most successful entries take 18 to 36 months of consistent effort before they scale.</>,
          ]}
        />
        <P>
          A structured <Link href="/china" className="text-primary font-medium hover:underline">China market assessment</Link> answers these with real customer and competitor evidence before you invest in an entity or a team.
        </P>

        <H2 id="entry-models">Choosing a market entry model</H2>
        <P>
          The right structure depends on how much control you need, what your product requires legally, and how much you are ready to invest. Many companies move through several models over time.
        </P>
        <div className="overflow-x-auto my-6 rounded-lg border border-border">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-primary/10 text-text">
              <tr>
                <th scope="col" className="p-4 font-semibold">Model</th>
                <th scope="col" className="p-4 font-semibold">Best for</th>
                <th scope="col" className="p-4 font-semibold">Control</th>
                <th scope="col" className="p-4 font-semibold">Commitment</th>
              </tr>
            </thead>
            <tbody className="text-text-light">
              {entryModels.map((m) => (
                <tr key={m.model} className="border-t border-border align-top">
                  <th scope="row" className="p-4 font-medium text-text">{m.model}</th>
                  <td className="p-4">{m.bestFor}</td>
                  <td className="p-4">{m.control}</td>
                  <td className="p-4">{m.commitment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {entryModels.map((m) => (
          <div key={m.model}>
            <H3>{m.model}</H3>
            <P>{m.note}</P>
          </div>
        ))}

        <H2 id="regulation">Regulation and market access</H2>
        <P>
          China&apos;s Foreign Investment Law, in force since 1 January 2020, gives foreign investors national treatment in sectors that are not on the <strong className="text-text">Negative List</strong> (the Special Administrative Measures for Foreign Investment Access). If your activity is on the list it may be restricted, for example requiring a Chinese joint venture partner, or prohibited.
        </P>
        <P>For most companies, the bigger issue is product market access. Common requirements include:</P>
        <UL
          items={[
            <><strong className="text-text">CCC certification</strong> (China Compulsory Certification) for many electrical, electronic, automotive and safety products.</>,
            <><strong className="text-text">NMPA registration or filing</strong> for cosmetics, medical devices and pharmaceuticals. See our <Link href="/china-skincare" className="text-primary font-medium hover:underline">China skincare service</Link> for how this works for beauty brands.</>,
            <><strong className="text-text">GACC registration</strong> for overseas manufacturers of food and many food-related products, plus Chinese-language labelling rules.</>,
            <><strong className="text-text">Industry licences</strong> for activities such as value-added telecom services, medical services, education, finance and some import/export categories.</>,
            <><strong className="text-text">Export controls and sanctions</strong> on both sides, especially for semiconductors, advanced computing and dual-use technology.</>,
          ]}
        />
        <P>
          Rules change regularly, so confirm the current requirements for your exact product code and activity with qualified local counsel before you commit to a launch date.
        </P>

        <H2 id="ip">Protecting your IP and brand</H2>
        <P>
          China is a <strong className="text-text">first-to-file</strong> jurisdiction: trademark rights generally go to whoever registers first, not whoever used the mark first. Squatters actively register foreign brands, then sell them back or block imports.
        </P>
        <UL
          items={[
            "File trademarks with the China National Intellectual Property Administration (CNIPA) before marketing, trade fairs or partner discussions.",
            "Register a Chinese-language brand name as well as your Latin-character mark. If you do not choose one, the market or a squatter will.",
            "Cover the right classes and subclasses. China's subclass system means a broad international filing may still leave gaps.",
            "Protect technology with Chinese patents and use NNN agreements (non-disclosure, non-use, non-circumvention) under Chinese law with manufacturers and partners.",
            "Record your trademarks with China Customs so it can stop counterfeit exports and imports.",
          ]}
        />

        <H2 id="data">Data, cybersecurity and your website</H2>
        <P>
          Three laws form the core of China&apos;s data regime: the Cybersecurity Law (2017), the Data Security Law (2021) and the Personal Information Protection Law (PIPL, 2021). If you collect personal information about people in China, you need a lawful basis such as consent, clear notices, and a compliant mechanism before transferring that data abroad. The cross-border transfer rules were eased in 2024, but they still apply.
        </P>
        <P>
          Websites hosted on servers in mainland China need an ICP filing or licence. Many international sites load slowly or partly fail in China because they depend on services that are blocked there, such as Google Fonts, Maps or reCAPTCHA. If Chinese buyers are a priority, test your site from inside China and consider a China-hosted page or mini-program.
        </P>

        <H2 id="tax">Tax, invoicing and moving money</H2>
        <UL
          items={[
            <><strong className="text-text">Corporate income tax</strong> is generally 25%, with reduced rates for qualifying small low-profit enterprises and high-tech enterprises.</>,
            <><strong className="text-text">VAT</strong> applies to most sales at rates of 13%, 9% or 6% depending on the goods or service. Imports also carry import VAT and customs duties.</>,
            <><strong className="text-text">Fapiao</strong>, the official tax invoice, is how Chinese customers claim costs and VAT. A business that cannot issue fapiao will find many customers cannot buy from it.</>,
            <><strong className="text-text">Currency controls</strong> apply to the RMB. Profits can be repatriated as dividends after annual audit, tax payment and statutory reserves, so plan cash flow and transfer pricing early.</>,
          ]}
        />
        <P>Work with a local accounting firm from day one if you set up an entity: bookkeeping, tax filings and annual reporting are mandatory and penalties for errors are real.</P>

        <H2 id="partners">Finding and managing partners</H2>
        <P>
          For most foreign companies a distributor, agent or channel partner is the fastest way into China. The partner is also the biggest single risk. In our experience, failed China entries more often trace back to the wrong partner than to the wrong product.
        </P>
        <H3>How to vet a Chinese partner</H3>
        <UL
          items={[
            "Check the business licence and registration record on the National Enterprise Credit Information Publicity System, including registered capital, shareholders, scope and litigation.",
            "Ask for evidence of the customers and regions they actually cover, and speak to their other foreign principals.",
            "Visit their premises and meet the sales team who will carry your product, not only the owner.",
            "Watch for conflicts: do they sell a competing domestic product with a better margin?",
          ]}
        />
        <H3>Contracts that work in China</H3>
        <UL
          items={[
            "Use a bilingual contract and assume the Chinese version governs locally.",
            "Tie exclusivity to territory, channel and minimum performance, with a clean exit if targets are missed.",
            "Define who owns customer data, registrations and trademarks. Product registrations held in a distributor's name can lock you in.",
            "Choose enforceable dispute resolution. Arbitration (for example CIETAC, or a recognised international centre) is common.",
            "Use secure payment terms, such as prepayment or letters of credit, until trust is established.",
          ]}
        />
        <P>
          Our <Link href="/china" className="text-primary font-medium hover:underline">distributor and channel strategy</Link> service identifies, vets and structures these partnerships, drawing on 27 years of relationships in Beijing.
        </P>

        <H2 id="channels">Sales channels and the digital ecosystem</H2>
        <P>China&apos;s commercial internet is its own ecosystem. Western platforms play little role, and buyers research suppliers on Chinese platforms.</P>
        <H3>B2B and industrial sales</H3>
        <UL
          items={[
            "Direct business development with target accounts, often supported by local technical sales and application engineers.",
            "Trade shows remain important, including the China International Import Expo (CIIE), the Canton Fair and sector shows in Shanghai, Beijing and Shenzhen.",
            "Industry associations, design institutes and system integrators often influence specifications and supplier lists.",
            "Public and SOE tenders, which usually require local presence, Chinese documentation and established references.",
          ]}
        />
        <H3>Consumer and digital channels</H3>
        <UL
          items={[
            <><strong className="text-text">WeChat</strong> for messaging, official accounts, mini-programs and payments. It is also the default business communication tool.</>,
            <><strong className="text-text">Tmall and JD.com</strong> for trusted e-commerce, including their cross-border stores.</>,
            <><strong className="text-text">Douyin</strong> for short video and livestream commerce, and <strong className="text-text">Xiaohongshu (RED)</strong> for product discovery and reviews.</>,
            <><strong className="text-text">Baidu</strong> for search, plus KOL (influencer) partnerships across these platforms.</>,
          ]}
        />

        <H2 id="culture">Business culture and negotiation</H2>
        <UL
          items={[
            <><strong className="text-text">Relationships (guanxi) come first.</strong> Trust is built through repeated contact, introductions and delivering on small commitments before large ones.</>,
            <><strong className="text-text">Hierarchy matters.</strong> Send people with real authority to key meetings, and expect final decisions to be made by senior leaders, sometimes outside the meeting.</>,
            <><strong className="text-text">Face (mianzi).</strong> Avoid public criticism or putting counterparts in a position where they must refuse openly. A vague answer may mean no.</>,
            <><strong className="text-text">Speed and patience.</strong> Chinese companies can move very fast once they decide, but getting to a decision takes time. Plan for several visits.</>,
            <><strong className="text-text">WeChat, not email.</strong> Most day-to-day business happens on WeChat. Be reachable there.</>,
            <><strong className="text-text">Contracts as a framework.</strong> Agreements are often seen as the start of a relationship and may be revisited. Clear terms protect both sides.</>,
          ]}
        />

        <H2 id="mistakes">Common mistakes when entering China</H2>
        <UL
          items={[
            "Marketing before registering trademarks in China.",
            "Granting national exclusivity to the first distributor who shows interest.",
            "Underestimating product registration timelines and costs.",
            "Copying the home-market price and positioning without testing local competitors.",
            "Managing China from headquarters with occasional visits and no local presence.",
            "Treating China as a single market instead of regions and city tiers with very different buyers.",
            "Expecting quick returns and withdrawing before the relationships begin to pay off.",
          ]}
        />

        <H2 id="roadmap">A step-by-step roadmap for doing business in China</H2>
        <ol className="list-decimal pl-6 space-y-3 text-text-light leading-relaxed text-lg mb-4 marker:text-primary marker:font-semibold">
          <li><strong className="text-text">Assess the opportunity.</strong> Size the segment, map competitors, interview potential customers and test price points.</li>
          <li><strong className="text-text">Check market access.</strong> Confirm Negative List status, product certification or registration, labelling and export controls.</li>
          <li><strong className="text-text">Protect your IP.</strong> File trademarks (including a Chinese name) and key patents.</li>
          <li><strong className="text-text">Choose the entry model.</strong> Distributor, cross-border e-commerce, licensing, RO, WFOE or JV.</li>
          <li><strong className="text-text">Find and vet partners.</strong> Shortlist, verify, visit and negotiate performance-based agreements.</li>
          <li><strong className="text-text">Localise.</strong> Chinese-language materials, product adaptation, pricing, WeChat presence and a China-accessible website.</li>
          <li><strong className="text-text">Launch and win references.</strong> Focus on a few regions or key accounts and prove the model.</li>
          <li><strong className="text-text">Scale.</strong> Add channels, build a local team or entity, and review the structure as volume grows.</li>
        </ol>

        {/* Mid-article CTA */}
        <div className="my-16 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-accent/30 p-8">
          <p className="font-heading text-2xl font-bold text-primary mb-3">
            Planning your China entry?
          </p>
          <p className="text-text-light text-lg mb-6">
            Central Orbit has worked in China since 1998. From our Beijing office we help established international companies assess the market, find and structure partners, and build customers and revenue.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-md font-medium hover:shadow-lg transition-all"
            >
              Talk to us about China <ArrowRight size={18} />
            </Link>
            <Link
              href="/china"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-md font-medium hover:bg-primary/5 transition-all"
            >
              Our China services
            </Link>
          </div>
        </div>

        <H2 id="faq">Frequently asked questions about doing business in China</H2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-accent/30 rounded-lg p-6 hover:border-primary transition-colors"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium text-primary">
                <h3 className="text-lg">{faq.question}</h3>
                <ChevronDown size={20} className="shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-text-light leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-16 text-sm text-text-light border-t border-border pt-6">
          This guide is general information based on our commercial experience, not legal or tax advice. Chinese regulations change frequently; confirm current requirements for your situation with qualified advisers. Also exploring other regions? Read about{" "}
          <Link href="/latam" className="text-primary hover:underline">doing business in Latin America</Link>.
        </p>
      </article>
    </>
  );
}
