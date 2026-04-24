// ── Chatbot Knowledge Base ──
const KB = [
  {keys:['sowing','planting','when to plant','best time'],
   ans:'Best sowing times:\n• Kharif crops (Rice, Maize, Cotton, Soybean): June-July with onset of monsoon\n• Rabi crops (Wheat, Mustard, Chickpea): October-November after monsoon\n• Zaid crops (Watermelon, Cucumber): February-March\n\nAlways check 10-day weather forecast before sowing. Soil temperature matters: Rice needs >20°C, Wheat prefers 15-20°C.'},
  {keys:['irrigation','water','drip','sprinkler'],
   ans:'Irrigation guidelines:\n• Drip irrigation saves 40-50% water vs flood irrigation\n• Critical stages needing irrigation: germination, flowering, grain filling\n• Rice: maintain 2-5cm standing water during vegetative stage\n• Wheat: 6 critical irrigations — CRI, tillering, jointing, heading, flowering, dough stage\n• Avoid irrigation 1-2 weeks before harvest for most crops'},
  {keys:['fertilizer','npk','urea','dap','nutrient'],
   ans:'Fertilizer best practices:\n• Always do soil test before applying fertilizer\n• Split application of nitrogen: Apply in 3 doses for better uptake\n• Basal dose: Apply P and K fully at sowing + 1/3 N\n• Top dressing: Remaining N split at tillering and flag leaf stage\n• Organic: FYM @ 10 t/acre improves soil structure and nutrient supply'},
  {keys:['pest','insect','disease','spray','fungicide','pesticide'],
   ans:'Integrated Pest Management (IPM):\n• Monitor fields weekly — act early at economic threshold level\n• First try: Cultural control (crop rotation, resistant varieties)\n• Second: Biological control (Trichogramma cards, Beauveria bassiana)\n• Last resort: Chemical sprays — use recommended doses only\n• Spray in early morning or evening to protect pollinators\n• Rotate chemical groups to prevent resistance'},
  {keys:['soil','organic matter','compost','vermicompost'],
   ans:'Soil health improvement:\n• Target organic matter: > 1.5% for most soils\n• Vermicompost @ 2-4 tonnes/acre improves soil biology\n• Green manuring: Dhaincha, Sunhemp — incorporate at 45 days\n• Avoid burning crop residue — it destroys beneficial organisms\n• Soil testing: Do every 2-3 years from KVK or Agriculture Dept (free)'},
  {keys:['price','market','msp','apmc','sell'],
   ans:'Market & pricing tips:\n• MSP (Minimum Support Price) is government guarantee — register at your local APMC\n• Check eNAM (National Agriculture Market) for live prices: enam.gov.in\n• Ideal selling time: 1-2 months after harvest when supply pressure reduces\n• Form Farmer Producer Organizations (FPO) for collective bargaining power\n• Cold storage subsidies available — contact NABARD for schemes'},
  {keys:['weather','rain','drought','flood','climate'],
   ans:'Weather & climate adaptation:\n• Subscribe to Meghdoot app (IMD) for free 5-day agromet forecasts\n• Drought: Use drought-tolerant varieties (DRR Dhan 42, GW 322)\n• Flood: Submergence-tolerant rice (Swarna-Sub1) can survive 2 weeks\n• Use raised bed cultivation in flood-prone areas\n• Mulching reduces soil moisture loss by 40% in dry spells'},
  {keys:['loan','credit','kisan','finance','insurance','pm-kisan'],
   ans:'Key government schemes for farmers:\n• PM-KISAN: ₹6,000/year direct benefit transfer\n• PM Fasal Bima: Crop insurance at 2% premium (Kharif)\n• Soil Health Card: Free soil testing every 2 years\n• PM-KUSUM: Solar pump subsidy (60-90% subsidy)\n• KCC (Kisan Credit Card): Low-interest crop loan @ 7%\n• MSP: Minimum support price for 23 crops\n• eNAM: Online mandi for direct price discovery'},
];

/**
 * Find the best matching KB answer for a question.
 * @param {string} question
 * @returns {string}
 */
function chatAnswer(question) {
  const ql = question.toLowerCase();
  let match = null, maxScore = 0;
  KB.forEach(entry => {
    let score = entry.keys.filter(k => ql.includes(k)).length;
    if (score > maxScore) { maxScore = score; match = entry; }
  });
  if (match && maxScore > 0) return match.ans;

  const generic = [
    'For best results, I recommend visiting your nearest Krishi Vigyan Kendra (KVK) for personalized advice. You can also call the Kisan Call Centre: 1800-180-1551 (free, 24/7).',
    'Based on general best practices: follow integrated farming approaches combining soil health, proper spacing, timely irrigation, and balanced fertilization for optimal yields.',
    'I recommend consulting your State Agriculture Department advisory. Each state publishes seasonal crop advisories tailored to local conditions.',
    'Consider soil testing at your nearest agriculture office. Soil test results guide precise fertilizer application and save costs.',
  ];
  return generic[Math.floor(Math.random() * generic.length)];
}

module.exports = { KB, chatAnswer };
