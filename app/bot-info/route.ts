// Bot information endpoint for crawlers: https://your-domain.tld/bot-info
// Configure via environment variables. Any missing values use sensible placeholders.
// Supported env vars:
// - BOT_NAME
// - BOT_USER_AGENT
// - BOT_WEBSITE
// - BOT_CONTACT
// - BOT_DESCRIPTION
// - BOT_CRAWL_DELAY
// - BOT_POLICY_URL
// - BOT_VERIFICATION

export const dynamic = "force-static";

export function GET() {
  const botName = process.env.BOT_NAME ?? "SeekrBot";
  const userAgent =
    process.env.BOT_USER_AGENT ??
    "SeekrBot/1.0 (+https://seekr.tech/bot-info)";
  const website = process.env.BOT_WEBSITE ?? "https://seekr.tech";
  const contact = process.env.BOT_CONTACT ?? "crawler@seekr.tech";
  const description =
    process.env.BOT_DESCRIPTION ??
    "SeekrBot is a web crawler used to discover and index public web pages for the Seekr search engine.";
  const crawlDelay = process.env.BOT_CRAWL_DELAY ?? "5";
  const policyUrl =
    process.env.BOT_POLICY_URL ?? "https://seekr.tech/crawler-policy";
  const verification =
    process.env.BOT_VERIFICATION ?? "unverified";

  const lines = [
    `Bot-Name: ${botName}`,
    `User-Agent: ${userAgent}`,
    `Website: ${website}`,
    `Contact: ${contact}`,
    `Description: ${description}`,
    `Crawl-Delay: ${crawlDelay}`,
    `Policy: ${policyUrl}`,
    `Verification: ${verification}`,
    "",
    "Accept: text/html,application/xhtml+xml",
    "Accept-Language: en-US,en;q=0.9",
    "Accept-Encoding: gzip, deflate, br",
    "Connection: keep-alive",
    "Cache-Control: no-cache",
  ];

  return new Response(lines.join("\n") + "\n", {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=300",
    },
  });
}
