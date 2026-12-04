'use strict';

/*
 * Catálogo oficial da Notile.
 *
 * Não informe URLs fictícias.
 * Um endereço de download só deve ser configurado depois de validar
 * o arquivo final, sua assinatura, versão, integridade e compatibilidade.
 *
 * Enquanto downloadUrl for null, o aplicativo não possui download
 * público configurado neste catálogo.
 */

const aplicativos = [
  {
    id: 'notile-date',
    nome: 'Notile Date',
    descricao:
      'Controle de validade de produtos, lembretes locais e histórico de movimentações.',
    plataforma: 'Android',
    status: 'Disponível',
    downloadUrl: 'https://github.com/Elitonr65/notile-downloads/releases/download/v0.1.0/NotileDate-0.1.0-release.apk',
  },
  {
    id: 'notile-cash',
    nome: 'NOTILE CASH',
    descricao:
      'Controle de pedidos, ganhos, metas e relatórios financeiros.',
    plataforma: 'Android',
    status: 'Disponível',
    downloadUrl: 'https://github.com/Elitonr65/notile-downloads/releases/download/notile-cash-v1.0.2/NotileCash-1.0.2.apk',
  },
  {
    id: 'notile-control',
    nome: 'Notile Control',
    descricao:
      'Informações da versão pública serão divulgadas após a validação do pacote.',
    plataforma: 'Versão a confirmar',
    status: 'Em preparação',
    downloadUrl: null,
  },
  {
    id: 'notile-time',
    nome: 'Notile Time',
    descricao:
      'Informações de distribuição serão publicadas quando a versão estiver pronta.',
    plataforma: 'Versão a confirmar',
    status: 'Em preparação',
    downloadUrl: null,
  },
  {
    id: 'notile-time-offline',
    nome: 'Notile Time Offline',
    descricao:
      'Informações de distribuição serão publicadas quando a versão estiver pronta.',
    plataforma: 'Versão a confirmar',
    status: 'Em preparação',
    downloadUrl: null,
  },
];

/* Menu para dispositivos móveis */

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

/* Atualiza o ano do rodapé automaticamente */

const year = document.querySelector('#currentYear');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

/*
 * Disponibilidade resumida para futuras integrações.
 * O catálogo visual continua disponível sem JavaScript.
 */

window.notileCatalogo = aplicativos.map(
  ({ id, nome, plataforma, status, downloadUrl }) => ({
    id,
    nome,
    plataforma,
    status,
    disponivel:
      typeof downloadUrl === 'string' &&
      /^https:\/\//i.test(downloadUrl),
  })
);