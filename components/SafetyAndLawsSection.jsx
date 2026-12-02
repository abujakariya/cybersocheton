import { Lock, Scale, ShieldCheck, PhoneCall } from "lucide-react";
import { SAFETY_CATEGORIES, BD_CYBER_LAWS, EMERGENCY_CONTACTS } from "@/data/cyberData";

export default function SafetyAndLawsSection() {
  return (
    <>
      {/* 2026 Cyber Safety Guides */}
      <section id="cyber-safety" className="section" style={{ background: "#ffffff", borderTop: "1px solid #d1dbd6", borderBottom: "1px solid #d1dbd6" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Lock size={24} color="#006a4e" />
                ২০২৬ সালের পূর্ণাঙ্গ সাইবার নিরাপত্তা নির্দেশিকা (Cyber Safety & Anti-Bullying)
              </h2>
              <p className="section-subtitle">
                Social Media Safety, Cyber Harassment, Cyber Bullying এবং Internet Safety-র কার্যকর সমাধান
              </p>
            </div>
            <span className="badge-green">Verified Guidelines 2026</span>
          </div>

          <div className="grid-3">
            {SAFETY_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="card"
                style={{
                  borderTop: "4px solid #006a4e",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div>
                  <span className="badge-green" style={{ marginBottom: "8px" }}>
                    {cat.badge}
                  </span>
                  <h3 style={{ fontSize: "1.12rem", fontWeight: 700, color: "#0f172a" }}>
                    {cat.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "#475569", marginTop: "4px" }}>
                    {cat.summary}
                  </p>
                </div>

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {cat.tips.map((tip, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                        fontSize: "0.9rem",
                        color: "#1e293b",
                        lineHeight: 1.55,
                      }}
                    >
                      <ShieldCheck
                        size={17}
                        color="#006a4e"
                        style={{ flexShrink: 0, marginTop: "3px" }}
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bangladesh Cyber Laws & Punishments */}
      <section id="cyber-laws" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Scale size={24} color="#0f172a" />
                বাংলাদেশের সাইবার অপরাধ, শাস্তি ও প্রতিরোধ (Bangladesh Cyber Laws & Penalties)
              </h2>
              <p className="section-subtitle">
                বাংলাদেশের প্রচলিত সাইবার আইন অনুযায়ী বিভিন্ন অনলাইন অপরাধের শাস্তি এবং নিজেকে সুরক্ষিত রাখার উপায়
              </p>
            </div>
            <span className="badge-green">আইন ও শাস্তি তথ্য</span>
          </div>

          <div className="table-wrapper">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>সাইবার অপরাধের ধরন (Offense Type)</th>
                  <th>প্রযোজ্য আইন ও ধারা (Law Reference)</th>
                  <th>শাস্তি ও জরিমানা (Punishment & Fine)</th>
                  <th>প্রতিরোধ ও নিরাপত্তা (Safety & Prevention)</th>
                </tr>
              </thead>
              <tbody>
                {BD_CYBER_LAWS.map((row, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 700, color: "#0f172a", minWidth: "220px" }}>
                      {row.offense}
                    </td>
                    <td style={{ color: "#004f39", fontWeight: 600, minWidth: "180px" }}>
                      {row.lawRef}
                    </td>
                    <td style={{ minWidth: "220px" }}>
                      <span className="badge-red" style={{ marginBottom: "4px" }}>
                        দণ্ডনীয় অপরাধ
                      </span>
                      <div>{row.punishment}</div>
                    </td>
                    <td style={{ minWidth: "220px", color: "#1e293b" }}>{row.safety}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Emergency Helplines */}
      <section id="helplines" className="section" style={{ background: "#ffffff", borderTop: "1px solid #d1dbd6", borderBottom: "1px solid #d1dbd6" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <PhoneCall size={24} color="#f42a41" />
                বাংলাদেশ জরুরি সাইবার হেল্পলাইন ও অভিযোগ কেন্দ্র (Emergency Helplines)
              </h2>
              <p className="section-subtitle">
                যেকোনো সাইবার অপরাধ, হ্যাকিং বা অনলাইন হয়রানির শিকার হলে নিচের সরকারি হেল্পলাইনে যোগাযোগ করুন
              </p>
            </div>
          </div>

          <div className="grid-3">
            {EMERGENCY_CONTACTS.map((contact) => (
              <div
                key={contact.number}
                className="card"
                style={{
                  borderLeft: "5px solid #f42a41",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "#0f172a" }}>
                    {contact.website ? (
                      <a href={contact.website} target="_blank" rel="noreferrer">
                        {contact.name}
                      </a>
                    ) : (
                      contact.name
                    )}
                  </h3>
                  {!contact.website && (
                    <p style={{ fontSize: "0.88rem", color: "#475569", marginTop: "6px" }}>
                      {contact.desc}
                    </p>
                  )}
                  {contact.website && (
                    <p style={{ fontSize: "0.88rem", color: "#475569", marginTop: "6px", lineHeight: 1.6 }}>
                      {contact.desc}
                    </p>
                  )}
                </div>
                <div>
                  <a
                    href={`tel:${contact.number.replace(/-/g, "")}`}
                    className="mono"
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "#006a4e",
                      background: "#e8f5f0",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      textAlign: "center",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    {contact.number}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
