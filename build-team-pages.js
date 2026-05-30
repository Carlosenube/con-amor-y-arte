// Generador de páginas individuales del equipo docente.
// Toma los datos de cada miembro y los inyecta en una plantilla común.
// Resultado: equipo/julen.html, equipo/cintia.html, equipo/dani.html, equipo/laura.html
const fs = require('fs');
const path = require('path');

// ============================== DATOS ==============================

const PEOPLE = [
  {
    slug: 'julen',
    name: 'Julen González',
    role: 'Actor y director escénico',
    discipline: 'Interpretación',
    photo: '/team/julen.jpg',
    intro:
      'Actor y director escénico graduado en Interpretación en el Estudio Corazza. ' +
      'Con experiencia en teatro y televisión, es creador y director de la compañía Con Amor y Arte.',
    location: 'Madrid',
    languages: ['Español', 'Inglés (medio)'],
    sections: [
      {
        title: 'Teatro',
        items: [
          '¡Ramírez, penalti! — Santi Arroyo',
          'Platónov — Teatro Umbra',
          'Terror y miseria en el Tercer Reich — LaTribu',
          'Días de calor — Noelia Nogueira',
          'Tres hermanas — A. Gracias y J.C. Corazza',
          'El círculo de tiza caucasiano — Alberto López',
          'La habitación azul — Manuel Morón',
          'El topógrafo del pánico — Jacopo Crisci',
          'Medea — Raquel Bazo',
          'Hamlet — Ana García Pérez',
        ],
      },
      {
        title: 'Teatro Musical',
        items: [
          'Las elfas que salvaron la Navidad — Cía. Con Amor y Arte',
          'Productora Emociones — Cía. Con Amor y Arte',
        ],
      },
      {
        title: 'Series',
        items: ['El pueblo — Telecinco'],
      },
      {
        title: 'Cortometrajes',
        items: [
          'Te doy mi corazón — Bernabé Bulnes',
          'La estafa — Pablo Tous',
          'Viejos hábitos — Pablo Tous',
          'Go — Jacopo Crisci',
          'T.I.D. — Pablo Grande',
          'Estrés — Mireia Mas',
          'Aquellos tiempos — Ignacio Peñalver',
          'La puta bici — Jesús Insausti',
        ],
      },
    ],
    training: [
      'Formación actoral en Estudio Corazza para el actor',
      'Curso profesional "Puntos de Bloqueos" con Roberto Matus',
      'Seminario de preparación al casting con Juana Martínez',
      'Seminario de fuerza y creación en el actor con Óscar Velado',
      'Seminario de Cuerpo Escénico con Pedro González y Virginia de la Cruz',
      'Formación entrenamiento ante la cámara con Self-Service Makers',
      'Seminario de interpretación con Raquel Bazo',
      'Seminario Movimiento Expresivo con Amelia David',
      'Formación actoral con Ana García Pérez',
    ],
  },

  {
    slug: 'cintia',
    name: 'Cintia Rosado',
    role: 'Actriz, cantante y pianista',
    discipline: 'Voz y escena',
    photo: '/team/cintia.jpg',
    intro:
      'Actriz, cantante y pianista licenciada en Interpretación Musical por la RESAD. Con estudios de piano, ' +
      'lenguaje musical y armonía. Amplia experiencia en teatro musical, giras nacionales y espectáculos en vivo. ' +
      'Actualmente cantante principal en Malinche Symphonic y pianista en Mecano Symphonic.',
    location: 'Madrid',
    languages: ['Español', 'Inglés (medio)'],
    sections: [
      {
        title: 'Teatro',
        items: [
          'Malinche. El musical — Dir. Nacho Cano (Dirección Musical)',
          'Malinche Symphonic — Dir. Nacho Cano',
          'Castelvines y Monteses — Dir. Sergio Perismencheta (Dirección Musical)',
          'Pianista / Cantante — Four Seasons Hotel',
          'Ciao Rafaella — Dir. Roberto Damicis',
          'EuroAbba "Bailando con Abba" — Dir. Raúl Gama',
          'Sueño de una noche de verano — Dir. Ana María Boudeguer · Teatro San Pol',
          'Broadway Brunch — Dir. Juan Francisco Ramos · Producciones Yllana',
          'El mago de Oz — Dir. Natalia Jara · Teatro San Pol',
          'Naviland. El musical de los reyes magos — Sketch Eventos',
          'Campanilla. El musical — Sketch Eventos',
          'Recordando a Grease — Ático Luna Producciones',
          'Broadway. Un musical del cine — Barabú / Extresound',
          'Toy the story. El musical — Barabú / Extresound',
          'Abba The Gold Experience — Barabú / Extresound',
          'La bella y la bestia. El musical — Teatro San Pol',
          'Dreams. El musical — Moon World Music Producciones',
          'La fuerza del destino, tributo a Mecano — Ático Luna, Vértigo Tours',
          'El cuento de mi abuelo — Porelespectaculovivemadrid S.L.',
          'Next to normal — RESAD',
          'Aloma — RESAD',
          'Rent — RESAD',
          'Yo nací para triunfar — RESAD',
          'El musical de los musicales — RESAD',
        ],
      },
      {
        title: 'Experiencia docente',
        items: [
          'Equipo docente de SOM Academy de Teatro Musical',
          'Clases de teatro musical en extraescolares del Colegio CEU San Pablo',
          'Formación en piano, música, canto e interpretación',
        ],
      },
    ],
    training: [
      'Licenciada en Interpretación Musical por la RESAD',
      'Master / entrenamiento Vocal Coaches con Método MEV y Diga Ah',
      'Curso de Claque con Pitu Manubens',
      'Curso/taller de Clown con Cía. Barco Pirata (Néstor Muzo)',
      'Selección y formación de la Joven Compañía Nacional de Teatro Clásico 2018',
      'Interpretación ante la cámara con Acción Actores y Roberto Matus',
      'Lenguaje musical, piano (Grado profesional) y armonía — Esc. Mun. de Música San Sebastián de los Reyes',
      'Seminario de Ballet clásico, Danza contemporánea y Jazz con Pau Vázquez',
      'Canto lírico, moderno y Voice Craft con Liliana Aracil y José Masegosa',
      'Lucha escénica con Javier Mejía y Tomás Repila',
      'Técnica vocal, expresión oral y verso dramático con Vicente Fuentes',
      'Curso de Interpretación Musical "Chicago" con Ricard Reguant',
      'Formación de Profesorado por la Asociación Orff España',
    ],
  },

  {
    slug: 'dani',
    name: 'Dani Rosado',
    role: 'Actor y cantante · Dirección musical',
    discipline: 'Dirección musical',
    photo: '/team/dani.jpg',
    intro:
      'Actor y cantante con amplia experiencia en teatro musical profesional. Ha trabajado con producciones como ' +
      'Malinche el Musical (Nacho Cano), Go en Vivo (Netflix), Peter Pan o Toy Story el Musical. ' +
      'Encargado de la dirección musical en Con Amor y Arte, prioriza el empaste coral y la técnica de canto.',
    location: 'Madrid',
    languages: ['Español'],
    sections: [
      {
        title: 'Teatro Musical Profesional',
        items: [
          'Malinche el Musical — Nacho Cano · Hernán Cortés y padre Olmedo',
          'Go en Vivo Gira Latinoamérica — Netflix / PopArt · Nico',
          'Go en Vivo Luna Park — Netflix / PopArt · Nico',
          'La Fuerza del Destino — Ático Luna · Cantante',
          'Recordando a Grease — Ático Luna · Danny',
          'Broadway — Barabú Producciones · Cantante',
          'Toy Story el Musical — Barabú Producciones · Woody',
          'Abba The Gold Experience — Barabú Producciones · Cantante',
          'Peter Pan el Musical — Broadway Entertainment Studio · Garfio',
        ],
      },
      {
        title: 'Teatro Musical Amateur',
        items: [
          'Jesucristo Superstar — Esc. Mun. de Alcobendas · Jesús',
          'Notre Dame de París — Esc. Intermezzo · Quasimodo / Gringoire',
          'Moulin Rouge — Dolores Águila · Christian',
          'El maravilloso mundo de Bella — Dolores Águila · Gastón',
          'Jesucristo Superstar — Dolores Águila · Pedro',
          'Quédate en Madrid — Dolores Águila · Colate',
          'Bohemian Rhapsody — Dolores Águila · Galileo',
          'El diluvio que viene — Dolores Águila · Totó',
        ],
      },
      {
        title: 'Televisión',
        items: [
          'Go. Vive a tu Manera — Netflix · Nico',
          'Coco & Lana, el Diario — Disney Channel · Gus',
          'Gala Inocente Inocente — TVE · Cantante',
        ],
      },
      {
        title: 'Otros',
        items: [
          'Profesor de canto y técnica coral — ATM Sanse (actualidad)',
          'Profesor de coro — Asoc. Blas de Otero, San Sebastián de los Reyes',
          'Gala "Atletismo por la integración" — Pepe Viyuela',
          'Orquesta Denver — Producciones Fidel · Cantante',
          'Malinche Sinfónico — Cantante',
        ],
      },
    ],
    training: [
      'Cursado hasta 2º año de Interpretación Musical en la RESAD, Madrid',
      'Lenguaje musical, armonía, saxofón y piano — Esc. Mun. de Música San Sebastián de los Reyes',
      'Cursos de Teatro Musical — Esc. de Música de San Sebastián de los Reyes',
      'Formación en canto con José Masegosa',
      'Cursos de Interpretación, canto lírico, danza clásica y moderna — Antonio M.M., María José Santos y Paula Vázquez',
    ],
  },

  {
    slug: 'laura',
    name: 'Laura Ramírez García',
    role: 'Bailarina profesional de baile flamenco y danza española',
    discipline: 'Baile',
    photo: '/team/laura.jpg',
    intro:
      'Bailarina profesional de baile flamenco y danza española. Formada en los Conservatorios Superior "Ángel Pericet", ' +
      '"Pepa Flores" y "Maribel Gallardo". Enamorada de las artes escénicas desde pequeña, combina técnica clásica con ' +
      'una mirada contemporánea sobre el escenario.',
    location: 'Madrid',
    languages: ['Español'],
    sections: [
      {
        title: 'Formación académica',
        items: [
          'Conservatorio Superior de Danza "Ángel Pericet" — Grado Superior en Coreografía e Interpretación del Baile Flamenco (4º curso, actual)',
          'Conservatorio Profesional de Danza "Pepa Flores" — Grado profesional en Danza Española',
          'Conservatorio Profesional de Danza "Maribel Gallardo" — Grado profesional en Baile Flamenco',
        ],
      },
      {
        title: 'Experiencia escénica',
        items: [
          'Gala de Primavera, Año Nuevo Chino — Bailarina de danza española para Jesús Carmona · Pekín (enero–febrero 2026)',
          'Las elfas que salvaron la Navidad — Musical (diciembre 2025)',
          'Malinche el Musical, México — Nacho Cano · Bailarina de elenco (mar–ago 2025)',
          'Malinche el Musical, Madrid — Nacho Cano · Bailarina de elenco (mar 2024 – mar 2025)',
          'Compañía de Enrique Vicent — Galas en hoteles, Málaga',
          'Cuerpo de investigación en tesis doctoral de Fco. Nevado — Cons. Superior de Danza, Málaga 2022',
          'Grupo de folclore "Cultivando el Arte" — Cádiz 2017–2021',
          'Festivales en Portugal: Celestino Graça, Festimaiorca y Festarte (2017–2019)',
          'Representante de España — Gala benéfica Limni 19, Grecia (2019)',
          'Primer premio del concurso oficial de Tanguillos de Cádiz (2015 y 2017)',
          'Cuerpo de baile en "Reinas de Corazones" — Cons. Superior Ángel Pericet',
          'Intercambio en el Conservatoire de Danse de Aviñón, Francia',
        ],
      },
      {
        title: 'Experiencia docente',
        items: [
          'Profesora de Flamenco y Danza Española — Escuela Mi Danza de Irene Blanco, Madrid (abril 2026 – actualidad)',
          'Coordinadora — Bosmar Music School, Málaga (ene–mar 2024)',
          'Profesora de iniciación a la danza y baile flamenco — Bosmar Music School (oct 2023 – ene 2024)',
          'Profesora de teatro — Colegio Ciudad de Popayán, Málaga (2023)',
          'Profesora de teatro — Colegio Constitución 1978, Málaga (2023)',
        ],
      },
    ],
    training: [
      'Clases de flamenco con Lydia Cabello, Susana Gómez, Ana González, Pilar Ogalla y Andrés Peña',
      'Masterclass de flamenco con Marco Flores, Manuel Liñán, Antonio Canales, Eduardo Guerrero, Jesús Fernández, Farruquito, Daniel Saltares, La Moneta, Rubén Olmo, Miguel Ángel Heredia, Javier Latorre, Juan Carlos Avecilla y Daniel Doña',
      'Masterclass de Danza Española con Rubén Olmo, Estela Alonso, Maribel Gallardo y Olga Pericet',
      'Masterclass de Danza Contemporánea con Iván Amaya y Yoshua Cienfuegos',
      'Cursos y talleres de urbano, salsa, jazz y heels',
      'Canto e Interpretación en "Malinche" el Musical',
    ],
  },
];

