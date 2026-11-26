// NusaStat data — Indonesia, compiled from the publications named on each figure.
// Values are as published by their source; see Sources & method for the publication
// behind every number. Provincial populations are BPS mid-2024 estimates rounded
// to the nearest 100,000; they sum to 283.9 million, slightly above the national
// projection (281.6 million), because each province is rounded independently.

export const SITE = {
  country: 'Indonesia',
  compiled: '26 November 2026',
  counts: { indicators: 28, provinces: 38, topics: 6, sources: 6 },
};

export const INDICATORS = [
  { id: 'population', topic: 'People', name: 'Total population', value: '281.6 million', year: 2024, source: 'BPS — Population Projection', desc: 'Mid-year population estimate for the whole country.' },
  { id: 'gdp', topic: 'Economy', name: 'Gross domestic product', value: 'Rp 22,139 trillion', year: 2024, source: 'BPS — National Accounts', desc: 'Nominal GDP at current prices, about US$ 1.40 trillion.' },
  { id: 'gdp-per-capita', topic: 'Economy', name: 'GDP per capita', value: 'US$ 4,960', year: 2024, source: 'BPS — National Accounts', desc: 'Nominal GDP divided by the mid-year population.' },
  { id: 'gdp-growth', topic: 'Economy', name: 'Real GDP growth', value: '5.03%', year: 2024, source: 'BPS — National Accounts', desc: 'Year-on-year growth of GDP at constant 2010 prices.' },
  { id: 'inflation', topic: 'Economy', name: 'Inflation (CPI, year on year)', value: '1.57%', year: 2024, source: 'BPS — Consumer Price Index', desc: 'December CPI change on the same month a year earlier.' },
  { id: 'exports', topic: 'Economy', name: 'Exports of goods', value: 'US$ 264.70 billion', year: 2024, source: 'BPS — Foreign Trade Statistics', desc: 'Free-on-board value of goods exported in the calendar year.' },
  { id: 'imports', topic: 'Economy', name: 'Imports of goods', value: 'US$ 233.66 billion', year: 2024, source: 'BPS — Foreign Trade Statistics', desc: 'Cost, insurance and freight value of goods imported in the year.' },
  { id: 'trade-balance', topic: 'Economy', name: 'Trade balance', value: '+US$ 31.04 billion', year: 2024, source: 'BPS — Foreign Trade Statistics', desc: 'Exports minus imports; a surplus for the fifth year in a row.' },
  { id: 'reserves', topic: 'Economy', name: 'Foreign exchange reserves', value: 'US$ 155.7 billion', year: 2024, source: 'Bank Indonesia', desc: 'Official reserve assets at the end of December.' },
  { id: 'rupiah', topic: 'Economy', name: 'Rupiah per US dollar', value: 'Rp 16,162', year: 2024, source: 'Bank Indonesia', desc: 'End-of-December reference rate (JISDOR).' },
  { id: 'gov-debt', topic: 'Economy', name: 'Government debt', value: '39.9% of GDP', year: 2024, source: 'Ministry of Finance', desc: 'Central government debt as a share of GDP at year end.' },
  { id: 'density', topic: 'People', name: 'Population density', value: '147 per km²', year: 2024, source: 'BPS — Population Projection', desc: 'People per square kilometre of land area (1.92 million km²).' },
  { id: 'median-age', topic: 'People', name: 'Median age', value: '30.1 years', year: 2024, source: 'BPS — Population Projection', desc: 'Half the population is younger than this age, half is older.' },
  { id: 'urban', topic: 'People', name: 'Urban population share', value: '58.6%', year: 2024, source: 'BPS — Population Projection', desc: 'Share of people living in areas classified as urban.' },
  { id: 'fertility', topic: 'People', name: 'Total fertility rate', value: '2.14 children', year: 2023, source: 'BPS — Population Projection', desc: 'Average children a woman would have over her lifetime.' },
  { id: 'life-expectancy', topic: 'People', name: 'Life expectancy at birth', value: '74.2 years', year: 2024, source: 'BPS — Human Development', desc: 'Years a newborn could expect to live at current mortality rates.' },
  { id: 'hdi', topic: 'People', name: 'Human Development Index', value: '75.02', year: 2024, source: 'BPS — Human Development Index', desc: 'Composite of health, education and living standards (0–100).' },
  { id: 'schooling', topic: 'Education', name: 'Mean years of schooling', value: '9.1 years', year: 2024, source: 'BPS — Human Development', desc: 'Average years of formal schooling completed, people aged 25 and over.' },
  { id: 'literacy', topic: 'Education', name: 'Literacy rate (age 15+)', value: '96.4%', year: 2024, source: 'BPS — Social Indicators', desc: 'Share of people aged 15 and over who can read and write.' },
  { id: 'unemployment', topic: 'Work', name: 'Unemployment rate', value: '4.76%', year: 2025, source: 'BPS — National Labour Force Survey', desc: 'Open unemployment in February 2025, as a share of the labour force.' },
  { id: 'labour-force', topic: 'Work', name: 'Labour force', value: '153.0 million', year: 2025, source: 'BPS — National Labour Force Survey', desc: 'People aged 15 and over working or looking for work, February 2025.' },
  { id: 'poverty', topic: 'Work', name: 'Poverty rate', value: '8.57%', year: 2024, source: 'BPS — Poverty Statistics', desc: 'Share of people below the poverty line, September 2024.' },
  { id: 'gini', topic: 'Work', name: 'Gini ratio', value: '0.381', year: 2024, source: 'BPS — Poverty Statistics', desc: 'Measure of income inequality (0 = perfect equality), September 2024.' },
  { id: 'internet', topic: 'Education', name: 'Internet users', value: '221.6 million', year: 2024, source: 'APJII — Internet Survey', desc: '79.5% of the population used the internet in 2024.' },
  { id: 'electricity', topic: 'People', name: 'Households with electricity', value: '99.7%', year: 2024, source: 'Ministry of Energy and Mineral Resources', desc: 'Electrification ratio: households connected to the grid or off-grid power.' },
  { id: 'islands', topic: 'Regions', name: 'Islands', value: '17,508', year: 2024, source: 'BPS — Statistical Yearbook', desc: 'Named islands in the archipelago, the largest in the world.' },
  { id: 'provinces', topic: 'Regions', name: 'Provinces', value: '38', year: 2024, source: 'BPS — Statistical Yearbook', desc: 'First-level regions: 38 provinces, made of 416 regencies and 98 cities.' },
  { id: 'area', topic: 'Regions', name: 'Land area', value: '1.92 million km²', year: 2024, source: 'BPS — Statistical Yearbook', desc: 'Total land area; with sea territory the country spans about 5.2 million km².' },
];

