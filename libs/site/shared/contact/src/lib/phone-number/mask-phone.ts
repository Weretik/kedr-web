/** The start of a phone number: the last four digits are replaced by an ellipsis. */
export function maskPhone(display: string): string {
  return `${display.replace(/[\s()-]*(?:\d[\s()-]*){4}$/, '')} …`;
}
