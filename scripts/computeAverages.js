const raw = `Miami	1989	1696.4
Miami	1990	1698.8
Miami	1990	1702.5
Miami	1990	1699.1
Miami	1990	1700.1
Miami	1990	1698.7
Miami	1990	1693.7
Miami	1990	1694.6
Miami	1990	1691.7
Miami	1990	1690.8
Miami	1990	1685.5
Miami	1990	1681.1
Miami	1990	1673.4
Miami	1991	1663.1
Miami	1991	1655.7
Miami	1991	1656.2
Miami	1991	1653.6
Miami	1991	1651.9
Miami	1991	1652.5
Miami	1991	1657.8
Miami	1991	1658.0
`;

const lines = raw.trim().split(/\n+/);
const agg = {};
for (const l of lines) {
  const parts = l.split(/\t+/);
  if (parts.length < 3) continue;
  const year = parts[1].trim();
  const val = parseFloat(parts[2]);
  if (isNaN(val)) continue;
  if (!agg[year]) agg[year] = { sum: 0, count: 0 };
  agg[year].sum += val;
  agg[year].count += 1;
}

const out = [];
for (const y of Object.keys(agg).sort()) {
  const a = agg[y];
  out.push({ Year: parseInt(y, 10), Value: +(a.sum / a.count).toFixed(2) });
}

console.log(JSON.stringify(out, null, 2));
