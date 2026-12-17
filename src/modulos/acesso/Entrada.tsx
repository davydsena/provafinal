"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/interface/Botao";
import { options } from "@/interface/Elementos";
import { roles } from "@/dominio/categorias";
import { titulo } from "@/interface/Elementos";
export function Entrada({ aviso }: { aviso: string }) {
  const [signup, register] = useState(false),
    [error, err] = useState(aviso),
    [busy, lock] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    lock(true);
    err("");
    try {
      const r = await fetch(
        "/api/auth/" + (signup ? "sign-up" : "sign-in") + "/email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
        },
      );
      if (!r.ok)
        throw Error(
          signup
            ? "Confira os dados ou use outro e-mail."
            : "E-mail ou senha inválidos.",
        );
      location.replace("/");
    } catch (e: any) {
      err(e.message);
    } finally {
      lock(false);
    }
  }
  return (
    <main className="login">
      <form onSubmit={submit} className="panel relative">
        {titulo}
        <h1>{signup ? "Criar conta" : "Entrar no sistema"}</h1>
        <p>
          {signup
            ? "Cadastre-se para solicitar suporte."
            : "Entre para acompanhar seus chamados."}
        </p>
        {signup && (
          <label>
            Nome
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={70}
              pattern=".*\S.*"
            />
          </label>
        )}
        <label>
          E-mail
          <input
            name="email"
            type="email"
            placeholder="voce@empresa.com"
            required
          />
        </label>
        <label>
          Senha
          <input
            name="password"
            type="password"
            placeholder="Mínimo de 8 caracteres"
            required
            minLength={8}
          />
        </label>
        {signup && (
          <label>
            Perfil
            <select name="profile" defaultValue="Solicitante">
              {options([...roles].reverse())}
            </select>
          </label>
        )}
        <small role="alert">{error}</small>
        <Button disabled={busy} className="w-full">
          {signup ? "Criar conta" : "Entrar"}
        </Button>
        <button
          type="button"
          className="link"
          onClick={() => {
            register(!signup);
            err("");
          }}
        >
          {signup ? "Já tenho conta" : "Criar conta"}
        </button>
      </form>
    </main>
  );
}
