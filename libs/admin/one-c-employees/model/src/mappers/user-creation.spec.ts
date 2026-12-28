import { userCreation } from './user-creation';

const employee = (email: string | null) => ({ id: 'АлЛуб', name: 'АлЛуб', email, phone: null });

describe('userCreation', () => {
  it('needs an email', () => {
    expect(userCreation(employee(null), [])).toBe('noEmail');
    expect(userCreation(employee('  '), [])).toBe('noEmail');
  });

  it('does not offer a second user for the same email in another letter case', () => {
    expect(userCreation(employee('U1@Example.com'), ['u1@example.com'])).toBe('exists');
  });

  it('offers a user for a free email', () => {
    expect(userCreation(employee('u2@example.com'), ['u1@example.com'])).toBe('possible');
  });
});
