import { CaseStudy } from "@/types/case-study";

export const seoEngineCaseStudy: CaseStudy = {
  slug: "seo-engine",
  title: "SEO & GEO Recommendation AI Engine",
  subtitle:
    "Dual-Pipeline On-Page SEO Auditor, DataForSEO Telemetry Enricher & ChatGPT LLM Visibility Engine",
  tagline:
    "Production n8n orchestration and Supabase analytics backend unifying live DataForSEO SERP/keyword telemetry, exponential CTR decay modeling, multi-stage GPT-5 auditing, and ChatGPT Share-of-Voice (GEO) benchmarking.",
  category: "ai",
  categoryLabel: "AI / SEO & GEO Automation",
  role: "AI Automation & Backend Architect",
  timeline: "Production Active (2025)",
  teamSize: "Solo Automation & Backend Lead",
  status: "PRODUCTION_ACTIVE",
  isPrivate: true,
  liveUrl: undefined,
  githubUrl: "https://github.com/ChiragJain7300",
  techStack: [
    "n8n Orchestration",
    "JavaScript (Node Code Nodes)",
    "OpenAI (GPT-5 / GPT-5-Mini)",
    "DataForSEO Labs API v3",
    "DataForSEO AI Optimization API",
    "Supabase (PostgreSQL)",
    "REST Webhooks",
    "Regex HTML Sanitizer",
  ],
  tags: [
    "n8n Pipelines",
    "SEO & GEO",
    "GPT-5 Structured JSON",
    "DataForSEO v3",
    "Supabase Versioning",
    "CTR Decay Model",
    "LLM Share of Voice",
    "Competitor Benchmarking",
  ],

  impactMetrics: [
    {
      value: "7",
      label: "Live DataForSEO Endpoints",
      detail:
        "Unified 4 DataForSEO Labs keyword endpoints with 3 AI Optimization LLM-mention endpoints to bridge Google SERP rankings and ChatGPT citation telemetry.",
      defenseInInterview:
        "Most SEO tools only look at Google SERPs. I wired ranked_keywords, keywords_for_site, related_keywords, and keyword_suggestions alongside DataForSEO's ai_optimization/llm_mentions endpoints (search, aggregated_metrics, and cross_aggregated_metrics) so every audit tracks both organic search rank and LLM Share of Voice.",
    },
    {
      value: "8",
      label: "Versioned Supabase Tables",
      detail:
        "Normalized audit persistence across master_url, keyword_information, main_seo_recommendations, detailed_recommendations, and 4 GEO competitor tables.",
      defenseInInterview:
        "Every repeat audit for an existing URL increments current_version in master_url instead of overwriting historical snapshots. That lets the frontend dashboard diff keyword positions, CTR estimates, and AI visibility scores across audit versions.",
    },
    {
      value: "5",
      label: "Staged LLM Synthesis Nodes",
      detail:
        "Decomposed analysis across GPT-5 and GPT-5-Mini (keyword extraction, page summarization, topic clustering, 5-axis scoring, and prioritized fixes).",
      defenseInInterview:
        "Putting HTML cleanup, keyword gap analysis, and UI recommendations into one giant prompt caused schema drift and noisy suggestions. Splitting into dedicated jsonOutput: true stages—where SEO Quality Estimation receives both cleaned text and DataForSEO metrics—keeps outputs deterministic and strictly typed to the DB schema.",
    },
    {
      value: "2",
      label: "Webhook Execution Engines",
      detail:
        "Decoupled on-page SEO auditing (Webhook) from multi-competitor ChatGPT GEO benchmarking (Webhook-GEO-analysis) with strict input guardrails.",
    },
  ],

  executiveSummary: {
    overview:
      "SEO & GEO Recommendation AI Engine is an end-to-end search and AI-visibility intelligence pipeline built on n8n, Supabase, DataForSEO v3, and OpenAI (GPT-5 / GPT-5-Mini). Given any webpage URL or domain + competitor set, it crawls and strips raw HTML, computes custom CTR/traffic projections, scores on-page alignment across 5 SEO dimensions, and benchmarks brand citations inside ChatGPT answers.",
    targetUsers:
      "Growth marketing teams, technical SEO strategists, and SaaS founders monitoring both Google organic visibility and Generative Engine Optimization (GEO).",
    businessContext:
      "Manual SEO audits required exporting CSVs from multiple keyword tools, guessing traffic impact, and pasting raw pages into chatbots with no historical versioning or visibility into whether ChatGPT cited competitors instead of the brand.",
    coreProblem:
      "Raw webpage HTML overwhelms LLM context windows with script/style noise, DataForSEO returns deeply nested task arrays requiring normalization, and repeat runs overwrite prior keyword rankings unless explicitly versioned.",
    solutionStatement:
      "Architected a dual-webhook n8n workflow featuring regex HTML cleaning, versioned Supabase persistence, an exponential CTR decay traffic estimator, DataForSEO LLM Share-of-Voice aggregation, and strict-JSON GPT-5 synthesis.",
  },

  capabilities: [
    {
      category: "On-Page HTML Ingestion & Semantic Extraction",
      items: [
        "Browser-mimicking HTTP crawl with 150s timeout and continueErrorOutput fault isolation",
        "Regex stripping of <script>, <style>, and markup tags to maximize LLM signal-to-noise ratio",
        "GPT-5 keyword extractor outputting top 10 primary keywords, density %, intent, and TF-IDF relevance",
        "Parallel GPT-5-Mini page summarization (<200 words) and top-5 topic theme extraction",
      ],
    },
    {
      category: "DataForSEO Labs & Custom Traffic Modeling",
      items: [
        "Root-domain normalization stripping protocols, www., paths, and query fragments",
        "Ranked keywords + keywords_for_site ingestion filtered by search_volume > 50 and active SERP count",
        "Empirical top-10 CTR curve combined with exponential decay (0.01 * 0.9^(rank - 10)) for ranks > 10",
        "Derived keyword_strength, visibility_score, ETV, and estimated_traffic_value persisted per version",
      ],
    },
    {
      category: "GEO / ChatGPT AI Visibility Benchmarking",
      items: [
        "LLM mention search tracking real ChatGPT questions, answer length, and cited source domains",
        "Cross-domain Share of Voice (SOV) ranking comparing primary domain vs. competitor URLs",
        "Composite AI Visibility Score formula: (mentions * ai_search_volume) / impressions",
        "Set-difference deduplication against geo_competitors before inserting new competitor URLs",
      ],
    },
    {
      category: "Hybrid Scoring & Actionable Recommendations",
      items: [
        "5-axis scoring (keywords, readability, structure, relevance, meta) combining HTML + DataForSEO stats",
        "Structured recommendations split by category (Technical | Content | Off_page) and priority",
        "Parent-child persistence in main_seo_recommendations and detailed_recommendations",
        "Conditional branching (If / If1 / If2 / If8) handling new vs. existing URLs and empty API payloads",
      ],
    },
  ],

  architecture: {
    summary:
      "Two webhook-triggered n8n pipelines share Supabase as the versioned state layer: the SEO pipeline fuses live HTML parsing with 4 DataForSEO Labs endpoints and 4 OpenAI synthesis stages, while the GEO pipeline queries DataForSEO's ChatGPT LLM Mentions endpoints to rank brand vs. competitor Share of Voice.",
    components: [
      {
        name: "SEO Audit Webhook & Crawler",
        type: "Ingestion & Normalization",
        role: "Accepts target page URL via POST webhook, fetches raw HTML with desktop Chrome headers, strips scripts/styles, and extracts the clean root domain.",
        tech: "n8n Webhook, HTTP Request v4.2, JS Code Nodes",
        inputs: "POST { url, location }",
        outputs: "Clean plain text, normalized root domain, master_url_id",
        failureMode:
          "onError: continueErrorOutput traps unreachable URLs without crashing downstream Supabase version tracking.",
      },
      {
        name: "DataForSEO Labs Enricher",
        type: "SERP & Keyword Telemetry",
        role: "Fetches ranked keywords, site keywords, related keywords, and top-5 seed suggestions, then computes CTR decay and keyword strength in JS.",
        tech: "DataForSEO Labs API v3, Custom JS Transforms",
        inputs: "Normalized domain, location_name, seed keywords",
        outputs: "Flattened versioned rows for keyword_information",
        failureMode:
          "If8 checks Array.isArray(items) && items.length > 0 before running suggestions or DB writes on low-volume domains.",
      },
      {
        name: "GPT-5 Audit & Suggestion Chain",
        type: "LLM Synthesis Pipeline",
        role: "Runs strict-JSON OpenAI stages for keyword gaps, 200-word summary, 5-axis scoring, and concrete title/heading/schema recommendations.",
        tech: "OpenAI GPT-5 & GPT-5-Mini (jsonOutput: true)",
        inputs: "Cleaned page text + merged top/related/suggested DataForSEO stats",
        outputs: "main_seo_recommendations + child detailed_recommendations",
        failureMode:
          "Strict JSON schemas isolate scoring from recommendation generation so malformed responses cannot corrupt partial tables.",
      },
      {
        name: "GEO ChatGPT Visibility Engine",
        type: "AI Mention & SOV Analytics",
        role: "Validates >2 competitor URLs, queries ChatGPT mention search & cross-aggregated metrics, and ranks industry Share of Voice and AI Visibility.",
        tech: "DataForSEO AI Optimization v3, Supabase",
        inputs: "POST { domain, competitor_urls[], location }",
        outputs: "geo_competitor_data, geo_queries, geo_competitors",
        failureMode:
          "Input gate (If) rejects payloads with <3 valid competitors; set-difference filter avoids duplicate competitor inserts.",
      },
    ],
    dataFlowSteps: [
      {
        step: 1,
        from: "Dashboard Client",
        to: "SEO Webhook + HTTP Crawler",
        action:
          "Triggers URL audit, fetches HTML with Chrome headers, strips script/style tags, and resolves or creates versioned master_url record.",
        protocolOrPayload: "POST /webhook · HTML GET (150s timeout)",
      },
      {
        step: 2,
        from: "Domain Normalizer",
        to: "DataForSEO Labs (4 Endpoints)",
        action:
          "Fetches ranked_keywords, keywords_for_site, related_keywords, and capped top-5 keyword_suggestions in parallel branches.",
        protocolOrPayload: "HTTPS POST /v3/dataforseo_labs/google/*",
      },
      {
        step: 3,
        from: "JS Metric Engine",
        to: "Supabase (keyword_information)",
        action:
          "Computes top-10 + exponential decay CTR, estimated traffic, ETV, visibility score, and keyword strength per incremented version.",
        protocolOrPayload: "Versioned SQL Insert (master_url_id, version)",
      },
      {
        step: 4,
        from: "GPT-5-Mini Auditor",
        to: "SEO Suggestions + Supabase",
        action:
          "Merges cleaned page content with DataForSEO stats to score 5 SEO axes (1-100) and persist prioritized recommendations.",
        protocolOrPayload: "OpenAI jsonOutput: true → detailed_recommendations",
      },
      {
        step: 5,
        from: "GEO Webhook",
        to: "DataForSEO LLM Mentions",
        action:
          "Validates domain + >2 competitor URLs and queries ChatGPT mentions search, aggregated metrics, and cross-aggregated competitor targets.",
        protocolOrPayload: "HTTPS POST /v3/ai_optimization/llm_mentions/*",
      },
      {
        step: 6,
        from: "GEO SOV Aggregator",
        to: "Supabase (geo_competitor_data & geo_queries)",
        action:
          "Calculates Share of Voice, Industry Ranking, AI Visibility Score, and cited source domain counts per ChatGPT question.",
        protocolOrPayload: "JSONB Rankings + Relational Query Rows",
      },
    ],
  },

  database: {
    engine: "Supabase (PostgreSQL)",
    designPhilosophy:
      "Two relational hubs anchor the schema: master_url versions every on-page SEO audit and keyword snapshot over time, while geo_master / project_id links competitor Share-of-Voice rankings and individual ChatGPT query citations.",
    tables: [
      {
        name: "master_url",
        type: "table",
        description:
          "Canonical URL registry tracking repeat audit runs via an incrementing current_version counter.",
        columns: [
          { name: "id", type: "uuid / bigint", key: "PK", description: "Primary URL record identifier" },
          { name: "page_url", type: "text", key: "INDEX", description: "Submitted webpage URL" },
          { name: "current_version", type: "integer", description: "Latest completed audit version" },
        ],
        relationships: [
          "1:N keyword_information (master_url_id)",
          "1:N main_seo_recommendations (master_url_id)",
          "1:N detailed_recommendations (master_url_id)",
        ],
      },
      {
        name: "keyword_information",
        type: "table",
        description:
          "Stores per-version DataForSEO metrics, SERP ranks, backlinks, search intent, and computed CTR/traffic projections.",
        columns: [
          { name: "master_url_id", type: "bigint", key: "FK", description: "Links to master_url.id" },
          { name: "keyword_text", type: "text", key: "INDEX", description: "Tracked search query" },
          { name: "version", type: "integer", key: "INDEX", description: "Snapshot version for historical diffs" },
          { name: "search_volume", type: "integer", description: "Monthly search volume" },
          { name: "keyword_difficulty", type: "integer", description: "0-100 KD competition score" },
          { name: "position", type: "integer", description: "Absolute SERP rank" },
          { name: "ctr", type: "numeric", description: "Modeled CTR from exponential decay curve" },
          { name: "estimated_traffic", type: "numeric", description: "search_volume * ctr" },
          { name: "keyword_strength", type: "integer", description: "round(searchVolume / (KD + 1))" },
        ],
        relationships: ["N:1 master_url (master_url_id)"],
      },
      {
        name: "main_seo_recommendations",
        type: "table",
        description:
          "Stores executive summary, working_well highlights, opportunities, keyword suggestions, and priority scores per audit.",
        columns: [
          { name: "id", type: "bigint", key: "PK", description: "Recommendation report ID" },
          { name: "master_url_id", type: "bigint", key: "FK", description: "Links to master_url.id" },
          { name: "process_summary", type: "text", description: "Overall SEO and keyword health summary" },
          { name: "working_well", type: "jsonb", description: "Array of strengths detected on page" },
          { name: "improvement_opportunities", type: "jsonb", description: "High-intent keyword/CTR gaps" },
          { name: "keyword_coverage_score", type: "text", description: "High | Medium | Low" },
          { name: "content_relevance_score", type: "text", description: "High | Medium | Low" },
          { name: "overall_improvement_impact_score", type: "text", description: "High | Medium | Low" },
        ],
        relationships: ["1:N detailed_recommendations (main_recommendation_id)"],
      },
      {
        name: "geo_competitor_data",
        type: "table",
        description:
          "Persists ChatGPT industry rankings, Share-of-Voice tables, and composite AI Visibility scores per GEO project.",
        columns: [
          { name: "project_id", type: "bigint", key: "FK", description: "Links to geo_master project" },
          { name: "industry_ranking_competitors", type: "jsonb", description: "Sorted mention/SOV array" },
          { name: "industry_ranking", type: "jsonb", description: "Source + search result visibility table" },
          { name: "share_of_voice_ranking", type: "jsonb", description: "Normalized SOV % per domain" },
          { name: "ai_visibility_scores", type: "jsonb", description: "(mentions * ai_search_volume) / impressions" },
        ],
        relationships: [
          "N:1 geo_master (project_id)",
          "Paired with geo_queries & geo_competitors (project_id)",
        ],
      },
    ],
  },

  codeWalkthrough: {
    summary:
      "Core JavaScript Code nodes inside the n8n workflow handle CTR decay projection, ChatGPT Share-of-Voice ranking, AI Visibility scoring, and competitor set-difference deduplication.",
    snippets: [
      {
        id: "ctr-decay-model",
        filename: "n8n://flatten-keywords.js",
        language: "javascript",
        description:
          "Empirical top-10 CTR lookup with exponential decay beyond rank 10 and derived keyword strength scoring.",
        highlights: [
          "Maps ranks 1-10 to an empirical 30% → 1% CTR curve",
          "Applies 10% exponential decay per rank beyond position 10 (floored at 0.0001)",
          "Computes estimated_traffic, estimated_traffic_value, and keyword_strength",
        ],
        explanation:
          "DataForSEO provides raw rank and search volume, not projected traffic lift per page. Computing CTR and traffic value inline ensures every keyword stored in Supabase is immediately sortable by ROI on the dashboard.",
        code: `const ctrCurve = {
  1: 0.30, 2: 0.15, 3: 0.10, 4: 0.07, 5: 0.05,
  6: 0.04, 7: 0.03, 8: 0.02, 9: 0.015, 10: 0.01,
};

function estimateCTR(rank) {
  if (!rank) return 0;
  if (rank <= 10) return ctrCurve[rank] || 0.005;

  const base = 0.01;
  const decay = 0.90;
  return Math.max(base * Math.pow(decay, rank - 10), 0.0001);
}

const ctr = estimateCTR(rank);
const estimatedTraffic = searchVolume * ctr;
const estimatedTrafficValue = estimatedTraffic * (info.cpc ?? 0);
const keywordStrength = searchVolume && kd
  ? Math.round(searchVolume / (kd + 1))
  : null;`,
      },
      {
        id: "geo-sov-ranking",
        filename: "n8n://geo-share-of-voice.js",
        language: "javascript",
        description:
          "Computes brand vs. competitor ChatGPT Share of Voice (SOV) across both cited sources and search results.",
        highlights: [
          "Extracts tracked domains dynamically from the DataForSEO request targets",
          "Sums mentions_sources + mentions_results into total visibility per brand",
          "Normalizes Share of Voice and produces sorted Industry & SOV ranking tables",
        ],
        explanation:
          "ChatGPT LLM mentions split between source citations and search-result references. Merging both signals before normalizing Share of Voice prevents undercounting competitors favored in one surface.",
        code: `const tracked = (task.data?.targets || [])
  .flatMap((t) => t.target?.map((x) => x.domain) || [])
  .filter(Boolean);

let list = tracked.map((domain) => {
  const s = sources.find((d) => d.key.toLowerCase().includes(domain)) || { mentions: 0 };
  const r = results.find((d) => d.key.toLowerCase().includes(domain)) || { mentions: 0 };
  const visibility = (s.mentions || 0) + (r.mentions || 0);

  return {
    brand_name: domain,
    mentions_sources: s.mentions || 0,
    mentions_results: r.mentions || 0,
    visibility,
  };
});

const totalVisibility = list.reduce((acc, d) => acc + d.visibility, 0);
list = list.map((item) => ({
  ...item,
  share_of_voice: totalVisibility > 0 ? item.visibility / totalVisibility : 0,
}));`,
      },
      {
        id: "geo-visibility-score",
        filename: "n8n://geo-ai-visibility-score.js",
        language: "javascript",
        description:
          "Accumulates domain mentions, AI search volume, and impressions into a weighted AI Visibility Score.",
        highlights: [
          "Merges sources_domain and search_results_domain metrics by brand domain",
          "Weights mentions by ai_search_volume relative to total impressions",
          "Guards against divide-by-zero when impressions === 0",
        ],
        explanation:
          "Raw mention count over-indexes low-volume prompts. Weighting mentions by ai_search_volume / impressions highlights brands winning high-demand ChatGPT queries.",
        code: `const score =
  impressions > 0
    ? (mentions * ai_search_volume) / impressions
    : 0;`,
      },
    ],
  },

  apiArchitecture: {
    summary:
      "Webhook-triggered REST entrypoints orchestrate downstream DataForSEO v3 Labs, DataForSEO AI Optimization (ChatGPT), and OpenAI JSON endpoints.",
    endpoints: [
      {
        method: "POST",
        path: "/webhook/seo-audit",
        description:
          "Triggers full on-page crawl, versioned DataForSEO keyword enrichment, and GPT-5 SEO recommendation synthesis.",
        authRequired: true,
        requestBody: '{ "url": "https://example.com/pricing", "location": "United States" }',
        responseSample:
          '{ "master_url_id": 42, "version": 2, "overall_score": 78, "recommendations_count": 9 }',
        statusCode: 200,
      },
      {
        method: "POST",
        path: "/webhook/geo-analysis",
        description:
          "Benchmarks primary domain against >2 competitor URLs across ChatGPT LLM mentions, Share of Voice, and cited sources.",
        authRequired: true,
        requestBody:
          '{ "domain": "example.com", "competitor_urls": ["comp1.com", "comp2.com", "comp3.com"], "location": "United States" }',
        responseSample:
          '{ "project_id": 14, "tracked_competitors": 4, "queries_logged": 10 }',
        statusCode: 200,
      },
      {
        method: "POST",
        path: "https://api.dataforseo.com/v3/dataforseo_labs/google/ranked_keywords/live",
        description:
          "Retrieves top 10 organic ranked keywords ordered by search volume for CTR and traffic modeling.",
        authRequired: true,
        requestBody:
          '[{ "target": "example.com", "language_name": "English", "location_name": "United States", "limit": 10 }]',
        responseSample:
          '{ "tasks": [{ "result": [{ "items": ["keyword_data", "ranked_serp_element"] }] }] }',
        statusCode: 200,
      },
      {
        method: "POST",
        path: "https://api.dataforseo.com/v3/ai_optimization/llm_mentions/cross_aggregated_metrics/live",
        description:
          "Compares ChatGPT citation mentions, AI search volume, and impressions across the brand and competitor targets.",
        authRequired: true,
        requestBody:
          '[{ "language_code": "en", "location_code": 2840, "platform": "chat_gpt", "targets": [] }]',
        responseSample:
          '{ "tasks": [{ "result": [{ "total": { "sources_domain": [], "search_results_domain": [] } }] }] }',
        statusCode: 200,
      },
    ],
  },

  decisions: [
    {
      id: "ADR-01",
      title: "Multi-Stage Prompt Chaining vs. Single Monolithic Audit Prompt",
      status: "ACCEPTED",
      problem:
        "Sending raw scraped HTML plus 30+ DataForSEO keyword objects into a single LLM call caused context bloat, hallucinated metrics, and inconsistent JSON keys.",
      chosenApproach:
        "Split OpenAI processing into focused jsonOutput: true stages (Keyword Analysis, Page Summary, Topic Extraction, Hybrid 5-Axis Audit, and Actionable Recommendations).",
      alternativesConsidered: [
        "Single monolithic GPT prompt generating summary, scores, and recommendations at once",
      ],
      rationale:
        "Each stage receives only the minimum signal it needs (e.g., cleaned text + flattened keyword stats), keeping scores grounded in DataForSEO metrics and guaranteeing DB-ready JSON.",
      tradeoffsAndLimitations:
        "Adds sequential LLM latency (~8-15s total), mitigated by running summarization and topic extraction in parallel before final synthesis.",
    },
    {
      id: "ADR-02",
      title: "Versioned Snapshot Rows vs. In-Place Keyword Upserts",
      status: "ACCEPTED",
      problem:
        "Re-running an audit on the same URL via upsert would destroy prior SERP positions, CTR projections, and score history.",
      chosenApproach:
        "Maintain current_version on master_url and increment version on every re-audit inside keyword_information and master_url.",
      alternativesConsidered: [
        "Overwrite existing keyword rows in place per URL",
      ],
      rationale:
        "Preserves longitudinal before/after proof on the dashboard without building a separate time-series warehouse.",
      tradeoffsAndLimitations:
        "Row count grows linearly with repeat audits; mitigated by indexing (master_url_id, version).",
    },
    {
      id: "ADR-03",
      title: "Competitor Set-Difference Filtering vs. Blind Insert",
      status: "ACCEPTED",
      problem:
        "Submitting overlapping competitor lists across GEO runs caused duplicate competitor rows and skewed aggregation arrays.",
      chosenApproach:
        "Query existing geo_competitors rows and compute a Set difference in JS to insert only unseen competitor domains.",
      alternativesConsidered: [
        "Delete-and-reinsert all competitors on every GEO webhook call",
      ],
      rationale:
        "Preserves existing foreign-key references while keeping the competitor registry idempotent.",
      tradeoffsAndLimitations:
        "Requires an extra Supabase read before insert, negligible at <20 competitors per project.",
    },
  ],

  resilienceAndRecovery: {
    summary:
      "Defensive error branches, empty-result guards, and strict webhook payload validation isolate external API failures so partial telemetry never breaks persistence.",
    mechanisms: [
      {
        name: "Crawler Fault Isolation",
        problem:
          "Target websites frequently block bots, return 403/5xx responses, or stall past standard 10s HTTP timeouts.",
        implementation:
          "Configured HTTP Request5 with desktop Chrome User-Agent headers, a 150s timeout, and onError: continueErrorOutput.",
        recoveryScenario:
          "Failed page fetches route cleanly to webhook error responses without corrupting master_url version counters.",
      },
      {
        name: "Empty-Dataset API Guards (If8 / If1)",
        problem:
          "New or niche domains return empty DataForSEO tasks[0].result[0].items arrays, causing downstream map/loop crashes.",
        implementation:
          "Added strict boolean guards checking Array.isArray(items) && items.length > 0 and Object.keys($json).length === 0 before suggestion fan-out.",
        recoveryScenario:
          "Workflow skips empty suggestion branches gracefully while still persisting available page-level SEO insights.",
      },
      {
        name: "GEO Competitor Threshold Gate",
        problem:
          "Running Share-of-Voice comparisons with 0 or 1 competitor produces meaningless 100% SOV outputs.",
        implementation:
          "Webhook-GEO-analysis enforces typeof domain === 'string' and >2 non-empty competitor_urls via the If validation node.",
        recoveryScenario:
          "Invalid payloads exit immediately through Respond to Webhook error branches before spending DataForSEO AI Optimization credits.",
      },
    ],
  },

  security: {
    measures: [
      {
        title: "HTML Script & Style Stripping",
        description:
          "Clean HTML removes all <script> and <style> blocks before any text enters LLM prompts, reducing prompt-injection surface and token waste.",
        implemented: true,
      },
      {
        title: "Strict JSON Output Enforcement",
        description:
          "All OpenAI evaluation and recommendation nodes enforce jsonOutput: true with explicit schema contracts matching Supabase column types.",
        implemented: true,
      },
      {
        title: "Payload Validation Before Paid API Fan-Out",
        description:
          "Webhook input gates validate non-empty URLs, domains, and minimum competitor thresholds prior to invoking DataForSEO or GPT-5.",
        implemented: true,
      },
      {
        title: "Credential Isolation via n8n Vault",
        description:
          "OpenAI and Supabase credentials are stored in encrypted n8n credential bindings rather than inline workflow JavaScript.",
        implemented: true,
      },
    ],
  },

  challenges: [
    {
      title: "Raw Webpage HTML Blowing Up LLM Token Budgets",
      difficulty: "High",
      problem:
        "Modern marketing pages carry hundreds of kilobytes of inline hydration scripts, SVG paths, and CSS blocks that drowned out actual copy.",
      investigation:
        "Inspected raw HTTP Request5 payloads and found >70% of bytes came from <script> and <style> tags rather than readable semantic headings and body text.",
      solution:
        "Built Clean HTML regex pre-processors stripping <script>, <style>, and residual HTML tags and collapsing whitespace before GPT-5 analysis.",
      outcome:
        "Cut prompt noise sharply and improved keyword density, topic clustering, and on-page issue accuracy across audits.",
      lessonsLearned:
        "Always sanitize and compress scraped DOM into plain semantic text before feeding multi-stage LLM chains.",
    },
    {
      title: "Unbounded DataForSEO Fan-Out Latency & API Spend",
      difficulty: "Medium-High",
      problem:
        "Triggering keyword_suggestions/live for every returned site keyword created N+1 HTTP bursts and spiked per-audit latency.",
      investigation:
        "Audited the parallel DataForSEO Labs branches and saw lower-volume tail keywords added minimal value to content recommendations.",
      solution:
        "Inserted Limit1 (maxItems: 5) ahead of keyword_suggestions/live and merged deduped keyword sets via Set operations in Code in JavaScript19.",
      outcome:
        "Bounded external suggestion calls to at most 5 seed queries per run while keeping high-intent keyword coverage intact.",
      lessonsLearned:
        "Rate-bound and deduplicate enrichment fan-outs at the orchestration boundary before querying downstream APIs.",
    },
    {
      title: "Reconciling Dual ChatGPT Citation Surfaces in GEO",
      difficulty: "High",
      problem:
        "DataForSEO's LLM Mentions responses split domain appearances between sources_domain and search_results_domain, distorting standalone brand rankings.",
      investigation:
        "Compared raw API payloads in Code in JavaScript20 and Code in JavaScript21 and observed brands frequently ranked differently across cited sources vs. search results.",
      solution:
        "Merged both domain maps per tracked competitor before computing total visibility, Share of Voice, and weighted AI Visibility Score.",
      outcome:
        "Delivered accurate, unified industry rankings and SOV percentages persisted directly into geo_competitor_data.",
      lessonsLearned:
        "Normalize multi-surface telemetry before computing ranking ratios so no single channel skews competitive benchmarks.",
    },
  ],

  interviewTalkingPoints: [
    {
      topic: "Why combine SEO (DataForSEO Labs) with GEO (LLM Mentions)?",
      claim:
        "Traffic discovery is splitting between classic Google SERPs and ChatGPT answer citations.",
      defense:
        "By querying both ranked_keywords/live and ai_optimization/llm_mentions in the same orchestration architecture, teams see both where they rank on Google and what Share of Voice they hold when users ask ChatGPT.",
    },
    {
      topic: "How do you prevent LLM hallucinations in SEO scoring?",
      claim:
        "Scores are anchored on live DataForSEO metrics rather than LLM guesswork alone.",
      defense:
        "The scoring node receives cleaned page text alongside flattened search_volume, CPC, competition, and rank metrics from DataForSEO, and enforces a strict 5-axis JSON schema.",
    },
    {
      topic: "How does your CTR model estimate traffic below position 10?",
      claim:
        "Uses an empirical top-10 curve paired with a 10% exponential decay beyond rank 10.",
      defense:
        "Positions 1-10 map to 30% down to 1%; ranks >10 decay via 0.01 * 0.9^(rank - 10) floored at 0.0001 so page-2 opportunities still quantify realistic traffic upside.",
    },
  ],

  futureImprovements: [
    "Expand GEO tracking beyond ChatGPT to Perplexity, Claude, and Google AI Overviews endpoints",
    "Add automated GPT sentiment classification inside the geo_queries sentiment pipeline",
    "Replace regex HTML stripping with Readability/Cheerio DOM parsing to preserve H1/H2/schema hierarchy",
    "Add webhook HMAC signature verification and per-tenant rate limiting in front of n8n triggers",
  ],
};
