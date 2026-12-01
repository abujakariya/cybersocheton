"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Shield,
  Phone,
  Flag,
  Bell,
  AlertCircle,
  CheckCircle,
  ExternalLink,
} from "lucide-react";
import EntryPosterModal from "@/components/EntryPosterModal";
import LiveCrimeMonitor from "@/components/LiveCrimeMonitor";
import HackedRecoverySection from "@/components/HackedRecoverySection";
import SafetyAndLawsSection from "@/components/SafetyAndLawsSection";
import SafetyCheckerTool from "@/components/SafetyCheckerTool";
import GovPortalsSection from "@/components/GovPortalsSection";
import LiveNewsSection from "@/components/LiveNewsSection";

export default function HomePage() {
  const [posterOpen, setPosterOpen] = useState(true);
  const [liveNotices, setLiveNotices] = useState([]);
  const [liveTicker, setLiveTicker] = useState([]);
  const [liveClock, setLiveClock] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setLiveClock(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsSync = useCallback((data) => {
    if (data?.notices) setLiveNotices(data.notices);
    if (data?.ticker) setLiveTicker(data.ticker);
  }, []);

  return (
    <>
      {/* Entry Important Day Poster Modal */}
      <EntryPosterModal isOpen={posterOpen} onClose={() => setPosterOpen(false)} />

      {/* Top Official-Style Bar */}
      <div className="top-gov-bar">
        <div className="container top-gov-inner">
          <div className="gov-badge">
            <span className="flag-dot" aria-hidden="true" />
            <span>বাংলাদেশ সাইবার সচেতনতা পোর্টাল ২০২৬ | Bangladesh Cyber Awareness Portal</span>
          </div>
          <div className="top-actions">
            {liveClock && (
              <span
                className="mono"
                style={{
                  background: "#1e293b",
                  color: "#22c55e",
                  padding: "3px 10px",
                  borderRadius: "4px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                }}
              >
                BDT {liveClock}
              </span>
            )}
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="poster-reopen-btn"
            >
              <Flag size={14} />
              জাতীয় দিবস পোস্টার দেখুন
            </button>
            <a href="#helplines" className="emergency-pill">
              <Phone size={13} />
              জরুরি সেবা: ৯৯৯ | ১০৯
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="container header-inner">
          <div className="brand-area">
            <div className="brand-emblem">
              <Shield size={28} />
            </div>
            <div>
              <h1 className="brand-title">Cyber Socheton | সাইবার সচেতন</h1>
              <p className="brand-subtitle">
                ডিজিটাল নিরাপত্তা, সাইবার অপরাধ প্রতিরোধ ও আইনি সচেতনতা পোর্টাল — ২০২৬
              </p>
            </div>
          </div>

          <div className="header-helplines">
            <div className="helpline-box">
              <span className="helpline-label">জাতীয় জরুরি সেবা (২৪/৭)</span>
              <span className="helpline-number mono">999</span>
            </div>
            <div className="helpline-box red-accent">
              <span className="helpline-label">Cyber Police Centre, CID</span>
              <span className="helpline-number mono">01320-010148</span>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Navigation */}
      <nav className="main-nav" aria-label="Main Navigation">
        <div className="container">
          <ul className="nav-list">
            <li>
              <a href="#latest-news" className="nav-link">
                সাম্প্রতিক সংবাদ
              </a>
            </li>
            <li>
              <a href="#live-monitor" className="nav-link">
                সাইবার ড্যাশবোর্ড
              </a>
            </li>
            <li>
              <a href="#hacked-guide" className="nav-link">
                অ্যাকাউন্ট হ্যাক হলে করণীয়
              </a>
            </li>
            <li>
              <a href="#cyber-safety" className="nav-link">
                সাইবার ও ইন্টারনেট নিরাপত্তা
              </a>
            </li>
            <li>
              <a href="#cyber-laws" className="nav-link">
                বাংলাদেশ সাইবার আইন ও শাস্তি
              </a>
            </li>
            <li>
              <a href="#safety-tools" className="nav-link">
                নিরাপত্তা যাচাই টুলস
              </a>
            </li>
            <li>
              <a href="#helplines" className="nav-link">
                জরুরি হেল্পলাইন
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Scrolling Alert Ticker */}
      <div className="ticker-bar">
        <div className="ticker-label">
          <Bell size={15} />
          সতর্কবার্তা ২০২৬
        </div>
        <div className="ticker-track-wrapper">
          <div className="ticker-track">
            {(liveTicker.length > 0
              ? [...liveTicker, ...liveTicker]
              : [
                  "অপরিচিত লিংক বা ফ্রি বোনাসের প্রলোভনে ক্লিক করবেন না — বিকাশ/নগদ পিন ও OTP কারও সাথে শেয়ার করবেন না।",
                  "২০২৬ সালের AI Deepfake ও Voice Cloning প্রতারণা থেকে সাবধান: জরুরি টাকা চাইলে সরাসরি কল করে যাচাই করুন।",
                  "সোশ্যাল মিডিয়ায় সাইবার বুলিং বা ব্ল্যাকমেইলের শিকার হলে প্রমাণ সংরক্ষণ করে ৯৯৯ বা CID (০১৩২০-০১০১৪৮) নম্বরে জানান।",
                  "অপরিচিত লিংক বা ফ্রি বোনাসের প্রলোভনে ক্লিক করবেন না — বিকাশ/নগদ পিন ও OTP কারও সাথে শেয়ার করবেন না।",
                ]
            ).map((msg, idx) => (
              <span key={idx}>• {msg}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <CheckCircle size={14} />
              <span>নিরাপদ ডিজিটাল বাংলাদেশ • ২০২৬ সংস্করণ</span>
            </div>
            <h2 className="hero-title">
              সচেতনতাই সাইবার অপরাধের বিরুদ্ধে সবচেয়ে বড় প্রতিরক্ষা
            </h2>
            <p className="hero-desc">
              সোশ্যাল মিডিয়া হ্যাক হলে তাৎক্ষণিক করণীয়, সাইবার বুলিং ও হ্যারাসমেন্ট প্রতিকার, ২০২৬ সালের এআই ও অনলাইন প্রতারণা প্রতিরোধ এবং বাংলাদেশের সাইবার আইন ও শাস্তি সম্পর্কে সঠিক দিকনির্দেশনা এক প্ল্যাটফর্মে।
            </p>
            <div className="hero-cta-row">
              <a href="#hacked-guide" className="btn-primary-red">
                অ্যাকাউন্ট হ্যাক হয়েছে? সমাধান দেখুন
              </a>
              <a href="#live-monitor" className="btn-outline-white">
                সাইবার অপরাধ ড্যাশবোর্ড দেখুন
              </a>
            </div>
          </div>

          <aside className="hero-notice-box">
            <div className="notice-box-title" style={{ justifyContent: "space-between" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <AlertCircle size={18} color="#f42a41" />
                <span>জরুরি সাইবার নোটিশ বোর্ড</span>
              </span>
              {liveClock && (
                <span className="mono" style={{ fontSize: "0.75rem", color: "#006a4e", fontWeight: 700 }}>
                  {liveClock} BDT
                </span>
              )}
            </div>
            <ul className="notice-list">
              {liveNotices.length > 0 ? (
                liveNotices.map((n, idx) => (
                  <li key={n.id} className="notice-item">
                    <span className={idx === 0 ? "badge-red" : "badge-green"}>{n.tag}</span>
                    <span>{n.title}</span>
                  </li>
                ))
              ) : (
                <>
                  <li className="notice-item">
                    <span className="badge-red">নতুন</span>
                    <span>
                      হোয়াটসঅ্যাপ ও ফেসবুকে Two-Factor Authentication (Authenticator App / Passkey) চালু রাখার নির্দেশনা।
                    </span>
                  </li>
                  <li className="notice-item">
                    <span className="badge-green">সতর্কতা</span>
                    <span>
                      ভুয়া চাকরি, লোন অ্যাপ ও সরকারি ভাতার নামে আসা APK ফাইল ইনস্টল থেকে বিরত থাকুন।
                    </span>
                  </li>
                  <li className="notice-item">
                    <span className="badge-green">সহায়তা</span>
                    <span>
                      অনলাইন অপরাধ ও হ্যাকিং অভিযোগে যোগাযোগ করুন Cyber Police Centre, CID (01320-010148)।
                    </span>
                  </li>
                </>
              )}
            </ul>
          </aside>
        </div>
      </section>

      {/* Main Content Sections */}
      <main>
        <LiveNewsSection onNewsSync={handleNewsSync} />
        <LiveCrimeMonitor />
        <HackedRecoverySection />
        <SafetyAndLawsSection />
        <SafetyCheckerTool />
        <GovPortalsSection />
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3 className="footer-title">Cyber Socheton | সাইবার সচেতন</h3>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>
                বাংলাদেশের সাধারণ নাগরিক, শিক্ষার্থী ও পরিবারকে ২০২৬ সালের আধুনিক সাইবার হুমকি, সোশ্যাল মিডিয়া হ্যাকিং, অনলাইন প্রতারণা এবং বাংলাদেশের সাইবার আইন সম্পর্কে সচেতন করার লক্ষ্যে নির্মিত একটি তথ্যভিত্তিক পোর্টাল।
              </p>
            </div>
            <div>
              <h3 className="footer-title">গুরুত্বপূর্ণ লিংক</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
                <li>
                  <a href="#live-monitor">• লাইভ সাইবার অপরাধ মনিটর</a>
                </li>
                <li>
                  <a href="#hacked-guide">• সোশ্যাল মিডিয়া হ্যাক রিকভারি</a>
                </li>
                <li>
                  <a href="#cyber-safety">• ২০২৬ সাইবার নিরাপত্তা গাইড</a>
                </li>
                <li>
                  <a href="#cyber-laws">• বাংলাদেশের সাইবার আইন ও শাস্তি</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="footer-title">সহায়তা ও তথ্যসূত্র</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
                <li style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <ExternalLink size={14} /> জাতীয় জরুরি সেবা: 999
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <ExternalLink size={14} /> BGD e-GOV CIRT (cirt.gov.bd)
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <ExternalLink size={14} /> Bangladesh Police Cyber Support
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© ২০২৬ Cyber Socheton (সাইবার সচেতন) — সর্বস্বত্ব সংরক্ষিত।</span>
            <span>সচেতন হোন • নিরাপদ থাকুন • ডিজিটাল বাংলাদেশ গড়ুন</span>
          </div>
        </div>
      </footer>
    </>
  );
}
