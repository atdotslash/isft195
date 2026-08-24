import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Home, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 bg-slate-50">
      <Container>
        <div className="max-w-md mx-auto text-center space-y-6 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="p-4 rounded-full bg-blue-50 text-blue-700 w-fit mx-auto">
            <AlertTriangle className="h-10 w-10 text-blue-600" />
          </div>

          <div className="space-y-2">
            <span className="text-4xl font-extrabold text-[#0A2540] font-mono">404</span>
            <h1 className="text-xl font-bold text-[#0A2540]">
              Página no encontrada
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              La página que estás buscando no existe, fue movida o se encuentra temporalmente fuera de servicio.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href="/" variant="primary" size="md" className="w-full gap-2">
              <Home className="h-4 w-4" />
              <span>Volver al inicio</span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
