"use client";

import { useState } from "react";
import { ExternalLink, Globe, Shield, Building2, PhoneCall, Radio, Lock } from "lucide-react";

const GOV_PORTALS = [
  {
    name: "ICT Division",
    bnName: "তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ",
    url: "https://ictd.gov.bd",
    domain: "ictd.gov.bd",
    shortCode: "ICTD",
    icon: Building2,
    accent: "#006a4e",
  },
  {
    name: "National Cyber Security Agency (NCSA)",
    bnName: "জাতীয় সাইবার নিরাপত্তা এজেন্সি / BGD e-GOV CIRT",
    url: "https://www.cirt.gov.bd",
    domain: "cirt.gov.bd",
    shortCode: "NCSA / CIRT",
    icon: Shield,
    accent: "#0f172a",
  },
  {
    name: "Cyber Police Centre, CID",
    bnName: "সাইবার পুলিশ সেন্টার, সিআইডি (CID Official)",
    url: "https://www.cid.gov.bd",
    domain: "cid.gov.bd",
    shortCode: "CID.GOV.BD",
    icon: Lock,
    accent: "#006a4e",
  },
  {
    name: "National Emergency Service 999",
    bnName: "জাতীয় জরুরি সেবা ৯৯৯",
    url: "https://nhd.gov.bd",
    domain: "nhd.gov.bd",
    shortCode: "999",
    icon: PhoneCall,
    accent: "#f42a41",
  },
  {
    name: "BTRC",
    bnName: "বাংলাদেশ টেলিযোগাযোগ নিয়ন্ত্রণ কমিশন",
    url: "https://btrc.gov.bd",
    domain: "btrc.gov.bd",
    shortCode: "BTRC",
    icon: Radio,
    accent: "#0f172a",
  },
  {
    name: "Bangladesh National Portal",
    bnName: "বাংলাদেশ জাতীয় তথ্য বাতায়ন",
    url: "https://bangladesh.gov.bd",
    domain: "bangladesh.gov.bd",
    shortCode: "GOV.BD",
    icon: Globe,
    accent: "#006a4e",
  },
];

function PortalLogo({ portal }) {
  const [imgFailed, setImgFailed] = useState(false);
  const IconComponent = portal.icon;

  if (imgFailed) {
    return (
      <div
        style={{
          width: "54px",
          height: "54px",
          borderRadius: "50%",
          background: portal.accent,
          border: "2px solid #f42a41",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <IconComponent size={24} />
      </div>
    );
  }

  return (
    <div
      style={{
        width: "54px",
        height: "54px",
        borderRadius: "50%",
        background: "#ffffff",
        border: `2px solid ${portal.accent}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        overflow: "hidden",
        padding: "6px",
      }}
    >
      <img
        src={`https://www.google.com/s2/favicons?domain=${portal.domain}&sz=128`}
        alt={`${portal.name} official logo`}
        width={40}
        height={40}
        style={{ objectFit: "contain", width: "100%", height: "100%" }}
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

export default function GovPortalsSection() {
  return (
    <section
      id="gov-portals"
      className="section"
      style={{
        background: "#ffffff",
        borderTop: "2px solid #006a4e",
        borderBottom: "1px solid #d1dbd6",
      }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <Globe size={24} color="#006a4e" />
              গুরুত্বপূর্ণ সরকারি ও সাইবার নিরাপত্তা পোর্টাল (Official Government Links)
            </h2>
            <p className="section-subtitle">
              বাংলাদেশ সরকারের বিভিন্ন দপ্তর ও সাইবার নিরাপত্তা সংস্থার অফিশিয়াল লোগোসহ সরাসরি ওয়েবসাইট লিংক
            </p>
          </div>
         
        </div>

        <div className="grid-3">
          {GOV_PORTALS.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                borderLeft: `4px solid ${portal.accent}`,
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
            >
              <PortalLogo portal={portal} />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  className="mono"
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: portal.accent,
                    letterSpacing: "0.04em",
                  }}
                >
                  {portal.shortCode}
                </div>
                <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "#0f172a" }}>
                  {portal.name}
                </div>
                <div style={{ fontSize: "0.82rem", color: "#475569" }}>{portal.bnName}</div>
              </div>

              <ExternalLink size={16} color="#475569" style={{ flexShrink: 0 }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
