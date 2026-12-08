import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import Banner from './components/home/Banner';
import Footer from './components/home/Footer';
import HomePage from './components/home/HomePage';
import { cx, Icon } from './lib/ui';
import axios from 'axios';
import api from './api/axios';
import type { ConsultationHistoryItem, CreateConsultationPayload, DiagnosisResultData, LimitingFactor, RecommendedCrop } from './types/consultation';

type Page = 'home' | 'register' | 'login' | 'dashboard' | 'form' | 'result' | 'history' | 'profile' | 'admin' | '401' | '404' | 'network';
type Land = { id: string; name: string; location: string; area: string; distance: string; texture: string; water: string; depth: string; terrain: string; wind: string; amendments: string[]; conservation: string[]; lab: boolean; ph: string; salinity: string; unit: string; ktk: string; sodium: string; nitrogen: string; phosphorus: string; potassium: string; nutrientUnit: string; calcium: string; magnesium: string; date: string; fromBackend?: boolean; backendLevel?: number; backendCf?: number; backendSummary?: string; backendFactors?: { name: string; value: string; severity: string; note: string }[]; backendCrops?: RecommendedCrop[]; backendActions?: string[] };
type Account = { id?: string; name: string; email: string; role?: string; admin: boolean };
const levels = ['Tidak Sesuai', 'Kurang Sesuai', 'Marginal', 'Cukup Baik', 'Baik', 'Sangat Baik'];
const colors = ['#8a3535', '#b65d2d', '#70766b', '#88a46e', '#4b7c50', '#234e3c'];
const blank: Land = { id: '', name: '', location: '', area: '', distance: '', texture: 'Lempung berpasir', water: 'Tadah hujan', depth: '', terrain: 'Datar', wind: 'Sedang', amendments: [], conservation: [], lab: false, ph: '', salinity: '', unit: 'dS/m', ktk: '', sodium: '', nitrogen: '', phosphorus: '', potassium: '', nutrientUnit: 'ppm', calcium: '', magnesium: '', date: '' };
const samples: Land[] = [
  { ...blank, id: 'demo-1', name: 'Kebun Pesisir Selatan', location: 'Bantul, DI Yogyakarta', area: '1.5', distance: '450', wind: 'Tinggi', date: '2026-06-14', amendments: ['Pupuk kandang/kompos'] },
  { ...blank, id: 'demo-2', name: 'Lahan Pasir Mendit', location: 'Kulon Progo, DI Yogyakarta', area: '2.2', distance: '800', water: 'Irigasi aktif', conservation: ['Bedengan', 'Pemecah angin'], date: '2026-06-12' },
  { ...blank, id: 'demo-3', name: 'Sawah Pantai Baru', location: 'Bantul, DI Yogyakarta', area: '0.8', distance: '150', texture: 'Pasir kasar', date: '2026-06-10' },
];
// Kelas tombol aksi utama dipakai di banyak komponen (termasuk <Empty>),
// jadi dideklarasikan di module scope, bukan di dalam komponen.
const formAction = 'inline-flex h-[clamp(52px,7.2svh,68px)] min-h-[52px] w-full items-center justify-center rounded-none px-5 text-base font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c] disabled:cursor-wait disabled:opacity-60';
const formPrimaryAction = `${formAction} border border-transparent bg-[#234e3c] text-[#f8f8f1] hover:bg-[#173c2c] disabled:hover:bg-[#234e3c]`;
function stored<T,>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } }
function save(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Session state remains available. */ } }
const textureFromApi: Record<string, string> = { COARSE_SAND: 'Pasir kasar', SANDY_LOAM: 'Lempung berpasir', CLAY_PADDY: 'Liat-sawah' };
const waterFromApi: Record<string, string> = { ACTIVE_IRRIGATION: 'Irigasi aktif', SHALLOW_WELL: 'Sumur dangkal', RAINFED: 'Tadah hujan' };
const terrainFromApi: Record<string, string> = { LOW_BASIN: 'Cekungan rendah', FLAT: 'Datar', ELEVATED: 'Lebih tinggi' };
const windFromApi: Record<string, string> = { LOW: 'Rendah', MODERATE: 'Sedang', HIGH: 'Tinggi' };
const amendmentFromApi: Record<string, string> = { NONE: 'Tidak ada', ORGANIC_MANURE: 'Pupuk kandang/kompos', DOLOMITE_LIME: 'Kapur dolomit', CLAY_MUD: 'Lempung/lumpur' };
const conservationFromApi: Record<string, string> = { NONE: 'Tidak ada', ORGANIC_MULCH: 'Mulsa organik', PLASTIC_MULCH: 'Mulsa plastik', IMPERVIOUS_LAYER: 'Lapisan kedap air', WINDBREAKER: 'Pemecah angin', RAISED_BEDS: 'Bedengan' };
const textureToApi: Record<string, CreateConsultationPayload['physical_environment']['soil_texture']> = { 'Pasir kasar': 'COARSE_SAND', 'Lempung berpasir': 'SANDY_LOAM', 'Liat-sawah': 'CLAY_PADDY' };
const waterToApi: Record<string, CreateConsultationPayload['physical_environment']['freshwater_source']> = { 'Irigasi aktif': 'ACTIVE_IRRIGATION', 'Sumur dangkal': 'SHALLOW_WELL', 'Tadah hujan': 'RAINFED' };
const terrainToApi: Record<string, CreateConsultationPayload['physical_environment']['topography']> = { 'Cekungan rendah': 'LOW_BASIN', Datar: 'FLAT', 'Lebih tinggi': 'ELEVATED' };
const windToApi: Record<string, CreateConsultationPayload['physical_environment']['wind_intensity']> = { Rendah: 'LOW', Sedang: 'MODERATE', Tinggi: 'HIGH' };
const amendmentToApi: Record<string, CreateConsultationPayload['land_management']['soil_amendments'][number]> = { 'Tidak ada': 'NONE', 'Pupuk kandang/kompos': 'ORGANIC_MANURE', 'Kapur dolomit': 'DOLOMITE_LIME', 'Lempung/lumpur': 'CLAY_MUD' };
const conservationToApi: Record<string, CreateConsultationPayload['land_management']['conservation_technologies'][number]> = { 'Tidak ada': 'NONE', 'Mulsa organik': 'ORGANIC_MULCH', 'Mulsa plastik': 'PLASTIC_MULCH', 'Lapisan kedap air': 'IMPERVIOUS_LAYER', 'Pemecah angin': 'WINDBREAKER', Bedengan: 'RAISED_BEDS' };
function mapLandToPayload(l: Land): CreateConsultationPayload {
  const amendments = (l.amendments.length ? l.amendments : ['Tidak ada']).map(a => amendmentToApi[a] ?? 'NONE');
  const conservation = (l.conservation.length ? l.conservation : ['Tidak ada']).map(c => conservationToApi[c] ?? 'NONE');
  return {
    land_identity: {
      land_name: l.name.trim(),
      location: l.location.trim(),
      area_hectares: Math.max(0.01, Number(l.area) || 0.01),
    },
    physical_environment: {
      coastline_distance_meters: Math.max(0, Number(l.distance) || 0),
      soil_texture: textureToApi[l.texture] ?? 'SANDY_LOAM',
      freshwater_source: waterToApi[l.water] ?? 'RAINFED',
      ...(l.water === 'Sumur dangkal' && l.depth !== '' ? { well_depth_meters: Math.max(0, Number(l.depth) || 0) } : {}),
      topography: terrainToApi[l.terrain] ?? 'FLAT',
      wind_intensity: windToApi[l.wind] ?? 'MODERATE',
    },
    land_management: {
      soil_amendments: amendments,
      conservation_technologies: conservation,
    },
    has_lab_data: Boolean(l.lab),
    chemical_properties: l.lab ? {
      ph_h2o: Number(l.ph) || 0,
      salinity: {
        value: Number(l.salinity) || 0,
        unit: (l.unit === 'PPT' ? 'PPT' : 'DS_M'),
      },
      cation_exchange_capacity_me: Number(l.ktk) || 0,
      sodium_na_me: Number(l.sodium) || 0,
      macronutrients: {
        nitrogen_n: { value: Number(l.nitrogen) || 0, unit: 'PERCENT' },
        phosphorus_p: { value: Number(l.phosphorus) || 0, unit: 'PPM' },
        potassium_k: { value: Number(l.potassium) || 0, unit: l.nutrientUnit === '%' ? 'PERCENT' : 'PPM' },
        calcium_ca_percent: Number(l.calcium) || 0,
        magnesium_mg_percent: Number(l.magnesium) || 0,
      },
    } : null,
  };
}
function mapDiagnosisToLand(draft: Land, data: DiagnosisResultData): Land {
  return {
    ...draft,
    id: data.consultation_id,
    date: data.created_at,
    fromBackend: true,
    backendLevel: Math.max(1, Math.min(6, Number(data.suitability_result?.level_index) || 1)),
    backendCf: Math.round(Number(data.suitability_result?.certainty_factor) || 0),
    backendSummary: data.suitability_result?.summary,
    backendFactors: (data.limiting_factors ?? []).map((f: LimitingFactor) => ({
      name: f.parameter,
      value: f.detected_value,
      severity: f.severity,
      note: f.impact,
    })),
    backendCrops: data.recommended_crops ?? [],
    backendActions: data.remediation_actions ?? [],
  };
}
function mapHistoryItemToLand(item: ConsultationHistoryItem): Land {
  const chem = item.chemicalProperties;
  return {
    id: item.id,
    name: item.landName,
    location: item.location,
    area: String(item.areaHectares ?? ''),
    distance: String(item.coastlineDistanceMeters ?? ''),
    texture: textureFromApi[item.soilTexture] ?? 'Lempung berpasir',
    water: waterFromApi[item.freshwaterSource] ?? 'Tadah hujan',
    depth: item.wellDepthMeters != null ? String(item.wellDepthMeters) : '',
    terrain: terrainFromApi[item.topography] ?? 'Datar',
    wind: windFromApi[item.windIntensity] ?? 'Sedang',
    amendments: (item.soilAmendments ?? []).map(a => amendmentFromApi[a] ?? a),
    conservation: (item.conservationTechnologies ?? []).map(c => conservationFromApi[c] ?? c),
    lab: Boolean(item.hasLabData),
    ph: chem ? String(chem.ph_h2o ?? '') : '',
    salinity: chem?.salinity ? String(chem.salinity.value ?? '') : '',
    unit: chem?.salinity?.unit === 'PPT' ? 'PPT' : 'dS/m',
    ktk: chem ? String(chem.cation_exchange_capacity_me ?? '') : '',
    sodium: chem ? String(chem.sodium_na_me ?? '') : '',
    nitrogen: chem?.macronutrients?.nitrogen_n ? String(chem.macronutrients.nitrogen_n.value ?? '') : '',
    phosphorus: chem?.macronutrients?.phosphorus_p ? String(chem.macronutrients.phosphorus_p.value ?? '') : '',
    potassium: chem?.macronutrients?.potassium_k ? String(chem.macronutrients.potassium_k.value ?? '') : '',
    nutrientUnit: chem?.macronutrients?.potassium_k?.unit === 'PERCENT' ? '%' : 'ppm',
    calcium: chem?.macronutrients ? String(chem.macronutrients.calcium_ca_percent ?? '') : '',
    magnesium: chem?.macronutrients ? String(chem.macronutrients.magnesium_mg_percent ?? '') : '',
    date: item.createdAt,
    fromBackend: true,
    backendLevel: Math.max(1, Math.min(6, Number(item.suitabilityIndex) || 1)),
    backendCf: Math.round(Number(item.certaintyFactor) || 0),
    backendSummary: item.diagnosisSummary,
    backendFactors: (item.limitingFactors ?? []).map((f: LimitingFactor) => ({
      name: f.parameter,
      value: f.detected_value,
      severity: f.severity,
      note: f.impact,
    })),
    backendCrops: item.recommendedCrops ?? [],
    backendActions: item.remediationActions ?? [],
  };
}
function diagnose(l: Land) {
  if (l.fromBackend && l.backendLevel) {
    return {
      level: l.backendLevel,
      cf: l.backendCf ?? 0,
      factors: l.backendFactors ?? [],
    };
  }
  const score = Math.max(1, Math.min(6, 2 + (Number(l.distance) >= 300 ? 1 : 0) + (l.texture !== 'Pasir kasar' ? 1 : 0) + (l.water === 'Irigasi aktif' ? 1 : 0) + (l.conservation.filter(x => x !== 'Tidak ada').length >= 2 ? 1 : 0) - (l.lab && Number(l.salinity) > 4 ? 1 : 0)));
  return { level: score, cf: Math.min(96, 59 + score * 4 + (l.lab ? 9 : 0)), factors: [
    ...(Number(l.distance) < 500 ? [{ name: 'Paparan salinitas', value: `${l.distance} m dari pantai`, severity: 'HIGH', note: 'Intrusi air laut berpotensi menghambat penyerapan air.' }] : []),
    ...(l.wind === 'Tinggi' && !l.conservation.includes('Pemecah angin') ? [{ name: 'Intensitas angin', value: 'Angin tinggi', severity: 'HIGH', note: 'Penguapan meningkat dan tanaman rentan rusak.' }] : []),
    ...(l.water !== 'Irigasi aktif' ? [{ name: 'Ketersediaan air', value: l.water, severity: 'MODERATE', note: 'Pasokan air tawar perlu dijaga selama musim kering.' }] : []),
    ...(l.texture === 'Pasir kasar' ? [{ name: 'Daya simpan tanah', value: l.texture, severity: 'MODERATE', note: 'Tanah cepat kehilangan air dan unsur hara.' }] : []),
  ] };
}
function Badge({ level }: { level: number }) { return <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#c1bbaf] bg-[#c5beb2] px-3 py-1.5 text-[15px] font-medium leading-5 text-[#303030]"><span className="h-2.5 w-2.5" style={{ background: colors[level - 1] }} aria-hidden="true" />{levels[level - 1]}</span>; }function Field({ label, children, help, changed = false, required = false, form = false }: { label: string; children: React.ReactElement; help?: string; changed?: boolean; required?: boolean; form?: boolean }) {
  return <label className={cx('block', form ? 'min-w-0 text-[#303030]' : 'space-y-2 rounded-xl text-sm font-medium text-[#344637]', !form && changed && 'bg-[#eff4e7] p-3 ring-1 ring-[#94ad75]')}><span className={form ? 'mb-2 block text-[clamp(14px,1.8svh,17px)] font-normal leading-5 text-[#303030] lg:h-5 lg:truncate lg:whitespace-nowrap' : undefined}>{label}{required && <span className="ml-1" aria-hidden="true">*</span>}{!form && changed && <span className="ml-2 text-xs text-[#4a6f3b]">Diubah</span>}</span>{children  }{help && <span className={form ? 'mt-1 block text-xs font-normal leading-4 text-[#4f4d49]' : 'block text-xs font-normal leading-5 text-[#65705f]'}>{help}</span>}</label>;
}
function DashboardBadge({ level }: { level: number }) {
  const color = level >= 5 ? '#234e3c' : level >= 3 ? '#6b5a1f' : '#b65d2d';
  return <span className="inline-flex items-center gap-2 rounded-full border border-[#c1bbaf] bg-transparent px-2.5 py-1 text-[13px] font-medium leading-4 text-[#303030]"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />{levels[level - 1]}</span>;
}
function Modal({ close, confirm, name }: { close: () => void; confirm: () => void; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prior = document.activeElement as HTMLElement; const el = ref.current!; (el.querySelector('button') as HTMLElement)?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const buttons = el.querySelectorAll('button'); const first = buttons[0], last = buttons[buttons.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } };
    document.addEventListener('keydown', key); return () => { document.removeEventListener('keydown', key); prior?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#303030]/60 p-5" onClick={close}><div ref={ref} role="dialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-md bg-[#dfd7c9] p-8 text-[#303030]" onClick={e => e.stopPropagation()}><h2 id="delete-title" className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light uppercase leading-none tracking-[-0.03em]">Hapus konsultasi?</h2><p className="mt-4 text-[15px] leading-6">Data “{name}” akan dihapus dari browser ini. Tindakan ini tidak dapat dibatalkan.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><button className="inline-flex h-14 flex-1 items-center justify-center border border-dashed border-[#234e3c] px-5 text-base text-[#234e3c] transition-colors duration-150 hover:bg-[#c5beb2] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]" onClick={close}>Batal</button><button className="inline-flex h-14 flex-1 items-center justify-center bg-[#7a2a2a] px-5 text-base font-medium text-[#f8f8f1] transition-colors duration-150 hover:bg-[#5f1f1f] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a2a2a]" onClick={confirm}>Ya, hapus</button></div></div></div>;}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [mobile, setMobile] = useState(false);
  const [account, setAccount] = useState<Account | null>(() => stored('pesisir-session', null));
  const [lands, setLands] = useState<Land[]>(() => {
    const acc = stored<Account | null>('pesisir-session', null);
    if (acc) return stored(`pesisir-data-${acc.email}`, acc.email === 'demo@pesisir.local' ? samples : []);
    return stored('pesisir-lands', samples);
  });
  const [draft, setDraft] = useState<Land>(blank);
  const [selected, setSelected] = useState<Land>(samples[0]);
  const [before, setBefore] = useState<Land | null>(null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const [deleting, setDeleting] = useState<Land | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [password, setPassword] = useState('');
  const [adminTab, setAdminTab] = useState('Aturan Pakar');
  const [rules, setRules] = useState([true, true, true, false]);
  const [checks, setChecks] = useState<string[]>([]);
  const fetchHistory = async (tokenOverride?: string) => {
    const token = tokenOverride ?? localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await api.get<{ data?: ConsultationHistoryItem[] }>('/consultations/history', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const items = Array.isArray(res.data?.data) ? res.data.data : [];
      setLands(items.map(mapHistoryItemToLand));
    } catch {
      /* Pertahankan state yang ada jika fetch gagal sementara. */
    }
  };
  const go = (p: Page) => {
    if (p !== page && (page === 'login' || page === 'register')) setPassword('');
    setPage(p);
    setMobile(false);
    setAuthError('');
    if ((p === 'history' || p === 'dashboard') && localStorage.getItem('token')) {
      void fetchHistory();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      if (account && account.email !== 'demo@pesisir.local') {
        setAccount(null);
        save('pesisir-session', null);
      }
      return;
    }
    api.get<{ id: string; name: string; email: string; role: string }>('/auth/getuser')
      .then((res) => {
        const synced: Account = {
          id: res.data.id,
          name: res.data.name,
          email: res.data.email,
          role: res.data.role,
          admin: res.data.role === 'admin',
        };
        setAccount(synced);
        save('pesisir-session', synced);
        return fetchHistory(token);
      })
      .catch(() => {
        localStorage.removeItem('token');
        setAccount(null);
        save('pesisir-session', null);
      });
  }, []);
  useEffect(() => { save('pesisir-lands', lands); }, [lands]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 4500); return () => clearTimeout(t); } }, [toast]);
  const notify = (text: string) => setToast(text);
  const start = (land?: Land) => { if (!account) { go('register'); return; } setBefore(land || null); setDraft(land ? { ...land } : { ...blank }); setStep(0); go('form'); };
  const open = (land: Land) => { setSelected(land); setBefore(null); setChecks([]); go('result'); };
  const demo = () => { localStorage.removeItem('token'); const a: Account = { name: 'Sahabat Pesisir', email: 'demo@pesisir.local', admin: true }; setAccount(a); save('pesisir-session', a); setLands(stored('pesisir-data-demo@pesisir.local', samples)); go('dashboard'); };
  const extractApiError = (err: unknown, fallback: string) => {
    if (!axios.isAxiosError(err)) return fallback;
    if (!err.response) {
      return 'Tidak dapat terhubung ke server backend. Pastikan server NestJS berjalan di http://localhost:3000.';
    }
    const msg = (err.response.data as { message?: string | string[] } | undefined)?.message;
    if (Array.isArray(msg)) return msg.join(', ');
    if (typeof msg === 'string' && msg.trim()) return msg;
    return fallback;
  };
  const auth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '').trim().toLowerCase();
    const name = String(f.get('name') || '').trim();
    const pass = String(f.get('password') || '');

    if (page === 'register') {
      if (!passwordRules.every(r => r.test(pass))) return setAuthError('Lengkapi seluruh persyaratan kata sandi.');
      setAuthBusy(true);
      try {
        await api.post('/auth/register', { name, email, password: pass });
        setPassword('');
        go('login');
        notify('Akun berhasil dibuat. Silakan masuk.');
      } catch (err) {
        setAuthError(extractApiError(err, 'Pendaftaran gagal. Silakan coba lagi.'));
      } finally {
        setAuthBusy(false);
      }
      return;
    }

    setAuthBusy(true);
    try {
      const loginRes = await api.post<{ access_token?: string; accessToken?: string }>('/auth/login', {
        email,
        password: pass,
      });
      const token = loginRes.data?.access_token ?? loginRes.data?.accessToken;
      if (!token) {
        setAuthError('Token autentikasi tidak ditemukan pada respons server.');
        return;
      }

      localStorage.setItem('token', token);

      const profileRes = await api.get<{ id: string; name: string; email: string; role: string }>('/auth/getuser', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const user: Account = {
        id: profileRes.data.id,
        name: profileRes.data.name,
        email: profileRes.data.email,
        role: profileRes.data.role,
        admin: profileRes.data.role === 'admin',
      };

      setAccount(user);
      save('pesisir-session', user);
      await fetchHistory(token);
      setPassword('');
      go('dashboard');
      notify(`Selamat datang kembali, ${user.name}.`);
    } catch (err) {
      localStorage.removeItem('token');
      setAuthError(extractApiError(err, 'Email atau kata sandi salah.'));
    } finally {
      setAuthBusy(false);
    }
  };
  useEffect(() => { if (account) save(`pesisir-data-${account.email}`, lands); }, [lands, account]);
  const change = (key: keyof Land, value: unknown) => setDraft(d => ({ ...d, [key]: value }));
  const formControl = 'h-[clamp(52px,8.2svh,84px)] min-h-[52px] min-w-0 w-full rounded-[2px] border-0 bg-[#c5beb2] px-5 text-[clamp(15px,1.9svh,18px)] leading-tight text-[#303030] placeholder:text-[#4f4d49] outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c] motion-reduce:transition-none';
  const identityControl = 'h-14 min-h-14 min-w-0 w-full rounded-none border-x-0 border-t-0 border-b border-[#c1bbaf] bg-transparent px-1 text-base leading-tight text-[#303030] placeholder:text-[#4f4d49] outline-none transition-colors duration-150 focus-visible:border-[#234e3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c] motion-reduce:transition-none';
  const formChangedControl = 'border-l-2 border-l-[#234e3c]';
  const formSecondaryAction = `${formAction} border border-dashed border-[#234e3c] bg-transparent text-[#234e3c] hover:bg-[#c5beb2]`;
  const formChipBase = 'inline-flex min-h-[clamp(44px,5.4svh,52px)] items-center justify-center gap-2.5 rounded-[2px] border px-3 py-2 text-[15px] transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]';
  const pageShell = 'mx-auto w-full max-w-[1480px] px-6 pb-[clamp(48px,9svh,112px)] pt-[clamp(28px,6svh,72px)] lg:px-[2.4vw]';
  const pageTitle = 'break-words font-display text-[clamp(2.5rem,min(5.6vw,10svh),6.5rem)] font-light uppercase leading-[0.9] tracking-[-0.04em] text-[#303030]';
  const pageTitleSm = 'break-words font-display text-[clamp(2rem,min(4.4vw,8svh),5rem)] font-light uppercase leading-[0.92] tracking-[-0.04em] text-[#303030]';
  const sectionTitle = 'font-display text-[clamp(1.75rem,3vw,3rem)] font-light uppercase leading-none tracking-[-0.03em] text-[#303030]';
  const textAction = 'inline-flex min-h-11 items-center gap-2 text-[15px] text-[#234e3c] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]';
  const iconAction = 'inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#c1bbaf] text-[#303030] transition-colors duration-150 hover:bg-[#c5beb2] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]';
  const filterControl = 'h-14 w-full min-w-0 rounded-[2px] border-0 bg-[#c5beb2] px-5 text-base text-[#303030] placeholder:text-[#4f4d49] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]';
  const selectField = (key: keyof Land, label: string, options: string[]) => {
    const changed = !!before && draft[key] !== before[key];
    return <Field label={label} form changed={changed}><span className="relative block min-w-0"><select className={cx(step === 0 ? identityControl : formControl, 'appearance-none pr-11', changed && formChangedControl)} value={String(draft[key])} onChange={e => change(key, e.target.value)}>{options.map(x => <option key={x}>{x}</option>)}</select><svg className="pointer-events-none absolute right-6 top-1/2 h-4 w-4 -translate-y-1/2 text-[#303030]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></span></Field>;
  };
  const textField = (key: keyof Land, label: string, type = 'text', required = true, help?: string, max?: number) => {
    const changed = !!before && draft[key] !== before[key];
    return <Field label={label} help={help} required={required} form changed={changed}><input className={cx(step === 0 ? identityControl : formControl, changed && formChangedControl)} type={type} value={String(draft[key])} onChange={e => change(key, e.target.value)} required={required} min={type === 'number' ? 0 : undefined} max={max} step={type === 'number' ? 'any' : undefined} placeholder={type === 'number' ? '0' : `Masukkan ${label.toLowerCase()}`} /></Field>;
  };
  const submitStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(s => s + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    const token = localStorage.getItem('token');
    if (token && account?.email !== 'demo@pesisir.local') {
      setBusy(true);
      try {
        const payload = mapLandToPayload(draft);
        const res = before && before.fromBackend && draft.id
          ? await api.patch<{ data: DiagnosisResultData }>(`/consultations/${draft.id}`, payload)
          : await api.post<{ data: DiagnosisResultData }>('/consultations/diagnose', payload);

        const diagnosed = mapDiagnosisToLand(draft, res.data.data);
        setLands(items => [diagnosed, ...items.filter(i => i.id !== diagnosed.id)]);
        setSelected(diagnosed);
        setChecks([]);
        await fetchHistory(token);
        go('result');
        notify('Diagnosa berhasil disimpan ke server.');
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem('token');
          setAccount(null);
          save('pesisir-session', null);
          go('401');
        } else {
          notify(extractApiError(err, 'Gagal menyimpan konsultasi ke server.'));
        }
      } finally {
        setBusy(false);
      }
      return;
    }

    setBusy(true);
    setTimeout(() => {
      const l = { ...draft, id: draft.id || crypto.randomUUID(), date: new Date().toISOString().slice(0, 10) };
      setLands(items => [l, ...items.filter(i => i.id !== l.id)]);
      setSelected(l);
      setBusy(false);
      setChecks([]);
      go('result');
      notify('Diagnosa tersimpan di browser ini.');
    }, 1700);
  };
  const result = diagnose(selected);
  const filtered = lands.filter(l => `${l.name} ${l.location}`.toLowerCase().includes(query.toLowerCase()) && (!filter || String(diagnose(l).level) === filter));
  const latest = lands[0] && diagnose(lands[0]);
  const cropNames = ['Padi toleran salin', 'Buah naga', 'Bawang merah & mentimun', 'Kacang hijau', 'Jagung', 'Caisin', 'Tanaman pelindung'];
  const passwordRules = [{ label: 'Minimal 8 karakter', test: (s: string) => s.length >= 8 }, { label: 'Satu huruf kapital', test: (s: string) => /[A-Z]/.test(s) }, { label: 'Satu angka', test: (s: string) => /\d/.test(s) }, { label: 'Satu karakter spesial', test: (s: string) => /[^a-zA-Z0-9]/.test(s) }];
  const steps = ['Identitas Lahan', 'Kondisi Fisik', 'Pengelolaan', 'Data Laboratorium', 'Tinjau & Diagnosa'];
  const navItems: [string, Page][] = account ? [['Dasbor', 'dashboard'], ['Riwayat Konsultasi', 'history'], ...(account.admin ? [['Admin', 'admin'] as [string, Page]] : [])] : [['Beranda', 'home']];

  return <div className={cx('min-h-screen overflow-x-clip font-sans [--header-height:48px] lg:[--header-height:52px]', page !== 'home' ? 'bg-[#dfd7c9] text-[#303030] selection:bg-[#c1bbaf]' : 'bg-[#dfd7c9] text-[#243e30] selection:bg-[#d8e2cc]')}>    <header className="sticky top-0 z-50 w-full bg-[#ebe5d8]">
      <div className="flex h-[48px] w-full items-stretch lg:grid lg:h-[52px] lg:grid-cols-[17fr_16fr_36fr_15.5fr_15.5fr]">
        <button onClick={() => go('home')} className="flex min-w-0 flex-1 items-center gap-2 border-r border-b border-[#d1d8ca] px-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] lg:w-auto lg:flex-none lg:gap-2 lg:px-[1.2vw]" aria-label="SPPK Lahan Pesisir — Beranda"><Icon name="leaf" className="h-4 w-4 shrink-0 text-[#234e3c]" /><span className="truncate font-serif text-lg leading-none">Lahan Pesisir</span></button>
        <div className="hidden min-w-0 flex-col justify-center border-r border-b border-[#d1d8ca] px-[1.2vw] font-serif text-xs leading-4 text-[#5d7058] lg:flex"><span>Sistem pakar</span><span>Kesesuaian lahan pesisir</span></div>
        <nav className="hidden min-w-0 items-stretch gap-[clamp(1rem,1.4vw,1.75rem)] border-r border-b border-[#d1d8ca] pl-[1.2vw] lg:flex" aria-label="Navigasi utama">
          {navItems.map(([label, p]) => <button key={p} onClick={() => go(p)} className={cx('min-h-11 shrink-0 whitespace-nowrap font-serif text-[10px] transition-colors hover:text-[#234e3c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-[11px]', page === p ? 'font-semibold text-[#234e3c]' : 'text-[#60695d]')}>{label}</button>)}
          {!account && <>
            <a href="#cara-kerja" className="flex min-h-11 shrink-0 items-center whitespace-nowrap font-serif text-[11px] text-[#60695d] transition-colors hover:text-[#234e3c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-xs">Cara Kerja</a>
            <a href="#fitur" className="flex min-h-11 shrink-0 items-center whitespace-nowrap font-serif text-[11px] text-[#60695d] transition-colors hover:text-[#234e3c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-xs">Fitur</a>
            <a href="#tanaman" className="flex min-h-11 shrink-0 items-center whitespace-nowrap font-serif text-[11px] text-[#60695d] transition-colors hover:text-[#234e3c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-xs">Tanaman</a>
          </>}
        </nav>
        <button className="hidden h-full min-w-0 items-center justify-center whitespace-nowrap bg-[#234e3c] px-1 font-serif text-[11px] text-[#f8f8f1] transition-colors hover:bg-[#173c2c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#f8f8f1] lg:flex xl:text-xs" onClick={() => account ? start() : go('register')}>Mulai Konsultasi</button>
        {account ? <button className="hidden h-full min-w-0 items-center justify-center gap-2 border-b border-l border-[#d1d8ca] px-1 font-serif text-[11px] text-[#60695d] transition-colors hover:bg-[#eff1e8] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-xs lg:flex" onClick={() => go('profile')}><Icon name="user" className="h-4 w-4" />{account.name.split(' ')[0]}</button> : <button className="hidden h-full min-w-0 items-center justify-center border-b border-l border-[#d1d8ca] px-1 font-serif text-[11px] text-[#60695d] transition-colors hover:bg-[#eff1e8] focus-visible:outline-2 focus-visible:outline-offset-[-4px] xl:text-xs lg:flex" onClick={() => go('login')}>Masuk</button>}
        <button className="flex h-full w-14 shrink-0 items-center justify-center border-r border-b border-[#d1d8ca] bg-transparent text-[#234e3c] transition-colors hover:bg-[#eff1e8] focus-visible:outline-2 focus-visible:outline-offset-[-4px] lg:hidden" aria-label={mobile ? 'Tutup menu' : 'Buka menu'} aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'close' : 'menu'} /></button>
      </div>
      {mobile && <nav className="absolute inset-x-0 top-[var(--header-height)] z-40 flex flex-col bg-[#f8f8f1]" aria-label="Navigasi seluler">{navItems.map(([label, p]) => <button key={p} className="flex min-h-12 w-full items-center border-b border-[#d1d8ca] px-6 text-left font-serif text-sm text-[#60695d] focus-visible:outline-2 focus-visible:outline-offset-[-4px]" onClick={() => go(p)}>{label}</button>)}<button className="flex min-h-14 w-full items-center justify-center bg-[#234e3c] px-6 font-serif text-sm text-[#f8f8f1] transition-colors hover:bg-[#173c2c] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#f8f8f1]" onClick={() => account ? start() : go('register')}>Mulai Konsultasi</button><button className="flex min-h-12 w-full items-center border-b border-[#d1d8ca] px-6 text-left font-serif text-sm text-[#60695d] transition-colors hover:bg-[#eff1e8] focus-visible:outline-2 focus-visible:outline-offset-[-4px]" onClick={() => go(account ? 'profile' : 'login')}>{account ? 'Profil Saya' : 'Masuk'}</button></nav>}
    </header>

    {page === 'home' ? <HomePage start={() => start()} hasAccount={!!account} go={go} /> : <main className={page === 'form' || page === 'login' || page === 'register' ? cx('mx-auto min-h-0 w-full max-w-none p-0', page !== 'form' && 'relative') : 'mx-auto min-h-[calc(100svh_-_var(--header-height))] w-full max-w-none p-0'}>      {(page === 'register' || page === 'login') && <section className="grid min-h-[calc(100svh_-_var(--header-height))] grid-cols-1 lg:grid-cols-[minmax(0,47.6fr)_minmax(0,45.7fr)] lg:items-start lg:gap-[2%] lg:px-[2.4vw] lg:py-6 [@media(min-height:760px)]:lg:h-[calc(100svh_-_var(--header-height))]">
        <img src="/hero-pesisir.avif" alt="Hamparan lahan pertanian pesisir dengan laut di kejauhan" className="block h-[160px] w-full object-cover lg:sticky lg:top-[calc(var(--header-height)_+_24px)] lg:self-start lg:h-[calc(100svh_-_var(--header-height)_-_48px)]" />
        <div className="flex min-w-0 justify-center px-6 py-8 md:px-8 lg:items-center lg:px-0 lg:py-0">
          <div className="w-full max-w-[520px]">
            <header className="text-center">
              <h1 className="font-display text-[clamp(2rem,min(3.6vw,6.4svh),4rem)] font-light uppercase leading-[0.95] tracking-[-0.04em] text-[#303030]">{page === 'register' ? 'Daftar' : 'Masuk'}</h1>
              <p className="mt-1 text-[clamp(14px,1.85svh,17px)] leading-5 text-[#303030]">{page === 'register' ? 'Buat akun untuk mengenal lahan lebih dekat.' : 'Masuk untuk melanjutkan cerita lahan Anda.'}</p>
            </header>
            <form onSubmit={auth} className="mt-4 grid grid-cols-1 gap-x-4 gap-y-[clamp(14px,3svh,32px)] md:grid-cols-2">
              {page === 'register' && (
                <Field label="Nama lengkap" form required>
                  <input name="name" required className={formControl} placeholder="Nama Anda" autoComplete="name" />
                </Field>
              )}
              <Field label="Alamat email" form required>
                <input name="email" type="email" required className={formControl} placeholder="nama@email.com" autoComplete="email" />
              </Field>
              <div className={page === 'register' ? 'md:col-span-2' : undefined}>
                <Field label="Kata sandi" form required>
                  <input
                    name="password"
                    type="password"
                    required
                    value={password}
                    className={formControl}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    autoComplete={page === 'register' ? 'new-password' : 'current-password'}
                  />
                </Field>
              </div>
              {page === 'register' && (
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 md:col-span-2" aria-live="polite">
                {passwordRules.map(r => {
                  const ok = r.test(password);
                  return (
                    <p
                      key={r.label}
                      className={cx(
                        'flex min-h-5 items-center gap-1.5 text-[14px] leading-5 transition-colors',
                        ok ? 'font-medium text-[#234e3c]' : 'text-[#6b6760]'
                        )}
                      >
                        <Icon name={ok ? 'check' : 'shield'} className="h-3.5 w-3.5 shrink-0" />
                        <span>{r.label}</span>
                      </p>
                    );
                  })}
                </div>
              )}
              {authError && <p role="alert" className="text-sm leading-5 text-[#7a2a2a] md:col-span-2">{authError}</p>}
              <button className={cx(formPrimaryAction, 'md:col-span-2')} type="submit" disabled={authBusy}>
                {authBusy ? 'Memproses...' : page === 'register' ? 'Daftar' : 'Masuk'}
              </button>
            </form>
            <p className="mt-2 text-center text-[15px] leading-5 text-[#303030]">{page === 'register' ? 'Sudah punya akun?' : 'Belum punya akun?'} <button type="button" className="min-h-11 font-semibold text-[#234e3c] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]" onClick={() => go(page === 'register' ? 'login' : 'register')}>{page === 'register' ? 'Masuk' : 'Daftar sekarang'}</button></p>
            <button type="button" className={cx(formSecondaryAction, 'mt-2')} onClick={demo}>Jelajahi akun demo</button>
            <p className="mt-2 text-center text-xs leading-4 text-[#4f4d49]">Autentikasi terhubung ke server backend. Gunakan akun demo di atas untuk pratinjau lokal.</p>
          </div>
        </div>
      </section>}

      {page === 'dashboard' && <div className="mx-auto w-full max-w-6xl px-3 py-10 lg:px-[1.2vw]">
        <section aria-label="Ringkasan dasbor" className="grid gap-8 py-10 lg:grid-cols-2 lg:items-center">
          <header>
            <h1 className="font-serif text-4xl font-normal leading-tight text-[#303030] md:text-5xl">Halo, {account?.name.split(' ')[0]}</h1>
            <p className="mt-3 max-w-xl text-[17px] leading-7 text-[#303030]">Mau memeriksa lahan hari ini? Kami bantu menilai tanaman yang cocok.</p>
          </header>
          <section aria-labelledby="periksa-baru" className="border border-[#c1bbaf] p-6 md:p-8">
            <h2 id="periksa-baru" className="font-serif text-2xl font-normal leading-tight text-[#303030]">Periksa lahan baru</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-6 text-[#303030]">Isi data lahan Anda dalam 5 langkah singkat. Anda bisa kembali ke langkah sebelumnya kapan saja.</p>
            <button className={cx(formPrimaryAction, 'mt-5 md:w-auto md:min-w-64')} onClick={() => start()}>Mulai Konsultasi</button>
          </section>
        </section>

        <section aria-labelledby="hasil-terakhir" className="py-10">
          <div className="flex items-end justify-between gap-4">
            <h2 id="hasil-terakhir" className="font-serif text-2xl font-normal leading-tight text-[#303030] md:text-3xl">Hasil pemeriksaan terakhir</h2>
            {lands.length > 0 && <button className={textAction} onClick={() => go('history')}>Lihat semua<Icon /></button>}
          </div>
          {lands.length ? <ul className="mt-4 divide-y divide-[#c1bbaf]">{lands.slice(0, 3).map(l => {
            const name = l.name.toLocaleLowerCase('id-ID').replace(/(^|\s)\S/g, part => part.toLocaleUpperCase('id-ID'));
            const area = Number(l.area);
            const areaLabel = Number.isFinite(area) ? area.toLocaleString('id-ID', { maximumFractionDigits: 2 }) : l.area;
            return <li key={l.id} className="transition-colors duration-150 hover:bg-[#c5beb2]/40 focus-within:bg-[#c5beb2]/40 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#234e3c] motion-reduce:transition-none">
              <button type="button" aria-label={`Lihat hasil ${name}`} className="group grid w-full grid-cols-1 gap-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#234e3c] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" onClick={() => open(l)}>
                <span className="min-w-0"><span className="block truncate font-serif text-lg leading-6 text-[#303030]">{name}</span><span className="mt-1 block text-sm leading-5 text-[#4f4d49]">{l.location} · {areaLabel} ha</span></span>
                <span className="flex flex-wrap items-center gap-3 sm:justify-end"><DashboardBadge level={diagnose(l).level} /><span className="inline-flex min-h-11 items-center gap-2 text-[15px] text-[#234e3c] underline-offset-4 group-hover:underline">Lihat hasil<Icon className="h-4 w-4" /></span></span>
              </button>
            </li>;
          })}</ul> : <div className="mt-4"><Empty onStart={() => start()} /></div>}
        </section>
      </div>}
      {page === 'form' && <section className="mx-auto w-full max-w-[1180px] px-5 py-8 md:px-8 lg:py-12">
        <button className="mb-6 flex min-h-11 items-center gap-2 text-[15px] text-[#303030] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]" onClick={() => go('dashboard')}><span aria-hidden="true">←</span>Kembali ke dasbor</button>
        <header>
          <p className="text-[11px] font-medium lowercase tracking-[0.22em] text-[#5d7058]">langkah {step + 1} dari 5</p>
          <h1 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#303030] lg:text-4xl">{before ? 'Simulasi Perbaikan' : steps[step]}</h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[#4f4d49]">{before ? 'Kolom yang diubah ditandai hijau.' : 'Isi identitas lahan yang ingin Anda periksa.'}</p>
        </header>
        <ol aria-label="Langkah konsultasi" className="mt-7 grid grid-cols-5 border-y border-[#c1bbaf]">
          {steps.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined} className={cx('min-w-0 px-1 py-3 text-center', index === step ? 'text-[#234e3c]' : 'text-[#4f4d49]')}>
            <span className={cx('mx-auto flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium', index === step ? 'border-[#234e3c] bg-[#234e3c] text-[#f8f8f1]' : 'border-[#c1bbaf] text-[#4f4d49]')}>{index + 1}</span>
            <span className={cx('mt-1.5 block text-[10px] leading-tight sm:text-xs', index === step ? 'font-medium' : 'font-normal')}>{label}</span>
          </li>)}
        </ol>
        <form onSubmit={submitStep} className="mt-7">
          <h2 className="sr-only">{steps[step]}</h2>
          <div className={cx('grid gap-8 lg:gap-12', step === 0 && 'lg:grid-cols-[minmax(0,3fr)_minmax(16rem,2fr)]')}>
            <div className={cx('grid grid-cols-1 gap-x-5 gap-y-[clamp(14px,3svh,32px)]', step !== 0 && 'md:grid-cols-2', step === 3 && 'xl:grid-cols-3')}>
              {step === 0 && <>{textField('name', 'Nama lahan', 'text', true, 'Nama yang mudah Anda kenali.')}{textField('location', 'Lokasi', 'text', true, 'Desa, kabupaten, dan provinsi')}{textField('area', 'Luas lahan (hektar)', 'number', true, 'Contoh: 1,5 hektar. Gunakan titik untuk desimal.')}</>}
              {step === 1 && <>{textField('distance', 'Jarak dari garis pantai (meter)', 'number')}{selectField('texture', 'Tekstur tanah', ['Pasir kasar', 'Lempung berpasir', 'Liat-sawah'])}{selectField('water', 'Sumber air tawar', ['Irigasi aktif', 'Sumur dangkal', 'Tadah hujan'])}{draft.water === 'Sumur dangkal' && textField('depth', 'Kedalaman sumur (meter)', 'number')}{selectField('terrain', 'Topografi', ['Cekungan rendah', 'Datar', 'Lebih tinggi'])}{selectField('wind', 'Intensitas angin', ['Rendah', 'Sedang', 'Tinggi'])}</>}
              {step === 2 && <>{([['amendments', 'Pembenah tanah', ['Tidak ada', 'Pupuk kandang/kompos', 'Kapur dolomit', 'Lempung/lumpur']], ['conservation', 'Teknologi konservasi', ['Tidak ada', 'Mulsa organik', 'Mulsa plastik', 'Lapisan kedap air', 'Pemecah angin', 'Bedengan']]] as [keyof Land, string, string[]][]).map(([key, label, opts]) => <fieldset className="space-y-2 md:col-span-2" key={key}><legend className="text-sm font-normal text-[#303030]">{label}</legend><p className="text-xs leading-4 text-[#4f4d49]">Pilih semua yang diterapkan di lahan Anda.</p><div className="flex flex-wrap gap-2.5">{opts.map(o => { const values = draft[key] as string[]; return <button type="button" aria-pressed={values.includes(o)} key={o} onClick={() => change(key, o === 'Tidak ada' ? (values.includes(o) ? [] : [o]) : values.includes(o) ? values.filter(x => x !== o) : [...values.filter(x => x !== 'Tidak ada'), o])} className={cx(formChipBase, values.includes(o) ? 'border-[#234e3c] bg-[#234e3c] text-[#f8f8f1]' : 'border-[#c1bbaf] bg-[#c5beb2] text-[#303030] hover:bg-[#beb7ab]')}>{values.includes(o) && <Icon name="check" className="h-4 w-4" />}{o}</button>; })}</div></fieldset>)}</>}
              {step === 3 && <><div className="flex min-h-12 items-center justify-between gap-4 border-b border-[#c1bbaf] md:col-span-2 xl:col-span-3"><div><p className="text-sm font-medium text-[#303030]">Saya punya data lab</p><p className="mt-0.5 text-xs leading-4 text-[#4f4d49]">Gunakan hasil uji laboratorium terbaru.</p></div><button type="button" role="switch" aria-checked={draft.lab} aria-label="Saya punya data lab" onClick={() => change('lab', !draft.lab)} className={cx('flex h-11 w-14 shrink-0 items-center rounded-[2px] p-1 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]', draft.lab ? 'justify-end bg-[#234e3c]' : 'justify-start bg-[#c5beb2]')}><span className="h-7 w-7 rounded-[2px] bg-[#f8f8f1]" /></button></div>{draft.lab ? <>{textField('ph', 'pH H₂O (0–14)', 'number', true, 'Nilai keasaman tanah.', 14)}{textField('salinity', 'Salinitas', 'number')}{selectField('unit', 'Satuan', ['dS/m', 'mS/cm'])}{textField('ktk', 'KTK (cmol/kg)', 'number')}{textField('sodium', 'Natrium (cmol/kg)', 'number')}{textField('nitrogen', 'Nitrogen (%)', 'number', true, undefined, 100)}{textField('phosphorus', 'Fosfor (ppm)', 'number')}{textField('potassium', 'Kalium', 'number')}{selectField('nutrientUnit', 'Satuan', ['ppm', 'cmol/kg'])}{textField('calcium', 'Kalsium (%)', 'number', true, undefined, 100)}{textField('magnesium', 'Magnesium (%)', 'number', true, undefined, 100)}</> : <div className="flex gap-3 border-y border-[#c1bbaf] py-3 text-sm leading-5 text-[#303030] md:col-span-2 xl:col-span-3"><Icon name="flask" className="mt-1 h-5 w-5 shrink-0" /><div><p className="font-medium">Diagnosa memakai mode estimasi lapangan</p><p className="mt-1">Tanpa data lab pun Anda tetap bisa memulai. Hasil adalah indikasi awal dan perlu dikonfirmasi melalui pengujian tanah.</p></div></div>}</>}
              {step === 4 && <div className="grid gap-x-4 gap-y-2 md:col-span-2 xl:col-span-2 xl:grid-cols-2">{[{ title: 'Identitas lahan', value: `${draft.name} · ${draft.location} · ${draft.area} ha` }, { title: 'Kondisi fisik', value: `${draft.distance} m dari pantai · ${draft.texture} · ${draft.water}${draft.water === 'Sumur dangkal' ? ` (${draft.depth} m)` : ''} · ${draft.terrain} · Angin ${draft.wind.toLowerCase()}` }, { title: 'Pengelolaan', value: `${draft.amendments.join(', ') || 'Tanpa pembenah tanah'} · ${draft.conservation.join(', ') || 'Tanpa konservasi'}` }, { title: 'Laboratorium', value: draft.lab ? `pH ${draft.ph} · Salinitas ${draft.salinity} ${draft.unit} · KTK ${draft.ktk} · Na ${draft.sodium} · N ${draft.nitrogen}% · P ${draft.phosphorus} ppm · K ${draft.potassium} ${draft.nutrientUnit} · Ca ${draft.calcium}% · Mg ${draft.magnesium}%` : 'Mode estimasi lapangan' }].map((r, i) => <div key={r.title} className="flex items-start justify-between gap-3 border-b border-[#c1bbaf] py-2.5 text-sm"><div className="min-w-0"><p className="text-sm uppercase tracking-[0.14em] text-[#4f4d49]">{r.title}</p><p className="mt-1 text-sm leading-5 text-[#303030]">{r.value}</p></div><button type="button" aria-label={`Ubah ${r.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#c1bbaf] text-[#303030] hover:bg-[#c5beb2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]" onClick={() => setStep(i)}><Icon name="edit" /></button></div>)}<p className="border-y border-[#c1bbaf] py-3 text-sm leading-5 text-[#303030] xl:col-span-2">Prototipe edukatif menggunakan aturan ilustratif, bukan hasil validasi pakar. Tidak menggantikan saran agronom atau pengujian laboratorium.</p></div>}
            </div>
            {step === 0 && <aside aria-labelledby="preparation-title" className="border-t border-[#c1bbaf] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <h2 id="preparation-title" className="font-serif text-2xl font-normal text-[#303030] lg:text-3xl">Yang perlu disiapkan</h2>
              <ul className="mt-4 border-t border-[#c1bbaf]">
                {['Jarak lahan dari garis pantai', 'Tekstur atau karakter tanah', 'Sumber air tawar yang tersedia', 'Topografi dan kondisi permukaan', 'Data laboratorium, bila ada'].map(item => <li key={item} className="flex items-center gap-3 border-b border-[#c1bbaf] py-3 text-sm leading-6 text-[#53664c]"><Icon name="check" className="h-5 w-5 shrink-0" />{item}</li>)}
              </ul>
              <p className="mt-5 text-sm leading-6 text-[#4f4d49]">Belum punya hasil uji tanah? Pengamatan lapangan sudah cukup untuk memulai.</p>
            </aside>}
          </div>
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" className="inline-flex min-h-11 items-center self-start text-[15px] text-[#234e3c] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]" onClick={() => step ? setStep(s => s - 1) : go('dashboard')}>{step ? 'Kembali' : 'Batal'}</button>
            <button type="submit" disabled={busy} className={cx(formPrimaryAction, 'sm:ml-auto sm:w-auto sm:min-w-56')}>{busy ? 'Menganalisis...' : step === 4 ? 'Jalankan Diagnosa' : 'Selanjutnya'}</button>
          </div>
        </form>
      </section>}

      {page === 'result' && <div className={cx(pageShell, 'max-md:pb-28')}>
        <header>
          <p className="mb-4 text-[15px] text-[#4f4d49]">Hasil diagnosa lahan · {selected.lab ? 'Lab + Lapangan' : 'Lapangan saja'}</p>
          <h1 className={pageTitleSm}>{selected.name}</h1>
          <p className="mt-5 flex items-center gap-2 text-[clamp(15px,1.9svh,18px)] text-[#303030]"><Icon name="pin" className="h-4 w-4" />{selected.location} · {selected.area} ha</p>
        </header>

        {before && <section aria-label="Perbandingan simulasi" className="mt-10 grid grid-cols-1 border-y border-[#c1bbaf] md:grid-cols-3 md:divide-x md:divide-[#c1bbaf]">
          <div className="py-6 md:pr-8"><p className="text-[15px] text-[#4f4d49]">Sebelum</p><div className="mt-3"><Badge level={diagnose(before).level} /></div><p className="mt-3 text-[15px]">CF {diagnose(before).cf}%</p></div>
          <div className="border-t border-[#c1bbaf] py-6 md:border-t-0 md:px-8"><p className="text-[15px] text-[#4f4d49]">Sesudah</p><div className="mt-3"><Badge level={result.level} /></div><p className="mt-3 text-[15px]">CF {result.cf}%</p></div>
          <div className="border-t border-[#c1bbaf] py-6 md:border-t-0 md:pl-8"><p className="font-display text-[clamp(2rem,3.4vw,3.5rem)] font-light leading-none">{Math.max(0, diagnose(before).factors.length - result.factors.length)} faktor</p><p className="mt-2 text-[15px]">pembatas berkurang</p></div>
        </section>}

        <section className="mt-10 grid grid-cols-1 items-center gap-10 border-y border-[#c1bbaf] py-[clamp(28px,6svh,64px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="min-w-0">
            <p className="text-[15px] text-[#4f4d49]">Tingkat kesesuaian lahan</p>
            <h2 className="mt-3 break-words font-display text-[clamp(2.75rem,min(7vw,12svh),7.5rem)] font-light uppercase leading-[0.9] tracking-[-0.04em] text-[#303030]">{levels[result.level - 1]}</h2>
            <p className="mt-5 max-w-xl text-[clamp(15px,1.9svh,18px)] leading-7 text-[#303030]">{selected.backendSummary || 'Lahan Anda memiliki potensi untuk dikembangkan. Pengelolaan air dan perlindungan tanah dapat membantu tanaman tumbuh lebih optimal.'}</p>
            <ol className="mt-8 flex max-w-md gap-1.5" aria-label={`Tingkat ${result.level} dari 6`}>{levels.map((l, i) => <li key={l} className="flex-1"><div className={cx('h-2', i + 1 === result.level && 'outline outline-2 outline-offset-2 outline-[#303030]')} style={{ background: colors[i] }} /><span className={cx('mt-3 block text-center text-[13px]', i + 1 === result.level ? 'font-semibold text-[#303030]' : 'text-[#4f4d49]')}>{i + 1}</span></li>)}</ol>
          </div>
          <div className="text-center">
            <svg viewBox="0 0 160 160" className="mx-auto h-44 w-44" role="img" aria-label={`Certainty Factor ${result.cf} persen`}><circle cx="80" cy="80" r="66" stroke="#c1bbaf" strokeWidth="4" fill="none" /><circle cx="80" cy="80" r="66" stroke="#234e3c" strokeWidth="4" fill="none" strokeDasharray={`${result.cf * 4.147} 414.7`} transform="rotate(-90 80 80)" /><text x="80" y="88" textAnchor="middle" fill="#303030" fontSize="38" fontWeight="300" fontFamily="'Cormorant Garamond', Georgia, serif">{result.cf}%</text><text x="80" y="108" textAnchor="middle" fill="#4f4d49" fontSize="11">tingkat keyakinan</text></svg>
            <p className="mt-3 text-[13px] text-[#4f4d49]">Certainty Factor · ilustratif</p>
          </div>
        </section>
        <p className="mt-4 max-w-3xl text-[13px] leading-6 text-[#4f4d49]">Hasil simulasi aturan sederhana, bukan diagnosa agronomi tervalidasi. Parameter lain ditampilkan sebagai catatan; skor demo terutama memperhitungkan jarak pantai, tekstur, irigasi, konservasi, dan salinitas.</p>

        <section className="mt-[clamp(36px,7svh,84px)]">
          <h2 className={sectionTitle}>Faktor pembatas</h2>
          {result.factors.length ? <ul className="mt-6 border-t border-[#c1bbaf]">{result.factors.map(f => <li key={f.name} className="grid grid-cols-1 gap-2 border-b border-[#c1bbaf] py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_7rem] md:items-start md:gap-8"><div><h3 className="text-[clamp(17px,2svh,20px)] text-[#303030]">{f.name}</h3><p className="mt-1 text-[15px] text-[#4f4d49]">{f.value}</p></div><p className="text-[15px] leading-6 text-[#303030]">{f.note}</p><p className={cx('text-[13px] font-semibold uppercase tracking-[0.12em] md:text-right', f.severity === 'HIGH' ? 'text-[#7a2a2a]' : 'text-[#6b5a1f]')}>{f.severity === 'HIGH' ? 'Tinggi' : 'Sedang'}</p></li>)}</ul> : <p className="mt-6 border-y border-[#c1bbaf] py-6 text-[15px]">Tidak ada faktor pembatas utama pada aturan demo.</p>}
        </section>

        <section className="mt-[clamp(36px,7svh,84px)]">
          <h2 className={sectionTitle}>Rekomendasi tanaman</h2>
          <p className="mt-3 text-[15px] text-[#4f4d49]">{selected.fromBackend ? 'Berdasarkan kecocokan parameter lahan dengan aturan pakar.' : 'Pilihan ilustratif untuk didiskusikan dengan penyuluh pertanian.'}</p>
          <ul className="mt-6 border-t border-[#c1bbaf]">{selected.backendCrops?.length ? selected.backendCrops.map((c, i) => <li key={c.crop_name} className="grid grid-cols-1 gap-2 border-b border-[#c1bbaf] py-5 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.6fr)_11rem] md:items-center md:gap-6"><span className="hidden font-display text-2xl font-light text-[#4f4d49] md:block" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="font-display text-[clamp(1.5rem,2.2vw,2.25rem)] font-light leading-none tracking-[-0.02em] text-[#303030]">{c.crop_name}</h3><p className="text-[15px] leading-6 text-[#303030]">{c.cultivation_notes}</p><div><div className="flex justify-between text-[13px] text-[#4f4d49]"><span>Indeks potensi</span><span>{Math.round(c.suitability_score)}%</span></div><div className="mt-2 h-[2px] bg-[#c1bbaf]"><div className="h-full bg-[#234e3c]" style={{ width: `${Math.min(100, Math.max(0, Math.round(c.suitability_score)))}%` }} /></div></div></li>) : cropNames.map((name, i) => { const score = Math.max(40, Math.min(95, result.level * 11 + 38 - i * 4)); return <li key={name} className="grid grid-cols-1 gap-2 border-b border-[#c1bbaf] py-5 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.6fr)_11rem] md:items-center md:gap-6"><span className="hidden font-display text-2xl font-light text-[#4f4d49] md:block" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="font-display text-[clamp(1.5rem,2.2vw,2.25rem)] font-light leading-none tracking-[-0.02em] text-[#303030]">{name}</h3><p className="text-[15px] leading-6 text-[#303030]">{['Pilih varietas toleran salin dan jaga air tawar.', 'Pastikan drainase baik dan gunakan tiang penyangga.', 'Gunakan bedengan dan mulsa untuk menjaga kelembapan.', 'Tambahkan bahan organik secara bertahap.', 'Pastikan kecukupan air pada fase pembungaan.', 'Pantau salinitas dan suplai hara secara berkala.', 'Tanam sebagai pemecah angin di tepi lahan.'][i]}</p><div><div className="flex justify-between text-[13px] text-[#4f4d49]"><span>Indeks potensi demo</span><span>{score}%</span></div><div className="mt-2 h-[2px] bg-[#c1bbaf]"><div className="h-full bg-[#234e3c]" style={{ width: `${score}%` }} /></div></div></li>; })}</ul>
        </section>

        <section className="mt-[clamp(36px,7svh,84px)]">
          <h2 className={sectionTitle}>Tindakan perbaikan</h2>
          <ul className="mt-6 border-t border-[#c1bbaf]">{(selected.backendActions?.length ? selected.backendActions : ['Tambahkan pupuk kandang atau kompos matang.', 'Bangun pemecah angin di sisi yang terpapar.', 'Gunakan mulsa untuk mempertahankan kelembapan.', 'Lakukan uji tanah dan air secara berkala.']).map(t => <li key={t} className="border-b border-[#c1bbaf]"><label className="flex min-h-14 cursor-pointer items-center gap-4 text-[15px] text-[#303030]"><input type="checkbox" className="h-5 w-5 accent-[#234e3c]" checked={checks.includes(t)} onChange={() => setChecks(c => c.includes(t) ? c.filter(x => x !== t) : [...c, t])} /><span className={checks.includes(t) ? 'line-through' : ''}>{t}</span></label></li>)}</ul>
        </section>

        <div className="mt-[clamp(28px,5svh,56px)] flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
          <button className={cx(formPrimaryAction, 'md:w-auto md:min-w-64')} onClick={() => start(selected)}>Simulasi Perbaikan</button>
          <button className={cx(formSecondaryAction, 'md:w-auto md:min-w-48')} onClick={() => go('history')}>Lihat Riwayat</button>
          <button className={cx(formSecondaryAction, 'md:w-auto md:min-w-48')} onClick={() => notify('Unduh PDF adalah tampilan contoh; ekspor belum tersedia.')}>Unduh PDF (demo)</button>
          <button className="min-h-11 px-2 text-[15px] text-[#7a2a2a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a2a2a]" onClick={() => setDeleting(selected)}>Hapus</button>
        </div>
        <div className="fixed inset-x-0 bottom-0 z-20 flex gap-3 border-t border-[#c1bbaf] bg-[#f8f8f1] p-3 md:hidden"><button className={cx(formPrimaryAction, 'flex-1')} onClick={() => start(selected)}>Simulasi Perbaikan</button><button className={cx(formSecondaryAction, 'w-auto px-4')} onClick={() => go('history')} aria-label="Lihat riwayat"><Icon name="clock" /></button></div>
      </div>}
      {page === 'history' && <div className={pageShell}>
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0"><h1 className={pageTitle}>Riwayat<br />konsultasi</h1><p className="mt-5 text-[clamp(15px,1.9svh,18px)] text-[#303030]">{lands.length} konsultasi tersimpan{account?.email === 'demo@pesisir.local' ? ' di browser ini' : ''}.</p></div>
          <button className={cx(formPrimaryAction, 'lg:w-auto lg:min-w-64')} onClick={() => start()}>Konsultasi Baru</button>
        </header>
        <div className="mb-6 mt-[clamp(28px,6svh,64px)] flex flex-col gap-4 md:flex-row">
          <div className="relative min-w-0 flex-1"><span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#303030]"><Icon name="search" /></span><input className={cx(filterControl, 'pl-14')} placeholder="Cari nama lahan atau lokasi..." aria-label="Cari konsultasi" value={query} onChange={e => setQuery(e.target.value)} /></div>
          <span className="relative block md:w-72"><select className={cx(filterControl, 'appearance-none pr-12')} aria-label="Filter tingkat kesesuaian" value={filter} onChange={e => setFilter(e.target.value)}><option value="">Semua tingkat kesesuaian</option>{levels.map((l, i) => <option key={l} value={i + 1}>{l}</option>)}</select><svg className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#303030]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></span>
        </div>
        {filtered.length ? <div className="overflow-x-auto"><table className="w-full min-w-[860px] border-t border-[#c1bbaf] text-left text-[15px]"><thead><tr className="border-b border-[#c1bbaf] text-[13px] uppercase tracking-[0.12em] text-[#4f4d49]">{['Nama lahan', 'Lokasi', 'Hasil', 'CF', 'Tanggal', 'Tindakan'].map(h => <th key={h} scope="col" className="px-3 py-4 font-medium">{h}</th>)}</tr></thead><tbody>{filtered.map(l => <tr key={l.id} className="border-b border-[#c1bbaf] transition-colors duration-150 hover:bg-[#d8d0c2] motion-reduce:transition-none"><td className="px-3 py-5 text-[17px] text-[#303030]">{l.name}</td><td className="px-3 py-5 text-[#4f4d49]">{l.location}</td><td className="px-3 py-5"><Badge level={diagnose(l).level} /></td><td className="px-3 py-5">{diagnose(l).cf}%</td><td className="whitespace-nowrap px-3 py-5 text-[#4f4d49]">{new Date(l.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td><td className="px-3 py-3"><div className="flex items-center gap-2"><button className={cx(textAction, 'mr-2')} onClick={() => open(l)}>Lihat</button><button className={iconAction} aria-label={`Edit ${l.name}`} onClick={() => start(l)}><Icon name="edit" /></button><button className={cx(iconAction, 'text-[#7a2a2a]')} aria-label={`Hapus ${l.name}`} onClick={() => setDeleting(l)}><Icon name="trash" /></button></div></td></tr>)}</tbody></table></div> : <Empty onStart={() => query || filter ? (setQuery(''), setFilter('')) : start()} filtered={!!(query || filter)} />}
      </div>}
      {page === 'profile' && <div className={pageShell}>
        <h1 className={pageTitle}>Profil</h1>
        <section className="mt-[clamp(28px,6svh,64px)] max-w-3xl border-y border-[#c1bbaf] py-8">
          <h2 className={sectionTitle}>{account?.name}</h2>
          <p className="mt-3 text-[17px] text-[#303030]">{account?.email}</p>
          <p className="mt-2 text-[15px] text-[#4f4d49]">{account?.email === 'demo@pesisir.local' ? 'Admin · Akun demo lokal' : account?.admin ? 'Admin' : 'Pengguna'}</p>
          <p className="mt-7 text-[15px] leading-7 text-[#303030]">Data konsultasi sementara tersimpan di browser ini. Anda terhubung dengan akun server {account?.email === 'demo@pesisir.local' ? '(mode demo lokal)' : 'melalui JWT'}.</p>
          <button className={cx(formSecondaryAction, 'mt-8 md:w-auto md:min-w-64')} onClick={() => { localStorage.removeItem('token'); setAccount(null); save('pesisir-session', null); setLands(samples); go('home'); }}>Keluar dari akun</button>
        </section>
        <details className="mt-8 max-w-3xl text-[15px]"><summary className="min-h-11 cursor-pointer py-2 text-[#234e3c] underline underline-offset-4">Pratinjau status sistem</summary><div className="mt-3 flex flex-wrap gap-3">{(['401', '404', 'network'] as Page[]).map(p => <button key={p} className={cx(formSecondaryAction, 'w-auto px-5')} onClick={() => go(p)}>{p === 'network' ? 'Gangguan jaringan' : p}</button>)}<button className={cx(formSecondaryAction, 'w-auto px-5')} onClick={() => { setQuery('lahan tidak ditemukan'); go('history'); }}>Riwayat kosong</button></div></details>
      </div>}     
      {page === 'admin' && <div className={pageShell}>
        <p className="mb-4 text-[15px] text-[#4f4d49]">Ruang pengelolaan · Placeholder</p>
        <h1 className={pageTitleSm}>Pengetahuan yang terus tumbuh.</h1>
        <p className="mt-5 max-w-2xl text-[clamp(15px,1.9svh,18px)] text-[#303030]">Pratinjau pengelolaan pakar. Perubahan tidak memengaruhi mesin diagnosa demo.</p>
        <div role="tablist" className="mb-7 mt-[clamp(24px,5svh,48px)] flex gap-6 border-b border-[#c1bbaf]">{['Aturan Pakar', 'Data Tanaman'].map(t => <button key={t} role="tab" aria-selected={adminTab === t} className={cx('min-h-12 border-b-2 px-1 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]', adminTab === t ? 'border-[#234e3c] font-semibold text-[#303030]' : 'border-transparent text-[#4f4d49]')} onClick={() => setAdminTab(t)}>{t}</button>)}</div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] border-t border-[#c1bbaf] text-left text-[15px]"><thead><tr className="border-b border-[#c1bbaf] text-[13px] uppercase tracking-[0.12em] text-[#4f4d49]">{(adminTab === 'Aturan Pakar' ? ['Kode', 'Deskripsi aturan', 'CF pakar', 'Status'] : ['Nama tanaman', 'Kategori', 'Rentang pH', 'Maks. salinitas']).map(x => <th scope="col" className="px-3 py-4 font-medium" key={x}>{x}</th>)}</tr></thead><tbody>{adminTab === 'Aturan Pakar' ? ['Jarak pantai dekat meningkatkan risiko salinitas', 'Tanah pasir memerlukan bahan organik', 'Irigasi aktif meningkatkan ketersediaan air', 'Pemecah angin melindungi tanaman'].map((s, i) => <tr key={s} className="border-b border-[#c1bbaf]"><td className="px-3 py-5">R0{i + 1}</td><td className="px-3 py-5">{s}</td><td className="px-3 py-5">{[0.85, 0.8, 0.9, 0.75][i]}</td><td className="px-3 py-3"><button aria-pressed={rules[i]} className={cx('inline-flex h-11 min-w-28 items-center justify-center rounded-[2px] px-4 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]', rules[i] ? 'bg-[#234e3c] text-[#f8f8f1]' : 'border border-[#c1bbaf] text-[#303030]')} onClick={() => setRules(r => r.map((x, j) => i === j ? !x : x))}>{rules[i] ? 'Aktif' : 'Nonaktif'}</button></td></tr>) : cropNames.slice(0, 5).map((s, i) => <tr key={s} className="border-b border-[#c1bbaf]"><td className="px-3 py-5">{s}</td><td className="px-3 py-5">{i === 1 ? 'Buah' : 'Pangan & hortikultura'}</td><td className="px-3 py-5">5,5–7,0</td><td className="px-3 py-5">{i === 0 ? 4 : 2} dS/m</td></tr>)}</tbody></table></div>
      </div>}      
      {(['401', '404', 'network'] as Page[]).includes(page) && <div className={cx(pageShell, 'text-center')}><div className="mx-auto max-w-2xl py-[clamp(24px,8svh,96px)]"><p className="mb-4 text-[15px] text-[#4f4d49]">{page === 'network' ? 'Koneksi sedang beristirahat' : `Status ${page}`}</p><h1 className={pageTitleSm}>{page === '401' ? 'Sesi Anda telah berakhir.' : page === '404' ? 'Konsultasi tidak ditemukan.' : 'Belum dapat terhubung.'}</h1><p className="mx-auto mb-8 mt-6 max-w-md text-[15px] leading-7 text-[#303030]">{page === '401' ? 'Silakan masuk kembali untuk melanjutkan perjalanan lahan Anda.' : page === '404' ? 'Data mungkin sudah dihapus atau tidak tersedia di browser ini.' : 'Periksa koneksi internet Anda, lalu coba lagi. Data lokal Anda tetap tersedia.'}</p><button className={cx(formPrimaryAction, 'md:w-auto md:min-w-64')} onClick={() => go(page === '401' ? 'login' : 'history')}>{page === '401' ? 'Masuk Kembali' : page === 'network' ? 'Coba Lagi' : 'Kembali ke Riwayat'}</button><p className="mt-6 text-[13px] text-[#4f4d49]">Pratinjau status sistem</p></div></div>}    </main>}
    <Footer isHome={page === 'home'} notify={notify} />
    {deleting && <Modal name={deleting.name} close={() => setDeleting(null)} confirm={async () => {
      const target = deleting;
      if (target.fromBackend && localStorage.getItem('token')) {
        try {
          await api.delete(`/consultations/${target.id}`);
        } catch (err) {
          notify(extractApiError(err, 'Gagal menghapus konsultasi di server.'));
          setDeleting(null);
          return;
        }
      }
      setLands(l => l.filter(i => i.id !== target.id));
      setDeleting(null);
      go('history');
      notify('Konsultasi berhasil dihapus.');
    }} />}
    {busy && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#dfd7c9] p-6 text-center" role="status" aria-live="polite"><div><h2 className="font-display text-[clamp(1.75rem,3.4vw,3.5rem)] font-light uppercase leading-none tracking-[-0.03em] text-[#303030]">Sistem pakar sedang menganalisis...</h2><p className="mt-4 text-[15px] text-[#4f4d49]">Membaca kondisi lahan dan merangkai rekomendasi Anda.</p><div className="mx-auto mt-8 h-[2px] w-48 overflow-hidden bg-[#c1bbaf]"><div className="h-full w-1/3 bg-[#234e3c] motion-safe:animate-pulse" /></div></div></div>}    
    {toast && <div role="status" className="fixed bottom-6 left-5 right-5 z-[60] mx-auto flex max-w-lg items-center gap-3 bg-[#234e3c] px-5 py-4 text-[15px] leading-6 text-[#f8f8f1]"><Icon name="check" /><span className="flex-1">{toast}</span><button className="flex h-11 w-11 shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8f8f1]" aria-label="Tutup notifikasi" onClick={() => setToast('')}><Icon name="close" /></button></div>}  </div>;
}
function Empty({ onStart, filtered = false }: { onStart: () => void; filtered?: boolean }) {
  return <div className="rounded-3xl border border-dashed border-[#c6d2b9] bg-[#f1f4e9] px-6 py-14 text-center"><span className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#e2ead5]"><Icon name="leaf" className="h-10 w-10" /></span><h2 className="font-serif text-3xl">{filtered ? 'Belum menemukan lahan itu.' : 'Cerita lahan Anda dimulai di sini.'}</h2><p className="mb-6 mt-3 text-sm text-[#65705f]">{filtered ? 'Coba kata kunci lain atau hapus filter pencarian.' : 'Mulai konsultasi pertama dan temukan potensi lahan Anda.'}</p><button className={formPrimaryAction} onClick={onStart}>{filtered ? 'Hapus Filter' : 'Mulai Konsultasi'}<Icon /></button></div>;
}
