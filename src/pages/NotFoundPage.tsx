// Página no encontrada
import { Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-primary">
            
            <h1 className="font-serif text-5xl font-bold">Página no encontrada</h1>

            <p className="mt-4 text-muted">No hemos encontrado la página que buscas.</p>

            <Link to="/" className="mt-6 rounded-2xl bg-primary px-6 py-3 font-semibold text-surface">
                Volver al inicio
            </Link>
        </main>
    );
}