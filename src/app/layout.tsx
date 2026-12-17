import "@/estilos/central.css";
export const metadata = { title: "Central de Suporte" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
