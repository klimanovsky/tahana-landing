export interface Source {
  publisher: string;
  url: string;
  /** Publication date (ISO), when the source states one. */
  published?: string;
}

/** Every source cited on the page. Labels live in the translation files, keyed by id. */
export const sources = {
  'city-policy': {
    publisher: 'Tel Aviv-Yafo Municipality',
    url: 'https://www.tel-aviv.gov.il/Residents/Development/Pages/CentralStation.aspx',
  },
  'calcalist-2020': {
    publisher: 'Calcalist (CTech)',
    url: 'https://www.calcalistech.com/ctech/articles/0,7340,L-3807773,00.html',
    published: '2020-04-15',
  },
  'calcalist-2019': {
    publisher: 'Calcalist',
    url: 'https://www.calcalist.co.il/local/articles/0,7340,L-3758197,00.html',
    published: '2019-03-16',
  },
  'globes-2021': {
    publisher: 'Globes',
    url: 'https://en.globes.co.il/en/article-what-next-for-tel-avivs-central-bus-station-1001387916',
    published: '2021-10-20',
  },
  'ice-2026': {
    publisher: 'ice',
    url: 'https://www.ice.co.il/realestate/news/article/1136305',
    published: '2026-11-03',
  },
  'mako-2025': {
    publisher: 'mako',
    url: 'https://www.mako.co.il/hix-special/Article-0bfc505fe888791027.htm',
    published: '2025-06-19',
  },
  'forward-2026': {
    publisher: 'Forward / JTA',
    url: 'https://forward.com/fast-forward/820501/in-the-depths-of-tel-avivs-bus-station-a-fragile-refuge-for-those-with-nowhere-else-to-go-during-war/',
  },
  'maariv-2021': {
    publisher: 'Maariv',
    url: 'https://www.maariv.co.il/culture/theater-art/Article-877818',
    published: '2021-11-15',
  },
  'yung-yiddish': { publisher: 'Yung Yiddish', url: 'https://yiddish.co.il/en/' },
  'aa-karmi': {
    publisher: 'Architectural Association Archives, London',
    url: 'https://aa.linkedbyair.net/public/dta/people/karmi',
  },
  'ynet-karmi': {
    publisher: 'Ynetnews',
    url: 'https://www.ynetnews.com/articles/0,7340,L-4366924,00.html',
    published: '2013-11-04',
  },
  'wikipedia-karmi': {
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Ram_Karmi',
  },
  'wikipedia-station': {
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Tel_Aviv_central_bus_station',
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;
