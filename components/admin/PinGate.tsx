"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, ArrowLeft, Lock } from "lucide-react";
import { ADMIN_PIN } from "@/lib/leads";

export default function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function submit() {
    if (value === ADMIN_PIN) {
      onUnlock();
      return;
    }
    setError(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-navy-800 bg-navy-900 p-8 text-white">
        <Lock className="h-10 w-10 text-solar-500" aria-hidden />
        <h1 className="mt-4 text-xl font-bold">Acceso Personal Operativo</h1>
        <p className="mt-1 text-sm text-gray-400">
          Panel interno de Apex Solar. Ingresa el PIN de demostración.
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="mt-6"
        >
          <label className="block">
            <span className="text-sm font-medium text-gray-200">PIN de acceso</span>
            <span className="relative mt-1 block">
              <KeyRound
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
                aria-hidden
              />
              <input
                type="password"
                inputMode="numeric"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setError(false);
                }}
                placeholder="••••"
                className={`w-full rounded-lg border bg-navy-950 px-9 py-2.5 text-sm tracking-widest focus:ring-1 focus:ring-solar-500 focus:outline-none ${
                  error ? "border-red-400" : "border-navy-800"
                }`}
                aria-label="PIN de acceso"
              />
            </span>
            {error ? (
              <span className="mt-1 block text-xs text-red-400">
                PIN incorrecto. Vuelve a intentarlo.
              </span>
            ) : null}
          </label>
          <p className="mt-3 rounded-lg bg-navy-950 px-3 py-2 text-xs text-gray-400">
            Demo — PIN: <span className="font-mono font-semibold text-solar-400">{ADMIN_PIN}</span>{" "}
            (control de acceso de demostración, no seguridad real). También puedes usar{" "}
            <code className="font-mono text-solar-400">/admin?demo=1</code> para omitirlo.
          </p>
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-solar-500 py-2.5 font-semibold text-navy-950 transition hover:bg-solar-400"
          >
            Entrar al panel
          </button>
        </form>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-solar-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver a la Landing Pública
        </Link>
      </div>
    </div>
  );
}
