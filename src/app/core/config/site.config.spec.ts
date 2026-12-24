import { SITE, whatsappUrl } from './site.config';

describe('whatsappUrl', () => {
  it('builds a wa.me link with the configured number and encoded text', () => {
    expect(whatsappUrl('Hola Guy')).toBe(`https://wa.me/${SITE.whatsappNumber}?text=Hola%20Guy`);
  });
});
