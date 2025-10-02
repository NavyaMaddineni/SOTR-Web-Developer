import React from 'react'
import { Box, FormControl, InputLabel, Select, MenuItem, OutlinedInput, Checkbox, ListItemText } from '@mui/material'

export default function Filters({ indicators, counties, indicator, setIndicator, selectedCounties, setSelectedCounties }) {
  return (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <FormControl sx={{ minWidth: 220 }}>
        <InputLabel>Indicator</InputLabel>
        <Select value={indicator} label="Indicator" onChange={(e) => setIndicator(e.target.value)}>
          {Object.entries(indicators).map(([key, label]) => (
            <MenuItem value={key} key={key}>{label}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 300 }}>
        <InputLabel>Counties / MSAs</InputLabel>
        <Select
          multiple
          value={selectedCounties}
          onChange={(e) => setSelectedCounties(typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value)}
          input={<OutlinedInput label="Counties / MSAs" />}
          renderValue={(selected) => selected.join(', ')}
        >
          {counties.map((c) => (
            <MenuItem key={c} value={c}>
              <Checkbox checked={selectedCounties.indexOf(c) > -1} />
              <ListItemText primary={c} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  )
}
