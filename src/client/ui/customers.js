// Deterministic cartoon customer profiles matching the 9 HD 3D customer models 1:1
// Mapped from order.id so online multiplayer stays 100% synchronized with zero extra bandwidth.

export const CUSTOMERS = [
  { id: 0, modelId: 'cust_office', name: 'Pekerja Kantoran', voice: 'male', skin: '#f8cfa9', hair: '#2b221e', shirt: '#24354f', accent: '#c93232', style: 'office' },
  { id: 1, modelId: 'cust_student', name: 'Mahasiswa Foodie', voice: 'male', skin: '#f9d4b4', hair: '#4f3524', shirt: '#e5a324', accent: '#e04f3e', style: 'student' },
  { id: 2, modelId: 'cust_grandma', name: 'Nenek Ramah', voice: 'female', skin: '#f7d4be', hair: '#e8e8f0', shirt: '#9e82c4', accent: '#c9a24b', style: 'grandma' },
  { id: 3, modelId: 'cust_critic', name: 'Kritikus VIP', voice: 'male', skin: '#f2c8a8', hair: '#362825', shirt: '#5e212e', accent: '#7a1c32', style: 'critic' },
  { id: 4, modelId: 'cust_kid', name: 'Bocah Ceria', voice: 'child', skin: '#fbd4b6', hair: '#4a2e1b', shirt: '#f26b3a', accent: '#2589cc', style: 'kid' },
  { id: 5, modelId: 'cust_budi', name: 'Mas Budi', voice: 'male', skin: '#ffdbbe', hair: '#26201d', shirt: '#34495E', accent: '#d43737', style: 'budi' },
  { id: 6, modelId: 'cust_sinta', name: 'Mbak Sinta', voice: 'female', skin: '#ffe0c8', hair: '#8c5535', shirt: '#48B2A0', accent: '#f7bfa8', style: 'sinta' },
  { id: 7, modelId: 'cust_raka', name: 'Raka', voice: 'male', skin: '#ffdfc4', hair: '#4a3224', shirt: '#F2B705', accent: '#e64539', style: 'raka' },
  { id: 8, modelId: 'cust_ratna', name: 'Oma Ratna', voice: 'female', skin: '#fce0cc', hair: '#e8e8f0', shirt: '#A3496B', accent: '#d4af55', style: 'ratna' },
];

export function getCustomerForOrder(orderId) {
  const idx = Math.abs(Number(orderId) || 0) % CUSTOMERS.length;
  return CUSTOMERS[idx];
}

export function getMoodFromRatio(ratio) {
  if (ratio > 0.55) return 'happy';
  if (ratio > 0.25) return 'impatient';
  return 'angry';
}

