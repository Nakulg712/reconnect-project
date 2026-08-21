export interface CityInfo {
  id: string;
  name: string;
  shortName?: string;
  region: 'North' | 'South' | 'West' | 'East' | 'Central';
  isPopular: boolean;
  aliases: string[];
}

export const SUPPORTED_CITIES: CityInfo[] = [
  {
    id: 'all',
    name: 'All Cities',
    shortName: 'All',
    region: 'North',
    isPopular: true,
    aliases: ['all', 'everywhere', 'india'],
  },
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    shortName: 'Delhi',
    region: 'North',
    isPopular: true,
    aliases: ['delhi', 'new delhi', 'gurugram', 'gurgaon', 'noida', 'ncr', 'cyber city', 'hauz khas', 'lodhi'],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    shortName: 'BLR',
    region: 'South',
    isPopular: true,
    aliases: ['bengaluru', 'bangalore', 'blr', 'koramangala', 'indiranagar', 'h配套', 'whitefield', 'hsr'],
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    shortName: 'HYD',
    region: 'South',
    isPopular: true,
    aliases: ['hyderabad', 'hyd', 'hitech city', 'gachibowli', 'jubilee hills', 'madhapur'],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    shortName: 'BOM',
    region: 'West',
    isPopular: true,
    aliases: ['mumbai', 'bombay', 'bandra', 'bkc', 'andheri', 'powai', 'lower parel'],
  },
  {
    id: 'pune',
    name: 'Pune',
    shortName: 'PNQ',
    region: 'West',
    isPopular: true,
    aliases: ['pune', 'baner', 'hinjewadi', 'koregaon park', 'viman nagar', 'kothrud'],
  },
  {
    id: 'chennai',
    name: 'Chennai',
    shortName: 'MAA',
    region: 'South',
    isPopular: false,
    aliases: ['chennai', 'madras', 'omr', 'guindy', 'adyar', 'velachery', 't nagar'],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    shortName: 'CCU',
    region: 'East',
    isPopular: false,
    aliases: ['kolkata', 'calcutta', 'salt lake', 'new town', 'park street', 'sector v'],
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    shortName: 'AMD',
    region: 'West',
    isPopular: false,
    aliases: ['ahmedabad', 'sg highway', 'vastrapur', 'bodakdev', 'prahlad nagar', 'gandhinagar'],
  },
  {
    id: 'goa',
    name: 'Goa',
    shortName: 'GOI',
    region: 'West',
    isPopular: false,
    aliases: ['goa', 'panjim', 'anjuna', 'assagao', 'porvorim', 'siolim'],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    shortName: 'JAI',
    region: 'North',
    isPopular: false,
    aliases: ['jaipur', 'pink city', 'c scheme', 'malviya nagar', 'vaishali nagar'],
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    shortName: 'IXC',
    region: 'North',
    isPopular: false,
    aliases: ['chandigarh', 'mohali', 'panchkula', 'tricity'],
  },
  {
    id: 'kochi',
    name: 'Kochi',
    shortName: 'COK',
    region: 'South',
    isPopular: false,
    aliases: ['kochi', 'cochin', 'infopark', 'kakkanad', 'fort kochi'],
  },
  {
    id: 'indore',
    name: 'Indore',
    shortName: 'IDR',
    region: 'Central',
    isPopular: false,
    aliases: ['indore', 'vijay nagar', 'super corridor', 'palasia'],
  },
];

/**
 * Checks if an event location matches a city selection
 */
export function matchesCity(eventLocation: string, eventCity: string | undefined, selectedCityId: string): boolean {
  if (!selectedCityId || selectedCityId === 'all') return true;

  const city = SUPPORTED_CITIES.find((c) => c.id === selectedCityId);
  if (!city) return true;

  const locLower = (eventLocation || '').toLowerCase();
  const cityLower = (eventCity || '').toLowerCase();

  return city.aliases.some((alias) => locLower.includes(alias) || cityLower.includes(alias));
}
