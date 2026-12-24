// Notificación de confirmación
interface NotificationProps {

  message: string;
  onClose: () => void;

}

export default function Notification({message, onClose}: NotificationProps) {

    return (
        <div className="fixed bottom-6 left-4 right-4 z-50 mx-auto flex max-w-md items-center gap-3 
            rounded-2xl bg-soft-green p-4 text-primary shadow-lg"
        >
            <span aria-hidden="true" className="text-xl">✓</span>

            <p role="status" className="flex-1 font-medium">{message}</p>

            <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar notificación"
                className="rounded-lg px-2 py-1 hover:bg-surface"
            > X
            </button>
        </div>
    );
}