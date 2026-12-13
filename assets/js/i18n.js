/* ============================================================
   RCCG Sanctuaire de Louange — Sanctuary of Praise, Edmonton
   Bilingual engine: French by default, English on toggle.
   Every translatable string lives here; pages carry data-i18n
   keys only. Choice persists in localStorage ("sop-lang").
   ============================================================ */

const I18N = {
fr: {
  "meta.home": "RCCG Sanctuaire de Louange | Église francophone à Edmonton — Sanctuary of Praise",
  "meta.about": "À propos | Église RCCG francophone à Edmonton",
  "meta.pastors": "Nos pasteurs Michel et Julie Shako | RCCG Edmonton",
  "meta.sermons": "Sermons et enseignements | Église francophone à Edmonton",
  "meta.events": "Événements | Sanctuaire de Louange, église à Edmonton",
  "meta.gallery": "Galerie photos | La vie de notre église à Edmonton",
  "meta.give": "Donner | Sanctuaire de Louange, RCCG Edmonton",
  "meta.contact": "Contact et directions | Église francophone à Edmonton",

  "brand.sub": "Sanctuary of Praise · Edmonton",
  "topbar.line": "Dimanche : culte de célébration 9 h 30 – 11 h 30 · Mercredi : étude biblique 18 h – 20 h",
  "nav.home": "Accueil",
  "nav.about": "À propos",
  "nav.pastors": "Nos pasteurs",
  "nav.sermons": "Sermons",
  "nav.events": "Événements",
  "nav.gallery": "Galerie",
  "nav.give": "Donner",
  "nav.contact": "Contact",
  "nav.menu": "Ouvrir le menu",
  "lang.switch": "EN",
  "lang.label": "Switch to English",

  "cta.visit": "Planifier ma visite",
  "cta.watch": "Regarder un message",
  "cta.about": "Découvrir notre église",
  "cta.pastors": "Rencontrer nos pasteurs",
  "cta.sermons": "Tous les sermons",
  "cta.events": "Tous les événements",
  "cta.gallery": "Voir la galerie",
  "cta.give": "Donner maintenant",
  "cta.directions": "Itinéraire",
  "cta.channel": "Visiter la chaîne YouTube",
  "cta.facebook": "Suivre sur Facebook",
  "cta.group": "Rejoindre le groupe Facebook",

  "foot.about": "Paroisse bilingue (français et anglais) de la Redeemed Christian Church of God à Edmonton, en Alberta. Un lieu d'amour, de transformation et de miracles, où chacun est accueilli, aimé et respecté.",
  "foot.explore": "Explorer",
  "foot.times": "Nos rendez-vous",
  "foot.contact": "Nous joindre",
  "foot.wed": "Mercredi · Étude biblique · 18 h – 20 h",
  "foot.sun1": "Dimanche · Réunion des ouvriers · 8 h 30",
  "foot.sun2": "Dimanche · École du dimanche · 9 h",
  "foot.sun3": "Dimanche · Culte de célébration · 9 h 30 – 11 h 30",
  "foot.rights": "© 2026 RCCG Sanctuaire de Louange — Sanctuary of Praise, Edmonton. Tous droits réservés.",
  "foot.credit": "Conçu et développé par",
  "foot.follow": "Suivez-nous",

  /* ---------- Home ---------- */
  "hero.kicker": "Redeemed Christian Church of God",
  "hero.title": "Bienvenue au Sanctuaire de Louange",
  "hero.tagline": "« Jésus-Christ est le même hier, aujourd'hui, et éternellement. »",
  "hero.sub": "Une église vivante et bilingue au cœur d'Edmonton, où la Parole de Dieu est enseignée sans compromis et où chaque personne est accueillie, aimée et respectée.",
  "hero.m1l": "Culte du dimanche",
  "hero.m1v": "9 h 30 – 11 h 30",
  "hero.m2l": "École du dimanche",
  "hero.m2v": "9 h 00 – 9 h 30",
  "hero.m3l": "Étude biblique",
  "hero.m3v": "Mercredi 18 h – 20 h",
  "hero.m4l": "Adresse",
  "hero.m4v": "13407, 97 St NW",
  "hero.imgalt": "La congrégation du Sanctuaire de Louange en prière à Edmonton",

  "times.kicker": "Nos rendez-vous",
  "times.title": "Rejoignez-nous cette semaine",
  "times.lede": "Deux rendez-vous hebdomadaires, en français et en anglais, ouverts à tous. Venez comme vous êtes.",
  "t1.day": "Dimanche",
  "t1.name": "Réunion des ouvriers",
  "t1.time": "8 h 30 – 9 h 00",
  "t2.day": "Dimanche",
  "t2.name": "École du dimanche",
  "t2.time": "9 h 00 – 9 h 30",
  "t3.day": "Dimanche",
  "t3.name": "Culte de célébration",
  "t3.time": "9 h 30 – 11 h 30",
  "t4.day": "Mercredi",
  "t4.name": "Étude biblique",
  "t4.time": "18 h 00 – 20 h 00",

  "welcome.kicker": "Bienvenue",
  "welcome.title": "Vous cherchez une église vivante ?",
  "welcome.p1": "Nous nous engageons à enseigner la Parole de Dieu sans compromis, au service de toutes les nations et de toutes les générations. Nous bâtissons des fondations solides pour les nouveaux croyants et nous apprenons à chacun à vivre une vie centrée sur le Christ, selon les principes bibliques.",
  "welcome.p2": "Le Sanctuaire de Louange est un environnement rempli d'amour, où les gens se sentent accueillis, aimés et respectés. Un centre de transformation où chacun est équipé pour vivre abondamment en Christ, et une terre de miracles où le Seigneur répond aux besoins de son peuple.",
  "welcome.tag": "Venez célébrer avec nous",
  "welcome.imgalt": "Les pasteurs Michel et Julie Shako",

  "hpastors.kicker": "Nos pasteurs",
  "hpastors.title": "Les pasteurs Michel et Julie Shako",
  "hpastors.p": "Le pasteur Michel Shako est le pasteur responsable de cette paroisse bilingue (français et anglais) de la RCCG à Edmonton. Avec son épouse, la pasteure Julie Shako, il conduit la famille du Sanctuaire de Louange dans la louange, la Parole et la prière.",
  "hpastors.imgalt": "La congrégation en prière, les mains levées",

  "moments.kicker": "Moments",
  "moments.title": "La vie de l'église, en images",
  "moments.lede": "Des moments vrais de notre famille d'église. Retrouvez nos Reels et nos cultes en direct sur notre page Facebook.",
  "moments.note": "Nos moments vidéo vivent sur Facebook : touchez une image pour ouvrir les Reels du Sanctuaire de Louange.",
  "mom.1": "Étude biblique et prière",
  "mom.2": "La congrégation en prière",
  "mom.3": "Pasteur Michel Shako",
  "mom.4": "Pasteure Julie Shako",
  "mom.5": "Nos pasteurs",
  "mom.6": "La louange du dimanche",
  "mom.7": "La famille de l'église",
  "mom.8": "6e anniversaire de l'église",

  "hsermon.kicker": "Dernier message",
  "hsermon.title": "Regardez le message le plus récent",
  "hsermon.lede": "Nos cultes et enseignements sont publiés sur notre chaîne YouTube. Le message le plus récent apparaît ici automatiquement.",
  "hsermon.frame": "Dernière vidéo publiée sur la chaîne YouTube du Sanctuaire de Louange",

  "hevents.kicker": "Événements",
  "hevents.title": "Prochains rendez-vous spéciaux",
  "hevents.lede": "Veillées de prière, célébrations et rencontres spéciales : les événements annoncés sur notre Facebook apparaissent ici automatiquement.",

  "visit.kicker": "Nous rendre visite",
  "visit.title": "Nous serions heureux de vous accueillir",
  "visit.p": "13407, 97 Street NW, Edmonton, AB T5E 4C7. Les portes ouvrent dès 8 h 30 le dimanche. Une question avant de venir ? Écrivez-nous ou appelez-nous : +1 780 695 9472.",

  /* ---------- About ---------- */
  "about.kicker": "À propos",
  "about.title": "Une paroisse de la RCCG à Edmonton",
  "about.lede": "Le Sanctuaire de Louange, à Edmonton en Alberta, est l'une des paroisses de la Redeemed Christian Church of God (RCCG), qui compte aujourd'hui plus de 5 000 paroisses à travers le monde.",
  "about.imgalt": "L'intérieur de l'église pendant un culte",
  "about.story.kicker": "Notre histoire",
  "about.story.title": "Un lieu d'amour et de transformation",
  "about.p1": "Le Sanctuaire de Louange est un environnement rempli d'amour, un lieu où les gens peuvent entrer et se sentir accueillis, aimés et respectés. C'est un centre de transformation où les personnes sont équipées pour vivre abondamment en Christ et pour plaire à Dieu, et une terre de miracles où le Seigneur répond aux besoins de son peuple.",
  "about.p2": "Nous nous engageons à enseigner la Parole de Dieu sans compromis, au service de toutes les nations et de toutes les générations. Nous mettons l'accent sur des fondations solides pour les nouveaux croyants et nous enseignons à notre peuple comment vivre une vie centrée sur le Christ, selon les principes bibliques. Venez vivre la communion les uns avec les autres, et avec le Père de lumière.",
  "about.verse": "« Jésus-Christ est le même hier, aujourd'hui, et éternellement. »",
  "about.verseref": "Hébreux 13 : 8",

  "faith.title": "Notre foi, nos valeurs, nos priorités",
  "faith.1t": "Notre foi",
  "faith.1p": "Nous croyons en l'inspiration divine de la Bible, Parole infaillible de Dieu. La Trinité divine se compose de trois Personnes : le Père, le Fils et le Saint-Esprit. Nous croyons en la divinité de Jésus-Christ : sa naissance virginale, sa vie sans péché, ses enseignements, sa crucifixion, sa résurrection, son ascension et son retour glorieux sur la terre, en puissance et en gloire, pour régner.",
  "faith.2t": "Nos valeurs",
  "faith.2p": "Nous valorisons la poursuite de Dieu : nous avons soif de sa présence et nous désirons le connaître toujours plus, par l'adoration privée et publique, la Parole et la prière (Psaume 42 : 1-2 ; 63 : 1-3). Nous valorisons aussi la ressemblance au Christ : être comme le Seigneur et Sauveur dans toute notre conduite, et servir les gens comme il l'a fait, avec compassion, sous la puissance et l'onction du Saint-Esprit.",
  "faith.3t": "Nos priorités",
  "faith.3p": "Nous désirons adorer Dieu en esprit et en vérité, dans notre adoration privée comme publique : le Seigneur seul est l'objet de notre adoration. Nous désirons également annoncer activement la bonne nouvelle de Jésus-Christ à toute âme, par un engagement direct et par le soutien aux missions et à l'évangélisation.",

  "beliefs.kicker": "Ce que nous croyons",
  "beliefs.title": "La confession de foi de la RCCG",
  "beliefs.lede": "Voici la confession de foi de la Redeemed Christian Church of God, telle que notre paroisse la professe.",
  "b1.t": "L'enseignement de la Bible",
  "b1.p": "Nous croyons que toute l'Écriture, l'Ancien comme le Nouveau Testament, est écrite sous l'inspiration du Saint-Esprit, et qu'elle est la Parole infaillible de Dieu pour notre foi et notre conduite.",
  "b2.t": "Au sujet de Dieu",
  "b2.p": "Comme la Bible nous le révèle, nous croyons qu'il n'y a qu'un seul Dieu, le Créateur de toutes les créatures visibles et invisibles — Genèse 1 : 1.",
  "b2.r": "Psaume 33 : 6-9",
  "b3.t": "Au sujet de Jésus-Christ",
  "b3.p": "Nous croyons qu'il est le Fils de Dieu, celui qui a ôté nos péchés et le Sauveur du monde. Nous croyons aussi que Jésus est Dieu, et qu'il est né de la vierge Marie.",
  "b4.t": "Au sujet du Saint-Esprit",
  "b4.p": "Le Saint-Esprit est la troisième Personne de la Trinité. Il a la même puissance et la même gloire que Dieu le Père et Dieu le Fils — Jean 14 : 16-17.",
  "b5.t": "Au sujet de la Trinité",
  "b5.p": "L'œuf se compose de trois parties : le jaune, le blanc et la coquille. Malgré ces trois substances, l'œuf n'est pas trois, mais un. Ainsi, Dieu le Père, Dieu le Fils et Dieu le Saint-Esprit sont trois Personnes en un seul Dieu.",
  "b6.t": "Au sujet du diable",
  "b6.p": "Nous croyons qu'il existe un diable, qui cherche la chute de chaque homme. C'est lui qui a introduit la maladie, le péché et la mort dans le monde — Genèse 3 : 1-16.",
  "b7.t": "Au sujet de l'homme",
  "b7.p": "Dieu a créé l'homme à son image, au milieu de tout ce qu'il avait créé — Genèse 1 : 26. Dieu forma l'homme de la poussière de la terre, il souffla dans ses narines un souffle de vie, et l'homme devint une âme vivante — Genèse 2 : 7.",
  "b8.t": "La repentance envers Dieu",
  "b8.p": "La repentance est la tristesse d'un homme pieux pour ses péchés, avec la décision de s'en abstenir — Actes 3 : 19 ; 20 : 21 ; 2 Corinthiens 7 : 10 ; Marc 1 : 15 ; Ésaïe 55 : 7 ; 2 Chroniques 7 : 14 ; Ézéchiel 18 : 21.",

  "missions.kicker": "Missions",
  "missions.title": "Les missions en Afrique",
  "missions.p1": "Les missions en Afrique remontent à 1996, lorsque la pasteure Folu Adeboye, visionnaire des missions en Afrique, visita les champs de mission en Afrique de l'Ouest. Elle en revint avec un fardeau et un appel clair : les missions avaient désespérément besoin d'aide.",
  "missions.p2": "C'est ainsi qu'est né le « Comité des missions en Afrique de l'Ouest », un groupe chargé d'assister les champs de mission de la sous-région ouest-africaine, devenu depuis le mouvement des missions en Afrique de toute la RCCG.",
  "history.kicker": "Nos racines",
  "history.title": "L'histoire de la RCCG",
  "history.p1": "En juillet 1909, un fils naquit dans la famille Akindayomi, dans l'État d'Ondo, au Nigéria. Bien que cet enfant ait grandi entouré d'adorateurs d'idoles, il savait qu'il existait une puissance plus grande, et il aspirait à connaître le Dieu qui a créé la terre et tous ceux qui l'habitent.",
  "history.p2": "Cette quête de Dieu le conduisit à la Church Missionary Society, où il fut baptisé en 1927. Toujours insatisfait spirituellement, il rejoignit l'église Cherubim and Seraphim en 1931. C'est de cette recherche persévérante que naquit, en 1952, la Redeemed Christian Church of God.",
  "about.imgalt2": "Le blason de la Redeemed Christian Church of God",

  /* ---------- Pastors ---------- */
  "pastors.kicker": "Nos pasteurs",
  "pastors.title": "Pasteurs Michel et Julie Shako",
  "pastors.lede": "Le pasteur responsable et son épouse conduisent la famille bilingue du Sanctuaire de Louange à Edmonton.",
  "pastors.imgalt": "Les pasteurs Michel et Julie Shako ensemble",
  "pastors.couple.t": "Un ministère en couple",
  "pastors.couple.p": "Les pasteurs Michel et Julie Shako conduisent le Sanctuaire de Louange, paroisse bilingue de la RCCG à Edmonton. Dimanche après dimanche, mercredi après mercredi, ils enseignent la Parole de Dieu, prient avec les familles et ouvrent grand les portes à tous ceux qui cherchent une église vivante. Venez comme vous êtes : il y a une place pour vous.",
  "pm.role": "Pasteur responsable",
  "pm.name": "Pasteur Michel Shako",
  "pm.bio": "Le pasteur Michel Shako est le pasteur responsable du Sanctuaire de Louange (Sanctuary of Praise), paroisse bilingue (français et anglais) de l'Église chrétienne de Dieu rachetée (RCCG) à Edmonton. Originaire de Kindu, en République démocratique du Congo, il conduit la famille de l'église dans la louange, l'enseignement de la Parole et la prière : culte chaque dimanche, étude biblique chaque mercredi, veillées de prière et marathons de prière tout au long de l'année. Avec son épouse, la pasteure Julie Shako, il accueille chaque semaine des familles de toutes nations.",
  "pm.imgalt": "Portrait du pasteur Michel Shako",
  "pj.role": "Pasteure",
  "pj.name": "Pasteure Julie Shako",
  "pj.bio": "La pasteure Julie Shako sert aux côtés de son époux, le pasteur Michel Shako, à la tête du Sanctuaire de Louange (Sanctuary of Praise), paroisse bilingue de la RCCG à Edmonton. Affectionnément appelée « Maman Pasteur » par la famille de l'église, elle se tient aux côtés des femmes et des familles de la congrégation : la paroisse accueille notamment des rencontres de femmes, comme la conférence « Self-Esteem and the Woman ». Avec le pasteur Michel, elle reçoit les invités et ouvre la maison de Dieu à tous.",
  "pj.imgalt": "Portrait de la pasteure Julie Shako",
  "pastors.note": "Note : ces courtes présentations sont provisoires, en attendant les biographies officielles des pasteurs.",
  "pastors.cta.t": "Venez les rencontrer",
  "pastors.cta.p": "Le meilleur moyen de connaître nos pasteurs, c'est de venir célébrer avec nous ce dimanche.",

  /* ---------- Sermons ---------- */
  "sermons.kicker": "Sermons",
  "sermons.title": "Sermons et enseignements à Edmonton",
  "sermons.lede": "Tous nos cultes et enseignements sont publiés sur notre chaîne YouTube. Cette page se met à jour automatiquement : chaque nouveau message y apparaît dès sa publication.",
  "sermons.imgalt": "La congrégation pendant un culte au Sanctuaire de Louange",
  "sermons.latest": "Le plus récent en premier",
  "sermons.latest.p": "Le lecteur ci-dessous présente toujours la dernière vidéo publiée sur la chaîne, suivie des précédentes. Appuyez sur lecture pour regarder, ou ouvrez la liste pour choisir un message.",
  "sermons.frame": "Vidéos de la chaîne YouTube du Sanctuaire de Louange, de la plus récente à la plus ancienne",
  "sermons.live.t": "Nos cultes en direct",
  "sermons.live.p": "Nos services sont aussi diffusés en direct sur Facebook, sous le nom « RCCG SANCTUARY OF PRAISE », chaque dimanche et chaque mercredi aux heures des cultes.",
  "sermons.sub.t": "Ne manquez aucun message",
  "sermons.sub.p": "Abonnez-vous à la chaîne YouTube de l'église pour recevoir chaque nouveau message dès sa parution.",

  /* ---------- Events ---------- */
  "events.kicker": "Événements",
  "events.title": "Événements à venir",
  "events.lede": "Veillées de prière, célébrations et rendez-vous spéciaux de la paroisse. Cette page est alimentée automatiquement à partir des affiches publiées sur notre Facebook.",
  "events.imgalt": "La famille de l'église rassemblée",
  "ev.upcoming": "Prochains événements",
  "ev.past": "Événements passés",
  "ev.none": "Aucun événement spécial n'est annoncé pour le moment. Nos rendez-vous hebdomadaires ci-dessous ont toujours lieu, et les prochains événements annoncés sur Facebook apparaîtront ici automatiquement.",
  "ev.loading": "Chargement des événements…",
  "ev.tbc": "Date à confirmer",
  "ev.source": "Voir l'annonce sur Facebook",
  "ev.at": "au Sanctuaire de Louange, 13407, 97 St NW, Edmonton",
  "ev.weekly.t": "Chaque semaine",
  "ev.weekly.p": "Nos rendez-vous réguliers, ouverts à tous, en français et en anglais.",
  "ev.how.t": "Comment cette page se met à jour",
  "ev.how.p": "Lorsqu'un événement est annoncé par une affiche sur le Facebook de l'église, un contrôle automatique lit l'affiche et la publication, en extrait la date, l'heure, le lieu et le thème, et ajoute l'événement à cette page. Aucune intervention manuelle n'est nécessaire.",

  /* ---------- Gallery ---------- */
  "gallery.kicker": "Galerie",
  "gallery.title": "La vie de notre église à Edmonton",
  "gallery.lede": "Des photos vraies de notre congrégation : la prière, l'étude de la Parole, la louange et la famille. Aucune image d'archive, que des moments réels du Sanctuaire de Louange.",
  "gal.1": "Étude biblique et prière en semaine",
  "gal.2": "La congrégation en prière, les mains levées",
  "gal.3": "À l'intérieur de l'église",
  "gal.4": "Un moment de culte",
  "gal.5": "La louange de la congrégation",
  "gal.6": "La famille de l'église rassemblée",
  "gal.7": "Les pasteurs Michel et Julie Shako",
  "gal.8": "Pasteur Michel Shako",
  "gal.9": "Pasteure Julie Shako",
  "gal.10": "Le 6e anniversaire de l'église, 2024",
  "gallery.more.t": "Encore plus de moments",
  "gallery.more.p": "Retrouvez nos cultes en vidéo, nos Reels et nos photos récentes sur Facebook et YouTube.",

  /* ---------- Give ---------- */
  "give.kicker": "Donner",
  "give.title": "Donner avec un cœur joyeux",
  "give.lede": "Votre générosité fait avancer l'œuvre de Dieu à Edmonton : elle soutient les cultes, l'enseignement, les missions et l'aide aux familles de notre communauté.",
  "give.verse": "« Que chacun donne comme il l'a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. »",
  "give.verseref": "2 Corinthiens 9 : 7",
  "give.m1t": "Virement Interac",
  "give.m1p": "Le moyen le plus simple de donner depuis n'importe quelle banque canadienne. L'adresse courriel de l'église pour les virements sera publiée ici dès sa confirmation.",
  "give.m2t": "En personne",
  "give.m2p": "Vous pouvez donner en personne lors de nos cultes du dimanche et de l'étude biblique du mercredi, au 13407, 97 St NW, Edmonton.",
  "give.m3t": "Par la poste",
  "give.m3p": "Les dons par chèque peuvent être envoyés à l'adresse de l'église : RCCG Sanctuaire de Louange, 13407, 97 St NW, Edmonton, AB T5E 4C7.",
  "give.pending": "Coordonnées à venir",
  "give.why.t": "Pourquoi nous donnons",
  "give.why.p1": "Nous donnons parce que Dieu nous a aimés le premier. La dîme et les offrandes sont un acte d'adoration et de confiance : elles reconnaissent que tout ce que nous avons vient de lui.",
  "give.why.p2": "Chaque don, petit ou grand, est semé dans une terre qui produit des vies transformées : des familles restaurées, des nouveaux croyants affermis et une Parole annoncée à toutes les nations, ici à Edmonton.",
  "give.imgalt": "La congrégation en louange",

  /* ---------- Contact ---------- */
  "contact.kicker": "Contact",
  "contact.title": "Entrons en contact",
  "contact.lede": "Une question, un sujet de prière, ou l'envie de nous rendre visite ? Écrivez-nous, appelez-nous, ou passez nous voir ce dimanche.",
  "contact.imgalt": "Le rassemblement de l'église",
  "c.addr.t": "Adresse",
  "c.addr.v": "13407, 97 Street NW<br>Edmonton, AB T5E 4C7",
  "c.phone.t": "Téléphone",
  "c.mail.t": "Courriel",
  "c.times.t": "Heures des cultes",
  "form.name": "Votre nom",
  "form.email": "Votre courriel",
  "form.subject": "Sujet",
  "form.subject.ph": "Choisir un sujet…",
  "form.subject.1": "Question générale",
  "form.subject.2": "Demande de prière",
  "form.subject.3": "Première visite",
  "form.subject.4": "Autre",
  "form.msg": "Votre message",
  "form.send": "Envoyer le message",
  "form.note": "Ce formulaire sera relié à la messagerie de l'église au lancement du site. En attendant, écrivez-nous directement à info@sanctuaryofpraise.ca ou appelez le +1 780 695 9472.",
  "form.sent": "Merci ! Votre message a été noté. Le formulaire sera pleinement actif au lancement du site ; pour une réponse rapide, écrivez à info@sanctuaryofpraise.ca.",
  "map.title": "Carte : RCCG Sanctuaire de Louange, 13407, 97 St NW, Edmonton"
},

en: {
  "meta.home": "RCCG Sanctuary of Praise | French Church in Edmonton",
  "meta.about": "About | RCCG French Church in Edmonton",
  "meta.pastors": "Our Pastors Michel & Julie Shako | RCCG Edmonton",
  "meta.sermons": "Sermons & Teachings | French Church in Edmonton",
  "meta.events": "Events | Sanctuary of Praise Church, Edmonton",
  "meta.gallery": "Photo Gallery | Our Church Life in Edmonton",
  "meta.give": "Give | Sanctuary of Praise, RCCG Edmonton",
  "meta.contact": "Contact & Directions | French Church in Edmonton",

  "brand.sub": "Sanctuaire de Louange · Edmonton",
  "topbar.line": "Sunday: Celebration Service 9:30–11:30 AM · Wednesday: Bible Study 6:00–8:00 PM",
  "nav.home": "Home",
  "nav.about": "About",
  "nav.pastors": "Our Pastors",
  "nav.sermons": "Sermons",
  "nav.events": "Events",
  "nav.gallery": "Gallery",
  "nav.give": "Give",
  "nav.contact": "Contact",
  "nav.menu": "Open menu",
  "lang.switch": "FR",
  "lang.label": "Passer au français",

  "cta.visit": "Plan Your Visit",
  "cta.watch": "Watch a Message",
  "cta.about": "Discover Our Church",
  "cta.pastors": "Meet Our Pastors",
  "cta.sermons": "All Sermons",
  "cta.events": "All Events",
  "cta.gallery": "View the Gallery",
  "cta.give": "Give Now",
  "cta.directions": "Get Directions",
  "cta.channel": "Visit the YouTube Channel",
  "cta.facebook": "Follow on Facebook",
  "cta.group": "Join the Facebook Group",

  "foot.about": "A bilingual (French & English) parish of the Redeemed Christian Church of God in Edmonton, Alberta. A place of love, transformation and miracles, where everyone is welcomed, loved and respected.",
  "foot.explore": "Explore",
  "foot.times": "Gatherings",
  "foot.contact": "Contact",
  "foot.wed": "Wednesday · Bible Study · 6:00–8:00 PM",
  "foot.sun1": "Sunday · Workers' Meeting · 8:30 AM",
  "foot.sun2": "Sunday · Sunday School · 9:00 AM",
  "foot.sun3": "Sunday · Celebration Service · 9:30–11:30 AM",
  "foot.rights": "© 2026 RCCG Sanctuary of Praise — Sanctuaire de Louange, Edmonton. All rights reserved.",
  "foot.credit": "Designed and developed by",
  "foot.follow": "Follow us",

  /* ---------- Home ---------- */
  "hero.kicker": "Redeemed Christian Church of God",
  "hero.title": "Welcome to Sanctuary of Praise",
  "hero.tagline": "\u201CJesus Christ the same yesterday, and today, and for ever.\u201D",
  "hero.sub": "A living, bilingual church in the heart of Edmonton, teaching the uncompromising Word of God, where every person is welcomed, loved and respected.",
  "hero.m1l": "Sunday Service",
  "hero.m1v": "9:30 – 11:30 AM",
  "hero.m2l": "Sunday School",
  "hero.m2v": "9:00 – 9:30 AM",
  "hero.m3l": "Bible Study",
  "hero.m3v": "Wednesday 6 – 8 PM",
  "hero.m4l": "Address",
  "hero.m4v": "13407 97 St NW",
  "hero.imgalt": "The Sanctuary of Praise congregation in prayer in Edmonton",

  "times.kicker": "Gather With Us",
  "times.title": "Join Us This Week",
  "times.lede": "Two weekly gatherings, in French and in English, open to everyone. Come as you are.",
  "t1.day": "Sunday",
  "t1.name": "Workers' Meeting",
  "t1.time": "8:30 – 9:00 AM",
  "t2.day": "Sunday",
  "t2.name": "Sunday School",
  "t2.time": "9:00 – 9:30 AM",
  "t3.day": "Sunday",
  "t3.name": "Celebration Service",
  "t3.time": "9:30 – 11:30 AM",
  "t4.day": "Wednesday",
  "t4.name": "Bible Study",
  "t4.time": "6:00 – 8:00 PM",

  "welcome.kicker": "Welcome",
  "welcome.title": "Are You Looking for a Living Church?",
  "welcome.p1": "We are committed to teaching the uncompromising Word of God, serving all nations and generations. We emphasize building a strong foundation for new believers and teaching our people how to live a Christ-centered life through biblical principles.",
  "welcome.p2": "Sanctuary of Praise is a love-filled environment, a place where people can come in and feel welcomed, loved and respected. A center of transformation where people are equipped to live abundantly in Christ, and a miracle ground where the Lord meets the needs of His people.",
  "welcome.tag": "Come and fellowship with us",
  "welcome.imgalt": "Pastors Michel and Julie Shako",

  "hpastors.kicker": "Our Pastors",
  "hpastors.title": "Pastors Michel & Julie Shako",
  "hpastors.p": "Pastor Michel Shako is the pastor in charge of this bilingual (French & English) RCCG parish in Edmonton. Together with his wife, Pastor Julie Shako, he leads the Sanctuary of Praise family in worship, the Word and prayer.",
  "hpastors.imgalt": "The congregation in prayer, hands raised",

  "moments.kicker": "Moments",
  "moments.title": "Church Life, in Pictures",
  "moments.lede": "Real moments from our church family. Find our Reels and live services on our Facebook.",
  "moments.note": "Our video moments live on Facebook: tap any image to open the Sanctuary of Praise Reels.",
  "mom.1": "Bible study and prayer",
  "mom.2": "The congregation in prayer",
  "mom.3": "Pastor Michel Shako",
  "mom.4": "Pastor Julie Shako",
  "mom.5": "Our pastors",
  "mom.6": "Sunday worship",
  "mom.7": "The church family",
  "mom.8": "The church's 6th anniversary",

  "hsermon.kicker": "Latest Message",
  "hsermon.title": "Watch the Most Recent Message",
  "hsermon.lede": "Our services and teachings are published on our YouTube channel. The newest message appears here automatically.",
  "hsermon.frame": "Latest video published on the Sanctuary of Praise YouTube channel",

  "hevents.kicker": "Events",
  "hevents.title": "Coming Up at the Church",
  "hevents.lede": "Prayer vigils, celebrations and special gatherings: events announced on our Facebook appear here automatically.",

  "visit.kicker": "Visit Us",
  "visit.title": "We Would Love to Welcome You",
  "visit.p": "13407 97 Street NW, Edmonton, AB T5E 4C7. Doors open from 8:30 AM on Sundays. A question before you come? Email us or call +1 780 695 9472.",

  /* ---------- About ---------- */
  "about.kicker": "About Us",
  "about.title": "An RCCG Parish in Edmonton",
  "about.lede": "Sanctuary of Praise, Edmonton, Alberta is one of the parishes of The Redeemed Christian Church of God (RCCG). There are over 5,000 RCCG parishes around the world today.",
  "about.imgalt": "Inside the church during a service",
  "about.story.kicker": "Our Story",
  "about.story.title": "A Place of Love and Transformation",
  "about.p1": "Sanctuary of Praise is a love-filled environment, a place where people can come in and feel welcomed, loved and respected. It is a center of transformation where people are equipped to live abundantly in Christ and pleasing to God, and a miracle ground where the Lord meets the needs of His people.",
  "about.p2": "We are committed to teaching the uncompromising word of God, serving all nations and generations. We emphasize building a strong foundation for new believers and teaching our people how to live a Christ-centered life through biblical principles. Come fellowship with one another, and with the Father of light.",
  "about.verse": "\u201CJesus Christ the same yesterday, and today, and for ever.\u201D",
  "about.verseref": "Hebrews 13:8",

  "faith.title": "Our Faith, Our Values, Our Priorities",
  "faith.1t": "Our Faith",
  "faith.1p": "We believe in the divine inspiration of the Bible as the infallible Word of God. The Divine Trinity consists of three Persons: the Father, the Son, and the Holy Ghost. We believe in the deity of Jesus Christ: His virgin birth, His sinless life, teachings, crucifixion, resurrection, ascension, and coming return to this earth in power and glory to rule.",
  "faith.2t": "Our Values",
  "faith.2p": "We value the pursuit of God. We thirst for His presence and to know more of Him through private and public worship, the Word and prayer (Psalm 42:1-2; 63:1-3). We value Christlikeness: we want to be like the Lord and Savior in all conduct, and to minister by serving people the way He did, with compassion, under the power and anointing of the Holy Spirit.",
  "faith.3t": "Our Priorities",
  "faith.3p": "We desire to worship God in spirit and in truth in our private and public worship; the LORD only shall be the object of our worship. We desire to be active in proclaiming the good news of Jesus Christ to every soul through direct involvement and support of missionary activities and evangelism.",

  "beliefs.kicker": "What We Believe",
  "beliefs.title": "The RCCG Statement of Beliefs",
  "beliefs.lede": "The statement of faith of the Redeemed Christian Church of God, as professed by our parish.",
  "b1.t": "The Bible Teaching",
  "b1.p": "We believe that the entire Scripture, both Old and New Testament, is written by the inspiration of the Holy Spirit, and is the infallible Word of God for our faith and conduct.",
  "b2.t": "About God",
  "b2.p": "As revealed unto us by the Bible, we believe that there is only one God, Who is the Creator of both visible and invisible creatures — Genesis 1:1.",
  "b2.r": "Psalm 33:6-9",
  "b3.t": "About Jesus Christ",
  "b3.p": "We believe that He is the Son of God; Who took away our sins, and the Savior of the world. We also believe that Jesus is God and was born by Mary the Virgin.",
  "b4.t": "About the Holy Spirit",
  "b4.p": "The Holy Spirit is the third Person in the Trinity. He has the same power, the same glory with God the Father and God the Son — John 14:16-17.",
  "b5.t": "About Trinity",
  "b5.p": "The egg is comprised of three parts: the yellow yolk, the whitish part, and the shell. Despite these three substances, the egg is not three but one. So God the Father, God the Son and God the Holy Spirit are three Persons in one God.",
  "b6.t": "About the Devil",
  "b6.p": "We believe that there is a devil, who seeks the downfall of every man. He brought sickness, sin and death into the world — Genesis 3:1-16.",
  "b7.t": "About Man",
  "b7.p": "God created man in His own image, in the midst of all the things He created — Genesis 1:26. God formed man of the dust of the ground and breathed into his nostrils the breath of life, and man became a living soul — Genesis 2:7.",
  "b8.t": "Repentance Unto God",
  "b8.p": "Repentance is the sorrow of a godly man for his sins with decision to abstain from them — Acts 3:19; 20:21; II Corinthians 7:10; Mark 1:15; Isaiah 55:7; II Chronicles 7:14; Ezekiel 18:21.",

  "missions.kicker": "Missions",
  "missions.title": "Africa Missions",
  "missions.p1": "Africa Missions dates back to 1996, when Pastor (Mrs) Folu Adeboye, the visionary of Africa Missions, went on a visit to mission fields in West Africa. She came back with a burden and the clarion call that the missions desperately needed assistance.",
  "missions.p2": "This led to the birth of the then West Africa Missions Committee, a group which focused on assisting mission fields in the West African sub-region alone, and which has since grown into the Africa Missions movement of the RCCG.",
  "history.kicker": "Our Roots",
  "history.title": "The History of the RCCG",
  "history.p1": "In July 1909, a son was born into the Akindayomi family of Ondo State of Nigeria. Even though this child grew up surrounded by idol worshippers, he knew there existed a greater power, and yearned to know the God who created the earth and everyone on it.",
  "history.p2": "This pursuit for God led him to the Church Missionary Society where he was baptized in 1927. Still spiritually unfulfilled, he joined the Cherubim and Seraphim church in 1931. Out of that persistent seeking came, in 1952, the founding of the Redeemed Christian Church of God.",
  "about.imgalt2": "The crest of the Redeemed Christian Church of God",

  /* ---------- Pastors ---------- */
  "pastors.kicker": "Our Pastors",
  "pastors.title": "Pastors Michel & Julie Shako",
  "pastors.lede": "The pastor in charge and his wife lead the bilingual Sanctuary of Praise family in Edmonton.",
  "pastors.imgalt": "Pastors Michel and Julie Shako together",
  "pastors.couple.t": "A Ministry Together",
  "pastors.couple.p": "Pastors Michel and Julie Shako lead Sanctuary of Praise, RCCG's bilingual parish in Edmonton. Sunday after Sunday and Wednesday after Wednesday, they teach the Word of God, pray with families, and open the doors wide to everyone looking for a living church. Come as you are: there is a place for you.",
  "pm.role": "Pastor in Charge",
  "pm.name": "Pastor Michel Shako",
  "pm.bio": "Pastor Michel Shako is the pastor in charge of Sanctuary of Praise (Sanctuaire de Louange), a bilingual French-and-English parish of the Redeemed Christian Church of God (RCCG) in Edmonton. Originally from Kindu in the Democratic Republic of Congo, he leads the church family in worship, the teaching of the Word and prayer: Sunday services, Wednesday Bible studies, and prayer vigils and prayer marathons through the year. Together with his wife, Pastor Julie Shako, he welcomes families of all nations every week.",
  "pm.imgalt": "Portrait of Pastor Michel Shako",
  "pj.role": "Pastor",
  "pj.name": "Pastor Julie Shako",
  "pj.bio": "Pastor Julie Shako serves alongside her husband, Pastor Michel Shako, in leading Sanctuary of Praise (Sanctuaire de Louange), RCCG's bilingual parish in Edmonton. Affectionately known to the church family as \u201CMaman Pasteur,\u201D she stands with the women and families of the congregation; the parish hosts women's gatherings such as the \u201CSelf-Esteem and the Woman\u201D conference. Together with Pastor Michel, she welcomes guests and opens the house of God to all.",
  "pj.imgalt": "Portrait of Pastor Julie Shako",
  "pastors.note": "Note: these short introductions are placeholders, pending the pastors' official biographies.",
  "pastors.cta.t": "Come and Meet Them",
  "pastors.cta.p": "The best way to meet our pastors is to come and worship with us this Sunday.",

  /* ---------- Sermons ---------- */
  "sermons.kicker": "Sermons",
  "sermons.title": "Sermons & Teachings in Edmonton",
  "sermons.lede": "All our services and teachings are published on our YouTube channel. This page updates itself: every new message appears here as soon as it is published.",
  "sermons.imgalt": "The congregation during a service at Sanctuary of Praise",
  "sermons.latest": "Newest First",
  "sermons.latest.p": "The player below always presents the latest video published on the channel, followed by the earlier ones. Press play to watch, or open the list to choose a message.",
  "sermons.frame": "Videos from the Sanctuary of Praise YouTube channel, newest to oldest",
  "sermons.live.t": "Our Services Live",
  "sermons.live.p": "Our services also stream live on Facebook, as \u201CRCCG SANCTUARY OF PRAISE\u201D, every Sunday and Wednesday at service times.",
  "sermons.sub.t": "Never Miss a Message",
  "sermons.sub.p": "Subscribe to the church's YouTube channel to receive every new message as soon as it is released.",

  /* ---------- Events ---------- */
  "events.kicker": "Events",
  "events.title": "Upcoming Events",
  "events.lede": "Prayer vigils, celebrations and special gatherings of the parish. This page is fed automatically from the flyers posted on our Facebook.",
  "events.imgalt": "The church family gathered together",
  "ev.upcoming": "Upcoming Events",
  "ev.past": "Past Events",
  "ev.none": "No special event is announced at the moment. Our weekly gatherings below always take place, and new events announced on Facebook will appear here automatically.",
  "ev.loading": "Loading events…",
  "ev.tbc": "Date to be confirmed",
  "ev.source": "See the announcement on Facebook",
  "ev.at": "at Sanctuary of Praise, 13407 97 St NW, Edmonton",
  "ev.weekly.t": "Every Week",
  "ev.weekly.p": "Our regular gatherings, open to everyone, in French and in English.",
  "ev.how.t": "How This Page Updates",
  "ev.how.p": "When an event is announced with a flyer on the church's Facebook, an automatic check reads the flyer and the post, extracts the date, time, venue and theme, and adds the event to this page. No manual work is needed.",

  /* ---------- Gallery ---------- */
  "gallery.kicker": "Gallery",
  "gallery.title": "Our Church Life in Edmonton",
  "gallery.lede": "Real photographs of our congregation: prayer, the study of the Word, worship and family. No stock images, only true moments from Sanctuary of Praise.",
  "gal.1": "Weekday Bible study and prayer",
  "gal.2": "The congregation in prayer, hands raised",
  "gal.3": "Inside the church",
  "gal.4": "A moment of worship",
  "gal.5": "The congregation worshipping",
  "gal.6": "The church family gathered",
  "gal.7": "Pastors Michel and Julie Shako",
  "gal.8": "Pastor Michel Shako",
  "gal.9": "Pastor Julie Shako",
  "gal.10": "The church's 6th anniversary, 2024",
  "gallery.more.t": "More Moments",
  "gallery.more.p": "Find our services on video, our Reels and our latest photos on Facebook and YouTube.",

  /* ---------- Give ---------- */
  "give.kicker": "Give",
  "give.title": "Give With a Cheerful Heart",
  "give.lede": "Your generosity advances the work of God in Edmonton: it sustains our services, teaching, missions and support for families in our community.",
  "give.verse": "\u201CEvery man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.\u201D",
  "give.verseref": "2 Corinthians 9:7",
  "give.m1t": "Interac e-Transfer",
  "give.m1p": "The simplest way to give from any Canadian bank. The church's e-Transfer email address will be published here as soon as it is confirmed.",
  "give.m2t": "In Person",
  "give.m2p": "You can give in person at our Sunday services and Wednesday Bible study, at 13407 97 St NW, Edmonton.",
  "give.m3t": "By Mail",
  "give.m3p": "Cheque donations can be mailed to the church address: RCCG Sanctuary of Praise, 13407 97 St NW, Edmonton, AB T5E 4C7.",
  "give.pending": "Details coming soon",
  "give.why.t": "Why We Give",
  "give.why.p1": "We give because God first loved us. Tithes and offerings are an act of worship and trust, acknowledging that everything we have comes from Him.",
  "give.why.p2": "Every gift, small or great, is sown into ground that bears transformed lives: families restored, new believers established, and the Word proclaimed to all nations, right here in Edmonton.",
  "give.imgalt": "The congregation in worship",

  /* ---------- Contact ---------- */
  "contact.kicker": "Contact",
  "contact.title": "Let's Get in Touch",
  "contact.lede": "A question, a prayer request, or a desire to visit us? Write to us, call us, or come and see us this Sunday.",
  "contact.imgalt": "The church gathered together",
  "c.addr.t": "Address",
  "c.addr.v": "13407 97 Street NW<br>Edmonton, AB T5E 4C7",
  "c.phone.t": "Phone",
  "c.mail.t": "Email",
  "c.times.t": "Service Times",
  "form.name": "Your name",
  "form.email": "Your email",
  "form.subject": "Subject",
  "form.subject.ph": "Choose a subject…",
  "form.subject.1": "General question",
  "form.subject.2": "Prayer request",
  "form.subject.3": "First visit",
  "form.subject.4": "Other",
  "form.msg": "Your message",
  "form.send": "Send the Message",
  "form.note": "This form will be connected to the church's mailbox when the site launches. In the meantime, write to us directly at info@sanctuaryofpraise.ca or call +1 780 695 9472.",
  "form.sent": "Thank you! Your message has been noted. The form becomes fully active at launch; for a quick reply, email info@sanctuaryofpraise.ca.",
  "map.title": "Map: RCCG Sanctuary of Praise, 13407 97 St NW, Edmonton"
}
};

function sopLang() {
  try {
    const s = localStorage.getItem("sop-lang");
    if (s === "en" || s === "fr") return s;
  } catch (e) {}
  return "fr";
}

function applyLang(lang) {
  const dict = I18N[lang] || I18N.fr;
  document.documentElement.lang = lang === "fr" ? "fr" : "en";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
  const t = document.querySelector("title[data-i18n]");
  if (t) {
    const key = t.getAttribute("data-i18n");
    if (dict[key] !== undefined) document.title = dict[key];
  }
  try { localStorage.setItem("sop-lang", lang); } catch (e) {}
  window.SOP_LANG = lang;
  document.dispatchEvent(new CustomEvent("sop:lang", { detail: { lang: lang } }));
}

document.addEventListener("DOMContentLoaded", function () {
  applyLang(sopLang());
  document.querySelectorAll(".lang-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(window.SOP_LANG === "fr" ? "en" : "fr");
    });
  });
});
