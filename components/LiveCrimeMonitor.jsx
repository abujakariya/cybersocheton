"use client";

import { useEffect, useState } from "react";
import { BarChart3, ShieldAlert, AlertTriangle, CheckCircle2, MapPin } from "lucide-react";

const CATEGORY_STATS = [
  {
    name: "সোশ্যাল মিডিয়া হ্যাকিং (Social Media Hack)",
    count: 1428,
    percent: 78,
    color: "#f42a41",
    trend: "সর্বোচ্চ ঝুঁকি",
  },
  {
    name: "ফিশিং ও AI ডিপফেক স্ক্যাম (Phishing & Deepfake)",
    count: 1185,
    percent: 65,
    color: "#f42a41",
    trend: "উচ্চ সতর্কতা",
  },
  {
    name: "বিকাশ / নগদ / OTP প্রতারণা (MFS Fraud)",
    count: 964,
    percent: 54,
    color: "#0f172a",
    trend: "মধ্যম-উচ্চ",
  },
  {
    name: "সাইবার বুলিং ও হ্যারাসমেন্ট (Cyber Bullying)",
    count: 612,
    percent: 38,
    color: "#006a4e",
    trend: "প্রতিরোধযোগ্য",
  },
];

const DIVISION_ALERTS = [
  { division: "ঢাকা (Dhaka)", issue: "Facebook Phishing ও ভুয়া লোন অ্যাপ", level: "উচ্চ ঝুঁকি" },
  { division: "চট্টগ্রাম (Chattogram)", issue: "bKash / Nagad পিন ও OTP প্রতারণা", level: "উচ্চ ঝুঁকি" },
  { division: "রাজশাহী (Rajshahi)", issue: "ভুয়া চাকরির লিংক ও APK ফাইল", level: "সতর্কতা" },
  { division: "সিলেট (Sylhet)", issue: "WhatsApp অ্যাকাউন্ট হাইজ্যাক চেষ্টা", level: "সতর্কতা" },
  { division: "খুলনা (Khulna)", issue: "অনলাইন হয়রানি ও ফেক আইডি", level: "সতর্কতা" },
];

