// Mostrar formulario y confirmación en una ventana
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  title: string;  // Título ventana
  isOpen: boolean;  // Controla si se abre
  onClose: () => void;  // Permite cerrarla
  children: ReactNode;   // Contenido de dentro
}

export default function Modal({title, isOpen, onClose, children,}: ModalProps) {
    
    // Permite acceder al elemento dialog
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Abre o cierra la ventana cuando cambia isOpen
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }

        return () => {
            if (dialog.open) dialog.close();
        };
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            aria-label={title}
            onCancel={(event) => { event.preventDefault(); onClose();}}
            className="m-auto w-11/12 max-w-lg rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
        >
        <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-gray-900"> {title} </h2>

            <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana"
                className="rounded-lg px-3 py-1 text-xl text-gray-600 hover:bg-gray-100"
            > X </button>
        </div>

        {children}
        </dialog>
    );
}
