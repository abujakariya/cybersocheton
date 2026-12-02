import { NextResponse } from "next/server";
import { CYBER_NEWS_ITEMS } from "@/data/cyberNews";

export const dynamic = "force-static";

const TICKER_ITEMS = [
  "অপরিচিত লিংক বা ফ্রি বোনাসের প্রলোভনে ক্লিক করবেন না — বিকাশ/নগদ পিন ও OTP কারও সাথে শেয়ার করবেন না।",
  "২০২৬ সালের AI Deepfake ও Voice Cloning প্রতারণা থেকে সাবধান: জরুরি টাকা চাইলে সরাসরি কল করে যাচাই করুন।",
  "সোশ্যাল মিডিয়ায় সাইবার বুলিং বা ব্ল্যাকমেইলের শিকার হলে প্রমাণ সংরক্ষণ করে ৯৯৯ বা CID (০১৩২০-০১০১৪৮) নম্বরে জানান।",
  "সরকারি ওয়েবসাইটের শেষে সর্বদা .gov.bd থাকে—ভুয়া লোন অ্যাপ বা APK ফাইল ডাউনলোড করবেন না।",
];

export async function GET() {
  const now = new Date();
  const bdTime = now.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Rotate order subtly based on current minute so news feels fresh time-to-time
  const offset = now.getMinutes() % CYBER_NEWS_ITEMS.length;
  const orderedNews = [
    ...CYBER_NEWS_ITEMS.slice(offset),
    ...CYBER_NEWS_ITEMS.slice(0, offset),
  ];

  return NextResponse.json({
    updatedAt: bdTime,
    ticker: TICKER_ITEMS,
    notices: orderedNews.slice(0, 3),
    latestNews: orderedNews,
  });
}
