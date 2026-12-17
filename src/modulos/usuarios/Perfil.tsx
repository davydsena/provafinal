import { roles } from "@/dominio/categorias";
import { options } from "@/interface/Elementos";
import type { Pessoa } from "@/dominio/registros";
export function Perfil({ item }: { item: Pessoa }) {
  return (
    <>
      <p>{item.email}</p>
      <label>
        Perfil
        <select name="role" defaultValue={item.role}>
          {options(roles)}
        </select>
      </label>
      <label>
        <input type="checkbox" name="blocked" defaultChecked={!!item.blocked} />{" "}
        Desativar conta
      </label>
      <p>
        Ao retirar ou desativar um técnico, seus chamados ficam sem responsável.
      </p>
    </>
  );
}
