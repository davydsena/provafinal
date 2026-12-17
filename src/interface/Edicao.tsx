"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/interface/Botao";
import { options } from "@/interface/Elementos";
import { roles } from "@/dominio/categorias";
import { Perfil } from "@/modulos/usuarios/Perfil";
import { Detalhes } from "@/modulos/chamados/Detalhes";
import type { Chamado, Pessoa } from "@/dominio/registros";
export function Edicao({
  item,
  me,
  users,
}: {
  item: Partial<Chamado> | Pessoa;
  me: Pessoa;
  users: Pessoa[];
}) {
  const people = "email" in item,
    base = people ? "/usuarios" : "/",
    admin = me.role === roles[0],
    tech = me.role === roles[1];
  const [busy, lock] = useState(false),
    [error, err] = useState("");
  async function load(payload: object) {
    const r = await fetch("/api/painel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (r.status === 401) return location.replace("/");
    if (!r.ok) throw Error((await r.json()).error);
    location.replace(base);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    lock(true);
    err("");
    try {
      await load({
        ...fields,
        id: item.id,
        action: people ? "user" : item.id ? "edit" : "create",
        blocked: fields.blocked === "on",
      });
    } catch (e: any) {
      err(e.message);
    } finally {
      lock(false);
    }
  }
  return (
    <div className="editor">
      <a href={base} className="back">
        ← Voltar para {people ? "usuários" : "o painel"}
      </a>
      <form onSubmit={submit}>
        <div className="flex justify-between">
          <h2>
            {people
              ? item.name
              : item.id
                ? "Chamado #" + item.id
                : "Novo chamado"}
          </h2>
        </div>
        {people ? (
          <Perfil item={item} />
        ) : (
          <Detalhes item={item} users={users} tech={tech} admin={admin} />
        )}
        <small role="alert">{error}</small>
        <div className="flex justify-end gap-6">
          {!people && admin && item.id && (
            <button
              disabled={busy}
              type="button"
              className="text-red-700"
              onClick={() => {
                if (confirm("Excluir definitivamente este chamado?"))
                  load({ action: "delete", id: item.id }).catch((e) =>
                    err(e.message),
                  );
              }}
            >
              Excluir
            </button>
          )}
          {(admin || tech || !item.id) && (
            <Button disabled={busy}>
              {item.id ? "Salvar alterações" : "Criar chamado"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
