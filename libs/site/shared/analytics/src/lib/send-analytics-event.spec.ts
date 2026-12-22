import { sendAnalyticsEvent } from './send-analytics-event';

afterEach(() => {
  delete window.gtag;
});

describe('sendAnalyticsEvent', () => {
  it('passes the event to gtag', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    sendAnalyticsEvent({ name: 'click_phone' });
    expect(gtag).toHaveBeenCalledWith('event', 'click_phone', {});
  });

  it('does nothing when Google Analytics is not connected', () => {
    expect(() => sendAnalyticsEvent({ name: 'click_phone' })).not.toThrow();
  });

  it('never breaks the page when gtag throws', () => {
    window.gtag = () => {
      throw new Error('blocked');
    };
    expect(() => sendAnalyticsEvent({ name: 'click_phone' })).not.toThrow();
  });
});
