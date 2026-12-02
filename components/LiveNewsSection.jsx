"use client";

import { useCallback, useEffect, useState } from "react";
import { Newspaper, RefreshCw } from "lucide-react";
import { CYBER_NEWS_ITEMS } from "@/data/cyberNews";

export default function LiveNewsSection({ onNewsSync }) {
  const [news, setNews] = useState(CYBER_NEWS_ITEMS);
  const [loading, setLoading] = useState(false);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("api/cyber-news", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`Cyber news request failed: ${res.status}`);
      }

      const data = await res.json();
      if (Array.isArray(data.latestNews) && data.latestNews.length > 0) {
        setNews(data.latestNews);
      }
      if (onNewsSync) onNewsSync(data);
    } catch (error) {
      console.error("Unable to refresh cyber news; showing bundled news instead.", error);
    } finally {
      setLoading(false);
    }
  }, [onNewsSync]);

  useEffect(() => {
    fetchNews();
    const newsInterval = setInterval(fetchNews, 20000);
    return () => clearInterval(newsInterval);
  }, [fetchNews]);

  return (
    <section
      id="latest-news"
      className="section"
      style={{
        background: "#ffffff",
        borderTop: "1px solid #d1dbd6",
        borderBottom: "1px solid #d1dbd6",
      }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <Newspaper size={24} color="#006a4e" />
              সাম্প্রতিক সাইবার সংবাদ ও সতর্কবার্তা (Auto-Updating Cyber News)
            </h2>
            <p className="section-subtitle">
              সময়ে সময়ে স্বয়ংক্রিয়ভাবে আপডেট হওয়া ২০২৬ সালের সাইবার নিরাপত্তা সংবাদ ও পরামর্শ
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={fetchNews}
              disabled={loading}
              style={{
                background: "#006a4e",
                color: "#ffffff",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "0.82rem",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <RefreshCw size={14} />
              {loading ? "আপডেট হচ্ছে..." : "রিফ্রেশ"}
            </button>
          </div>
        </div>

        <div className="grid-3">
          {news.map((item) => (
            <article
              key={item.id}
              className="card"
              style={{
                borderTop: "4px solid #006a4e",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <div>
                <span className="badge-red" style={{ marginBottom: "8px" }}>
                  {item.tag}
                </span>
                <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.45 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "#475569", marginTop: "8px", lineHeight: 1.6 }}>
                  {item.summary}
                </p>
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "#004f39",
                  fontWeight: 600,
                  borderTop: "1px solid #e2e8f0",
                  paddingTop: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>{item.source}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
