// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeCatppuccin from 'starlight-theme-catppuccin';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Slash Documentation',
			description: 'Biblioteca reativa sem VDOM — htm + hyper + reactive signals',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/ezbug/slash' }
			],
			plugins: [
				starlightThemeCatppuccin({
					flavor: 'mocha',
					accent: 'mauve'
				})
			],
			sidebar: [
				{
					label: 'Introdução',
					items: [
						{ label: 'Conceitos Core', slug: 'intro/conceitos-core' },
						{ label: 'Instalação e Setup', slug: 'intro/instalacao' },
					],
				},
				{
					label: 'Fundamentos',
					items: [
						{ label: 'Renderização Básica', slug: 'fundamentos/renderizacao' },
						{ label: 'Sistema de Estado', slug: 'fundamentos/estado' },
						{ label: 'Batch Updates', slug: 'fundamentos/batch' },
						{ label: 'Componentes', slug: 'fundamentos/componentes' },
					],
				},
				{
					label: 'Recursos Avançados',
					items: [
						{ label: 'Roteamento', slug: 'avancado/router' },
						{ label: 'Formulários', slug: 'avancado/forms' },
						{ label: 'Error Handling', slug: 'avancado/error-handling' },
						{ label: 'Server-Side Rendering', slug: 'avancado/ssr' },
						{ label: 'Data Loading', slug: 'avancado/data-loading' },
						{ label: 'Hydration', slug: 'avancado/hydration' },
					],
				},
				{
					label: 'Guias',
					items: [
						{ label: 'Developer Experience', slug: 'guias/dev-experience' },
						{ label: 'Performance', slug: 'guias/performance' },
						{ label: 'Exemplos Práticos', slug: 'guias/exemplos' },
					],
				},
				{
					label: 'Referência',
					items: [
						{ label: 'API Reference', slug: 'referencia/api' },
						{ label: 'Comparações', slug: 'referencia/comparacoes' },
						{ label: 'Migração', slug: 'referencia/migracao' },
					],
				},
			],
		}),
	],
});
