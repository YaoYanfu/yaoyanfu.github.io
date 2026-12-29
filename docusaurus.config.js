// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const mascotModes = new Set(['chie', 'live2d', 'off']);
const mascotMode = mascotModes.has(process.env.MASCOT_MODE)
  ? process.env.MASCOT_MODE
  : 'chie';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Yves Yao',
  tagline: 'Writing code, exploring AI, documenting life.',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://yaoyanfu.github.io',
  baseUrl: '/',

  organizationName: 'YaoYanfu',
  projectName: 'yaoyanfu.github.io',

  onBrokenLinks: 'throw',

  customFields: {
    mascotMode,
  },

  plugins: [
    mascotMode === 'live2d' ? './plugins/live2d-plugin' : null,
    './plugins/blog-nav-plugin',
    [
      '@docusaurus/plugin-ideal-image',
      { quality: 80, max: 1440, steps: 3, disableInDev: true },
    ],
    [
      '@easyops-cn/docusaurus-search-local',
      { indexDocs: false, indexBlog: true, indexPages: true, language: ['en', 'zh'], hashed: true },
    ],
  ].filter(Boolean),

  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
    { tagName: 'link', attributes: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;1,14..32,400;1,14..32,500;1,14..32,600&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Fraunces:opsz,wght,SOFT@9..144,400..700,0..100&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap' } },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          showReadingTime: true,
          // 侧边栏由 blog-nav-plugin + src/theme/BlogSidebar 接管，这里放开数据范围，
          // 避免框架自带的「最近 N 篇」限制漏掉分类内容；展示数量由前端控制。
          blogSidebarCount: 'ALL',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: [require.resolve('katex/dist/katex.min.css'), './src/css/custom.css'],
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/logo.png',
    colorMode: {
      // 站点只提供亮色主题：固定 light、关闭导航栏明暗切换、不跟随系统。
      defaultMode: 'light',
      respectPrefersColorScheme: false,
      disableSwitch: true,
    },
    navbar: {
      title: 'Yves Yao',
      items: [
        {to: '/', label: 'Home', position: 'left', exact: true},
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/research', label: 'Research', position: 'left'},
        {to: '/project', label: 'Project', position: 'left'},
        // {to: '/dashboard', label: 'Dashboard', position: 'left'},
        { type: 'custom-languageToggle', position: 'right' },
      ],
    },
    footer: {
      links: [
        {
          title: 'Nav',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'Research', to: '/research' },
            { label: 'Project', to: '/project' },
            // { label: 'Dashboard', to: '/dashboard' },
          ],
        },
        {
          title: 'About',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/YaoYanfu',
            },
          ],
        },
      ],
      copyright: 'Copyright (c) Yves Yao',
    },
    prism: {
      theme: prismThemes.github,
    },
  },
};

export default config;
