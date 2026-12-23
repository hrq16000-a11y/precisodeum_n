/**
 * ROUTE INTEGRITY TESTS — BLINDAGEM DE ROTAS
 * 
 * Garante que todas as rotas críticas existem e seus componentes
 * permanecem montados no registro real. Novos módulos NÃO devem remover rotas existentes.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import * as ts from 'typescript';

// Snapshot of all routes that MUST exist
const PROTECTED_ROUTES = [
  '/',
  '/index',
  '/buscar',
  '/categoria/:slug',
  '/profissional/:slug',
  '/login',
  '/cadastro',
  '/vagas',
  '/vaga/:slug',
  '/dashboard',
  '/dashboard/perfil',
  '/dashboard/servicos',
  '/dashboard/avaliacoes',
  '/dashboard/leads',
  '/dashboard/plano',
  '/dashboard/minha-pagina',
  '/dashboard/vagas',
  '/dashboard/comunidade',
  '/dashboard/notificacoes',
  '/admin',
  '/admin/prestadores',
  '/admin/avaliacoes',
  '/admin/usuarios',
  '/admin/categorias',
  '/admin/estatisticas',
  '/admin/cidades',
  '/admin/configuracoes',
  '/admin/patrocinadores',
  '/admin/servicos-populares',
  '/admin/faq',
  '/admin/metatags',
  '/admin/destaques',
  '/admin/comunidade',
  '/admin/vagas',
  '/admin/blog',
  '/admin/crm-patrocinadores',
  '/admin/slots-anuncios',
  '/admin/auditoria',
  '/admin/backup',
  '/admin/lixeira',
  '/admin/hero-banners',
  '/admin/pwa',
  '/blog',
  '/blog/:slug',
  '/servico/:slug',
  '/servico-detalhe/:id',
  '/cidade/:slug',
  '/cidades',
  '/categorias',
  '/faq',
  '/privacidade',
  '/termos',
  '/cookies',
  '/sobre',
  '/reset-password',
  '/sitemap',
  '/sitemap.xml',
  '/sponsor-panel',
  '/sponsor-panel/banners',
  '/sponsor-panel/campanhas',
  '/sponsor-panel/metricas',
  '/sponsor-panel/contratos',
  '/sponsor-panel/notificacoes',
  '/sponsor-panel/dados',
  '/:slug',
  '*',
] as const;

// Inspect the route fragments actually wired into <Routes> without importing
// pages or creating a Supabase client in the integrity test.
function readSource(path: string) {
  return ts.createSourceFile(path, readFileSync(path, 'utf-8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

function registeredRoutePaths(): string[] {
  const appPath = resolve('src/App.tsx');
  const app = readSource(appPath);
  const registryNodes: ts.JsxElement[] = [];
  function collectRegistries(node: ts.Node) {
    if (ts.isJsxElement(node) && node.openingElement.tagName.getText(app) === 'Routes') registryNodes.push(node);
    ts.forEachChild(node, collectRegistries);
  }
  collectRegistries(app);
  expect(registryNodes, 'Exactly one mounted <Routes> registry').toHaveLength(1);

  const paths: string[] = [];
  function collectPaths(node: ts.Node, source: ts.SourceFile) {
    if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(source) === 'Route') {
      const attr = node.attributes.properties.find(
        (value): value is ts.JsxAttribute => ts.isJsxAttribute(value) && value.name.getText(source) === 'path'
      );
      expect(attr?.initializer && ts.isStringLiteral(attr.initializer), 'Route must declare a literal path').toBe(true);
      if (attr?.initializer && ts.isStringLiteral(attr.initializer)) paths.push(attr.initializer.text);
    }
    ts.forEachChild(node, child => collectPaths(child, source));
  }

  for (const child of registryNodes[0].children) {
    if (ts.isJsxText(child)) {
      expect(child.getText(app).trim(), 'Only whitespace may separate route fragments').toBe('');
      continue;
    }
    if (ts.isJsxElement(child) || ts.isJsxSelfClosingElement(child)) {
      collectPaths(child, app);
      continue;
    }
    if (!ts.isJsxExpression(child) || !child.expression) continue;
    expect(ts.isIdentifier(child.expression), 'Route fragment must be an identifiable mounted import').toBe(true);
    if (!ts.isIdentifier(child.expression)) continue;
    const name = child.expression.text;
    const imported = app.statements.flatMap(statement => {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) return [];
      const bindings = statement.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) return [];
      return bindings.elements.filter(element => element.name.text === name).map(element => ({
        path: statement.moduleSpecifier.getText(app).slice(1, -1),
        exported: element.propertyName?.text ?? element.name.text,
      }));
    });
    expect(imported, `Fragment "${name}" must be imported once`).toHaveLength(1);
    expect(imported[0].path.startsWith('./app-routing/'), 'Route fragment must come from routing domain').toBe(true);
    const module = readSource(resolve(dirname(appPath), imported[0].path + '.tsx'));
    const declarations = module.statements.flatMap(statement => {
      if (!ts.isVariableStatement(statement) || !statement.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword)) return [];
      return statement.declarationList.declarations.filter(declaration =>
        ts.isIdentifier(declaration.name) && declaration.name.text === imported[0].exported
      );
    });
    expect(declarations, `Fragment "${name}" must have one exported declaration`).toHaveLength(1);
    expect(declarations[0].initializer, `Fragment "${name}" must contain route elements`).toBeDefined();
    collectPaths(declarations[0].initializer!, module);
  }
  return paths;
}

describe('Route registry integrity', () => {
  it('mounted route registry contains all protected routes', () => {
    const paths = registeredRoutePaths();
    for (const route of PROTECTED_ROUTES) {
      expect(paths, `Protected route "${route}" must be mounted`).toContain(route);
    }
  });

  it('keeps all existing route entries unique and wildcard last', () => {
    const paths = registeredRoutePaths();
    expect(PROTECTED_ROUTES).toHaveLength(66);
    expect(paths.length).toBeGreaterThanOrEqual(PROTECTED_ROUTES.length);
    for (let index = 1; index < PROTECTED_ROUTES.length; index++) {
      expect(paths.indexOf(PROTECTED_ROUTES[index])).toBeGreaterThan(paths.indexOf(PROTECTED_ROUTES[index - 1]));
    }
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.at(-1)).toBe('*');
  });
});
