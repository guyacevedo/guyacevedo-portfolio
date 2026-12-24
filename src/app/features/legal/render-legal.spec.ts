import { renderLegal } from './render-legal';

describe('renderLegal', () => {
  const source = [
    '# Título',
    '',
    '**Última actualización:** diciembre de 2026',
    '',
    '## 1. Sección',
    'Ver la [política](./politica-tratamiento-datos).',
    '',
    '| A | B |',
    '|---|---|',
    '| 1 | 2 |',
  ].join('\n');

  it('extracts the update date and drops the h1', () => {
    const result = renderLegal(source);
    expect(result.updated).toBe('diciembre de 2026');
    expect(result.html).not.toContain('<h1');
    expect(result.html).not.toContain('Última actualización');
    expect(result.html).toContain('<h2>1. Sección</h2>');
  });

  it('handles English documents and the email placeholder', () => {
    const result = renderLegal(
      '# T\n\n**Last updated:** December 2026\n\nWrite to {{email}} ({{site}}). See [terms](./terms).',
      'en',
    );
    expect(result.updated).toBe('December 2026');
    expect(result.html).not.toContain('{{');
    expect(result.html).toContain('href="/en/legal/terminos"');
  });

  it('rewrites links between legal documents and supports tables', () => {
    const { html } = renderLegal(source);
    expect(html).toContain('href="/legal/tratamiento-datos"');
    expect(html).toContain('<table>');
  });
});
