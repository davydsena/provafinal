import Central from "@/interface/Central";
export default async function Detalhe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <Central id={(await params).id} />;
}
