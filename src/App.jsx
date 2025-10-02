import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Container, Typography, Box, FormControlLabel, Switch } from '@mui/material'
import Filters from './components/Filters'
import IndicatorTable from './components/IndicatorTable'
import IndicatorChart from './components/IndicatorChart'
import { fetchFredData } from './api/fred'
import { Alert } from '@mui/material'

export default function App() {
  console.log('Environment check:', {
    apiKey: import.meta.env.VITE_FRED_KEY ? 'Present' : 'Missing',
    isDevelopment: import.meta.env.DEV,
    baseUrl: window.location.origin
  });

  const [data, setData] = useState([])
  const [indicator, setIndicator] = useState('employment')
  const [selectedCounties, setSelectedCounties] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      setError(null)
      if (!import.meta.env.VITE_FRED_KEY) {
        setError('FRED API key not set (VITE_FRED_KEY). Please add your API key.')
        return
      }

      try {
        const fred = await fetchFredData()
        setData(fred)
      } catch (err) {
        setError(err.message || 'Failed to fetch FRED data')
      }
    }
    fetchData()
  }, [])

  const indicators = {
    employment: 'Employment Rate',
    housing: 'Housing Affordability',
    health: 'Health Index'
  }

  const counties = Array.from(new Set(data.map((d) => d.county))).sort()

  const filtered = data.filter((d) => d.indicator === indicator && (selectedCounties.length === 0 || selectedCounties.includes(d.county)))

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        SOTR — Indicator Dashboard
      </Typography>
      <Box sx={{ my: 2 }}>
        <Filters
          indicators={indicators}
          counties={counties}
          indicator={indicator}
          setIndicator={setIndicator}
          selectedCounties={selectedCounties}
          setSelectedCounties={setSelectedCounties}
        />
      </Box>

      {error && (
        <Box sx={{ my: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1 }}>
          <IndicatorChart data={filtered} indicatorLabel={indicators[indicator]} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <IndicatorTable data={filtered} />
        </Box>
      </Box>
    </Container>
  )
}
