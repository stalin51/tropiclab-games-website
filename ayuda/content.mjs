export const HELP_ORIGIN = 'https://tropiclabgames.com';
export const HELP_CONTACT = 'contacto@tropiclabgames.com';
export const GAMES = [{ id: 'hurry-match-arena', name: 'Hurry Match Arena', image: '/assets/images/hma/app-icon-128.webp', imageSrcSet: '/assets/images/hma/app-icon-128.webp 128w, /assets/images/hma/app-icon-256.webp 256w, /assets/images/hma/app-icon.webp 512w', logo: '/assets/images/hma/logo-transparent-480.webp', logoSrcSet: '/assets/images/hma/logo-transparent-480.webp 480w, /assets/images/hma/logo-transparent-960.webp 960w, /assets/images/hma/logo-transparent.webp 1448w', featureImage: '/assets/images/hma/feature-graphic.webp', description: { es: 'Encuentra respuestas y vuelve a la arena.', en: 'Find an answer and get back to the arena.' } }];
export const CATEGORIES = [
  { id: 'account', es: 'Cuenta e inicio de sesión', en: 'Account & sign-in' },
  { id: 'leaderboards', es: 'Clasificaciones y rankings', en: 'Leaderboards & rankings' },
  { id: 'connection', es: 'Conexión y sincronización', en: 'Connection & synchronization' },
  { id: 'progress', es: 'Progreso y recompensas', en: 'Progress & rewards' },
  { id: 'purchases', es: 'Compras y anuncios', en: 'Purchases & ads' },
  { id: 'multiplayer', es: 'Multijugador', en: 'Multiplayer' },
  { id: 'technical', es: 'Problemas técnicos', en: 'Technical issues' },
];
export const ARTICLES = [{
  id: 'LeaderboardPrivacy', slug: 'ranking-privado', game: 'hurry-match-arena', category: 'leaderboards', status: 'published', updated: '2026-12-02', featured: true, related: [],
  sources: ['https://developer.android.com/games/pgs/leaderboards#public_and_social_leaderboards', 'https://support.google.com/googleplay/answer/16562063'],
  languages: {
    es: {
      keywords: 'privacidad posición ranking perfil público privado',
      title: '¿Por qué no aparezco en el ranking online?',
      description: 'Tu puntuación personal puede existir aunque no tengas una posición pública. Revisa las opciones de visibilidad de Play Juegos a tu ritmo.',
      seoTitle: 'No aparezco en el ranking online de HMA | Ayuda TropicLab Games',
      symptoms: ['Ves tu puntuación, pero junto a tu nombre aparece un guion (—).', 'Otros jugadores no encuentran tu nombre en la clasificación pública.'],
      causes: ['HMA muestra tanto la clasificación pública como tu puntuación personal. Tener un récord no significa que tengas una posición pública.', 'Google Play Juegos permite elegir quién ve tu actividad. Si no la compartes públicamente, puedes quedar fuera del ranking público. La ausencia de posición, por sí sola, no confirma que tu perfil sea privado.'],
      voluntary: 'Tú decides. Hacer público el perfil es opcional y permite que otras personas vean información de tu actividad de juegos. Puedes mantenerlo privado: no te impedirá jugar ni recibir recompensas válidas.',
      steps: [
        { id: 'play-profile', title: 'Abre Google Play y toca tu foto de perfil.', text: 'Usa la cuenta con la que juegas HMA. No necesitas cambiar de cuenta ni volver a instalar el juego.' },
        { id: 'play-games-settings', title: 'Busca los ajustes de tu perfil de Play Juegos.', text: 'La ruta indicada por Google es Ajustes → General → Perfil de Play Juegos. Los nombres pueden variar según tu versión.' },
        { id: 'privacy', title: 'Entra en Privacidad y ajustes.', text: 'Revisa la visibilidad que has elegido. Si no encuentras esta ruta, usa la alternativa de Ajustes de Android que aparece más abajo.' },
        { id: 'visibility', title: 'Elige Perfil público solo si quieres compartir tu actividad.', text: 'Lee qué información se hará visible antes de decidir. Mantener el perfil privado también es una opción válida.' },
        { id: 'hma-refresh', title: 'Regresa a HMA y vuelve a consultar Clasificaciones → Online.', text: 'Compara el mismo tipo y periodo: Puntos o Tiempo; Hoy, Semana o Todos. Google puede tardar en reflejar el cambio; no hay un plazo inmediato garantizado.' },
      ],
      alternateTitle: 'Si no encuentras esa opción',
      alternate: 'En Ajustes de Android, busca Google → Todos los servicios → Play Juegos → Privacidad y ajustes. La ruta depende del dispositivo y de la versión de Google Play. La ayuda oficial de Google enlazada abajo tiene las instrucciones actuales.',
      expected: 'Cuando Google devuelva una posición pública válida, HMA mostrará su número. Otros jugadores podrán encontrar la entrada si consultan el mismo ranking y periodo. No calculamos ni asignamos puestos artificiales.',
      troubleshooting: ['Comprueba que la cuenta de Play Juegos sea la misma que usas en HMA.', 'Si no tienes puntuación registrada, completa una partida Arcade normal con la cuenta sincronizada. Las partidas de práctica no envían puntuaciones online.', 'Si aparece un error de conexión o de inicio de sesión, resuélvelo primero: no significa que tu perfil sea privado.', 'Si aún no cambia, vuelve a consultar más tarde y revisa la ayuda oficial. No borres datos del juego ni crees otra cuenta para intentar arreglarlo.', 'Para pedir ayuda, envíanos la versión del juego, el modelo del teléfono, el periodo elegido y una captura sin datos personales. Nunca envíes contraseñas, códigos de acceso ni recibos completos.'],
    },
    en: {
      keywords: 'privacy rank leaderboard public private profile',
      title: 'Why am I not appearing on the online leaderboard?',
      description: 'Your personal score can exist without a public rank. Review your Play Games visibility options at your own pace.',
      seoTitle: 'Missing from the HMA online leaderboard | TropicLab Games Help',
      symptoms: ['You can see your score, but a dash (—) appears next to your name instead of a rank.', 'Other players cannot find you on the public leaderboard.'],
      causes: ['HMA displays both the public leaderboard and your personal score. Having a score does not necessarily mean you have a public rank.', 'Google Play Games lets you choose who can see your activity. If you do not share it publicly, you may be absent from the public leaderboard. A missing rank alone does not prove your profile is private.'],
      voluntary: 'Your choice. Making your profile public is optional and lets other people see information about your gaming activity. You can keep it private: that will not prevent you from playing or earning valid rewards.',
      steps: [
        { id: 'play-profile', title: 'Open Google Play and tap your profile picture.', text: 'Use the account you play HMA with. You do not need to switch accounts or reinstall the game.' },
        { id: 'play-games-settings', title: 'Find your Play Games profile settings.', text: 'Google currently lists Settings → General → Play Games Profile. Labels may differ on your version.' },
        { id: 'privacy', title: 'Open Privacy & settings.', text: 'Review your current visibility. If this route is missing, try the Android Settings alternative below.' },
        { id: 'visibility', title: 'Choose Public profile only if you want to share your activity.', text: 'Read what will become visible before deciding. Keeping your profile private is a valid choice too.' },
        { id: 'hma-refresh', title: 'Return to HMA and open Rankings → Online again.', text: 'Compare the same type and period: Points or Time; Today, Week or All time. Google may take time to reflect the change; an immediate update is not guaranteed.' },
      ],
      alternateTitle: 'If you cannot find the option',
      alternate: 'In Android Settings, look for Google → All services → Play Games → Privacy & settings. The route depends on your device and Google Play version. The official Google help linked below has current instructions.',
      expected: 'When Google returns a valid public rank, HMA will show its number. Other players can find the entry when viewing the same leaderboard and period. We do not calculate or assign artificial ranks.',
      troubleshooting: ['Check that your Play Games account is the one you use in HMA.', 'If no score has been recorded, finish a normal Arcade run with your account synchronized. Practice runs do not submit online scores.', 'Resolve any connection or sign-in error first: an error does not mean your profile is private.', 'If it still has not changed, check again later and review Google’s official help. Do not clear your game data or create a different account to fix this.', 'To request help, send the game version, phone model, selected period and a screenshot without personal data. Never send passwords, access codes or complete receipts.'],
    },
  },
}];
export function publishedArticles(game = null) { return ARTICLES.filter(article => article.status === 'published' && (!game || article.game === game)); }
export function articlePath(article) { return `/ayuda/${article.game}/${article.slug}/`; }
export function helpUrl(path, language = 'es') { return `${path}?lang=${language === 'en' ? 'en' : 'es'}`; }
export function normalizeSearch(value) { return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase(); }
export function searchArticles(query, language = 'es', game = null, category = '') {
  const words = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  return publishedArticles(game).filter(article => {
    if (category && category !== article.category) return false;
    const data = article.languages[language] || article.languages.es;
    const text = normalizeSearch([GAMES.find(item => item.id === article.game)?.name, data.title, data.description, data.keywords, ...data.symptoms, ...data.causes].join(' '));
    return words.every(word => text.includes(word));
  });
}
