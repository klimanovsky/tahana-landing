import type { Dict } from './he';

/** English copy. Placeholders as in he.ts. */
export const en = {
  meta: {
    title: 'The New Cultural Station',
    description:
      'Keep Tel Aviv\'s New Central Bus Station, Ram Karmi\'s megastructure, and turn it into a place for culture. Sign before the public briefing {meeting}.',
    ogImageAlt: 'An aerial photo of the New Central Bus Station with the slogan: {slogan}',
    // On the OG card itself (CC BY-SA attribution).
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
    accessed: 'All sources accessed {date}.',
  },

  /** Alt texts, keyed by id in src/data/images.ts. */
  photos: {
    'towers-facade':
      'The station’s concrete facade from below: deep cantilevered floors on angled supports and two tiled stair towers against a pale blue sky.',
    'towers-portrait':
      'Two tall stair towers clad in weathered white tiles rise beside the station’s stepped concrete facade.',
    'ramp-lamp':
      'Looking up at the edge of a bus ramp: a concrete slab on angled piers, with a lone lamp post against the clouds.',
    'coffered-underpass':
      'Under the bus ramps: a deep coffered concrete ceiling curves over a taxi rank, with office towers in the distance.',
    'colonnade-people':
      'A covered walkway under the station: a row of thick concrete piers with graffiti, people pulling shopping trolleys, taxis at the kerb.',
    'ramp-tree':
      'Two levels of concrete bus ramps with loudspeakers under the edge; a fig tree grows out of a crack in the upper ramp.',
    'bus-ramps':
      'The upper bus decks from the street: layered concrete ramps, a bus on the ramp, lamp posts and the curved roof above.',
    'vent-tower-buses':
      'A concrete ventilation tower with a curved metal cowl above the ramps, intercity buses on the deck and red tiled walls with white murals below.',
    'vent-tower':
      'Close-up of a concrete ventilation tower topped with a rusted, curved metal cowl, above a wall with painted cartoon faces.',
    'red-tile-balcony':
      'A rounded concrete balcony on slim piers beside a wall of red mosaic tiles, with rust streaks and a bent handrail.',
    'red-tile-boxes':
      'Boxes clad in red mosaic tiles jut out between angled concrete columns and narrow windows.',
    'red-wall-palm':
      'A long wall of red tiled bays under the concrete deck, with a palm and fig branches against the sky beside it.',
    'mural-facade':
      'A row of red tiled bays along the street, each painted with a large white mural, under the concrete edge of the bus deck.',
    'ramp-mural':
      'Looking up at the underside of a bus ramp with floodlights, above a red tiled wall painted with a woman in sunglasses among stars.',
    'mall-sign':
      'A rusted steel post holding the old “Tel Aviv Mall at the New Central Bus Station” sign and its colourful logo against a blue sky.',
    'entrance-sign':
      'A steel sign over a door reads “Entrance, Levinski St.” in Hebrew and English, with the station’s striped logo.',
    'cinemas-sign':
      'An old red sign reading “Cinemas” in Hebrew, under a red rail and a rough concrete ceiling.',
    'posters-colonnade':
      'A covered walkway along the station wall, lined with weathered paste-up portraits and graffiti; two men walk in the distance.',
    'empty-arcade':
      'An empty shopping arcade inside the station: closed glass shopfronts, a shiny tiled floor and strip lights fading into darkness.',
    'arcade-fan':
      'A long arcade of shuttered shops under a slatted ceiling, a big extractor fan in front and daylight at the far end.',
    'tube-light':
      'A fluorescent tube glowing faint orange on a metal beam under a perforated ceiling.',
    'atrium-lamp':
      'Inside the atrium: a lamp pole with a ring of floodlights in front of a red wall, under a steel truss and a ribbed roof.',
    'round-window':
      'A round window with a ring-shaped frame set in a deep red wall between white concrete beams.',
    'atrium-stair':
      'A white concrete stair winds up beside ochre and red walls in the atrium, under a white tiled ceiling with a green stripe.',
    'bronze-runner':
      'A blue metal figure of a running man on a column under a copper-toned tiled canopy, next to a hand-written sale sign.',
    'climbers-groceries':
      'High on a white atrium wall: two cut-out figures climbing a pole to a clock, and a giant bag of groceries with bread and bananas.',
    'skylight-ladder':
      'A blue metal figure on a ladder under a curved, translucent skylight, with a round window in the peeling white wall.',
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
