// Figures for Japan in Numbers — national statistics for Japan, 2015–2024.
// Every figure is a published statistic, cited with its source and year in the
// site's Sources page. Nothing here is fetched at run time: the numbers below
// are the site's content, held in its own files.

export const SITE = {
  name: 'Japan in Numbers',
  tagline: 'National statistics for Japan, 2015–2024',
  updated: 'Data as published to November 2026',
};

// Population, 1 October each year, millions. Statistics Bureau of Japan,
// Population Estimates.
export const POPULATION = [
  { year: 2015, total: 127.1, aged65: 26.6 },
  { year: 2016, total: 126.9, aged65: 27.3 },
  { year: 2017, total: 126.7, aged65: 27.7 },
  { year: 2018, total: 126.5, aged65: 28.1 },
  { year: 2019, total: 126.2, aged65: 28.4 },
  { year: 2020, total: 126.1, aged65: 28.7 },
  { year: 2021, total: 125.5, aged65: 28.9 },
  { year: 2022, total: 124.9, aged65: 29.0 },
  { year: 2023, total: 124.4, aged65: 29.1 },
  { year: 2024, total: 123.9, aged65: 29.3 },
];

// Nominal GDP, trillion US dollars, and GDP per capita, US dollars.
// International Monetary Fund, World Economic Outlook, 2024.
export const GDP = [
  { year: 2015, nominal: 4.44, perCapita: 34929 },
  { year: 2016, nominal: 5.0, perCapita: 39403 },
  { year: 2017, nominal: 4.93, perCapita: 38903 },
  { year: 2018, nominal: 5.04, perCapita: 39808 },
  { year: 2019, nominal: 5.12, perCapita: 40557 },
  { year: 2020, nominal: 5.06, perCapita: 40096 },
  { year: 2021, nominal: 5.01, perCapita: 39864 },
  { year: 2022, nominal: 4.26, perCapita: 34107 },
  { year: 2023, nominal: 4.21, perCapita: 33899 },
  { year: 2024, nominal: 4.03, perCapita: 32455 },
];

// Headline indicators, each with its source and year.
export const INDICATORS = [
  { label: 'Population', value: '123.9m', detail: '1 October 2024', source: 'Statistics Bureau of Japan, Population Estimates, 2024' },
  { label: 'GDP (nominal)', value: '$4.03tn', detail: '4th largest economy', source: 'International Monetary Fund, World Economic Outlook, 2024' },
  { label: 'GDP per capita', value: '$32,455', detail: 'Nominal, 2024', source: 'International Monetary Fund, World Economic Outlook, 2024' },
  { label: 'Unemployment rate', value: '2.5%', detail: 'Annual average, 2024', source: 'Statistics Bureau of Japan, Labour Force Survey, 2024' },
  { label: 'Consumer prices', value: '+2.7%', detail: 'CPI, annual average, 2024', source: 'Statistics Bureau of Japan, Consumer Price Index, 2024' },
  { label: 'Real GDP growth', value: '−0.1%', detail: 'Calendar year, 2024', source: 'Cabinet Office, National Accounts, 2024' },
  { label: 'Government gross debt', value: '236.7%', detail: 'Share of GDP, 2024', source: 'International Monetary Fund, World Economic Outlook, 2024' },
  { label: 'Exports', value: '¥107.9tn', detail: 'Goods, 2024', source: 'Ministry of Finance, Trade Statistics, 2024' },
  { label: 'Imports', value: '¥112.6tn', detail: 'Goods, 2024', source: 'Ministry of Finance, Trade Statistics, 2024' },
  { label: 'Trade balance', value: '−¥4.7tn', detail: 'Goods, 2024', source: 'Ministry of Finance, Trade Statistics, 2024' },
  { label: 'Life expectancy', value: '84.0 years', detail: 'At birth, 2023', source: 'World Bank, World Development Indicators, 2023' },
  { label: 'Median age', value: '49.5 years', detail: '2024', source: 'United Nations, World Population Prospects 2024' },
];

