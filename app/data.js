// NusaData — figures for Indonesia, 2020–2024.
// Every number below was checked against a published release before it was
// written here. The main source is Statistics Indonesia (BPS); a few health
// figures come from the World Bank's World Development Indicators, as noted
// beside each figure on the site. Nothing here is estimated by us.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const DATA = {
  population: {
    title: "Population",
    unit: "million people",
    source: "BPS — Population Census 2020 and population projection 2020–2050",
    series: [
      { year: 2020, value: 270.2 },
      { year: 2021, value: 272.7 },
      { year: 2022, value: 275.8 },
      { year: 2023, value: 278.7 },
      { year: 2024, value: 281.6 },
    ],
    notes: [
      { label: "Median age", value: "30.1 years", year: 2024, source: "UN World Population Prospects 2024" },
      { label: "Share living on Java", value: "±56%", year: 2024, source: "BPS" },
      { label: "World rank", value: "4th largest", year: 2024, source: "UN World Population Prospects 2024" },
    ],
  },

  provinces: {
    title: "Population by province",
    unit: "million people, 2024",
    source: "BPS provincial population figures, 2024",
    rows: [
      { province: "West Java", pop: 50.3, share: 17.9 },
      { province: "East Java", pop: 41.8, share: 14.8 },
      { province: "Central Java", pop: 37.9, share: 13.5 },
      { province: "North Sumatra", pop: 15.6, share: 5.5 },
      { province: "Banten", pop: 11.8, share: 4.2 },
      { province: "Jakarta", pop: 11.1, share: 3.9 },
      { province: "South Sulawesi", pop: 9.5, share: 3.4 },
      { province: "Lampung", pop: 9.4, share: 3.3 },
      { province: "South Sumatra", pop: 8.8, share: 3.1 },
      { province: "Riau", pop: 6.7, share: 2.4 },
    ],
  },

  gdpGrowth: {
    title: "Economic growth",
    unit: "real GDP growth, % year on year",
    source: "BPS — Indonesia Economic Growth Q4-2024 (release No. 17/02/Th. XXVIII, 5 Feb 2025)",
    series: [
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
    ],
  },

  gdpNominal: {
    title: "GDP at current prices",
    unit: "IDR trillion",
    source: "BPS — Indonesia Economic Growth Q4-2024",
    series: [
      { year: 2022, value: 19588.1 },
      { year: 2023, value: 20892.3 },
      { year: 2024, value: 22139.0 },
    ],
    perCapita: { value: "IDR 78.6 million", usd: "USD 4,960.3", year: 2024 },
  },

  inflation: {
    title: "Inflation",
    unit: "year-on-year, December, %",
    source: "BPS — Consumer Price Index, December 2024 (release No. 01/01/Th. XXVIII, 2 Jan 2025)",
    series: [
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
    ],
    groups: [
      { group: "Food, beverages and tobacco", value: 1.9 },
      { group: "Core component", value: 2.26 },
      { group: "Clothing and footwear", value: 1.16 },
      { group: "Housing, water and electricity", value: 0.56 },
    ],
    cpi: { dec2023: 105.15, dec2024: 106.8 },
  },

  unemployment: {
    title: "Open unemployment rate",
    unit: "% of the labour force, August",
    source: "BPS — Sakernas, August 2024 (released 5 Nov 2024)",
    series: [
      { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 },
    ],
    breakdown2024: [
      { group: "Men", value: 4.9 },
      { group: "Women", value: 4.92 },
      { group: "Urban", value: 5.79 },
      { group: "Rural", value: 3.67 },
    ],
    labourForce: "152.11 million",
    unemployed: "7.47 million",
  },

  poverty: {
    title: "Poverty rate",
    unit: "% of population below the national poverty line",
    source: "BPS — Indonesia Poverty Profile, September 2024 (release No. 07/01/Th. XXVIII, 15 Jan 2025)",
    series: [
      { year: 2020, label: "Sep 2020", value: 10.19 },
      { year: 2023, label: "Mar 2023", value: 9.36 },
      { year: 2024, label: "Mar 2024", value: 9.03 },
      { year: 2024, label: "Sep 2024", value: 8.57 },
    ],
    poorPeople: "24.06 million",
    povertyLine: "IDR 595,242 per person per month",
    urban: 6.66,
    rural: 11.34,
    note: "8.57% in September 2024 is the lowest poverty rate BPS has recorded since it began publishing the series in 1960.",
  },

  education: {
    title: "Education and human development",
    source: "BPS — Indonesia's Human Development Index 2024 (released 15 Nov 2024)",
    hdi: {
      title: "Human Development Index",
      unit: "index points",
      series: [
        { year: 2020, value: 71.94 },
        { year: 2021, value: 72.29 },
        { year: 2022, value: 73.37 },
        { year: 2023, value: 74.39 },
        { year: 2024, value: 75.02 },
      ],
    },
    meanSchooling: { value: 8.85, unit: "years", year: 2024, prev: 8.77, prevYear: 2023 },
    expectedSchooling: { value: 13.21, unit: "years", year: 2024, prev: 13.15, prevYear: 2023 },
    literacy: { value: 96, unit: "% of adults", year: 2020, source: "World Bank, World Development Indicators" },
  },

  health: {
    title: "Health",
    source: "BPS (life expectancy) and World Bank World Development Indicators (mortality)",
    lifeExpectancy: { value: 74.15, unit: "years at birth", year: 2024, prev: 73.93, prevYear: 2023, source: "BPS — HDI 2024 release" },
    infantMortality: { value: 15.2, unit: "deaths per 1,000 live births", year: 2024, source: "World Bank WDI" },
    underFiveMortality: { value: 17.7, unit: "deaths per 1,000 live births", year: 2024, source: "World Bank WDI" },
    lifeExpectancySeries: [
      { year: 2023, value: 73.93 },
      { year: 2024, value: 74.15 },
    ],
  },
};

// Headline cards for the overview page, keyed by year. Each card shows the
// figure for the selected year where a yearly series exists.
export function headlineFor(year) {
  const pick = (series) => {
    const hit = series.filter((p) => p.year === year).pop();
    return hit ? hit.value : null;
  };
  return [
    { label: "Population", value: pick(DATA.population.series), suffix: " million", source: "BPS" },
    { label: "GDP growth", value: pick(DATA.gdpGrowth.series), suffix: "%", source: "BPS" },
    { label: "Inflation (Dec, yoy)", value: pick(DATA.inflation.series), suffix: "%", source: "BPS" },
    { label: "Unemployment (Aug)", value: pick(DATA.unemployment.series), suffix: "%", source: "BPS" },
    { label: "Poverty rate", value: pick(DATA.poverty.series), suffix: "%", source: "BPS" },
    { label: "HDI", value: pick(DATA.education.hdi.series), suffix: "", source: "BPS" },
  ];
}
