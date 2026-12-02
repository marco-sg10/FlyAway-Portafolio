export function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString();
}

export function toISOString(dateInput: string): string {
  return new Date(dateInput).toISOString();
}
