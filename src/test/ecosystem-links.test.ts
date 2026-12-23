import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ecosystemLinks } from '../lib/ecosystem-links';

describe('public ecosystem footer links', () => {
  it('sends Encontre um Técnico visitors to the canonical Brazilian domain', () => {
    const links = ecosystemLinks.filter(link => link.name === 'Encontre um Técnico');
    expect(links).toEqual([{ name: 'Encontre um Técnico', url: 'https://www.encontreumtecnico.com.br/' }]);
  });

  it('renders ecosystem destinations from the shared configuration', () => {
    const footer = readFileSync('src/components/Footer.tsx', 'utf-8');
    expect(footer).toContain("import { ecosystemLinks } from '@/lib/ecosystem-links'");
    expect(footer).toContain('ecosystemLinks.map((link)');
    expect(footer).toContain('<a href={link.url}');
  });
});
