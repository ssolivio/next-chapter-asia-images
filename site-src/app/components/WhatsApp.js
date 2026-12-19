// Floating WhatsApp button. Shows once NEXT_PUBLIC_WHATSAPP_NUMBER is set (digits only, with country code).
export const WA_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export default function WhatsApp() {
  if (!WA_NUMBER) return null;
  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi Next Chapter Asia, I have a question about moving.')}`;
  return (
    <a className="wa" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.7 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5zm0 1.9a7.5 7.5 0 1 1-3.9 13.9l-.4-.2-2.8.7.8-2.7-.3-.4A7.5 7.5 0 0 1 12 4.4zM9 7.6c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.5 2.6 1 3.1.8 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.5-.3-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.2-1.2-.4-2.2-1.4-.8-.8-1.4-1.7-1.5-2-.2-.3 0-.4.1-.6l.5-.5.2-.4c.1-.2 0-.4 0-.5l-.8-1.9C9.4 7.7 9.2 7.6 9 7.6z" /></svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