export function renderCustomerSvg(customer, mood = 'happy') {
  let headgear = '';
  let accessory = '';

  if (customer.style === 'office') {
    headgear = `<path d="M12 24 C12 11 36 11 36 24 C32 16 17 16 12 24 Z" fill="${customer.hair}"/><path d="M22 12 Q32 10 35 19" fill="${customer.hair}"/>`;
    accessory = `
      <rect x="14.5" y="24" width="7.5" height="5.5" rx="1.2" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <rect x="26" y="24" width="7.5" height="5.5" rx="1.2" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <line x1="22" y1="26.5" x2="26" y2="26.5" stroke="#222" stroke-width="1.3"/>
      <polygon points="24,39 21.5,48 26.5,48" fill="${customer.accent}"/>
    `;
  } else if (customer.style === 'student') {
    headgear = `<path d="M11 25 C11 10 37 10 37 25 L34 20 L30 23 L24 19 L18 23 L14 20 Z" fill="${customer.hair}"/>`;
    accessory = `
      <circle cx="15" cy="30" r="0.8" fill="#b56b49"/><circle cx="17" cy="31.5" r="0.8" fill="#b56b49"/>
      <circle cx="33" cy="30" r="0.8" fill="#b56b49"/><circle cx="31" cy="31.5" r="0.8" fill="#b56b49"/>
      <rect x="12" y="38" width="4" height="6" rx="2" fill="${customer.accent}"/>
      <rect x="32" y="38" width="4" height="6" rx="2" fill="${customer.accent}"/>
    `;
  } else if (customer.style === 'grandma') {
    headgear = `<circle cx="24" cy="10" r="6" fill="${customer.hair}" stroke="#cbd5e1" stroke-width="0.8"/><path d="M11 26 C11 11 37 11 37 26 C33 18 15 18 11 26 Z" fill="${customer.hair}"/>`;
    accessory = `
      <circle cx="18.5" cy="28" r="3.8" fill="rgba(220,245,255,0.3)" stroke="${customer.accent}" stroke-width="1.3"/>
      <circle cx="29.5" cy="28" r="3.8" fill="rgba(220,245,255,0.3)" stroke="${customer.accent}" stroke-width="1.3"/>
      <line x1="22.3" y1="28" x2="25.7" y2="28" stroke="${customer.accent}" stroke-width="1.2"/>
      <circle cx="20" cy="40.5" r="1.4" fill="#fffaf5"/><circle cx="24" cy="41.5" r="1.4" fill="#fffaf5"/><circle cx="28" cy="40.5" r="1.4" fill="#fffaf5"/>
    `;
  } else if (customer.style === 'critic') {
    headgear = `<ellipse cx="23" cy="14" rx="14" ry="6.5" fill="${customer.accent}" transform="rotate(-10 23 14)"/><rect x="22" y="6" width="2" height="4" fill="${customer.accent}"/>`;
    accessory = `
      <circle cx="29.5" cy="27" r="4.2" fill="rgba(255,248,220,0.22)" stroke="#e0b341" stroke-width="1.5"/>
      <line x1="19" y1="31.5" x2="29" y2="31.5" stroke="#362825" stroke-width="1.6" stroke-linecap="round"/>
      <polygon points="22,36.5 26,36.5 24,40" fill="#362825"/>
    `;
  } else if (customer.style === 'budi') {
    headgear = `<path d="M12 24 C12 11 36 11 36 24 C32 16 17 16 12 24 Z" fill="${customer.hair}"/><path d="M21 11 Q31 9 35 19" fill="${customer.hair}"/>`;
    accessory = `
      <rect x="14.5" y="24" width="7.5" height="5.5" rx="1" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <rect x="26" y="24" width="7.5" height="5.5" rx="1" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <line x1="22" y1="26.5" x2="26" y2="26.5" stroke="#222" stroke-width="1.3"/>
      <polygon points="20,39 28,39 24,48" fill="#ffffff"/>
      <polygon points="24,39 22,48 26,48" fill="${customer.accent}"/>
    `;
  } else if (customer.style === 'sinta') {
    headgear = `<path d="M11 27 C11 11 37 11 37 27 Z" fill="${customer.hair}"/><ellipse cx="23" cy="14" rx="14" ry="6" fill="${customer.accent}" transform="rotate(-12 23 14)"/><circle cx="33" cy="12" r="2.6" fill="#e86868"/>`;
    accessory = `<circle cx="11.5" cy="30" r="1.7" fill="#fffaf5"/><circle cx="36.5" cy="30" r="1.7" fill="#fffaf5"/>`;
  } else if (customer.style === 'raka') {
    headgear = `<path d="M12 23 C12 10 36 10 36 23 Z" fill="${customer.accent}"/><rect x="16" y="19" width="21" height="4" rx="2" fill="${customer.shirt}"/>`;
    accessory = `<line x1="20.5" y1="39" x2="20.5" y2="46" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><line x1="27.5" y1="39" x2="27.5" y2="46" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (customer.style === 'ratna') {
    headgear = `<circle cx="24" cy="9.5" r="6" fill="${customer.hair}" stroke="#cbd5e1" stroke-width="0.8"/><line x1="15" y1="13" x2="34" y2="6" stroke="${customer.accent}" stroke-width="1.8"/><circle cx="34" cy="6" r="2" fill="#fffaf5"/><path d="M11 25 C11 11 37 11 37 25 C33 17 15 17 11 25 Z" fill="${customer.hair}"/>`;
    accessory = `
      <circle cx="18.5" cy="28.5" r="3.6" fill="rgba(220,245,255,0.3)" stroke="${customer.accent}" stroke-width="1.3"/>
      <circle cx="29.5" cy="28.5" r="3.6" fill="rgba(220,245,255,0.3)" stroke="${customer.accent}" stroke-width="1.3"/>
      <path d="M16 40 Q24 44 32 40" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    `;
  } else {
    // kid
    headgear = `<path d="M12 24 C12 10 36 10 36 24 Z" fill="${customer.accent}"/><rect x="8" y="20" width="10" height="4" rx="2" fill="#f2c94c"/>`;
    accessory = `
      <rect x="17" y="40" width="3" height="8" fill="#3b6ea5"/><rect x="28" y="40" width="3" height="8" fill="#3b6ea5"/>
      <circle cx="18.5" cy="43" r="1.2" fill="#f2c94c"/><circle cx="29.5" cy="43" r="1.2" fill="#f2c94c"/>
    `;
  }

  let face = '';
  if (mood === 'happy') {
    face = `
      <circle cx="19" cy="27" r="2.2" fill="#1f2937"/>
      <circle cx="29" cy="27" r="2.2" fill="#1f2937"/>
      <circle cx="19.8" cy="26.2" r="0.8" fill="#fff"/>
      <circle cx="29.8" cy="26.2" r="0.8" fill="#fff"/>
      <ellipse cx="15" cy="31" rx="2.5" ry="1.4" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="33" cy="31" rx="2.5" ry="1.4" fill="#fb7185" opacity="0.55"/>
      <path d="M19 32.5 Q24 37.5 29 32.5" stroke="#1f2937" stroke-width="2" fill="none" stroke-linecap="round"/>
    `;
  } else if (mood === 'impatient') {
    face = `
      <line x1="16" y1="23.5" x2="21.5" y2="24.5" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="32" y1="23.5" x2="26.5" y2="24.5" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="19" cy="27.5" r="2" fill="#1f2937"/>
      <circle cx="29" cy="27.5" r="2" fill="#1f2937"/>
      <circle cx="24" cy="33.5" r="2.5" fill="#7a2e2e"/>
      <path d="M36 19 C38 22 39 24.5 36 26 C33 24.5 34 22 36 19 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="0.6"/>
    `;
  } else {
    face = `
      <circle cx="24" cy="26" r="12.5" fill="#fca5a5" opacity="0.3"/>
      <line x1="15.5" y1="22.5" x2="22" y2="25.5" stroke="#7f1d1d" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="32.5" y1="22.5" x2="26" y2="25.5" stroke="#7f1d1d" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="19" cy="28" r="2.2" fill="#1f2937"/>
      <circle cx="29" cy="28" r="2.2" fill="#1f2937"/>
      <path d="M19 35.5 Q24 31 29 35.5" stroke="#7f1d1d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    `;
  }

  return `
    <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
      <path d="M11 48 C11 37 37 37 37 48 Z" fill="${customer.shirt}"/>
      <circle cx="24" cy="26" r="12.5" fill="${customer.skin}" stroke="#3b2316" stroke-width="1.2"/>
      ${headgear}
      ${face}
      ${accessory}
    </svg>
  `;
}