// ============================== PLANTILLA ==============================

function renderPage(p, allPeople) {
  // Otros miembros (para "Otros miembros del equipo" al final)
  const others = allPeople.filter(x => x.slug !== p.slug);

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${p.name} — ${p.discipline} · Con Amor y Arte</title>
<meta name="description" content="${p.name}, ${p.role}. ${p.intro.slice(0, 140)}" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<style>
  /* ---------- Página individual ---------- */
  .member-hero{
    background:linear-gradient(180deg,var(--sage) 0%,#D6DEB8 100%);
    padding:140px 0 90px;position:relative;overflow:hidden;
  }
  .member-hero::before,.member-hero::after{
    content:"";position:absolute;border-radius:50%;filter:blur(60px);opacity:.25;pointer-events:none;
  }
  .member-hero::before{width:380px;height:380px;background:var(--terracotta);top:-100px;left:-80px}
  .member-hero::after{width:420px;height:420px;background:var(--gold);bottom:-150px;right:-100px}
  .member-hero .container{position:relative;z-index:2;display:grid;grid-template-columns:380px 1fr;gap:60px;align-items:center}
  .member-photo{
    width:100%;aspect-ratio:3/4;border-radius:24px;overflow:hidden;
    box-shadow:0 30px 60px rgba(44,41,38,.18);
  }
  .member-photo img{width:100%;height:100%;object-fit:cover;display:block}
  .member-info .back-link{
    display:inline-flex;align-items:center;gap:8px;
    font-size:.85rem;letter-spacing:.15em;text-transform:uppercase;
    color:var(--ink);font-weight:600;margin-bottom:24px;
    transition:transform .2s;
  }
  .member-info .back-link:hover{transform:translateX(-4px);color:var(--terracotta)}
  .discipline-tag{
    display:inline-block;background:var(--terracotta);color:#fff;
    padding:8px 20px;border-radius:50px;
    font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;font-weight:700;
    margin-bottom:18px;
  }
  .member-info h1{
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(2.5rem,5vw,4.2rem);font-weight:600;line-height:1.05;
    color:var(--ink);margin-bottom:8px;
  }
  .member-info .member-role{
    font-family:'Cormorant Garamond',serif;font-style:italic;
    font-size:1.4rem;color:var(--terracotta);margin-bottom:24px;
  }
  .member-info .member-intro{font-size:1.05rem;color:var(--ink);line-height:1.7;max-width:560px}
  @media (max-width:900px){
    .member-hero .container{grid-template-columns:1fr;gap:36px}
    .member-photo{max-width:340px;margin:0 auto}
    .member-info{text-align:center}
    .member-info .member-intro{margin:0 auto}
  }

  /* ---------- Cuerpo ---------- */
  .member-body{background:var(--cream-2);padding:90px 0}
  .body-grid{display:grid;grid-template-columns:1.6fr 1fr;gap:48px}
  @media (max-width:900px){.body-grid{grid-template-columns:1fr}}

  .body-section{margin-bottom:48px}
  .body-section h2{
    font-family:'Cormorant Garamond',serif;
    font-size:2rem;color:var(--ink);font-weight:600;
    margin-bottom:24px;padding-bottom:14px;
    border-bottom:2px solid var(--gold);
    display:inline-block;
  }
  .body-list{list-style:none;padding:0;margin:0}
  .body-list li{
    padding:12px 0 12px 28px;position:relative;
    font-size:.97rem;color:var(--ink);line-height:1.55;
    border-bottom:1px dashed var(--line);
  }
  .body-list li::before{
    content:"";position:absolute;left:6px;top:20px;
    width:8px;height:8px;border-radius:50%;background:var(--terracotta);
  }
  .body-list li:last-child{border-bottom:none}

  .sidebar{
    background:#fff;border-radius:20px;padding:32px 28px;
    border:1px solid var(--line);position:sticky;top:96px;align-self:start;
    box-shadow:0 4px 18px rgba(44,41,38,.04);
  }
  .sidebar h3{
    font-family:'Cormorant Garamond',serif;
    font-size:1.5rem;color:var(--ink);margin-bottom:18px;
  }
  .sidebar .info-item{
    padding:14px 0;border-bottom:1px solid var(--line);font-size:.92rem;
  }
  .sidebar .info-item:last-child{border-bottom:none}
  .sidebar .info-label{
    font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;
    color:var(--muted);font-weight:600;margin-bottom:4px;display:block;
  }
  .sidebar .info-value{color:var(--ink);font-weight:500}
  @media (max-width:900px){.sidebar{position:static}}

  /* Otros miembros */
  .other-members{padding:80px 0;background:var(--cream)}
  .other-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px}
  .other-card{
    background:#fff;border-radius:18px;overflow:hidden;
    border:1px solid var(--line);
    text-decoration:none;color:inherit;
    transition:transform .3s,box-shadow .3s;
    display:flex;flex-direction:column;
  }
  .other-card:hover{transform:translateY(-6px);box-shadow:0 20px 40px rgba(44,41,38,.12)}
  .other-card img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}
  .other-card .other-body{padding:18px 20px 22px}
  .other-card h4{
    font-family:'Cormorant Garamond',serif;font-size:1.3rem;
    color:var(--ink);margin:0 0 4px;font-weight:600;
  }
  .other-card .other-role{
    font-size:.78rem;letter-spacing:.15em;text-transform:uppercase;
    color:var(--terracotta);font-weight:600;
  }
  @media (max-width:780px){.other-grid{grid-template-columns:1fr}}
