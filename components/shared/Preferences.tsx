'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

const currencies = 'USD AED ALL AMD ARS AUD AZN BAM BDT BHD BOB BRL BWP CAD CHF CLP CNY COP CRC CZK DKK DOP DZD EGP ETB EUR GBP GEL GHS GTQ HKD HUF IDR ILS INR ISK JMD JOD JPY KES KRW KWD KZT LKR MAD MDL MKD MUR MXN MYR NAD NGN NOK NPR NZD OMR PEN PHP PKR PLN PYG QAR RON RSD SAR SEK SGD THB TND TRY TWD TZS UAH UGX UYU UZS VND XAF XOF ZAR ZMW'.split(' ');
const euro = 'AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK MC AD SM VA'.split(' ');
const names = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' });

function localCurrency(country: string) {
  if (country === 'IN') return 'USD';
  if (euro.includes(country)) return 'EUR';
  if ('BJ BF CI GW ML NE SN TG'.split(' ').includes(country)) return 'XOF';
  if ('CM CF TD CG GQ GA'.split(' ').includes(country)) return 'XAF';
  if (country === 'LI') return 'CHF';
  return currencies.find(code => country && code.startsWith(country)) ?? 'USD';
}

function cookie(key: string) {
  return document.cookie.split('; ').find(pair => pair.startsWith(key + '='))?.slice(key.length + 1);
}

function save(key: string, value: string) {
  document.cookie = key + '=' + value + '; Path=/; Max-Age=' + (value ? 15552000 : 0)
    + '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
}

type Settings = { country: string; currency: string; choice: string; choose: (value: string) => void; settings: () => void };
const Preferences = createContext<Settings | null>(null);

export function usePreferences() {
  const value = useContext(Preferences);
  if (!value) throw new Error('Missing preferences provider');
  return value;
}

export function PreferenceProvider({ children }: { children: ReactNode }) {
  const opener = useRef<HTMLElement | null>(null);
  const decline = useRef<HTMLButtonElement>(null);
  const [country, setCountry] = useState('');
  const [choice, setChoice] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const consent = cookie('edith_consent');
    const saved = cookie('edith_currency');
    setOpen(consent !== 'yes' && consent !== 'no');
    setAccepted(consent === 'yes');
    if (consent === 'yes' && saved && currencies.includes(saved)) setChoice(saved);
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fallback = /^Asia\/(Kolkata|Calcutta)$/.test(zone) ? 'IN' : new Intl.Locale(navigator.language).region ?? '';
    const controller = new AbortController();
    fetch('/api/region', { signal: controller.signal })
      .then(response => response.json())
      .then(data => setCountry(data.country || fallback))
      .catch(() => { if (!controller.signal.aborted) setCountry(fallback); });
    return () => controller.abort();
  }, []);

  function choose(value: string) {
    setChoice(value);
    if (accepted) save('edith_currency', value);
  }

  function settings() {
    opener.current = document.activeElement as HTMLElement;
    setOpen(true);
    requestAnimationFrame(() => decline.current?.focus({ preventScroll: true }));
  }

  function consent(allow: boolean) {
    setAccepted(allow);
    save('edith_consent', allow ? 'yes' : 'no');
    save('edith_currency', allow ? choice : '');
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  return (
    <Preferences.Provider value={{ country, choice, currency: choice || localCurrency(country), choose, settings }}>
      {children}
      {open && <aside className="cookie-note" aria-label="Cookie preferences">
        <p>May we save your currency choice for future visits? We remember your answer either way. <a href="/legal-notice#cookies" data-taxi-ignore="">Details</a></p>
        <div>
          <button ref={decline} onClick={() => consent(false)}>Decline</button>
          <button onClick={() => consent(true)}>Accept</button>
        </div>
      </aside>}
    </Preferences.Provider>
  );
}

export function CurrencyPicker() {
  const { choice, country, choose } = usePreferences();
  return (
    <label className="currency-picker">Currency
      <select value={choice} onChange={event => choose(event.target.value)}>
        <option value="">Auto · {localCurrency(country)}</option>
        {currencies.map(code => <option key={code}>{code}</option>)}
      </select>
    </label>
  );
}

export function RegionalFooter() {
  const { country, settings } = usePreferences();
  return (
    <div className="region-footer">
      <span>{country && names.of(country) || 'International'}</span>
      <CurrencyPicker />
      <button onClick={settings}>Cookie settings</button>
    </div>
  );
}
