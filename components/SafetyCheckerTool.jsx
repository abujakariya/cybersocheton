"use client";

import { useState } from "react";
import { ShieldCheck, SearchCheck, AlertTriangle, CheckCircle2 } from "lucide-react";

const CHECKLIST_ITEMS = [
  "আমার Facebook, Gmail ও WhatsApp-এ Two-Factor Authentication (2FA) চালু আছে",
  "আমি প্রতিটি অ্যাকাউন্টের জন্য আলাদা ও শক্তিশালী পাসওয়ার্ড ব্যবহার করি",
  "বিকাশ/নগদ বা ব্যাংকের OTP ও PIN কখনোই কারও সাথে শেয়ার করি না",
  "অপরিচিত লিংক বা APK ফাইল ডাউনলোড করার আগে উৎস যাচাই করি",
  "আমার ব্যক্তিগত ছবি ও তথ্য সোশ্যাল মিডিয়ায় প্রাইভেট/সুরক্ষিত রাখা আছে",
];

export default function SafetyCheckerTool() {
  const [checked, setChecked] = useState([true, false, true, false, false]);
  const [urlInput, setUrlInput] = useState("");
  const [urlResult, setUrlResult] = useState(null);

  const toggleItem = (idx) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const score = Math.round((checked.filter(Boolean).length / CHECKLIST_ITEMS.length) * 100);

  const analyzeUrl = (e) => {
    e.preventDefault();
    const raw = urlInput.trim().toLowerCase();
    if (!raw) return;

    const suspiciousKeywords = [
      "free-gift",
      "bkash-bonus",
      "nagad-offer",
      "login-verify",
      "fb-security",
      "bit.ly",
      "tinyurl",
      ".xyz",
      ".top",
      "claim-reward",
      "nid-update",
    ];

    const isHttpOnly = raw.startsWith("http://");
    const hasSuspicious = suspiciousKeywords.some((kw) => raw.includes(kw));

    if (isHttpOnly || hasSuspicious) {
      setUrlResult({
        safe: false,
        title: "সতর্কতা: লিংকটি ঝুঁকিপূর্ণ বা সন্দেহজনক হতে পারে!",
        detail:
          "এই লিংকে অসুরক্ষিত HTTP অথবা ফিশিং-সদৃশ শব্দ/শর্টনার রয়েছে। এখানে কখনোই পাসওয়ার্ড, NID বা OTP দেবেন না।",
      });
    } else if (!raw.includes(".")) {
      setUrlResult({
        safe: false,
        title: "সঠিক ওয়েবসাইট ঠিকানা নয়",
        detail: "অনুগ্রহ করে সম্পূর্ণ ডোমেইন নাম (যেমন: https://example.com) লিখে যাচাই করুন।",
      });
    } else {
      setUrlResult({
        safe: true,
        title: "প্রাথমিকভাবে সাধারণ ফিশিং প্যাটার্ন পাওয়া যায়নি",
        detail:
          "তবুও লগইন করার আগে ব্রাউজারের অ্যাড্রেস বারে মূল ডোমেইন বানান (যেমন facebook.com বা gov.bd) নিজ চোখে নিশ্চিত হয়ে নিন।",
      });
    }
  };

  return (
    <section id="safety-tools" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <SearchCheck size={24} color="#006a4e" />
              সাইবার নিরাপত্তা যাচাই ও লিংক চেকার (Self-Check Tools)
            </h2>
            <p className="section-subtitle">
              আপনার ডিজিটাল নিরাপত্তা স্কোর পরীক্ষা করুন এবং সন্দেহজনক লিংক যাচাইয়ের প্রাথমিক ধারণা নিন
            </p>
          </div>
        </div>

        <div className="grid-2">
          {/* Self-Audit Checklist */}
          <div className="card" style={{ borderTop: "4px solid #006a4e" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                ব্যক্তিগত সাইবার নিরাপত্তা চেকলিস্ট
              </h3>
              <span
                className="mono"
                style={{
                  background: score >= 80 ? "#e8f5f0" : "#fef2f2",
                  color: score >= 80 ? "#006a4e" : "#c81e32",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontWeight: 700,
                }}
              >
                স্কোর: {score}%
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {CHECKLIST_ITEMS.map((label, idx) => (
                <label
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "10px",
                    background: checked[idx] ? "#e8f5f0" : "#f8faf9",
                    border: `1px solid ${checked[idx] ? "#86efac" : "#d1dbd6"}`,
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked[idx]}
                    onChange={() => toggleItem(idx)}
                    style={{ marginTop: "4px", accentColor: "#006a4e" }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Phishing Link Heuristic Checker */}
          <div className="card" style={{ borderTop: "4px solid #f42a41" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px" }}>
              সন্দেহজনক লিংক সতর্কতা যাচাই (Phishing Link Check)
            </h3>
            <p style={{ fontSize: "0.88rem", color: "#475569", marginBottom: "14px" }}>
              মেসেঞ্জার, হোয়াটসঅ্যাপ বা এসএমএসে আসা কোনো লিংক ক্লিক করার আগে এখানে পেস্ট করে প্রাথমিক ঝুঁকি যাচাই করুন:
            </p>

            <form onSubmit={analyzeUrl} style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="যেমন: https://bkash-bonus-offer.xyz"
                style={{
                  flex: "1 1 220px",
                  padding: "10px 12px",
                  border: "1px solid #d1dbd6",
                  borderRadius: "6px",
                  fontSize: "0.92rem",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#006a4e",
                  color: "#ffffff",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "6px",
                  fontWeight: 600,
                }}
              >
                যাচাই করুন
              </button>
            </form>

            {urlResult && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "14px",
                  borderRadius: "6px",
                  background: urlResult.safe ? "#e8f5f0" : "#fef2f2",
                  border: `1px solid ${urlResult.safe ? "#86efac" : "#fecaca"}`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                }}
              >
                {urlResult.safe ? (
                  <CheckCircle2 size={20} color="#006a4e" style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle size={20} color="#f42a41" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: urlResult.safe ? "#004f39" : "#c81e32",
                      fontSize: "0.95rem",
                    }}
                  >
                    {urlResult.title}
                  </div>
                  <p style={{ fontSize: "0.86rem", color: "#1e293b", marginTop: "4px" }}>
                    {urlResult.detail}
                  </p>
                </div>
              </div>
            )}

            <div
              style={{
                marginTop: "16px",
                padding: "10px 12px",
                background: "#f8faf9",
                borderRadius: "6px",
                border: "1px solid #d1dbd6",
                fontSize: "0.84rem",
                color: "#475569",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <ShieldCheck size={18} color="#006a4e" style={{ flexShrink: 0 }} />
              <span>সরকারি ওয়েবসাইটের শেষে সর্বদা <strong>.gov.bd</strong> থাকে—ভুয়া সাইট থেকে সাবধান।</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
