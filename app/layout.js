import "./globals.css";

export const metadata = {
  title: "Mother - The First Home",
  description: "A cinematic Mother's Day tribute landing page."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
