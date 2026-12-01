import { NextResponse } from "next/server";

export const dynamic = "force-static";

const NEWS_POOL = [
  {
    id: 1,
    tag: "জরুরি সতর্কতা",
    title: "বিকাশ/নগদ কাস্টমার কেয়ার সেজে OTP চাইলে তাৎক্ষণিক কল কেটে দিন",
    summary:
      "কোনো মোবাইল ব্যাংকিং প্রতিষ্ঠান কখনোই গ্রাহকের কাছে পিন বা OTP চায় না। প্রতারণার শিকার হলে সাথে সাথে ১৬২৪৭/১৬১৬৭ এবং ৯৯৯-এ জানান।",
    source: "Cyber Socheton Advisory",
  },
  {
    id: 2,
    tag: "AI ডিপফেক",
    title: "২০২৬ সালে AI Voice Cloning ব্যবহার করে আত্মীয় সেজে টাকা চাওয়ার প্রবণতা বেড়েছে",
    summary:
      "পরিচিত কারও কণ্ঠে জরুরি টাকা চাইলে আগে ভিন্ন নম্বর বা সরাসরি ভিডিও কলে পরিচয় নিশ্চিত হয়ে নিন।",
    source: "2026 Threat Watch",
  },
  {
    id: 3,
    tag: "সোশ্যাল মিডিয়া",
    title: "Facebook ও WhatsApp-এ SMS OTP-এর বদলে Authenticator App / Passkey চালুর পরামর্শ",
    summary:
      "সিম ক্লোনিং বা সিম সোয়াপ অ্যাটাক থেকে বাঁচতে অ্যাকাউন্টে অ্যাপ-ভিত্তিক 2FA এবং রিকভারি কোড সংরক্ষণ করুন।",
    source: "Digital Safety Desk",
  },
  {
    id: 4,
    tag: "ফিশিং অ্যালার্ট",
    title: "সরকারি ভাতা, ফ্রি ইন্টারনেট বা বোনাসের নামে আসা .xyz / .top লিংকে ক্লিক করবেন না",
    summary:
      "বাংলাদেশ সরকারের অফিশিয়াল ওয়েবসাইটের শেষে সর্বদা .gov.bd থাকে। অজানা APK ফাইল ফোনে ইনস্টল করা থেকে বিরত থাকুন।",
    source: "Cyber Awareness BD",
  },
  {
    id: 5,
    tag: "আইনি সহায়তা",
    title: "অনলাইন হয়রানি বা ব্ল্যাকমেইলের শিকার হলে প্রমাণসহ CID Cyber Police-এ যোগাযোগ করুন",
    summary:
      "অপরাধীকে ব্লক করার আগে চ্যাট হিস্ট্রি, প্রোফাইল লিংক ও স্ক্রিনশট সংরক্ষণ করে ০১৩২০-০১০১৪৮ বা ৯৯৯ নম্বরে অভিযোগ জানান।",
    source: "CID Cyber Support Info",
  },
];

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
  const offset = now.getMinutes() % NEWS_POOL.length;
  const orderedNews = [
    ...NEWS_POOL.slice(offset),
    ...NEWS_POOL.slice(0, offset),
  ];

  return NextResponse.json({
    updatedAt: bdTime,
    ticker: TICKER_ITEMS,
    notices: orderedNews.slice(0, 3),
    latestNews: orderedNews,
  });
}
