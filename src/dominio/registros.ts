export type Pessoa = {
  id: string;
  name: string;
  email: string;
  role: string;
  blocked: boolean;
};
export type Chamado = {
  id: number;
  title: string;
  body: string;
  priority: string;
  status: string;
  tech: string | null;
  agent: string | null;
  requester: string;
  created: string;
};
export type Dados = { me: Pessoa; users: Pessoa[]; tickets: Chamado[] };
