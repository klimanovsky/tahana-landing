import type { Dict } from './he';

/** English copy. Placeholders as in he.ts. */
export const en = {
  meta: {
    title: 'The New Cultural Station',
    description:
      'Keep Tel Aviv\'s New Central Bus Station, Ram Karmi\'s megastructure, and turn it into a place for culture. Sign before the public briefing {meeting}.',
    ogImageAlt: 'An aerial photo of the New Central Bus Station with the slogan: {slogan}',
    // On the OG card itself (CC BY-SA attribution).
    ogCredit: 'Photo: {author}, {licence}',
  },
  lang: { name: 'English', short: 'EN' },

  // Block 1
  hero: {
    title: 'The New Central Bus Station',
    slogan: 'Buses out. Building stays.',
    ask: 'Ask Tel Aviv-Yafo not to demolish the New Central Bus Station, but to turn it into a cultural hub.',
    // On the hero sheet, next to the years in src/data/content.ts.
    architect: 'Ram Karmi',
  },

  // Sign buttons (blocks 1, 7 and sticky); the note and the full-text link sit in block 7
  sign: {
    label: 'Sign the petition',
    bar: 'Quick sign',
    note: 'It takes a minute: your full name and email address.',
    fullText: 'Read the full petition text',
    hint: 'The form is in Hebrew: enter your full name (שם מלא), then your email (כתובת אימייל), then press «חתימה על העצומה».',
  },

  // Block 2
  brief: {
    title: 'The petition in brief',
    lead: 'We support moving the buses out and demolishing the ramps that overshadow Neve Sha’anan, whose residents have endured decades of pollution, noise and neglect. But moving the buses out must not mean demolishing the building.',
  },
  facts: {
    landmark: {
      label: 'Heritage',
      title: 'A building known worldwide',
      text: 'Israel Prize and Rechter Prize laureate Ram Karmi designed this brutalist megastructure: seven floors, about 230,000 m², one of the world’s largest bus stations. London’s Architectural Association archive calls it an “astonishing megastructure”.',
    },
    culture: {
      label: 'Community',
      title: 'Culture already lives here',
      text: 'In 2019, three theatres worked on the fourth floor, with a gallery and an artists’ complex on the fifth. The Yung Yiddish library, with over 50,000 books, is still there.',
    },
    shelter: {
      label: 'Safety',
      title: 'A shelter for 16,000 people',
      text: 'Deep inside the building is a public shelter for about 16,000 people, in a neighbourhood where many have no safe room or nearby shelter. Reopened in 2025 after decades, it already protects residents in emergencies.',
    },
  },
  demands: {
    title: 'Our demands',
    items: {
      policy: {
        title: 'Preservation in the policy document',
        text: 'Before it is approved, state that preserving and reusing the building is preferred over full demolition.',
      },
      study: {
        title: 'Study before any demolition',
        text: 'Commission a heritage survey and an engineering and economic study of reuse before any decision to demolish.',
      },
      heritage: {
        title: 'Bring it to the Heritage Committee',
        text: 'Consider adding the building to the city’s heritage list under the Fourth Schedule of the Planning and Building Law.',
      },
      competition: {
        title: 'An open ideas competition',
        text: 'Invite architects, planners and students to propose the building’s future as a cultural hub.',
      },
      residents: {
        title: 'Residents first',
        text: 'Involve residents of Neve Sha’anan and Shapira, communities and small businesses in planning, with community spaces, jobs and affordable prices.',
      },
    },
  },

  // Block 4
  timeline: {
    title: 'The building’s story',
    hint: 'Scroll left for history, right for the next steps.',
    earlier: 'Earlier',
    later: 'Later',
    kind: { past: 'History', next: 'Next step', later: 'Later' },
    entries: {
      plan: 'Ram Karmi’s first plan combines the bus station with housing, hotels, offices, shops and even a shared garden on the roof.',
      cornerstone:
        'The cornerstone is laid on 14 December. Work stalls in 1972 amid a cement shortage; in 1976 the developer goes into liquidation, leaving a bare concrete shell.',
      restart: 'New owners restart construction, and Karmi returns to the project.',
      opening:
        'The station opens in August, 26 years after the cornerstone: some 230,000 m², one of the largest bus stations in the world.',
      peak: 'Some 100,000 people a day pass through its 1,000-plus shops. Yet the two lowest floors, without buses since 1998, empty out; bats move into one abandoned area.',
      theatres:
        'Three theatres (Karov, Bama Mitzag and Beit Persco) work side by side on the fourth floor, and dozens of artists turn empty shop windows into galleries.',
      closure:
        'The station is ordered to close in December, but the closure is postponed. The Karov theatre, here for 20 years, leaves under threat of eviction.',
      shelter:
        'During the June war with Iran, the shelter for 16,000 people reopens after about 30 years. Only 31% of the retail space is occupied.',
      policy: 'The city drafts a policy document for the station’s future. It does not decide whether the building is kept or demolished.',
      publicMeeting: 'Online public briefing on the policy document.',
      committee: 'The policy document goes to the local planning committee for approval.',
      rampsDemolition:
        'The bus ramps over Neve Sha’anan are due to be demolished, starting with the central ramp from Levinsky Street.',
    },
  },

  // Block 5
  gallery: {
    title: 'Photos',
    hint: 'The order changes on every visit. Tap a photo to enlarge it.',
    viewer: 'Photo viewer',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    circa: 'c. {year}',
  },
  /** Photo strip captions, keyed by id in src/data/images.ts. */
  captions: {
    'station-aerial': 'The rooftop platforms from the air',
    'atrium-ramps': 'The atrium: concrete balconies and escalators',
  },

  // Block 7
  final: {
    slogan: 'Buses out. Building stays.',
    tagline: 'From bus station to culture: for the whole city, for the whole country!',
    share: 'Share the petition with friends in Tel Aviv, in Israel and abroad.',
  },

  // Block 8
  footer: {
    sourcesTitle: 'Sources',
    sourceRef: 'Source {n}',
    photosTitle: 'Photos',
    accessed: 'All sources accessed {date}.',
    via: 'via {site}',
  },

  /** Alt texts, keyed by id in src/data/images.ts. */
  photos: {
    'station-aerial':
      'Aerial view of the New Central Bus Station: long curved roofs over the bus platforms, buses on the ramps, and the low houses of south Tel Aviv around it.',
    'atrium-ramps':
      'Inside the station: curved concrete balconies, escalators and stairs rising through a multi-storey atrium above the shops.',
  },

  /** Source labels, keyed by id in src/data/sources.ts. */
  sources: {
    'city-policy': 'Tel Aviv-Yafo Municipality: policy document for the Central Bus Station (in Hebrew)',
    'calcalist-2020': 'Calcalist: Tel Aviv’s Central Bus Station, Chronicles of a White Elephant',
    'calcalist-2019': 'Calcalist: the station’s artists (in Hebrew)',
    'globes-2021': 'Globes: What next for Tel Aviv’s Central Bus Station?',
    'ice-2026': 'ice: occupancy and ramp demolition (in Hebrew)',
    'mako-2025': 'mako: the shelter for 16,000 people (in Hebrew)',
    'forward-2026': 'Forward/JTA: a refuge beneath the station in wartime',
    'maariv-2021': 'Maariv: the Karov theatre facing eviction (in Hebrew)',
    'yung-yiddish': 'Yung Yiddish: official website',
    'aa-karmi': 'AA Archives, London: Ram Karmi',
    'ynet-karmi': 'Ynetnews: Renowned Israeli architect Ram Karmi dies at 82',
    'wikipedia-karmi': 'Wikipedia: Ram Karmi',
    'wikipedia-station': 'Wikipedia: Tel Aviv central bus station',
  },
} satisfies Dict;
