"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle2, Smartphone } from "lucide-react";
import { HACKED_STEPS } from "@/data/cyberData";

export default function HackedRecoverySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HACKED_STEPS[activeIdx];

  return (
    <section id="hacked-guide" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <ShieldAlert size={24} color="#f42a41" />
              সোশ্যাল মিডিয়া বা অ্যাকাউন্ট হ্যাক হলে করণীয় (Emergency Recovery Guide)
            </h2>
            <p className="section-subtitle">
              Facebook, Instagram, WhatsApp, Gmail বা YouTube হ্যাক হলে আতঙ্কিত না হয়ে ধাপে ধাপে নিচের পদক্ষেপ নিন
            </p>
          </div>
          <span className="badge-red">সর্বশেষ ২০২৬ আপডেট</span>
        </div>

        <div className="tab-bar" role="tablist">
          {HACKED_STEPS.map((item, idx) => (
            <button
              key={item.platform}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => setActiveIdx(idx)}
              className={`tab-btn ${activeIdx === idx ? "active" : ""}`}
            >
              <Smartphone size={16} />
              {item.platform.split(" হ্যাক")[0]}
            </button>
          ))}
        </div>

        <div
          className="card"
          style={{
            borderTop: "4px solid #f42a41",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
              paddingBottom: "12px",
              borderBottom: "1px solid #d1dbd6",
            }}
          >
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a" }}>
              {current.platform}
            </h3>
            <span className="badge-red">{current.urgency}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {current.steps.map((step, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  background: "#f8faf9",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <span
                  className="mono"
                  style={{
                    background: "#006a4e",
                    color: "#ffffff",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                <p style={{ fontSize: "0.95rem", color: "#1e293b", margin: 0 }}>{step}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "16px",
              background: "#e8f5f0",
              border: "1px solid #bbf7d0",
              padding: "12px 14px",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.9rem",
              color: "#004f39",
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
            <span>
              গুরুত্বপূর্ণ পরামর্শ: অ্যাকাউন্ট উদ্ধার করতে ব্যর্থ হলে বা হ্যাকার টাকা দাবি করলে দ্রুত নিকটস্থ থানায় সাধারণ ডায়েরি (GD) করুন এবং ৯৯৯ বা CID Cyber Police-এ জানান।
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
