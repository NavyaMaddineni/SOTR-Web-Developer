import axios from 'axios'
import fredSeries from '../config/fredSeries'

const API_KEY = import.meta.env.VITE_FRED_KEY

async function fetchSeriesObservations(seriesId) {
  try {
    console.log('Debug: Starting FRED API request (proxied)', {
      seriesId,
      apiKeyPresent: !!API_KEY,
      url: `/api/fred/series/observations?series_id=${seriesId}&api_key=${API_KEY}&file_type=json`
    });

    const response = await fetch(
      `/api/fred/series/observations?series_id=${seriesId}&api_key=${API_KEY}&file_type=json`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      const text = await response.text();
      console.error('FRED API Error Response:', {
        status: response.status,
        statusText: response.statusText,
        responseText: text
      });
      throw new Error(`FRED API Error (${response.status}): ${text}`);
    }

    const data = await response.json();
    console.log('Debug: FRED API Success', {
      observationCount: data.observations ? data.observations.length : 0
    });
    
    return data.observations || [];
  } catch (error) {
    console.error('FRED API Request Failed:', {
      error: error.message,
      stack: error.stack
    });
    throw error;
  }
}

// mapping: same shape as exported in src/config/fredSeries.js
export async function fetchFredData(mapping = fredSeries) {
  if (!API_KEY) throw new Error('FRED API key (VITE_FRED_KEY) not set')

  // We'll accumulate sums and counts per county/indicator/year
  // and then compute the average so the table has one row per year.
  const aggregates = new Map()
  const indicators = Object.keys(mapping)
  for (const indicator of indicators) {
    const counties = mapping[indicator] || {}
    for (const county of Object.keys(counties)) {
      const seriesId = counties[county]
      if (!seriesId) continue
      try {
        const obs = await fetchSeriesObservations(seriesId)
        // accumulate sums/counts keyed by county|indicator|year
        obs.forEach((o) => {
          const year = new Date(o.date).getFullYear()
          const value = parseFloat(o.value)
          if (!isNaN(value)) {
            const key = `${county}|${indicator}|${year}`
            const cur = aggregates.get(key) || { county, indicator, year, sum: 0, count: 0 }
            cur.sum += value
            cur.count += 1
            aggregates.set(key, cur)
          }
        })
      } catch (err) {
        // rethrow so caller can handle; include context
        throw new Error(`Failed to fetch ${seriesId} for ${county}/${indicator}: ${err.message}`)
      }
    }
  }

  // Build averaged results array: one entry per county/indicator/year
  const results = []
  for (const entry of aggregates.values()) {
    const avg = entry.count > 0 ? entry.sum / entry.count : null
    if (avg !== null) {
      results.push({ county: entry.county, indicator: entry.indicator, year: entry.year, value: avg })
    }
  }

  // Optional: sort results for predictable ordering (county, indicator, year desc)
  results.sort((a, b) => {
    if (a.county !== b.county) return a.county.localeCompare(b.county)
    if (a.indicator !== b.indicator) return a.indicator.localeCompare(b.indicator)
    return a.year - b.year
  })

  return results
}
