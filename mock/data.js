// ダミーデータ。キャンペーン内容はすべて架空。theme=一覧のサムネ絵の種類（モック用）。日付は「今日」からの日数（s=開始, e=終了, dl=エントリー締め切り）。
window.MOCK = {
  wallets: {
    card: ['楽天カード', 'PayPayカード', 'イオンカード', '三井住友カード（NL）', 'dカード', 'JCBカード W', 'au PAYカード'],
    qr: ['PayPay', '楽天ペイ', 'd払い', 'au PAY', 'メルペイ', 'Suica', 'WAON'],
    point: ['楽天ポイント', 'Vポイント', 'dポイント', 'Pontaポイント', 'WAON POINT']
  },
  areas: {
    '東京都': ['世田谷区', '杉並区', '練馬区'],
    '神奈川県': ['横浜市', '川崎市', '相模原市'],
    '埼玉県': ['さいたま市', '川口市'],
    '大阪府': ['大阪市', '堺市']
  },
  campaigns: [
    { id: 'c01', theme: 'cal', provider: '楽天カード', title: '5と0のつく日 ポイント最大5倍', rate: '最大5倍', cap: 1000, s: -5, e: 25, dl: 25, entry: true, cond: '毎月5と0のつく日に楽天市場で利用。月ごとにエントリーが必要。', pay: ['楽天カード'], city: null, repeat: '毎月5と0のつく日' },
    { id: 'c02', theme: 'drug', provider: 'PayPay', title: '対象のドラッグストアで最大10%戻ってくる', rate: '最大10%', cap: 1000, s: -3, e: 11, dl: null, entry: false, cond: '対象店舗でPayPay残高払い。期間中の付与上限1,000円相当。', pay: ['PayPay'], city: null },
    { id: 'c03', theme: 'super', provider: 'd払い', title: '対象のスーパーで最大15%還元', rate: '最大15%', cap: 2000, s: -4, e: 12, dl: 1, entry: true, cond: '事前エントリーのうえ、対象スーパーでd払い。', pay: ['d払い', 'dカード', 'dポイント'], city: null },
    { id: 'c04', theme: 'transit', provider: '楽天ペイ', title: '初めてのSuicaチャージで300ポイント', rate: '300pt', cap: 300, s: -10, e: 0, dl: 0, entry: true, cond: '楽天ペイアプリからのSuicaチャージが初めての人が対象。', pay: ['楽天ペイ', 'Suica'], city: null },
    { id: 'c05', theme: 'conv', provider: 'au PAY', title: 'コンビニで最大5%還元', rate: '最大5%', cap: 500, s: 7, e: 30, dl: null, entry: false, cond: '対象コンビニでau PAYコード支払い。', pay: ['au PAY', 'au PAYカード'], city: null },
    { id: 'c06', theme: 'touch', provider: '三井住友カード（NL）', title: 'スマホのタッチ決済で最大7%', rate: '最大7%', cap: 3000, s: 25, e: 55, dl: 40, entry: true, cond: 'スマホのタッチ決済で支払い。開始前からエントリーできる。', pay: ['三井住友カード（NL）', 'Vポイント'], city: null },
    { id: 'c07', theme: 'bag', provider: 'イオンカード', title: 'お客さま感謝デー 5%OFF', rate: '5%OFF', cap: null, s: -1, e: 60, dl: null, entry: false, cond: '毎月20日・30日、イオンでイオンカード払い。', pay: ['イオンカード', 'WAON', 'WAON POINT'], city: null, repeat: '毎月20日・30日' },
    { id: 'c08', theme: 'touch', provider: 'メルペイ', title: '定率払いで最大3%還元', rate: '最大3%', cap: 600, s: -20, e: -1, dl: -1, entry: true, cond: 'エントリーのうえ、メルペイの定率払いを利用。', pay: ['メルペイ'], city: null },
    { id: 'c09', theme: 'online', provider: 'JCBカード W', title: 'Amazonでポイント最大10倍', rate: '最大10倍', cap: 5000, s: -6, e: 20, dl: 6, entry: true, cond: 'エントリーのうえ、AmazonでJCBカード Wを利用。', pay: ['JCBカード W'], city: null },
    { id: 'c10', theme: 'drug', provider: 'dカード', title: 'ドラッグストアでdポイント4倍', rate: '4倍', cap: 1500, s: -2, e: 28, dl: 14, entry: true, cond: 'エントリーのうえ、対象ドラッグストアでdカード払い。', pay: ['dカード', 'dポイント'], city: null },
    { id: 'c11', theme: 'bag', provider: 'Vポイント', title: '対象店舗でポイント2倍', rate: '2倍', cap: null, s: -8, e: 22, dl: null, entry: false, cond: 'Vポイントを提示して支払い。', pay: ['Vポイント', '三井住友カード（NL）'], city: null },
    { id: 'c12', theme: 'utility', provider: 'PayPayカード', title: '公共料金の支払いで100円相当', rate: '100円', cap: 100, s: -3, e: 27, dl: 20, entry: true, cond: 'エントリーのうえ、電気・ガス料金をPayPayカードで支払い。', pay: ['PayPayカード'], city: null },
    { id: 'c13', theme: 'town', provider: '横浜市 × au PAY', title: '横浜市のお店で最大20%還元', rate: '最大20%', cap: 3000, s: -2, e: 25, dl: 4, entry: true, cond: '市内の対象店舗でau PAY。事前エントリーが必要。', pay: ['au PAY'], city: '横浜市' },
    { id: 'c14', theme: 'town', provider: '川崎市', title: '川崎市キャッシュレス還元 最大15%', rate: '最大15%', cap: 2000, s: 3, e: 33, dl: null, entry: false, cond: '市内の対象店舗でd払いまたはPayPay。', pay: ['d払い', 'PayPay'], city: '川崎市' },
    { id: 'c15', theme: 'town', provider: 'さいたま市', title: 'さいたま市のお店で最大20%戻ってくる', rate: '最大20%', cap: 4000, s: -6, e: 18, dl: null, entry: false, cond: '市内の対象店舗でPayPay・楽天ペイ・au PAY・d払い。', pay: ['PayPay', '楽天ペイ', 'au PAY', 'd払い'], city: 'さいたま市' },
    { id: 'c16', theme: 'town', provider: '世田谷区', title: '世田谷区の商店街で最大20%還元', rate: '最大20%', cap: 3000, s: -10, e: 9, dl: null, entry: false, cond: '区内の対象店舗でPayPayまたはau PAY。', pay: ['PayPay', 'au PAY'], city: '世田谷区' },
    { id: 'c17', theme: 'town', provider: '練馬区 × 楽天ペイ', title: '練馬区で楽天ペイ最大10%', rate: '最大10%', cap: 2000, s: 10, e: 40, dl: 30, entry: true, cond: '区内の対象店舗で楽天ペイ。開始前からエントリーできる。', pay: ['楽天ペイ'], city: '練馬区' },
    { id: 'c18', theme: 'bag', provider: 'Pontaポイント', title: '対象店舗でポイント3倍', rate: '3倍', cap: null, s: -4, e: 16, dl: null, entry: false, cond: 'Pontaカードを提示して支払い。', pay: ['Pontaポイント'], city: null }
  ]
};
// 公式URL（ダミー）。本番では必須項目。
window.MOCK.campaigns.forEach(function (c) { c.url = 'https://example.com/campaign/' + c.id; });
