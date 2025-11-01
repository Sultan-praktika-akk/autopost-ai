import Parser from "rss-parser";
const parser = new Parser();

export async function fetchLatestRSS(url, count = 3) {
  try {
    const feed = await parser.parseURL(url);
    return feed.items.slice(0, count).map((item) => ({
      title: item.title,
      link: item.link,
      content: item.contentSnippet || item.content || "",
    }));
  } catch (err) {
    console.error("RSS error:", err.message);
    return [];
  }
}
