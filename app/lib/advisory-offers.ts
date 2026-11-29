/**
 * Canonical published Richard Ewing Advisory offers & timelines.
 * Mirrors published catalog on /advisory and /pricing-sprints so comparison
 * calculators use one real source of truth with zero duplicated magic numbers.
 */
export const ADVISORY_OFFERS = {
  WORKBOOK_KIT_USD: 29,
  PLAYBOOK_SYSTEM_USD: 79,
  TEARDOWN_60MIN_USD: 450,
  TEARDOWN_HOURS: 1,
  TEARDOWN_TURNAROUND_HOURS: 48,
  SPRINT_14D_USD: 2500,
  SPRINT_14D_DAYS: 14,
  SPRINT_14D_WEEKS: 2,
  BOARD_WORKSHOP_USD: 5000,
  BOARD_WORKSHOP_HOURS: 2,
  BUILD_SPRINT_21D_USD: 7500,
  BUILD_SPRINT_21D_DAYS: 21,
  BUILD_SPRINT_21D_WEEKS: 3,
  INTENSIVE_WORKSHOP_USD: 8000,
  MONTHLY_RETAINER_USD: 10000,
  PE_AUDIT_14D_USD: 15000,
  PE_AUDIT_14D_DAYS: 14,
  PE_AUDIT_14D_WEEKS: 2,
} as const;

export function formatUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return '$' + safe.toLocaleString('en-US');
}
