(() => {
  const language = document.documentElement.lang;
  const t = (de,en,es) => ({de,en,es}[language] || de);
  const dialog = document.querySelector('#filmDialog');
  if (dialog && typeof filmData !== 'undefined') {
    const smash = {
      src:'smash-erkelenz.mp4',
      title:t('Der Smash · Erkelenz', 'The smash · Erkelenz', 'El remate · Erkelenz'),
      caption:t('Einzel · Zwei Perspektiven · 8 Sekunden · Demo-Spielstand',
                'Singles · Two camera angles · 8 seconds · Demo score',
                'Individual · Dos perspectivas · 8 segundos · Marcador de ejemplo')
    };
    filmData.match = filmData.player = smash;
    filmData.go = {
      src:'go-30-erkelenz.mp4', title:'MatchBoard GO · 00:30',
      caption:t('Der vollständige GO-Film mit Spielszenen aus Erkelenz und beispielhaften App-Ansichten.',
      'Full GO film in German, with match footage from Erkelenz and sample app screens.',
      'Vídeo completo en alemán con jugadas de Erkelenz y ejemplos de la app.')
    };
    filmData.rally = {
      src:'go-erkelenz.mp4', title:'My Moment · 00:22',
      caption:t('Ein Ballwechsel, zwei Perspektiven. Erkelenz · Demo-Spielstand · Beta-Schnitt ohne Ton.',
        'One rally, two perspectives. Erkelenz · Demo score · Silent beta edit.',
        'Una jugada, dos perspectivas. Erkelenz · Marcador de ejemplo · Edición beta sin sonido.')
    };
    const label=dialog.querySelector('.dialog-header .eyebrow');
    const original=label?.textContent;
    for (const btn of document.querySelectorAll('[data-film], [data-film-switch]')) {
      btn.addEventListener('click',()=>{
        const key=btn.dataset.film || btn.dataset.filmSwitch;
        const isSmash=filmData[key]===smash;
        dialog.classList.toggle('smash-playing', isSmash);
        if (isSmash) dialog.classList.remove('portrait');
        dialog.classList.toggle('go-rally', key==='rally');
        dialog.classList.toggle('go-playing', ['go','rally'].includes(key));
        if(label) label.textContent=['go','rally'].includes(key)?'ÉLITEREPLAY / MATCHBOARD GO':original;
      });
    }
  }
  const title=document.querySelector('#requestTitle');
  const detail=document.querySelector('#requestDetail');
  if (!title || !detail) return;
  const updateGO=()=>{
    if(!document.querySelector('[name="interest"][value="Spieler"]:checked'))return;
    title.textContent=t('MatchBoard GO für eure Matches','MatchBoard GO for your matches','MatchBoard GO para vuestros partidos');
    detail.textContent=t('Erzählt uns, wo ihr spielt. Wir zeigen euch die App, den Platzcode und die Aufstellung der beiden iPhones.',
    'Tell us where you play. We’ll show you the app, the court code and how to set up both iPhones.',
    'Contadnos dónde jugáis. Os enseñamos la app, el código de pista y cómo colocar los dos iPhone.');
  };
  document.querySelectorAll('input[name="interest"]').forEach(el=>el.addEventListener('change',updateGO));
  updateGO();
  document.querySelector('[data-go-club]')?.addEventListener('click',()=>{
    const field=document.querySelector('textarea[name="message"]');
    if(field&&!field.value.trim())field.value=t('Ich interessiere mich für MatchBoard GO in meinem Club.','I am interested in MatchBoard GO for my club.','Me interesa MatchBoard GO para mi club.');
  });
})();
