export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

/** Escapes a contact-form message and turns its line breaks into <br /> tags. */
export function messageToHtml(message: string): string {
  return escapeHtml(message).replace(/\r\n|\r|\n/g, '<br />');
}
