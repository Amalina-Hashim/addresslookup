const ONEMAP_API = "https://developers.onemap.sg/commonapi/search";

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
      )}&returnGeom=Y&getAddrDetails=Y`
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data: OneMapResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching addresses:", error);
    throw error;
  }
}
