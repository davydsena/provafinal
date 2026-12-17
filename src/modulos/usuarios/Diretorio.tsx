"use client";
import type { Pessoa } from "@/dominio/registros";
export function Diretorio({ me, users }: { me: Pessoa; users: Pessoa[] }) {
  return (
    <section>
      {users.map((u) => (
        <button
          className="user"
          key={u.id}
          disabled={u.id === me.id}
          onClick={() => location.assign("/usuarios/" + u.id)}
        >
          <div className="mr-auto text-left">
            {u.name}
            <p>{u.email}</p>
          </div>
          {u.blocked ? "Desativado" : u.role}
        </button>
      ))}
    </section>
  );
}