</style>
</head>
<body>

<!-- ========== NAV ========== -->
<nav>
  <div class="nav-inner">
    <a href="/" class="nav-logo" aria-label="Con Amor y Arte · On Stage">
      <img src="/logo.png" alt="Con Amor y Arte · On Stage" />
    </a>
    <div class="nav-links">
      <a href="/#proyecto">Proyecto</a>
      <a href="/#equipo">Equipo</a>
      <a href="/#estructura">Estructura</a>
      <a href="/#precios">Precios</a>
      <a href="/#faq">FAQ</a>
    </div>
    <button type="button" class="nav-cta" data-open-modal>Contacto</button>
  </div>
</nav>

<!-- ========== HERO ========== -->
<header class="member-hero">
  <div class="container">
    <div class="member-photo">
      <img src="${p.photo}" alt="${p.name}" />
    </div>
    <div class="member-info">
      <a href="/#equipo" class="back-link">← Volver al equipo</a>
      <span class="discipline-tag">${p.discipline}</span>
      <h1>${p.name}</h1>
      <p class="member-role">${p.role}</p>
      <p class="member-intro">${p.intro}</p>
    </div>
  </div>
</header>

<!-- ========== CUERPO ========== -->
<section class="member-body">
  <div class="container">
    <div class="body-grid">
      <div class="body-main">
        ${p.sections
          .map(
            s => `
        <div class="body-section">
          <h2>${s.title}</h2>
          <ul class="body-list">
            ${s.items.map(i => `<li>${i}</li>`).join('\n            ')}
          </ul>
        </div>`
          )
          .join('')}

        <div class="body-section">
          <h2>Formación</h2>
          <ul class="body-list">
            ${p.training.map(t => `<li>${t}</li>`).join('\n            ')}
          </ul>
        </div>
      </div>

      <aside class="sidebar">
        <h3>Datos</h3>
        <div class="info-item">
          <span class="info-label">Disciplina</span>
          <span class="info-value">${p.discipline}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Ubicación</span>
          <span class="info-value">${p.location}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Idiomas</span>
          <span class="info-value">${p.languages.join(' · ')}</span>
        </div>
        <div class="info-item">
          <span class="info-label">¿Te interesa?</span>
          <button type="button" class="btn btn-primary" data-open-modal style="width:100%;margin-top:10px">Solicitar información</button>
        </div>
      </aside>
    </div>
  </div>
