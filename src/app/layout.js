import { Poppins } from "next/font/google";
import "./globals.css";
import "./forms.css";
import Providers from "./Providers";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Airline Reservation System",
  description: "Reserva de vuelos rápida, segura y al mejor precio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={poppins.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
