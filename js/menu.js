const bouton = document.querySelector('.menuToggle');
const menu = document.getElementById('menu-principal');

if (bouton && menu) {
  function definirEtat(ouvert) {
    bouton.setAttribute('aria-expanded', String(ouvert));
    bouton.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  function estOuvert() {
    return bouton.getAttribute('aria-expanded') === 'true';
  }

  // Clic sur le bouton : ouvre / ferme
  bouton.addEventListener('click', () => definirEtat(!estOuvert()));

  // Clic en dehors du panneau : ferme
  document.addEventListener('click', (e) => {
    if (estOuvert() && !menu.contains(e.target) && !bouton.contains(e.target)) {
      definirEtat(false);
    }
  });

  // Touche Échap : ferme et rend le focus au bouton
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && estOuvert()) {
      definirEtat(false);
      bouton.focus();
    }
  });

  // Retour en affichage large : on remet l'état à zéro
  window.matchMedia('(min-width: 701px)').addEventListener('change', (e) => {
    if (e.matches) definirEtat(false);
  });
}
