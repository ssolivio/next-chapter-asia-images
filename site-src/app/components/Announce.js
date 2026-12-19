import { CALL_URL } from '../../lib/config';
export default function Announce() {
  return (
    <div className="ann">Now open in the Philippines. <a href={CALL_URL} target="_blank" rel="noopener noreferrer">Book a free 20-minute call</a></div>
  );
}
