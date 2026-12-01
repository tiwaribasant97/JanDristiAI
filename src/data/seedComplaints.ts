import { Complaint, ComplaintPriority, ComplaintStatus } from '../types/complaint';

const STORAGE_KEY = 'nivaranx_complaints_v1';

interface SeedRow {
  subject: string;
  citizen: string;
  department: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  officer: string;
  region: string;
  contact: string;
  description: string;
}

const SAMPLE_ROWS: SeedRow[] = [
  {
    subject: 'Road pothole near school',
    citizen: 'Amit Sharma',
    department: 'Public Works',
    priority: 'High',
    status: 'Pending',
    officer: '',
    region: 'Bhopal',
    contact: '+91 98260 41210',
    description: 'Deep pothole near Government Higher Secondary School gate causing waterlogging and traffic congestion.',
  },
  {
    subject: 'Irregular water supply in Ward 12',
    citizen: 'Priya Verma',
    department: 'Water Supply',
    priority: 'High',
    status: 'Assigned',
    officer: 'R. Patel',
    region: 'Bhopal',
    contact: '+91 94250 77812',
    description: 'Low pipeline pressure and missed morning water distribution for the past four days in Ward 12.',
  },
  {
    subject: 'Street light not working',
    citizen: 'Rahul Singh',
    department: 'Electricity',
    priority: 'Medium',
    status: 'Pending',
    officer: '',
    region: 'Indore',
    contact: '+91 98932 10445',
    description: 'Four consecutive LED street lamps along Ring Road service lane have remained off since Tuesday.',
  },
  {
    subject: 'Garbage collection missed',
    citizen: 'Neha Joshi',
    department: 'Sanitation',
    priority: 'Medium',
    status: 'Resolved',
    officer: 'S. Khan',
    region: 'Indore',
    contact: '+91 99811 23090',
    description: 'Door-to-door collection van skipped Sector C lane 4; waste cleared and route schedule restored.',
  },
  {
    subject: 'Drainage blockage after rain',
    citizen: 'Imran Khan',
    department: 'Public Works',
    priority: 'High',
    status: 'Escalated',
    officer: 'M. Das',
    region: 'Jabalpur',
    contact: '+91 97542 66109',
    description: 'Stormwater culvert blocked near Civil Lines crossing resulting in overflow into residential frontage.',
  },
  {
    subject: 'Water meter correction request',
    citizen: 'Kavita Rao',
    department: 'Water Supply',
    priority: 'Low',
    status: 'Resolved',
    officer: 'A. Jain',
    region: 'Bhopal',
    contact: '+91 94256 31800',
    description: 'Billing discrepancy on domestic connection #BPL-8841 verified against physical meter reading.',
  },
  {
    subject: 'Health centre cleanliness',
    citizen: 'Sunita Patel',
    department: 'Health',
    priority: 'Medium',
    status: 'Assigned',
    officer: 'D. Roy',
    region: 'Gwalior',
    contact: '+91 96304 51922',
    description: 'Requesting daily sanitization audit and biomedical waste bin replacement at Urban PHC.',
  },
  {
    subject: 'Property record update',
    citizen: 'Vikram Gupta',
    department: 'Revenue',
    priority: 'Low',
    status: 'Pending',
    officer: '',
    region: 'Ujjain',
    contact: '+91 98271 84503',
    description: 'Mutation entry pending reflection in digital land parcel registry after verification.',
  },
];

const LEGACY_REGION_MAP: Record<string, string> = {
  'NIV-2026101': 'Bhopal',
  'NIV-2026102': 'Bhopal',
  'NIV-2026103': 'Indore',
  'NIV-2026104': 'Indore',
  'NIV-2026105': 'Jabalpur',
  'NIV-2026106': 'Bhopal',
  'NIV-2026107': 'Gwalior',
  'NIV-2026108': 'Ujjain',
};

function toLocalIsoDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateSeedComplaints(): Complaint[] {
  return SAMPLE_ROWS.map((row, idx) => ({
    id: `NIV-${2026 * 1000 + idx + 101}`,
    subject: row.subject,
    citizen: row.citizen,
    contact: row.contact,
    department: row.department,
    priority: row.priority,
    status: row.status,
    officer: row.officer,
    description: row.description,
    date: toLocalIsoDate(idx % 7),
    region: row.region || 'Other',
  }));
}

export function loadComplaints(): Complaint[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = generateSeedComplaints();
      saveComplaints(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw) as Partial<Complaint>[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = generateSeedComplaints();
      saveComplaints(seeded);
      return seeded;
    }
    return parsed.map((item) => ({
      id: item.id || generateComplaintId(),
      subject: item.subject || 'Untitled complaint',
      citizen: item.citizen || 'Citizen',
      contact: item.contact || '',
      department: item.department || 'Other',
      priority: (item.priority as ComplaintPriority) || 'Medium',
      status: (item.status as ComplaintStatus) || 'Pending',
      officer: item.officer || '',
      description: item.description || '',
      date: item.date || toLocalIsoDate(0),
      region: item.region || (item.id ? LEGACY_REGION_MAP[item.id] : undefined) || 'Other',
    }));
  } catch {
    const seeded = generateSeedComplaints();
    saveComplaints(seeded);
    return seeded;
  }
}

export function saveComplaints(records: Complaint[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
}

export function generateComplaintId(): string {
  const n = Date.now().toString().slice(-7);
  return `NIV-${n}`;
}

export function getTodayIsoDate(): string {
  return toLocalIsoDate(0);
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function findDuplicateComplaint(
  candidate: { id?: string; subject: string; region: string; department: string },
  records: Complaint[]
): Complaint | null {
  const normalize = (s: string) =>
    String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  const normalizedSubject = normalize(candidate.subject);
  if (!normalizedSubject) return null;

  return (
    records.find(
      (x) =>
        x.id !== candidate.id &&
        x.region === candidate.region &&
        x.department === candidate.department &&
        normalize(x.subject) === normalizedSubject
    ) || null
  );
}

export function escapeHtml(str: string): string {
  return String(str || '').replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[c] || c;
  });
}

export function downloadComplaintsJson(records: Complaint[], region: string): void {
  const slug = region === 'All regions' ? 'all-regions' : region.toLowerCase().replace(/\s+/g, '-');
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nivaranx-${slug}-complaints.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadRegionShareHtml(records: Complaint[], region: string): void {
  const title = `NivaranX — ${region} region shared report`;
  const rowsHtml = records
    .map(
      (x) =>
        `<tr>
          <td style="font-family:ui-monospace,monospace;font-weight:600;color:#2563eb">${escapeHtml(x.id)}</td>
          <td>${escapeHtml(x.subject)}</td>
          <td>${escapeHtml(x.department)}</td>
          <td>${escapeHtml(x.status)}</td>
          <td>${escapeHtml(x.priority)}</td>
          <td>${escapeHtml(x.date)}</td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    body{font:14px/1.5 system-ui,-apple-system,sans-serif;background:#f4f7fc;color:#17233e;padding:24px;margin:0}
    main{max-width:1000px;margin:auto;background:#fff;border:1px solid #e6ebf3;border-radius:12px;padding:24px}
    h1{font-size:22px;margin:0 0 6px}
    p{color:#64748b;margin:0 0 12px}
    table{width:100%;border-collapse:collapse;margin-top:16px}
    th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #e6ebf3;font-size:13px}
    th{color:#64748b;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(title)}</h1>
    <p>Region-limited report. Contains only records from ${escapeHtml(region)}. Generated ${escapeHtml(new Date().toLocaleString())}.</p>
    <p><strong>${records.length}</strong> complaint records</p>
    <table>
      <thead>
        <tr><th>ID</th><th>Complaint</th><th>Department</th><th>Status</th><th>Priority</th><th>Date</th></tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <p style="margin-top:18px;font-size:12px">This report is a static snapshot; it does not update when the main dashboard changes.</p>
  </main>
</body>
</html>`;

  const slug = region.toLowerCase().replace(/\s+/g, '-');
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nivaranx-${slug}-share.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
