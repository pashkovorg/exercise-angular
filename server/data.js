const REGIONS = ['eu10', 'eu20', 'us10', 'us20', 'ap10', 'ap20'];
const STATES = ['OK', 'CREATING', 'CANCELED'];
const SERVICES = [
  { service: 'destination', plans: ['lite', 'standard'] },
  { service: 'connectivity', plans: ['lite', 'standard'] },
  { service: 'xsuaa', plans: ['application', 'broker'] },
  { service: 'hana', plans: ['hana', 'hdi-shared'] },
  { service: 'application-logs', plans: ['lite', 'standard'] },
  { service: 'html5-apps-repo', plans: ['app-host', 'app-runtime'] }
];

function pick(arr, i) {
  return arr[i % arr.length];
}

function buildSubaccounts() {
  const names = [
    'Acme Production', 'Acme Staging', 'Acme Dev',
    'Globex Prod', 'Globex QA', 'Globex Sandbox',
    'Initech HR', 'Initech Finance', 'Initech Ops',
    'Umbrella EU', 'Umbrella US', 'Umbrella APJ',
    'Soylent Lab', 'Soylent Pilot',
    'Hooli Core', 'Hooli Edge',
    'Pied Piper Demo', 'Pied Piper Beta',
    'Stark Internal', 'Wayne Foundation'
  ];

  return names.map((displayName, i) => {
    const id = `sa-${String(i + 1).padStart(4, '0')}`;
    const state = pick(STATES, i + (i % 5 === 0 ? 1 : 0));
    const region = pick(REGIONS, i);
    const createdAt = new Date(2024, i % 12, ((i * 7) % 27) + 1).toISOString();
    const parent = i < 10 ? 'ga-customer-001' : 'ga-customer-002';

    const entitlements = [];
    const count = 2 + (i % 4);
    for (let k = 0; k < count; k++) {
      const svc = SERVICES[(i + k) % SERVICES.length];
      entitlements.push({
        service: svc.service,
        plan: pick(svc.plans, i + k),
        amount: ((i + k) % 5) + 1
      });
    }

    return {
      id,
      displayName,
      region,
      state,
      parentGlobalAccount: parent,
      createdAt,
      entitlements
    };
  });
}

module.exports = { buildSubaccounts };
