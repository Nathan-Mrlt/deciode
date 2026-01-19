import "./globals.css";
import { ProvidersWrapper } from "../ProvidersWrapper";

export const metadata = {
  title: "DEC/ODE",
  description:
    "Solution d'édition de livrables pour les professionnels de la veille et de l'intelligence économique",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="h-screen w-screen">
      <body className="h-screen w-screen flex flex-col">
        <ProvidersWrapper>{children}</ProvidersWrapper>
      </body>
    </html>
  );
}
