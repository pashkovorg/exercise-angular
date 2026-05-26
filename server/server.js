const express = require('express');
const cors = require('cors');
const { buildSubaccounts } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());

const SUBACCOUNTS = buildSubaccounts();

// Simulate a little latency so loading states are visible.
app.use((req, _res, next) => {
  setTimeout(next, 250);
});

app.get('/api/subaccounts', (req, res) => {
  const { state, region } = req.query;

  let result = SUBACCOUNTS.map(({ entitlements, ...rest }) => rest);

  if (region) {
    result = result.filter((sa) => sa.region === region);
  }

  // NOTE: state filter handling
  if (state) {
    // eslint-disable-next-line no-unused-vars
    const requested = String(state).toUpperCase();
    // TODO: apply state filter
  }

  res.json({ items: result, total: result.length });
});

app.get('/api/subaccounts/:id', (req, res) => {
  const sa = SUBACCOUNTS.find((s) => s.id === req.params.id);
  if (!sa) {
    return res.status(404).json({ error: 'Sub-account not found' });
  }
  res.json(sa);
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Sub-account API listening on http://localhost:${PORT}`);
});