export default function LiveCrimeMonitor() {
  const [counts, setCounts] = useState({
    totalReports: 4189,
    socialHack: 1428,
    mfsFraud: 964,
    resolved: 2840,
  });
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setLastUpdated(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const clockTimer = setInterval(updateTime, 1000);

    const statsTimer = setInterval(() => {
      setCounts((prev) => ({
        totalReports: prev.totalReports + Math.floor(Math.random() * 3),
        socialHack: prev.socialHack + (Math.random() > 0.5 ? 1 : 0),
        mfsFraud: prev.mfsFraud + (Math.random() > 0.6 ? 1 : 0),
        resolved: prev.resolved + (Math.random() > 0.4 ? 1 : 0),
      }));
    }, 4000);

    return () => {
      clearInterval(clockTimer);
      clearInterval(statsTimer);
    };
  }, []);

  return (
    <section id="live-monitor" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <BarChart3 size={24} color="#006a4e" />
              বাংলাদেশ সাইবার অপরাধ ও নিরাপত্তা ড্যাশবোর্ড (Cyber Crime Dashboard)
            </h2>
            <p className="section-subtitle">
              বাংলাদেশে প্রচলিত সাইবার অপরাধের ধরন, পরিসংখ্যান ও বিভাগভিত্তিক সচেতনতামূলক চিত্র
            </p>
          </div>
          <span className="badge-green mono">আপডেট: {lastUpdated || "LIVE"}</span>
        </div>

        {/* Summary Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "20px",
          }}
        >
          <div className="card" style={{ borderTop: "4px solid #0f172a" }}>
            <div style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600 }}>
              মোট শনাক্তকৃত ঝুঁকি (Total Incidents)
            </div>
            <div className="mono" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#0f172a", marginTop: "4px" }}>
              {counts.totalReports.toLocaleString()}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#475569", marginTop: "4px" }}>
              ২০২৬ সচেতনতামূলক সূচক
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #f42a41" }}>
            <div style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600 }}>
              সোশ্যাল মিডিয়া হ্যাকিং (Social Hack)
            </div>
            <div className="mono" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#f42a41", marginTop: "4px" }}>
              {counts.socialHack.toLocaleString()}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#c81e32", marginTop: "4px", fontWeight: 600 }}>
              সবচেয়ে বেশি রিপোর্টকৃত
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #f42a41" }}>
            <div style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600 }}>
              মোবাইল ব্যাংকিং প্রতারণা (MFS Fraud)
            </div>
            <div className="mono" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#0f172a", marginTop: "4px" }}>
              {counts.mfsFraud.toLocaleString()}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#475569", marginTop: "4px" }}>
              বিকাশ, নগদ ও OTP স্ক্যাম
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #006a4e" }}>
            <div style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600 }}>
              প্রতিরোধ ও সমাধান (Blocked / Resolved)
            </div>
            <div className="mono" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#006a4e", marginTop: "4px" }}>
              {counts.resolved.toLocaleString()}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#004f39", marginTop: "4px", fontWeight: 600 }}>
              সচেতনতা ও আইনি সহায়তায় সুরক্ষিত
            </div>
          </div>
        </div>

        {/* Clean 2-Column Dashboard Body */}
        <div className="grid-2">
          {/* Category Breakdown */}
          <div className="card">
            <h3
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                borderBottom: "1px solid #d1dbd6",
                paddingBottom: "8px",
              }}
            >
              <ShieldAlert size={18} color="#f42a41" />
              অপরাধের ধরন অনুযায়ী পরিসংখ্যান (Crime Category Breakdown)
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {CATEGORY_STATS.map((item) => (
                <div key={item.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      marginBottom: "6px",
                      gap: "8px",
                    }}
                  >
                    <span>{item.name}</span>
                    <span className="mono" style={{ color: item.color, whiteSpace: "nowrap" }}>
                      {item.count} ({item.trend})
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: "10px",
                      background: "#e2e8f0",
                      borderRadius: "999px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${item.percent}%`,
                        height: "100%",
                        background: item.color,
                        borderRadius: "999px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Division Alerts */}
          <div className="card">
            <h3
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                borderBottom: "1px solid #d1dbd6",
                paddingBottom: "8px",
              }}
            >
              <MapPin size={18} color="#006a4e" />
              বিভাগভিত্তিক সাম্প্রতিক সাইবার সতর্কতা (Division Alerts)
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {DIVISION_ALERTS.map((row) => (
                <div
                  key={row.division}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 12px",
                    background: "#f8faf9",
                    border: "1px solid #d1dbd6",
                    borderRadius: "6px",
                    fontSize: "0.88rem",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>{row.division}</div>
                    <div style={{ color: "#475569", fontSize: "0.83rem" }}>{row.issue}</div>
                  </div>
                  <span
                    className={row.level === "উচ্চ ঝুঁকি" ? "badge-red" : "badge-green"}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {row.level === "উচ্চ ঝুঁকি" ? (
                      <AlertTriangle size={12} style={{ display: "inline", marginRight: 4 }} />
                    ) : (
                      <CheckCircle2 size={12} style={{ display: "inline", marginRight: 4 }} />
                    )}
                    {row.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p style={{ fontSize: "0.82rem", color: "#475569", marginTop: "12px" }}>
          * দ্রষ্টব্য: এই ড্যাশবোর্ডটি বাংলাদেশে প্রচলিত সাইবার অপরাধের ধরন ও ঝুঁকির মাত্রা সম্পর্কে নাগরিকদের ধারণা দেওয়ার জন্য একটি সচেতনতামূলক সিমুলেটেড ড্যাশবোর্ড।
        </p>
      </div>
    </section>
  );
}
