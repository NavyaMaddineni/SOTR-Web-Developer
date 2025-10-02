import React from 'react'
import { Paper, Typography } from '@mui/material'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function pivotData(data) {
  // Convert list of {county, year, value} into series per county keyed by year
  const years = Array.from(new Set(data.map((d) => d.year))).sort()
  const counties = Array.from(new Set(data.map((d) => d.county)))
  const series = years.map((y) => {
    const row = { year: y }
    counties.forEach((c) => {
      const found = data.find((d) => d.year === y && d.county === c)
      row[c] = found ? found.value : null
    })
    return row
  })
  return { series, counties }
}

export default function IndicatorChart({ data, indicatorLabel }) {
  const { series, counties } = pivotData(data)

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>{indicatorLabel} — Chart</Typography>
      <div style={{ width: '100%', height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={series}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            {counties.map((c, idx) => (
              <Line key={c} type="monotone" dataKey={c} stroke={["#8884d8", "#82ca9d", "#ff7300", "#ff0000"][idx % 4]} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Paper>
  )
}
