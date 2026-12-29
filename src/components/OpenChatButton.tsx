'use client';

export const OPEN_CV_CHAT_EVENT = 'open-cv-chat';

export function OpenChatButton() {
  return (
    <button
      type="button"
      className="l-link py-1.5"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CV_CHAT_EVENT))}
    >
      Ask the CV assistant
    </button>
  );
}
