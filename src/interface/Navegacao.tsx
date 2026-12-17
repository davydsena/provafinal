"use client";
import { PanelsTopLeft, Columns3, Users, LogOut } from "lucide-react";
import { roles } from "@/dominio/categorias";
import type { Pessoa } from "@/dominio/registros";
export function Navegacao({ me, people }: { me: Pessoa; people: boolean }) {
  const admin = me.role === roles[0];
  return (
    <aside>
      <strong className="identity">
        <PanelsTopLeft size={25} /> Central de Suporte
      </strong>
      <nav>
        <a href="/" className={!people ? "active" : ""}>
          <Columns3 size={17} /> Quadro
        </a>
        {admin && (
          <a href="/usuarios" className={people ? "active" : ""}>
            <Users size={17} /> Usuários
          </a>
        )}
      </nav>
      <footer>
        <div>
          <b>{me.name}</b>
          <p>{me.role}</p>
        </div>
        <button
          className="logout"
          onClick={async () => {
            if (
              (
                await fetch("/api/auth/sign-out", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: "{}",
                })
              ).ok
            )
              location.assign("/");
          }}
        >
          <LogOut size={16} /> Sair
        </button>
      </footer>
    </aside>
  );
}
