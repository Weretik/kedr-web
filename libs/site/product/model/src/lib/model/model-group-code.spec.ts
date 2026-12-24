import { modelGroupCode } from './model-group-code';

describe('model group code for Google', () => {
  it('keeps a slug that fits into 50 characters', () => {
    const slug = 'a'.repeat(50);
    expect(modelGroupCode('zavisa-flush')).toBe('zavisa-flush');
    expect(modelGroupCode(slug)).toBe(slug);
  });

  it('shortens a longer slug to a stable code within the limit', () => {
    const slug = 'rarlux-zamok-vysiachyi-z-pokrashchenoiu-volohozakhyshchenistiu';
    const code = modelGroupCode(slug);
    expect(code).toHaveLength(50);
    expect(code).toMatch(/^rarlux-zamok-vysiachyi-z-pokrashchenoiu-[a-z0-9-]+$/);
    expect(modelGroupCode(slug)).toBe(code);
  });

  it('gives different codes to long slugs with the same beginning', () => {
    const start = 'z'.repeat(60);
    expect(modelGroupCode(`${start}-khrom`)).not.toBe(modelGroupCode(`${start}-zoloto`));
  });
});