// Age structure, 2024. Statistics Bureau of Japan, Population Estimates, 2024.
export const AGE_GROUPS = [
  { label: 'Aged 0–14', share: 11.2, note: '14.0 million children' },
  { label: 'Aged 15–64', share: 59.5, note: '73.7 million people of working age' },
  { label: 'Aged 65 and over', share: 29.3, note: '36.3 million people, the highest share in the world' },
];

// Births, deaths and fertility. Ministry of Health, Labour and Welfare,
// Vital Statistics, 2023.
export const VITAL = [
  { label: 'Births', value: '727,277', detail: '2023 — the fewest since records began' },
  { label: 'Deaths', value: '1,575,397', detail: '2023' },
  { label: 'Natural change', value: '−848,120', detail: 'Deaths minus births, 2023' },
  { label: 'Total fertility rate', value: '1.20', detail: 'Children per woman, 2023' },
  { label: 'Life expectancy, men', value: '81.1 years', detail: '2023' },
  { label: 'Life expectancy, women', value: '87.1 years', detail: '2023' },
];

// Five-country comparison, 2024 unless noted. Sources: IMF World Economic
// Outlook 2024 (GDP, GDP per capita), national statistics offices (population),
// World Bank 2023 (life expectancy), labour force surveys (unemployment).
export const COMPARE = [
  { country: 'Japan', population: 123.9, gdp: 4.03, perCapita: 32455, life: 84.0, unemployment: 2.5 },
  { country: 'United States', population: 340.1, gdp: 29.18, perCapita: 85809, life: 78.4, unemployment: 4.0 },
  { country: 'China', population: 1408.3, gdp: 18.75, perCapita: 13313, life: 78.6, unemployment: 5.1 },
  { country: 'Germany', population: 84.7, gdp: 4.66, perCapita: 55058, life: 81.7, unemployment: 3.4 },
  { country: 'United Kingdom', population: 69.2, gdp: 3.64, perCapita: 52423, life: 77.3, unemployment: 4.4 },
];

export const COMPARE_COLUMNS = [
  { key: 'country', label: 'Country', format: (v) => v },
  { key: 'population', label: 'Population (m)', format: (v) => v.toFixed(1) },
  { key: 'gdp', label: 'GDP ($tn)', format: (v) => v.toFixed(2) },
  { key: 'perCapita', label: 'GDP per capita ($)', format: (v) => v.toLocaleString('en-US') },
  { key: 'life', label: 'Life expectancy (years, 2023)', format: (v) => v.toFixed(1) },
  { key: 'unemployment', label: 'Unemployment (%, 2024)', format: (v) => v.toFixed(1) },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan — Population Estimates', covers: 'Total population and age structure, 2015–2024', year: '2024' },
  { name: 'Statistics Bureau of Japan — Labour Force Survey', covers: 'Unemployment rate', year: '2024' },
  { name: 'Statistics Bureau of Japan — Consumer Price Index', covers: 'Inflation', year: '2024' },
  { name: 'International Monetary Fund — World Economic Outlook', covers: 'Nominal GDP, GDP per capita, government gross debt', year: '2024' },
  { name: 'Cabinet Office — National Accounts', covers: 'Real GDP growth', year: '2024' },
  { name: 'Ministry of Finance — Trade Statistics', covers: 'Exports, imports and the trade balance', year: '2024' },
  { name: 'Ministry of Health, Labour and Welfare — Vital Statistics', covers: 'Births, deaths, fertility, life expectancy by sex', year: '2023' },
  { name: 'World Bank — World Development Indicators', covers: 'Life expectancy at birth', year: '2023' },
  { name: 'United Nations — World Population Prospects 2024', covers: 'Median age', year: '2024' },
  { name: 'National statistics offices of the United States, China, Germany and the United Kingdom', covers: 'Populations in the comparison table', year: '2024' },
];
