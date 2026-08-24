"use client";

import React, { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App boundary caught error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 bg-slate-50">
      <Container>
        <div className="max-w-md mx-auto text-center space-y-6 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="p-4 rounded-full bg-red-50 text-red-700 w-fit mx-auto">
            <AlertCircle className="h-10 w-10 text-red-600" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#0A2540]">
              Ocurrió un inconveniente temporal
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              No se pudo cargar la información solicitada. Podés intentar recargar la página o volver al inicio.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => reset()} variant="primary" size="md" className="w-full gap-2">
              <RotateCcw className="h-4 w-4" />
              <span>Reintentar</span>
            </Button>
            <Button href="/" variant="outline" size="md" className="w-full gap-2">
              <Home className="h-4 w-4" />
              <span>Ir al inicio</span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
