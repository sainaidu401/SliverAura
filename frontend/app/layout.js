import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "SilverAura | Pure 925 Silver Jewellery",
  description: "Certified 925 sterling silver rings, earrings, necklaces, bracelets and anklets. Free shipping above ₹999.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <CartProvider>
          <div className="bg-silver-500 py-2 text-center text-sm text-white">
            Free Shipping on Orders Above ₹999 &nbsp;|&nbsp; 100% Certified 925 Sterling Silver
          </div>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
