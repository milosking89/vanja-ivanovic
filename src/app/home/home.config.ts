// =====================================================================
//  POČETNA STRANICA – PODEŠAVANJA
//  Ovde menjaš šta se prikazuje na početnoj, bez diranja HTML-a.
// =====================================================================

export const HOME_CONFIG = {
  /** true = ispod bloga se prikazuju astro kockice (<app-astro-dice />) */
  showDice: false,

  hero: {
    eyebrow: 'Astrology lovers',
    title: 'Vanja Ivanović',
    subtitle: '✦ Astrolog ✦',
    imageAlt: 'Vanja Ivanović – astrolog',
  },

  /** Dugme ispod imena – prijava za newsletter */
  link: {
    show: true,
    label: 'Prijavi se za newsletter',
    url: 'https://astrologylovers.subscribepage.io',
    icon: '✉',
  },

  /** Poslednji tekst sa bloga */
  latestPost: {
    show: true,
    heading: 'Najnoviji tekst',
    allPostsLabel: 'Svi tekstovi',
    emptyText: 'Uskoro novi tekstovi – svrati ponovo! ✨',
  },

  /** Baner „Želiš da zaviriš u svoju natalnu kartu?” koji iskoči na početnoj */
  consultPopup: {
    show: true,
    delaySeconds: 10,
    /** true = kad ga posetilac zatvori, ne prikazuje se ponovo do kraja posete */
    rememberDismiss: true,
  },
};