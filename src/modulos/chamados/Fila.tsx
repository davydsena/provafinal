"use client";
import { useState } from "react";
import {
  Search,
  UserRound,
  CalendarDays,
  Circle,
  CircleDashed,
  CircleCheck,
} from "lucide-react";
import { statuses, priorities } from "@/dominio/categorias";
import type { Chamado } from "@/dominio/registros";
import { options } from "@/interface/Elementos";
export function Fila({ tickets }: { tickets: Chamado[] }) {
  const [query, search] = useState(""),
    [status, filter] = useState(""),
    [priority, level] = useState("");
  function reset() {
    filter("");
    level("");
    search("");
  }
  const rows = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!status || status === t.status) &&
      (!priority || priority === t.priority),
  );
  return (
    <>
      <div className="filters">
        <div className="relative">
          <Search size={17} />
          <input
            aria-label="Buscar"
            placeholder="Buscar por título"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </div>
        <select
          aria-label="Status"
          value={status}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Status</option>
          {options(statuses)}
        </select>
        <select
          aria-label="Prioridade"
          value={priority}
          onChange={(e) => level(e.target.value)}
        >
          <option value="">Prioridade</option>
          {options(priorities)}
        </select>
        {(query || status || priority) && (
          <button className="clear" onClick={reset}>
            Limpar filtros
          </button>
        )}
      </div>
      <div className="board" data-filtered={!!status}>
        {statuses.map((name, i) => {
          if (status && status !== name) return null;
          const group = rows.filter((t) => t.status === name);
          const Icon = [Circle, CircleDashed, CircleCheck][i];
          return (
            <section className={"lane lane" + i} key={name}>
              <h2>
                <Icon size={17} />
                {["Abertos", "Em andamento", "Concluídos"][i]}
                <span>{group.length}</span>
              </h2>
              <div className="cards">
                {group.map((t) => (
                  <button
                    key={t.id}
                    className="ticket"
                    onClick={() => location.assign("/chamados/" + t.id)}
                  >
                    <span className="meta">
                      <span>#{String(t.id).padStart(3, "0")}</span>
                      <span className="urgency" data-priority={t.priority}>
                        Prioridade {t.priority.toLowerCase()}
                      </span>
                    </span>
                    <strong>{t.title}</strong>
                    <span className="details">
                      <span>
                        <UserRound size={14} />
                        {t.agent || "Sem responsável"}
                      </span>
                      <span>
                        <CalendarDays size={14} />
                        {new Date(t.created).toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                          timeZone: "America/Fortaleza",
                        })}
                      </span>
                    </span>
                  </button>
                ))}
                {!group.length && (
                  <p className="empty">
                    {query || priority ? "Nenhum resultado" : "Nenhum chamado"}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
