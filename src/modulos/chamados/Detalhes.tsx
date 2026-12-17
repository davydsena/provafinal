import { roles, priorities, statuses } from "@/dominio/categorias";
import { options } from "@/interface/Elementos";
import type { Pessoa, Chamado } from "@/dominio/registros";
export function Detalhes({
  item,
  admin,
  tech,
  users,
}: {
  item: Partial<Chamado>;
  admin: boolean;
  tech: boolean;
  users: Pessoa[];
}) {
  return (
    <fieldset disabled={!!item.id && !admin && !tech}>
      {item.id && <p>Solicitado por {item.requester}</p>}
      <label>
        Título
        <input
          name="title"
          required
          maxLength={120}
          defaultValue={item.title}
        />
      </label>
      <label>
        Descrição
        <textarea
          name="body"
          required
          rows={4}
          maxLength={4000}
          defaultValue={item.body}
        />
      </label>
      <label>
        Prioridade
        <select name="priority" defaultValue={item.priority || "Média"}>
          {options(priorities)}
        </select>
      </label>
      {item.id && (
        <>
          <label>
            Status
            <select name="status" defaultValue={item.status}>
              {options(statuses)}
            </select>
          </label>
          {admin ? (
            <label>
              Responsável
              <select name="tech" defaultValue={item.tech || ""}>
                <option value="">Não atribuído</option>
                {users
                  .filter((u) => u.role === roles[1] && !u.blocked)
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
              </select>
            </label>
          ) : (
            <p className="mt-4">
              Responsável — {item.agent || "Não atribuído"}
            </p>
          )}
        </>
      )}
    </fieldset>
  );
}
