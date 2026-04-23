const express = require("express");
const app = express();

app.use(express.json());

// ── Auth middleware ──────────────────────────────────────────────────────────
const VALID_USER = "siam@lemonhive.com";
const VALID_PASS = "password"; // change this to your real password

function basicAuth(req, res, next) {
  const authHeader = req.headers["authorization"] || "";
  if (!authHeader.startsWith("Basic ")) {
    return res.status(401).json({ error: "Missing Authorization header" });
  }

  const base64 = authHeader.slice(6);
  const decoded = Buffer.from(base64, "base64").toString("utf-8");
  const [user, pass] = decoded.split(":");

  if (user === VALID_USER && pass === VALID_PASS) {
    return next();
  }
  return res.status(403).json({ error: "Invalid credentials" });
}

// ── Static response payload ──────────────────────────────────────────────────
const STATIC_RESPONSE = {
  version: "0.1.20221214",
  status_code: 20000,
  status_message: "Ok.",
  time: "2.1211 sec.",
  cost: 0.02015,
  tasks_count: 1,
  tasks_error: 0,
  tasks: [
    {
      id: "04301435-1535-0269-0000-f29dcb15157f",
      status_code: 20000,
      status_message: "Ok.",
      time: "2.0475 sec.",
      cost: 0.02015,
      result_count: 1,
      path: ["v3", "backlinks", "backlinks", "live"],
      data: {
        api: "backlinks",
        function: "backlinks",
        target: "forbes.com",
        mode: "as_is",
        filters: ["dofollow", "=", true],
        limit: 5,
      },
      result: [
        {
          target: "forbes.com",
          mode: "as_is",
          custom_mode: null,
          total_count: 42671699,
          items_count: 5,
          items: [
            {
              type: "backlink",
              domain_from: "www.opencart.com",
              url_from: "https://www.opencart.com/",
              url_from_https: true,
              domain_to: "www.forbes.com",
              url_to:
                "http://www.forbes.com/sites/brentgleeson/2014/09/05/3-steps-to-launch-your-first-ecommerce-website/",
              url_to_https: false,
              tld_from: "com",
              is_new: false,
              is_lost: false,
              backlink_spam_score: 0,
              rank: 862,
              page_from_rank: 1000,
              domain_from_rank: 716,
              domain_from_platform_type: ["unknown"],
              domain_from_is_ip: false,
              domain_from_ip: "104.20.14.19",
              domain_from_country: "WW",
              page_from_external_links: 22,
              page_from_internal_links: 17,
              page_from_size: 21655,
              page_from_encoding: "utf-8",
              page_from_language: "en",
              page_from_title: "OpenCart - Open Source Shopping Cart Solution",
              page_from_status_code: 200,
              first_seen: "2019-01-21 18:17:01 +00:00",
              prev_seen: "2023-02-10 16:15:27 +00:00",
              last_seen: "2023-04-11 16:16:52 +00:00",
              item_type: "image",
              attributes: null,
              dofollow: true,
              original: false,
              alt: "Forbes",
              image_url:
                "https://www.opencart.com/application/view/image/home/featured/forbes.png",
              anchor: null,
              text_pre: null,
              text_post: null,
              semantic_location: null,
              links_count: 1,
              group_count: 0,
              is_broken: false,
              url_to_status_code: 301,
              url_to_spam_score: 0,
              url_to_redirect_target:
                "https://www.forbes.com/sites/brentgleeson/2014/09/05/3-steps-to-launch-your-first-ecommerce-website/",
              ranked_keywords_info: {
                page_from_keywords_count_top_3: 26,
                page_from_keywords_count_top_10: 62,
                page_from_keywords_count_top_100: 2034,
              },
              is_indirect_link: true,
              indirect_link_path: [
                {
                  type: "redirect",
                  status_code: 302,
                  url: "https://goo.gl/0fV3mB",
                },
              ],
            },
            {
              type: "backlink",
              domain_from: "www.parsintl.com",
              url_from: "https://www.parsintl.com/publications/forbes/",
              url_from_https: true,
              domain_to: "www.forbes.com",
              url_to: "https://www.forbes.com/",
              url_to_https: true,
              tld_from: "com",
              is_new: false,
              is_lost: false,
              backlink_spam_score: 0,
              rank: 827,
              page_from_rank: 897,
              domain_from_rank: 635,
              domain_from_platform_type: ["cms", "blogs"],
              domain_from_is_ip: false,
              domain_from_ip: "35.232.48.95",
              domain_from_country: null,
              page_from_external_links: 2,
              page_from_internal_links: 23,
              page_from_size: 346761,
              page_from_encoding: "utf-8",
              page_from_language: "en",
              page_from_title: "Forbes - PARS",
              page_from_status_code: 200,
              first_seen: "2022-04-01 00:45:19 +00:00",
              prev_seen: "2022-12-15 15:08:15 +00:00",
              last_seen: "2023-01-23 10:56:18 +00:00",
              item_type: "anchor",
              attributes: null,
              dofollow: true,
              original: false,
              alt: null,
              image_url: null,
              anchor: "forbes.com",
              text_pre: null,
              text_post: null,
              semantic_location: "section",
              links_count: 1,
              group_count: 0,
              is_broken: false,
              url_to_status_code: 200,
              url_to_spam_score: 5,
              url_to_redirect_target: null,
              ranked_keywords_info: {
                page_from_keywords_count_top_3: 28,
                page_from_keywords_count_top_10: 60,
                page_from_keywords_count_top_100: 1979,
              },
              is_indirect_link: false,
              indirect_link_path: null,
            },
            {
              type: "backlink",
              domain_from: "www.google.com",
              url_from: "https://www.google.com/recaptcha/about/",
              url_from_https: true,
              domain_to: "www.forbes.com",
              url_to:
                "https://www.forbes.com/sites/googlecloud/2021/04/01/bot-attacks-are-the-biggest-online-risk-you-havent-addressed/?sh=4cec49d46dda/",
              url_to_https: true,
              tld_from: "com",
              is_new: false,
              is_lost: false,
              backlink_spam_score: 0,
              rank: 765,
              page_from_rank: 948,
              domain_from_rank: 970,
              domain_from_platform_type: ["unknown"],
              domain_from_is_ip: false,
              domain_from_ip: "142.250.185.164",
              domain_from_country: "US",
              page_from_external_links: 19,
              page_from_internal_links: 6,
              page_from_size: 80722,
              page_from_encoding: "utf-8",
              page_from_language: "en",
              page_from_title: "reCAPTCHA",
              page_from_status_code: 200,
              first_seen: "2021-08-06 17:27:22 +00:00",
              prev_seen: "2022-07-03 15:43:19 +00:00",
              last_seen: "2023-02-04 18:12:36 +00:00",
              item_type: "image",
              attributes: null,
              dofollow: true,
              original: false,
              alt: "Forbes: Bot Attacks Are The Biggest Online Risk You Haven't Addressed; See How reCAPTCHA Enterprise Can Help",
              image_url:
                "https://www.google.com/recaptcha/about/images/table-link.svg",
              anchor:
                "Forbes: Bot Attacks Are The Biggest Online Risk You Haven't Addressed; See How reCAPTCHA Enterprise Can Help",
              text_pre: "}",
              text_post: "@media (max-width: 718px) {",
              semantic_location: null,
              links_count: 1,
              group_count: 0,
              is_broken: false,
              url_to_status_code: 200,
              url_to_spam_score: 0,
              url_to_redirect_target: null,
              ranked_keywords_info: {
                page_from_keywords_count_top_3: 0,
                page_from_keywords_count_top_10: 2,
                page_from_keywords_count_top_100: 38,
              },
              is_indirect_link: false,
              indirect_link_path: null,
            },
            {
              type: "backlink",
              domain_from: "www.forbesmedia.com",
              url_from: "http://www.forbesmedia.com/",
              url_from_https: false,
              domain_to: "www.forbes.com",
              url_to: "https://www.forbes.com/forbes-media/",
              url_to_https: true,
              tld_from: "com",
              is_new: false,
              is_lost: false,
              backlink_spam_score: 0,
              rank: 745,
              page_from_rank: 756,
              domain_from_rank: 566,
              domain_from_platform_type: null,
              domain_from_is_ip: false,
              domain_from_ip: "151.101.0.204",
              domain_from_country: null,
              page_from_external_links: 0,
              page_from_internal_links: 0,
              page_from_size: 0,
              page_from_encoding: null,
              page_from_language: null,
              page_from_title: null,
              page_from_status_code: 301,
              first_seen: "2021-12-17 16:30:59 +00:00",
              prev_seen: "2023-01-18 21:43:57 +00:00",
              last_seen: "2023-03-19 21:44:50 +00:00",
              item_type: "redirect",
              attributes: null,
              dofollow: true,
              original: false,
              alt: null,
              image_url: null,
              anchor: null,
              text_pre: null,
              text_post: null,
              semantic_location: null,
              links_count: 1,
              group_count: 0,
              is_broken: false,
              url_to_status_code: 301,
              url_to_spam_score: 0,
              url_to_redirect_target: "https://www.forbes.com/connect/",
              ranked_keywords_info: {
                page_from_keywords_count_top_3: 0,
                page_from_keywords_count_top_10: 0,
                page_from_keywords_count_top_100: 0,
              },
              is_indirect_link: false,
              indirect_link_path: null,
            },
            {
              type: "backlink",
              domain_from: "www.marketwatch.com",
              url_from:
                "https://www.marketwatch.com/story/from-6000-to-67-billion-warren-buffetts-wealth-through-the-ages-2015-08-17",
              url_from_https: true,
              domain_to: "www.forbes.com",
              url_to:
                "http://www.forbes.com/pictures/gfgl45gfgf/warren-buffett/?ss=forbes400",
              url_to_https: false,
              tld_from: "com",
              is_new: false,
              is_lost: false,
              backlink_spam_score: 0,
              rank: 666,
              page_from_rank: 879,
              domain_from_rank: 688,
              domain_from_platform_type: ["news"],
              domain_from_is_ip: false,
              domain_from_ip: "13.32.121.54",
              domain_from_country: "US",
              page_from_external_links: 42,
              page_from_internal_links: 153,
              page_from_size: 430995,
              page_from_encoding: "utf-8",
              page_from_language: "en",
              page_from_title:
                "From $6,000 to $73 billion: Warren Buffett's wealth through the ages - MarketWatch",
              page_from_status_code: 200,
              first_seen: "2021-07-19 16:31:53 +00:00",
              prev_seen: "2023-01-11 11:44:45 +00:00",
              last_seen: "2023-03-12 15:06:53 +00:00",
              item_type: "anchor",
              attributes: null,
              dofollow: true,
              original: false,
              alt: null,
              image_url: null,
              anchor: "No. 3 on the U.S. rich list",
              text_pre:
                "According to the latest Forbes count, the so-called Oracle of Omaha is currently tipping the wealth scales at $73.1 billion.  That's good enough to put Buffett, who turns 87 this summer, at",
              text_post: ", behind Microsoft's MSFT,",
              semantic_location: "main",
              links_count: 1,
              group_count: 0,
              is_broken: false,
              url_to_status_code: 301,
              url_to_spam_score: 0,
              url_to_redirect_target:
                "https://www.forbes.com/pictures/gfgl45gfgf/warren-buffett/?ss=forbes400",
              ranked_keywords_info: {
                page_from_keywords_count_top_3: 8,
                page_from_keywords_count_top_10: 20,
                page_from_keywords_count_top_100: 234,
              },
              is_indirect_link: false,
              indirect_link_path: null,
            },
          ],
          search_after_token:
            "eyJDdXJyZW50T2Zmc2V0IjowLCJSYXdSZXF1ZXN0Ijp7InRhcmdldCI6ImZvcmJlcy5jb20iLCJxdWVyeSI6eyJmaWVsZCI6ImRvZm9sbG93IiwidHlwZSI6ImVxIiwidmFsdWUiOnRydWV9LCJsaW1pdCI6NSwiYmFja2xpbmtzX3N0YXR1c190eXBlIjoibGl2ZSIsImluY2x1ZGVfc3ViZG9tYWlucyI6dHJ1ZSwibW9kZSI6ImFzX2lzIiwiYWlkIjoxNTM1fSwiU2VhcmNoQWZ0ZXJEYXRhIjp7IlZlcnNpb24iOjEsIlNlYXJjaEFmdGVyVmFsdWVzIjp7InJhbmsiOjY2NiwibGFzdF9zZWVuIjoiMjAyMy0wMy0xMlQxNTowNjo1MyswMDowMCJ9LCJUb2tlblJlYWxPZmZzZXQiOjV9fQ==",
        },
      ],
    },
  ],
};

// ── Route ────────────────────────────────────────────────────────────────────
app.post("/v3/backlinks/backlinks/live", basicAuth, (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.status(200).json(STATIC_RESPONSE);
});

// 404 for everything else
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mock DataForSEO API running on http://localhost:${PORT}`);
  console.log(`POST http://localhost:${PORT}/v3/backlinks/backlinks/live`);
});
