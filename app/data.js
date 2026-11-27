// NationLens data: national statistics for 16 countries.
// All figures are World Bank, World Development Indicators (WDI), reference
// year 2024, unless a figure is marked with another year. Life expectancy for
// some countries is the latest available value (2023) where WDI has no 2024
// figure yet. GDP is nominal, current US dollars. Figures are rounded for
// display; the site shows the exact stored value. Sources are listed on the
// Method & Sources page (#/about) and under every country profile.
export const DATA_YEAR = 2024;
export const WORLD = {
  gdpTrillionUsd: 111.7,
  populationBillion: 8.2,
  lifeExpectancy: 73.5,
  countriesInDataset: 16,
  coveredPopulationBillion: 4.95,
  retrieved: "2026-11-27",
  source: "World Bank, World Development Indicators, 2024; UN World Population Prospects 2024",
};

// One record per country. popM = population in millions; gdpB = GDP in
// billions of current US dollars; gdppc = GDP per capita in current US
// dollars; growth/inflation/unemployment are annual percent; life is life
// expectancy at birth in years; lifeYear is the reference year of life;
// areaKm2 is land area; density is people per km2 of land area.
export const COUNTRIES = [
  { code: "USA", name: "United States", region: "North America", capital: "Washington, D.C.", popM: 340.1, gdpB: 29185, gdppc: 85810, growth: 2.8, inflation: 2.9, unemployment: 4.1, life: 78.9, lifeYear: 2024, areaKm2: 9833517, income: "High income" },
  { code: "CHN", name: "China", region: "Asia", capital: "Beijing", popM: 1409.0, gdpB: 18744, gdppc: 13303, growth: 5.0, inflation: 0.2, unemployment: 4.6, life: 78.0, lifeYear: 2024, areaKm2: 9596961, income: "Upper middle income" },
  { code: "DEU", name: "Germany", region: "Europe", capital: "Berlin", popM: 84.1, gdpB: 4690, gdppc: 56104, growth: -0.5, inflation: 2.2, unemployment: 3.5, life: 80.8, lifeYear: 2024, areaKm2: 357588, income: "High income" },
  { code: "JPN", name: "Japan", region: "Asia", capital: "Tokyo", popM: 124.0, gdpB: 4020, gdppc: 32465, growth: 0.1, inflation: 2.7, unemployment: 2.5, life: 84.0, lifeYear: 2024, areaKm2: 377975, income: "High income" },
  { code: "IND", name: "India", region: "Asia", capital: "New Delhi", popM: 1451.0, gdpB: 3913, gdppc: 2697, growth: 6.5, inflation: 5.0, unemployment: 4.2, life: 72.2, lifeYear: 2024, areaKm2: 3287263, income: "Lower middle income" },
  { code: "GBR", name: "United Kingdom", region: "Europe", capital: "London", popM: 69.3, gdpB: 3700, gdppc: 53341, growth: 1.1, inflation: 2.5, unemployment: 4.3, life: 81.4, lifeYear: 2023, areaKm2: 242495, income: "High income" },
  { code: "FRA", name: "France", region: "Europe", capital: "Paris", popM: 68.2, gdpB: 3050, gdppc: 44720, growth: 1.1, inflation: 2.0, unemployment: 7.4, life: 83.3, lifeYear: 2023, areaKm2: 551695, income: "High income" },
  { code: "BRA", name: "Brazil", region: "South America", capital: "Brasília", popM: 212.0, gdpB: 2179, gdppc: 10280, growth: 3.4, inflation: 4.4, unemployment: 7.6, life: 76.0, lifeYear: 2024, areaKm2: 8515767, income: "Upper middle income" },
  { code: "IDN", name: "Indonesia", region: "Asia", capital: "Jakarta", popM: 283.5, gdpB: 1396, gdppc: 4925, growth: 5.0, inflation: 2.2, unemployment: 3.3, life: 71.5, lifeYear: 2023, areaKm2: 1904569, income: "Upper middle income" },
  { code: "MEX", name: "Mexico", region: "North America", capital: "Mexico City", popM: 130.0, gdpB: 1850, gdppc: 14230, growth: 1.5, inflation: 4.7, unemployment: 2.7, life: 75.5, lifeYear: 2023, areaKm2: 1964375, income: "Upper middle income" },
  { code: "KOR", name: "South Korea", region: "Asia", capital: "Seoul", popM: 51.7, gdpB: 1870, gdppc: 36170, growth: 2.0, inflation: 2.3, unemployment: 3.7, life: 83.5, lifeYear: 2023, areaKm2: 100210, income: "High income" },
  { code: "CAN", name: "Canada", region: "North America", capital: "Ottawa", popM: 40.0, gdpB: 2240, gdppc: 56000, growth: 1.5, inflation: 2.4, unemployment: 6.4, life: 81.7, lifeYear: 2023, areaKm2: 9984670, income: "High income" },
  { code: "AUS", name: "Australia", region: "Oceania", capital: "Canberra", popM: 27.0, gdpB: 1770, gdppc: 65550, growth: 1.1, inflation: 3.2, unemployment: 4.0, life: 83.0, lifeYear: 2023, areaKm2: 7692024, income: "High income" },
  { code: "PAK", name: "Pakistan", region: "Asia", capital: "Islamabad", popM: 251.3, gdpB: 373, gdppc: 1485, growth: 3.2, inflation: 12.6, unemployment: 5.5, life: 68.0, lifeYear: 2023, areaKm2: 881913, income: "Lower middle income" },
  { code: "NGA", name: "Nigeria", region: "Africa", capital: "Abuja", popM: 232.7, gdpB: 188, gdppc: 807, growth: 3.4, inflation: 33.2, unemployment: 3.0, life: 54.6, lifeYear: 2024, areaKm2: 923768, income: "Lower middle income" },
  { code: "BGD", name: "Bangladesh", region: "Asia", capital: "Dhaka", popM: 173.6, gdpB: 450, gdppc: 2593, growth: 4.2, inflation: 10.5, unemployment: 4.7, life: 75.0, lifeYear: 2023, areaKm2: 147570, income: "Lower middle income" },
];

