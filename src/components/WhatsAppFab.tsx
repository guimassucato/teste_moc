const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.31.244-.658.244-1.003 0-.244 0-.488-.115-.692-.144-.345-1.488-.974-1.832-1.117" />
    <path d="M16.176 4C9.55 4 4.137 9.412 4.137 16.04c0 2.262.63 4.466 1.832 6.385L4 28.398l6.115-1.978a12.04 12.04 0 0 0 6.06 1.633c6.629 0 12.04-5.412 12.04-12.04S22.804 4 16.176 4m0 21.84a9.78 9.78 0 0 1-5.412-1.632l-.387-.23-3.797 1.23 1.23-3.7-.244-.402a9.83 9.83 0 0 1-1.504-5.225c0-5.469 4.445-9.914 9.914-9.914s9.913 4.445 9.913 9.914-4.445 9.914-9.913 9.914" />
  </svg>
);

const PHONE = "554430328480";
const MESSAGE = "Olá! Gostaria de saber mais sobre as soluções da MOC Corporativo.";

export function WhatsAppFab() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="hidden sm:inline-block whitespace-nowrap rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-sm font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Fale conosco no WhatsApp
      </span>
      <span className="btn-glow relative flex items-center justify-center w-14 h-14 rounded-full text-brand-dark transition-transform duration-300 hover:scale-110">
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{
            background: "color-mix(in oklab, var(--color-brand-primary) 45%, transparent)",
            animationDuration: "2.4s",
          }}
        />
        <WhatsAppIcon className="relative w-7 h-7" />
      </span>
    </a>
  );
}
