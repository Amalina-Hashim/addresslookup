const ONEMAP_API = "https://www.onemap.gov.sg/api/common/elastic/search";

export interface OneMapResult {
  SEARCHVAL: string;
  BLK_NO: string;
  ROAD_NAME: string;
  BUILDING: string;
  ADDRESS: string;
  POSTAL: string;
  X: string;
  Y: string;
  LATITUDE: string;
  LONGITUDE: string;
}

export interface OneMapResponse {
  found: number;
  totalNumPages: number;
  pageNum: number;
  results: OneMapResult[];
}

export async function searchAddress(query: string): Promise<OneMapResult[]> {
  if (!query || query.length < 2) return [];

  try {
    const response = await fetch(
      `${ONEMAP_API}?searchVal=${encodeURIComponent(
        query
      )}&returnGeom=Y&getAddrDetails=Y`,
      {
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_ONEMAP_API_TOKEN}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: OneMapResponse = await response.json();
    console.log("OneMap API Response:", data);
    return data.results;
  } catch (error) {
    console.error("Error fetching addresses:", error);
    throw error;
  }
}