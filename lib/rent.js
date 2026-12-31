/**
 * Rent. Owned by the treasurer's team, who reconcile it against the society's bank account:
 * see AGENTS.md before changing anything here. Money is whole pence, never a fraction.
 */
export function rentDuePence(plot) {
  return Math.max(0, plot.rentPence - plot.paidPence);
}

export function formatPence(pence) {
  const pounds = Math.floor(pence / 100);
  const rest = String(pence % 100).padStart(2, "0");
  return `£${pounds}.${rest}`;
}