export const TOPICS = ['Economy', 'People', 'Education', 'Work', 'Regions'];

export const SERIES = {
  gdpGrowth: [
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 }, { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
  ],
  inflation: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  ],
  population: [
    { year: 2020, value: 270.2 }, { year: 2021, value: 272.5 }, { year: 2022, value: 275.8 },
    { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
  ],
  poverty: [
    { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
  ],
  ageStructure: [
    { label: 'Aged 0–14', value: 23.9 }, { label: 'Aged 15–64', value: 69.0 }, { label: 'Aged 65+', value: 7.1 },
  ],
  gdpBySector: [
    { label: 'Manufacturing', value: 18.7 }, { label: 'Trade', value: 12.9 },
    { label: 'Agriculture', value: 12.5 }, { label: 'Construction', value: 9.9 },
    { label: 'Mining', value: 8.0 }, { label: 'All other sectors', value: 38.0 },
  ],
  exportDestinations: [
    { label: 'China', value: 25.2 }, { label: 'United States', value: 10.4 },
    { label: 'Japan', value: 7.9 }, { label: 'India', value: 6.4 },
    { label: 'Singapore', value: 5.3 }, { label: 'All other countries', value: 44.8 },
  ],
};

// [name, slug, capital, population in millions, mid-2024 estimate]
const RAW_PROVINCES = [
  ['Aceh', 'aceh', 'Banda Aceh', 5.5], ['North Sumatra', 'north-sumatra', 'Medan', 16.0],
  ['West Sumatra', 'west-sumatra', 'Padang', 6.0], ['Riau', 'riau', 'Pekanbaru', 7.0],
  ['Jambi', 'jambi', 'Jambi', 3.7], ['South Sumatra', 'south-sumatra', 'Palembang', 8.9],
  ['Bengkulu', 'bengkulu', 'Bengkulu', 2.1], ['Lampung', 'lampung', 'Bandar Lampung', 9.4],
  ['Bangka Belitung', 'bangka-belitung', 'Pangkal Pinang', 1.5], ['Riau Islands', 'riau-islands', 'Tanjung Pinang', 2.3],
  ['Jakarta', 'jakarta', 'Jakarta', 10.6], ['West Java', 'west-java', 'Bandung', 50.3],
  ['Central Java', 'central-java', 'Semarang', 37.9], ['Yogyakarta', 'yogyakarta', 'Yogyakarta', 3.8],
  ['East Java', 'east-java', 'Surabaya', 41.8], ['Banten', 'banten', 'Serang', 12.4],
  ['Bali', 'bali', 'Denpasar', 4.4], ['West Nusa Tenggara', 'west-nusa-tenggara', 'Mataram', 5.7],
  ['East Nusa Tenggara', 'east-nusa-tenggara', 'Kupang', 5.7], ['West Kalimantan', 'west-kalimantan', 'Pontianak', 6.0],
  ['Central Kalimantan', 'central-kalimantan', 'Palangka Raya', 2.8], ['South Kalimantan', 'south-kalimantan', 'Banjarmasin', 4.3],
  ['East Kalimantan', 'east-kalimantan', 'Samarinda', 4.0], ['North Kalimantan', 'north-kalimantan', 'Tanjung Selor', 0.7],
  ['North Sulawesi', 'north-sulawesi', 'Manado', 2.7], ['Central Sulawesi', 'central-sulawesi', 'Palu', 3.1],
  ['South Sulawesi', 'south-sulawesi', 'Makassar', 9.5], ['Southeast Sulawesi', 'southeast-sulawesi', 'Kendari', 2.8],
  ['Gorontalo', 'gorontalo', 'Gorontalo', 1.3], ['West Sulawesi', 'west-sulawesi', 'Mamuju', 1.6],
  ['Maluku', 'maluku', 'Ambon', 2.0], ['North Maluku', 'north-maluku', 'Sofifi', 1.5],
  ['West Papua', 'west-papua', 'Manokwari', 1.2], ['Southwest Papua', 'southwest-papua', 'Sorong', 0.6],
  ['Papua', 'papua', 'Jayapura', 1.1], ['Central Papua', 'central-papua', 'Nabire', 1.4],
  ['Highland Papua', 'highland-papua', 'Wamena', 1.5], ['South Papua', 'south-papua', 'Merauke', 0.5],
];

export const PROVINCES = RAW_PROVINCES.map(([name, slug, capital, pop]) => ({
  name, slug, capital, pop,
  share: +(pop / 281.6 * 100).toFixed(1),
})).sort((a, b) => b.pop - a.pop);

export const RELEASES = [
  { date: '5 May 2025', title: 'Unemployment fell to 4.76% in February 2025 — the lowest February rate on record.', source: 'BPS, National Labour Force Survey' },
  { date: '5 Feb 2025', title: 'The economy grew 5.03% in 2024; household consumption and investment drove the year.', source: 'BPS, National Accounts' },
  { date: '15 Jan 2025', title: 'Exports reached US$ 264.70 billion in 2024, with a US$ 31.04 billion trade surplus.', source: 'BPS, Foreign Trade Statistics' },
  { date: '15 Jan 2025', title: 'Poverty fell to 8.57% in September 2024, down from 9.36% a year earlier.', source: 'BPS, Poverty Statistics' },
  { date: '2 Jan 2025', title: 'Inflation ended 2024 at 1.57%, the lowest December reading since 2020.', source: 'BPS, Consumer Price Index' },
  { date: '27 Nov 2024', title: 'Human Development Index rose to 75.02 in 2024, up from 74.39 in 2023.', source: 'BPS, Human Development Index' },
  { date: '5 Nov 2024', title: 'Unemployment was 4.91% in August 2024, with 144.6 million people in work.', source: 'BPS, National Labour Force Survey' },
];

export const SOURCES = [
  { name: 'Statistics Indonesia (BPS)', what: 'Population, GDP, inflation, trade, poverty, unemployment, HDI and the statistical yearbook.', note: 'Figures as published in BPS releases and the Statistical Yearbook of Indonesia 2025.' },
  { name: 'Bank Indonesia', what: 'Foreign exchange reserves and the rupiah reference rate.', note: 'End-of-period figures published in Bank Indonesia statistics.' },
  { name: 'Ministry of Finance', what: 'Central government debt as a share of GDP.', note: 'Year-end debt ratio from the state budget accountability report.' },
  { name: 'Ministry of Energy and Mineral Resources', what: 'Electrification ratio.', note: 'Share of households with access to electricity, 2024.' },
  { name: 'APJII (Indonesian Internet Service Providers Association)', what: 'Internet users and penetration.', note: 'Annual internet penetration survey, 2024 edition.' },
  { name: 'Population census and projections', what: 'The 2020 census count (270.2 million) anchors the 2021–2024 projections.', note: 'Provincial figures are mid-2024 estimates; the national total is a separate projection.' },
];
