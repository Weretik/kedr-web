import type { OneCEmployee, OneCEmployeeWithEmail } from '../entities/one-c-employee';

/** Whether an admin user can be made from an employee, and why not. */
export type UserCreation = 'possible' | 'noEmail' | 'exists';

const normalized = (email: string) => email.trim().toLowerCase();

/** An email belongs to one user, so an employee whose email a user already has is not offered again. */
export function userCreation(employee: OneCEmployee, userEmails: readonly string[]): UserCreation {
  const { email } = employee;
  if (!email?.trim()) return 'noEmail';
  return userEmails.some((used) => normalized(used) === normalized(email)) ? 'exists' : 'possible';
}

export const hasEmail = (employee: OneCEmployee): employee is OneCEmployeeWithEmail =>
  Boolean(employee.email?.trim());
