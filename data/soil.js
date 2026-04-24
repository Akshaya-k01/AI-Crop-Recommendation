// ── Fertilizer & Soil Data ──
const FERT_DB = {
  Rice: {
    basal: {urea:55, dap:65, mop:35, notes:'Apply 1/3 N + full P + full K at transplanting'},
    tillering: {urea:55, dap:0, mop:0, notes:'Apply 1/3 N at active tillering (21-25 DAT)'},
    panicle: {urea:55, dap:0, mop:0, notes:'Apply remaining 1/3 N at panicle initiation'},
  },
  Wheat: {
    basal: {urea:55, dap:100, mop:35, notes:'Apply 1/2 N + full P + full K at sowing'},
    tillering: {urea:55, dap:0, mop:0, notes:'Apply 1/4 N at tillering (21 DAS)'},
    jointing: {urea:55, dap:0, mop:0, notes:'Apply remaining 1/4 N at jointing'},
  },
  Maize: {
    basal: {urea:65, dap:75, mop:40, notes:'Apply 1/3 N + full P + full K at sowing'},
    knee_high: {urea:65, dap:0, mop:0, notes:'Apply 1/3 N at knee-high (V6 stage)'},
    tasseling: {urea:65, dap:0, mop:0, notes:'Apply final 1/3 N before tasseling'},
  },
  Cotton: {
    basal: {urea:45, dap:50, mop:30, notes:'Apply full P + K and 1/3 N at planting'},
    square: {urea:45, dap:0, mop:0, notes:'Apply 1/3 N at square formation (45-50 DAS)'},
    boll: {urea:45, dap:0, mop:0, notes:'Apply final 1/3 N at boll formation (75-80 DAS)'},
  },
  Sugarcane: {
    basal: {urea:90, dap:80, mop:80, notes:'Apply 1/3 N + full P + 1/2 K at planting'},
    tillering: {urea:90, dap:0, mop:40, notes:'Apply 1/3 N + remaining K at tillering'},
    grand_growth: {urea:90, dap:0, mop:0, notes:'Apply final 1/3 N at grand growth phase'},
    flower: {urea:80, dap:40, mop:30, notes:'Third dose at 120 days for rapid cane elongation'},
  },
  Tomato: {
    basal: {urea:40, dap:75, mop:60, notes:'Full P + K + 1/3 N at transplanting'},
    vegetative: {urea:40, dap:0, mop:0, notes:'1/3 N at 21 days after transplanting'},
    flowering: {urea:40, dap:0, mop:0, notes:'Final 1/3 N at first flowering'},
  },
  Groundnut: {
    basal: {urea:20, dap:80, mop:40, notes:'Full fertilizer at sowing — minimal N (fixes own)'},
    flowering: {urea:0, dap:20, mop:20, notes:'Light top dressing at pegging stage'},
  },
  Soybean: {
    basal: {urea:25, dap:65, mop:40, notes:'Full P + K + minimal starter N at sowing'},
    flowering: {urea:0, dap:25, mop:0, notes:'Light P application at flowering for pod fill'},
  },
};

const SOIL_PARAMS = {
  'Alluvial':      {organic:2.1, capacity:'High', drainage:'Good',   suitability:'Most crops'},
  'Black Cotton':  {organic:1.8, capacity:'High', drainage:'Poor',   suitability:'Cotton, Soybean, Wheat'},
  'Red Loamy':     {organic:1.2, capacity:'Medium', drainage:'Good', suitability:'Rice, Groundnut, Maize'},
  'Sandy Loam':    {organic:0.8, capacity:'Low',  drainage:'Excellent', suitability:'Groundnut, Bajra, Mustard'},
  'Clay':          {organic:2.5, capacity:'Very High', drainage:'Poor', suitability:'Rice, Sugarcane'},
  'Laterite':      {organic:0.9, capacity:'Low',  drainage:'Good',   suitability:'Cashew, Turmeric, Groundnut'},
};

const COND_EXTRA = {
  'Alluvial':     {tips:['High nutrient retention','Ideal for most crops','Good water-holding capacity'], ph_adj:'None needed for most crops'},
  'Black Cotton': {tips:['Swells when wet, cracks when dry','Poor drainage requires raised beds','Rich in calcium'], ph_adj:'May need gypsum if alkaline'},
  'Red Loamy':    {tips:['Low natural fertility','Good drainage','Responds well to organic matter'], ph_adj:'Lime if pH < 5.5'},
  'Sandy Loam':   {tips:['Drains fast — split irrigation','Low nutrient retention','Light and airy'], ph_adj:'Lime if pH < 6.0'},
  'Clay':         {tips:['Waterlogging risk','Very high nutrient retention','Slow warming'], ph_adj:'Gypsum for structure improvement'},
  'Laterite':     {tips:['Acidic and iron-rich','Low phosphorus availability','Needs organic amendments'], ph_adj:'Heavy liming recommended'},
};

module.exports = { FERT_DB, SOIL_PARAMS, COND_EXTRA };
