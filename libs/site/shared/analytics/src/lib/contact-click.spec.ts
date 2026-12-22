import { contactClickEvent } from './contact-click';

const element = (html: string) => {
  const host = document.createElement('div');
  host.innerHTML = html;
  return host.querySelector('[data-target]')!;
};

describe('contactClickEvent', () => {
  it.each([
    ['tel:+380687135049', 'click_phone'],
    ['mailto:info@example.com', 'click_email'],
    ['viber://chat?number=%2B380687135049', 'click_viber'],
    ['https://t.me/+380687135049', 'click_telegram'],
    ['https://maps.app.goo.gl/abc', 'click_map'],
    ['https://www.google.com/maps/place/x', 'click_map'],
  ])('names a click on %s as %s', (href, name) => {
    expect(contactClickEvent(element(`<a href="${href}"><span data-target>x</span></a>`))).toBe(
      name,
    );
  });

  it('takes the name a button declares', () => {
    const html = '<button data-analytics-event="copy_phone"><i data-target></i></button>';
    expect(contactClickEvent(element(html))).toBe('copy_phone');
  });

  it.each([
    '<a href="/uk/contacts" data-target>x</a>',
    '<a href="https://t.me/share/url?url=x" data-target>x</a>',
    '<a href="https://www.google.com/search?q=x" data-target>x</a>',
    '<p data-target>x</p>',
  ])('ignores %s', (html) => {
    expect(contactClickEvent(element(html))).toBeNull();
  });

  it('leaves the click that only opens a hidden number to the number itself', () => {
    const html = '<a href="tel:+380687135049"><span data-phone-masked data-target>x</span></a>';
    expect(contactClickEvent(element(html))).toBeNull();
  });
});
