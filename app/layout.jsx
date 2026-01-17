import "./globals.css";

export const metadata = {
  title: "Mon Site Web",
  description: "Créer un site web vraiment unique",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
