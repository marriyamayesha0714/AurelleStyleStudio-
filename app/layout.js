import "./globals.css";

export const metadata = {
  title: "Aurelle Style Studio | Fashion, Beauty & Modern Elegance",
  description: "Aurelle Style Studio — thoughtful fashion, beauty, styling and honest product discoveries with Marriyam Ayesha.",
  metadataBase: new URL("https://aurelle-style-studio.vercel.app"),
  openGraph: {
    title: "Aurelle Style Studio",
    description: "Fashion, beauty and modern elegance.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
