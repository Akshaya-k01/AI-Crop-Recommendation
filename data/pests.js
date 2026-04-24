// ── Pest & Disease Database ──
const PEST_DB = {
  Rice: [
    {name:'Brown Planthopper',symptoms:['Yellow-brown patches called hopper burn','Circular yellowing from center outward','Drying up of entire hill'],cause:'Nilaparvata lugens — sap-sucking insect',spread:'Migrates from other fields in rainy season'},
    {name:'Blast Disease',symptoms:['Diamond-shaped gray spots on leaves','Dark brown border around lesions','White panicle neck (neck blast)'],cause:'Magnaporthe oryzae fungus',spread:'Airborne spores in cool humid nights (20-25°C)'},
    {name:'Sheath Blight',symptoms:['Oval lesions on leaf sheath near waterline','Gray-white center with dark margin','Lesions merge causing lodging'],cause:'Rhizoctonia solani fungus',spread:'Soil-borne; spread via irrigation water and contact'},
  ],
  Wheat: [
    {name:'Yellow Rust',symptoms:['Yellow-orange pustules in stripes along leaf veins','Leaves turn yellow then brown','Premature ripening'],cause:'Puccinia striiformis fungus',spread:'Spreads rapidly in cool, humid weather (15-28°C). Wind-borne spores.'},
    {name:'Aphids',symptoms:['Colonies of green/black insects on spikes','Sticky honeydew on leaves','Sooty mold development'],cause:'Sitobion avenae',spread:'Winged adults migrate. Dense plant canopy favors buildup.'},
  ],
  Maize: [
    {name:'Fall Armyworm',symptoms:['Ragged feeding on young leaves','Window pane damage on whorl','Frass (excreta) inside whorl leaf'],cause:'Spodoptera frugiperda larva',spread:'Highly mobile moth. Long-distance migration. Very rapid damage.'},
    {name:'Turcicum Leaf Blight',symptoms:['Long elliptical grayish lesions','Lesions start on lower leaves, move upward','Tan center with dark border'],cause:'Exserohilum turcicum fungus',spread:'Airborne spores. Spreads rapidly in warm humid conditions.'},
  ],
  Tomato: [
    {name:'Late Blight',symptoms:['Water-soaked dark lesions on leaves','White fungal growth on underside in humid conditions','Rapidly spreading brown lesions','Rotting of tubers in field'],cause:'Phytophthora infestans oomycete',spread:'Spreads explosively in cool humid weather (10-25°C). Wind and rain splash.'},
    {name:'Leaf Curl Virus',symptoms:['Upward or downward curling of leaves','Yellow-green mottling','Stunted plant with thick leathery leaves'],cause:'Tomato Leaf Curl Virus — spread by whiteflies',spread:'Bemisia tabaci whitefly is the vector. Rapid spread in warm dry conditions.'},
  ],
  Cotton: [
    {name:'Bollworm',symptoms:['Entry holes in squares and bolls','Frass at entry point','Premature shedding of squares and young bolls'],cause:'Helicoverpa armigera larva',spread:'Highly mobile. Migrates between crops. Peak in Kharif season.'},
    {name:'Sucking Pests',symptoms:['Crinkling and yellowing of leaves','Sticky surface from honeydew','Sooty mold on honeydew deposits'],cause:'Aphids, jassids, thrips — complex',spread:'Most active in dry weather. Chemical use disrupts natural enemies.'},
  ],
};

const PESTICIDE_DB = {
  'Brown Planthopper': {chemical:'Imidacloprid 17.8 SL @ 100 ml/acre',bio:'Neem oil 5% spray + Trichoderma viride soil drench',dose:'Imidacloprid: 0.3 ml/litre water',interval:'10 days',safety:'PHI 14 days. Avoid spraying in flowering to protect pollinators.'},
  'Blast Disease':     {chemical:'Tricyclazole 75 WP @ 200g/acre',bio:'Pseudomonas fluorescens @ 2.5 kg/acre seed treatment',dose:'Tricyclazole: 0.6g/litre water',interval:'10-12 days',safety:'PHI 21 days. Wear gloves during mixing.'},
  'Sheath Blight':     {chemical:'Hexaconazole 5 SC @ 400 ml/acre',bio:'Trichoderma viride @ 2.5 kg/acre in farmyard manure',dose:'Hexaconazole: 1 ml/litre water',interval:'14 days',safety:'PHI 14 days. Avoid contact with eyes.'},
  'Yellow Rust':       {chemical:'Propiconazole 25 EC @ 200 ml/acre',bio:'Spray neem-based formulation preventively',dose:'Propiconazole: 0.5 ml/litre water',interval:'14 days',safety:'PHI 21 days. Do not apply near water bodies.'},
  'Aphids':            {chemical:'Dimethoate 30 EC @ 300 ml/acre',bio:'Spray neem oil 5% + release Chrysoperla carnea',dose:'Dimethoate: 2 ml/litre water',interval:'10 days',safety:'PHI 7 days. Toxic to bees — spray at evening.'},
  'Fall Armyworm':     {chemical:'Chlorantraniliprole 18.5 SC @ 60 ml/acre',bio:'Apply Beauveria bassiana 1.15 WP @ 500g/acre',dose:'Chlorantraniliprole: 0.4 ml/litre water, apply in whorl',interval:'10 days',safety:'PHI 14 days. Early morning application preferred.'},
  'Turcicum Leaf Blight': {chemical:'Mancozeb 75 WP @ 400g/acre',bio:'Trichoderma-based seed treatment',dose:'Mancozeb: 2.5g/litre water',interval:'10-14 days',safety:'PHI 7 days. Avoid inhaling spray mist.'},
  'Late Blight':       {chemical:'Metalaxyl + Mancozeb @ 400g/acre',bio:'Copper oxychloride 50 WP @ 500g/acre as preventive',dose:'2.5g/litre water',interval:'7 days during outbreak',safety:'PHI 7 days. Rotate fungicide groups to avoid resistance.'},
  'Leaf Curl Virus':   {chemical:'Thiamethoxam 25 WG @ 80g/acre for whitefly vector',bio:'Yellow sticky traps @ 8/acre + neem oil spray',dose:'0.2g/litre water',interval:'10 days',safety:'PHI 3 days. Remove infected plants immediately.'},
  'Bollworm':          {chemical:'Spinosad 45 SC @ 75 ml/acre',bio:'Release Trichogramma cards @ 50,000/acre/week',dose:'0.3 ml/litre water',interval:'10 days',safety:'PHI 14 days. Alternate with different MOA compounds.'},
  'Sucking Pests':     {chemical:'Spiromesifen 22.9 SC @ 200 ml/acre',bio:'Neem oil 5% + insecticidal soap spray',dose:'1 ml/litre water',interval:'10-14 days',safety:'PHI 7 days. Avoid synthetic pyrethroids which aggravate mites.'},
};

module.exports = { PEST_DB, PESTICIDE_DB };
