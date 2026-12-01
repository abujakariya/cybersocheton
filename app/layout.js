import "./globals.css";

export const metadata = {
  title: "Cyber Socheton | সাইবার সচেতন — Bangladesh Cyber Safety & Awareness Portal 2026",
  description:
    "বাংলাদেশের ডিজিটাল নিরাপত্তা ও সাইবার সচেতনতামূলক পোর্টাল ২০২৬। সোশ্যাল মিডিয়া হ্যাকিং প্রতিরোধ, সাইবার বুলিং ও হ্যারাসমেন্ট প্রতিকার, ইন্টারনেট নিরাপত্তা এবং বাংলাদেশের সাইবার আইন ও শাস্তি সম্পর্কে সঠিক দিকনির্দেশনা।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