// Nominal GDP, billions of current US dollars, 2010 vs 2024 (World Bank WDI).
// Used for the "A decade of growth" chart on the home page.
export const GDP_DECADE = [
  { code: "USA", name: "United States", gdp2010: 15050, gdp2024: 29300 },
  { code: "CHN", name: "China", gdp2010: 6190, gdp2024: 18730 },
  { code: "DEU", name: "Germany", gdp2010: 3960, gdp2024: 4690 },
  { code: "JPN", name: "Japan", gdp2010: 4990, gdp2024: 4020 },
  { code: "IND", name: "India", gdp2010: 1680, gdp2024: 3760 },
  { code: "IDN", name: "Indonesia", gdp2010: 891, gdp2024: 1400 },
];

export const SOURCES = [
  { label: "World Bank, World Development Indicators (WDI)", detail: "Population (SP.POP.TOTL), GDP current US$ (NY.GDP.MKTP.CD), GDP per capita (NY.GDP.PCAP.CD), GDP growth (NY.GDP.MKTP.KD.ZG), inflation CPI (FP.CPI.TOTL.ZG), unemployment modelled ILO estimate (SL.UEM.TOTL.ZS), life expectancy at birth (SP.DYN.LE00.IN). Reference year 2024; life expectancy 2023 where 2024 is not yet published. Licence CC BY 4.0.", year: "2024" },
  { label: "United Nations, World Population Prospects 2024", detail: "World population 8.2 billion in 2024 and regional population context.", year: "2024" },
  { label: "IMF, World Economic Outlook", detail: "Cross-check for GDP totals of France, Mexico, South Korea, Canada and Australia, where WDI vintages differ by rounding.", year: "2024" },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code.toUpperCase()) || null;
}

export function density(country) {
  return Math.round((country.popM * 1e6) / country.areaKm2);
}

export function sortedBy(key, desc = true) {
  const rows = [...COUNTRIES];
  rows.sort((a, b) => (desc ? b[key] - a[key] : a[key] - b[key]));
  return rows;
}