</section>

<!-- ========== OTROS MIEMBROS ========== -->
<section class="other-members">
  <div class="container">
    <div class="section-head" style="text-align:left;max-width:none">
      <span class="eyebrow">Equipo docente</span>
      <h2 style="font-size:2.4rem">Otros miembros del equipo</h2>
    </div>
    <div class="other-grid">
      ${others
        .map(
          o => `
      <a href="/equipo/${o.slug}.html" class="other-card">
        <img src="${o.photo}" alt="${o.name}" />
        <div class="other-body">
          <h4>${o.name}</h4>
          <span class="other-role">${o.discipline}</span>
        </div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<!-- ========== WHATSAPP FLOTANTE ========== -->
<a href="https://wa.me/34661736056?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20las%20extraescolares%20de%20teatro%20musical."
   class="wa-float" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">
  <span class="wa-float-label">¿Hablamos por WhatsApp?</span>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.5-.7-2.5-1.3-3.5-3-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6 1.9.8 2.7.9 3.7.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.5.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.1c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.3-2.9-1.3-4.5C3.6 7.4 7.4 3.6 12 3.6S20.4 7.4 20.4 12 16.6 20.1 12 20.1z"/>
  </svg>
</a>

<!-- ========== MODAL CONTACTO ========== -->
<div class="modal-backdrop" id="contactModal" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle">
  <div class="modal">
    <button type="button" class="modal-close" aria-label="Cerrar" data-close-modal>✕</button>
    <h3 id="contactModalTitle">Escríbenos</h3>
    <p class="modal-sub">Déjanos tus datos y nuestro equipo te responderá en menos de 24h.</p>
    <form id="contactForm" action="https://formsubmit.co/ajax/conamoryarte@hotmail.com" method="POST" novalidate>
      <input type="hidden" name="_subject" value="Nuevo contacto desde la web — Con Amor y Arte" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" style="display:none" />

      <div class="form-row"><label for="cf-name">Nombre</label><input type="text" id="cf-name" name="Nombre" required placeholder="Tu nombre" /></div>
      <div class="form-row"><label for="cf-center">Colegio / AMPA</label><input type="text" id="cf-center" name="Colegio/AMPA" placeholder="Centro al que representas (opcional)" /></div>
      <div class="form-row"><label for="cf-email">Email</label><input type="email" id="cf-email" name="Email" required placeholder="tu@email.com" /></div>
      <div class="form-row"><label for="cf-phone">Teléfono</label><input type="tel" id="cf-phone" name="Teléfono" placeholder="Teléfono de contacto" /></div>
      <div class="form-row"><label for="cf-message">Mensaje</label><textarea id="cf-message" name="Mensaje" rows="4" placeholder="Cuéntanos qué necesitas..." required>Hola, me interesa la formación de ${p.name} (${p.discipline}). ¿Podéis darme más información?</textarea></div>
      <button type="submit" class="form-submit" id="cf-submit">Enviar mensaje</button>
      <p class="form-feedback" id="cf-feedback" aria-live="polite"></p>
    </form>
  </div>
</div>

<!-- ========== FOOTER ========== -->
<footer>
  <div class="container">
    <img src="/logo-white.png" alt="Con Amor y Arte · On Stage" class="foot-logo" />
    <p class="foot-tag">Actividades Extraescolares de Teatro Musical</p>
    <div class="foot-divider"></div>
    <p class="foot-info"><a href="mailto:conamoryarte@hotmail.com" style="color:inherit">conamoryarte@hotmail.com</a></p>
    <p class="foot-info">Curso 2026 / 2027 · España</p>
    <p class="copyright">© 2026 Con Amor y Arte · Todos los derechos reservados</p>
  </div>
</footer>

<script src="/main.js"></script>
</body>
</html>
`;
}

// ============================== EJECUCIÓN ==============================

const OUT = path.join(__dirname, 'equipo');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

for (const p of PEOPLE) {
  const html = renderPage(p, PEOPLE);
  const file = path.join(OUT, `${p.slug}.html`);
  fs.writeFileSync(file, html, 'utf8');
  console.log(`✓ ${file}`);
}
