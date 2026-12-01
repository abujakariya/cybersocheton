"use client";

import { useState } from "react";
import { ShieldCheck, X, Calendar, ChevronRight, Flag } from "lucide-react";
import { IMPORTANT_DAYS } from "@/data/cyberData";

export default function EntryPosterModal({ isOpen, onClose }) {
  const [dayIndex, setDayIndex] = useState(0);

  if (!isOpen) return null;

  const currentDay = IMPORTANT_DAYS[dayIndex];

  const handleNextDay = () => {
    setDayIndex((prev) => (prev + 1) % IMPORTANT_DAYS.length);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
    >
      <div className="poster-modal">
        <div className="poster-banner">
          <button
            type="button"
            className="poster-close-x"
            onClick={onClose}
            aria-label="Close poster"
          >
            <X size={18} />
          </button>

          <div className="poster-sun">
            <Flag size={32} color="#ffffff" />
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(0,0,0,0.28)",
              padding: "4px 12px",
              borderRadius: "999px",
              fontSize: "0.8rem",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            <Calendar size={14} />
            <span>{currentDay.badge}</span>
          </div>

          <p style={{ fontSize: "0.95rem", fontWeight: 600, opacity: 0.95 }}>
            {currentDay.date}
          </p>
          <h2
            id="poster-modal-title"
            style={{
              fontSize: "1.55rem",
              fontWeight: 700,
              lineHeight: 1.3,
              marginTop: "6px",
            }}
          >
            {currentDay.title}
          </h2>
          <p style={{ fontSize: "0.85rem", opacity: 0.9, marginTop: "4px" }}>
            {currentDay.subtitle}
          </p>
        </div>

        <div className="poster-body">
          <p
            style={{
              fontSize: "0.96rem",
              color: "#1e293b",
              lineHeight: 1.7,
              marginBottom: "14px",
            }}
          >
            {currentDay.description}
          </p>

          <div
            style={{
              background: "#e8f5f0",
              borderLeft: "4px solid #006a4e",
              padding: "10px 14px",
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "18px",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "#004f39",
            }}
          >
            <ShieldCheck size={20} style={{ flexShrink: 0 }} />
            <span>{currentDay.pledge}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              type="button"
              onClick={handleNextDay}
              style={{
                background: "#f4f6f5",
                color: "#0f172a",
                border: "1px solid #d1dbd6",
                padding: "9px 14px",
                borderRadius: "6px",
                fontSize: "0.85rem",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              অন্যান্য জাতীয় দিবস দেখুন
              <ChevronRight size={16} />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="btn-primary-red"
            >
              পোর্টালে প্রবেশ করুন (Enter Portal)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
