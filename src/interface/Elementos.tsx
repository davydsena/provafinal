export const titulo = <strong className="brand">Central de Suporte</strong>;
export function options(items: string[]) {
  return items.map((s) => <option key={s}>{s}</option>);
}
