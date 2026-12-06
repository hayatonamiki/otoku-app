// 一覧・詳細のサムネ絵（モック用）。実在のロゴやブランド色は使わず、「どこで使うお得か」を絵で見せる。
// viewBox 0 0 160 120。bg は地の色。
(function () {
  const g = '<ellipse cx="80" cy="102" rx="48" ry="6" fill="#000" opacity=".07"/>';
  window.THUMB = {
    drug: { bg: '#dcedf6', svg: g +
      '<rect x="50" y="30" width="36" height="14" rx="4" fill="#7fb4d6"/><rect x="44" y="40" width="48" height="60" rx="10" fill="#fff"/>' +
      '<rect x="52" y="56" width="32" height="28" rx="5" fill="#e8f2f9"/><path d="M68 62v16M60 70h16" stroke="#5a9fcb" stroke-width="5" stroke-linecap="round"/>' +
      '<g transform="rotate(-30 116 82)"><rect x="98" y="75" width="36" height="15" rx="7.5" fill="#fff"/><path d="M116 75h10.5a7.5 7.5 0 0 1 0 15H116z" fill="#f2a0a0"/></g>' },
    super: { bg: '#e3f1d8', svg: g +
      '<path d="M58 54c0-18 44-18 44 0" fill="none" stroke="#c99459" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="70" cy="56" r="11" fill="#e8685a"/><path d="M70 45c2-4 6-5 9-4" stroke="#5c9a4a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M86 60l18-26" stroke="#f08a3c" stroke-width="9" stroke-linecap="round"/><path d="M104 34l6-8M104 34l9-2" stroke="#5c9a4a" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="92" cy="58" r="9" fill="#8cc46a"/>' +
      '<path d="M42 62h76l-9 36H51z" fill="#e5b678"/><path d="M48 74h64M52 86h56" stroke="#d29f5f" stroke-width="2.5"/>' },
    conv: { bg: '#fdeed6', svg: g +
      '<path d="M52 48c4-8 12-8 16 0l16 34c3 8-2 16-10 16H46c-8 0-13-8-10-16z" fill="#fff"/><rect x="48" y="76" width="24" height="22" rx="3" fill="#2f3b35"/>' +
      '<rect x="94" y="46" width="30" height="8" rx="3" fill="#8a5a3c"/><path d="M96 54h26l-4 44h-18z" fill="#fff"/><path d="M97 66h24l-1.5 16h-21z" fill="#c98b5b"/>' },
    online: { bg: '#f3e5d6', svg: g +
      '<path d="M40 52l40-14 40 14-40 14z" fill="#ecc495"/><path d="M40 52v38l40 12V66z" fill="#d9a56e"/><path d="M120 52v38l-40 12V66z" fill="#c8925a"/>' +
      '<path d="M60 45l40 14v14" stroke="#f6dfbf" stroke-width="7" fill="none"/>' },
    utility: { bg: '#fff3c4', svg: g +
      '<circle cx="80" cy="54" r="24" fill="#ffd95e"/><circle cx="73" cy="47" r="7" fill="#fff" opacity=".55"/>' +
      '<rect x="70" y="76" width="20" height="8" rx="2" fill="#b9bcc6"/><rect x="70" y="86" width="20" height="8" rx="2" fill="#9ea2ae"/><rect x="74" y="95" width="12" height="5" rx="2.5" fill="#7d818c"/>' +
      '<path d="M80 18v8M48 30l6 6M112 30l-6 6M40 56h8M112 56h8" stroke="#f0b93a" stroke-width="4" stroke-linecap="round"/>' },
    transit: { bg: '#dce6ff', svg: g +
      '<rect x="56" y="22" width="56" height="66" rx="16" fill="#6f8fe8"/><rect x="64" y="32" width="40" height="22" rx="6" fill="#dce6ff"/>' +
      '<circle cx="70" cy="72" r="4" fill="#fff"/><circle cx="98" cy="72" r="4" fill="#fff"/>' +
      '<g transform="rotate(-10 62 84)"><rect x="34" y="66" width="56" height="36" rx="7" fill="#fff"/><rect x="34" y="74" width="56" height="7" fill="#9fb6f5"/><rect x="42" y="88" width="12" height="9" rx="2" fill="#e5c770"/></g>' },
    town: { bg: '#fde2da', svg: g +
      '<rect x="44" y="50" width="72" height="50" fill="#fff"/><rect x="40" y="40" width="80" height="12" rx="3" fill="#fff"/>' +
      '<path d="M40 52h80v6a6.7 6.7 0 0 1-13.3 0 6.7 6.7 0 0 1-13.4 0 6.7 6.7 0 0 1-13.3 0 6.7 6.7 0 0 1-13.3 0 6.7 6.7 0 0 1-13.4 0 6.7 6.7 0 0 1-13.3 0z" fill="#ee7b66"/>' +
      '<path d="M53.3 52h13.4v6a6.7 6.7 0 0 1-13.4 0zM80 52h13.3v6a6.7 6.7 0 0 1-13.3 0zM106.7 52H120v6a6.7 6.7 0 0 1-13.3 0z" fill="#fff"/>' +
      '<rect x="52" y="70" width="24" height="18" rx="2" fill="#fbd5c9"/><rect x="86" y="68" width="20" height="32" rx="2" fill="#f2a08e"/>' +
      '<circle cx="128" cy="78" r="12" fill="#8cc46a"/><rect x="126" y="86" width="4" height="14" fill="#a97a50"/>' },
    cal: { bg: '#fde5ee', svg: g +
      '<rect x="48" y="28" width="64" height="70" rx="10" fill="#fff"/><path d="M48 38a10 10 0 0 1 10-10h44a10 10 0 0 1 10 10v8H48z" fill="#f08ba8"/>' +
      '<rect x="60" y="22" width="5" height="14" rx="2.5" fill="#a0566c"/><rect x="95" y="22" width="5" height="14" rx="2.5" fill="#a0566c"/>' +
      '<text x="80" y="88" text-anchor="middle" font-family="Zen Maru Gothic, sans-serif" font-weight="700" font-size="38" fill="#2b2d33">5</text>' },
    touch: { bg: '#d9f0ea', svg: g +
      '<rect x="58" y="24" width="40" height="74" rx="10" fill="#2b2f3a"/><rect x="62" y="32" width="32" height="56" rx="5" fill="#cfe3ff"/>' +
      '<path d="M106 44a20 20 0 0 1 0 28M114 36a32 32 0 0 1 0 44" stroke="#3a9c7f" stroke-width="4" fill="none" stroke-linecap="round"/>' },
    bag: { bg: '#fbe8d6', svg: g +
      '<path d="M64 46c0-16 32-16 32 0" fill="none" stroke="#b9663a" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M86 50l14-24" stroke="#e7c48e" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="46" r="9" fill="#8cc46a"/>' +
      '<path d="M50 50h60l-4 50H54z" fill="#f2a56b"/><path d="M50 50h60l-1 10H51z" fill="#e48f52"/>' }
  };
})();
