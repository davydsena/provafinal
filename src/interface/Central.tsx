import { headers } from "next/headers";
import { atendimento } from "@/servidor/atendimento";
import { roles } from "@/dominio/categorias";
import type { Dados } from "@/dominio/registros";
import { Entrada } from "@/modulos/acesso/Entrada";
import { Diretorio } from "@/modulos/usuarios/Diretorio";
import { Fila } from "@/modulos/chamados/Fila";
import { Navegacao } from "./Navegacao";
import { Edicao } from "./Edicao";
import { Button } from "./Botao";
import { Plus } from "lucide-react";

export default async function Central({
  people = false,
  id,
}: {
  people?: boolean;
  id?: string;
}) {
  const response = await atendimento(await headers());
  if (!response.ok)
    return (
      <Entrada aviso={response.status === 403 ? "Conta desativada" : ""} />
    );
  const { me, tickets, users }: Dados = await response.json();
  const admin = me.role === roles[0],
    tech = me.role === roles[1];
  const item = people
    ? users.find((u) => u.id === id && u.id !== me.id)
    : id === "novo" && !tech
      ? {}
      : tickets.find((t) => String(t.id) === id);
  return (
    <>
      <Navegacao me={me} people={people} />
      <main className={people || id ? "wrap" : "wrap workspace"}>
        {(people && !admin) || (id && !item) ? (
          <div className="my-10">
            <h1>Página indisponível</h1>
            <a className="back" href="/">
              Voltar ao painel
            </a>
          </div>
        ) : item ? (
          <Edicao item={item} me={me} users={users} />
        ) : (
          <>
            <div className="heading flex justify-between items-center">
              <div>
                <h1>{people ? "Usuários" : "Quadro de chamados"}</h1>
                {!people && (
                  <p>
                    {tickets.length}{" "}
                    {tickets.length === 1 ? "chamado" : "chamados"} ·{" "}
                    {tickets.filter((t) => t.status === "Concluído").length}{" "}
                    concluídos
                  </p>
                )}
              </div>
              {!people && !tech && (
                <Button asChild>
                  <a href="/chamados/novo">
                    <Plus />
                    Novo chamado
                  </a>
                </Button>
              )}
            </div>
            {people ? (
              <Diretorio users={users} me={me} />
            ) : (
              <Fila tickets={tickets} />
            )}
          </>
        )}
      </main>
    </>
  );
}
