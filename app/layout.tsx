import { AuthProvider } from "../context/AuthContext";
import "./globals.css"; // Aapki standard layout layout classes setup inject karne k liye

export const metadata = {
  title: "FIXORA - Professional Services Marketplace",
  description: "Trusted Workers Near You",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#00A896]/30">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}