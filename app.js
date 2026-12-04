'use strict';

/*
 * Catálogo público da Notile.
 * Somente aplicativos com releases oficiais ativos devem constar aqui.
 * Não cadastrar projetos em desenvolvimento ou sem pacote publicado.
 */

const aplicativos = [
  {
    id: 'notile-date',
    nome: 'Notile Date',
    versao: '0.1.0',
    plataforma: 'Android',
    status: 'Lançado',
    releaseUrl: 'https://github.com/Elitonr65/notile-downloads/releases/tag/v0.1.0',
    downloadUrl: 'https://github.com/Elitonr65/notile-downloads/releases/download/v0.1.0/NotileDate-0.1.0-release.apk',
  },
  {
    id: 'notile-cash',
    nome: 'NOTILE CASH',
    versao: '1.0.2',
    plataforma: 'Android 7.0+',
    status: 'Lançado',
    releaseUrl: 'https://github.com/Elitonr65/notile-downloads/releases/tag/notile-cash-v1.0.2',
    downloadUrl: 'https://github.com/Elitonr65/notile-downloads/releases/download/notile-cash-v1.0.2/NotileCash-1.0.2.apk',
  },
];

const navToggle = document.querySelector('#navToggle');
const siteNav = document.querySelector('#siteNav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const aberto = navToggle.getAttribute('aria-expanded') === 'true';

    navToggle.setAttribute('aria-expanded', String(!aberto));
    navToggle.setAttribute(
      'aria-label',
      aberto ? 'Abrir menu' : 'Fechar menu'
    );

    siteNav.classList.toggle('is-open', !aberto);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

const year = document.querySelector('#currentYear');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

window.notileCatalogo = aplicativos.map((app) => ({
  id: app.id,
  nome: app.nome,
  versao: app.versao,
  plataforma: app.plataforma,
  status: app.status,
  releaseUrl: app.releaseUrl,
  downloadUrl: app.downloadUrl,
  disponivel: true,
}));