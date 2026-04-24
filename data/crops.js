// ── Crop Database ──
const CROPS = [
  {name:'Rice',      emoji:'🌾',phMin:5.5,phMax:7,tempMin:20,tempMax:38,rainMin:600,rainMax:2500,humMin:60,humMax:95,soils:['Alluvial','Clay','Red Loamy'],yieldRange:[15,30],seasons:['Kharif'],desc:'Staple crop, ideal for waterlogged conditions'},
  {name:'Wheat',     emoji:'🌾',phMin:5.5,phMax:7.5,tempMin:10,tempMax:25,rainMin:300,rainMax:750,humMin:35,humMax:65,soils:['Alluvial','Black Cotton','Sandy Loam'],yieldRange:[20,35],seasons:['Rabi'],desc:'Winter grain, cool temperature needed'},
  {name:'Maize',     emoji:'🌽',phMin:5.8,phMax:7.2,tempMin:15,tempMax:35,rainMin:400,rainMax:900,humMin:40,humMax:75,soils:['Red Loamy','Alluvial','Sandy Loam','Laterite'],yieldRange:[18,28],seasons:['Kharif','Zaid'],desc:'Versatile cereal crop'},
  {name:'Cotton',    emoji:'🌿',phMin:5.8,phMax:8.0,tempMin:20,tempMax:40,rainMin:500,rainMax:1200,humMin:40,humMax:70,soils:['Black Cotton','Red Loamy','Alluvial'],yieldRange:[6,12],seasons:['Kharif'],desc:'Cash crop for Black cotton soil'},
  {name:'Sugarcane', emoji:'🌿',phMin:6.0,phMax:7.5,tempMin:20,tempMax:38,rainMin:750,rainMax:2000,humMin:50,humMax:85,soils:['Alluvial','Black Cotton','Red Loamy'],yieldRange:[250,400],seasons:['Kharif','Rabi'],desc:'High-value perennial crop'},
  {name:'Tomato',    emoji:'🍅',phMin:5.5,phMax:7.0,tempMin:15,tempMax:32,rainMin:400,rainMax:1000,humMin:45,humMax:75,soils:['Red Loamy','Alluvial','Sandy Loam'],yieldRange:[80,150],seasons:['Rabi','Zaid'],desc:'Profitable vegetable crop'},
  {name:'Groundnut', emoji:'🥜',phMin:5.5,phMax:7.0,tempMin:20,tempMax:35,rainMin:500,rainMax:1000,humMin:45,humMax:70,soils:['Red Loamy','Sandy Loam','Laterite'],yieldRange:[10,18],seasons:['Kharif','Rabi'],desc:'Oilseed with good market price'},
  {name:'Soybean',   emoji:'🫘',phMin:6.0,phMax:7.0,tempMin:18,tempMax:35,rainMin:450,rainMax:900,humMin:50,humMax:80,soils:['Black Cotton','Alluvial','Red Loamy'],yieldRange:[10,18],seasons:['Kharif'],desc:'Protein-rich legume'},
  {name:'Sunflower', emoji:'🌻',phMin:6.0,phMax:7.5,tempMin:18,tempMax:35,rainMin:400,rainMax:900,humMin:35,humMax:70,soils:['Alluvial','Black Cotton','Sandy Loam'],yieldRange:[8,14],seasons:['Rabi','Zaid'],desc:'Drought-tolerant oilseed'},
  {name:'Lentils',   emoji:'🫘',phMin:6.0,phMax:8.0,tempMin:10,tempMax:28,rainMin:250,rainMax:700,humMin:30,humMax:65,soils:['Alluvial','Sandy Loam','Black Cotton'],yieldRange:[5,10],seasons:['Rabi'],desc:'Nitrogen-fixing legume'},
  {name:'Chickpea',  emoji:'🫘',phMin:5.5,phMax:8.0,tempMin:8,tempMax:30,rainMin:300,rainMax:700,humMin:30,humMax:60,soils:['Black Cotton','Sandy Loam','Alluvial'],yieldRange:[6,12],seasons:['Rabi'],desc:'Winter legume, drought tolerant'},
  {name:'Turmeric',  emoji:'🌿',phMin:5.5,phMax:7.0,tempMin:20,tempMax:35,rainMin:1000,rainMax:2500,humMin:60,humMax:90,soils:['Red Loamy','Alluvial','Laterite'],yieldRange:[20,30],seasons:['Kharif'],desc:'Spice crop with premium market'},
  {name:'Onion',     emoji:'🧅',phMin:6.0,phMax:7.5,tempMin:10,tempMax:30,rainMin:300,rainMax:700,humMin:40,humMax:70,soils:['Alluvial','Sandy Loam','Red Loamy'],yieldRange:[80,130],seasons:['Rabi','Kharif'],desc:'High-demand vegetable'},
  {name:'Chilli',    emoji:'🌶️',phMin:5.5,phMax:7.0,tempMin:15,tempMax:35,rainMin:600,rainMax:1200,humMin:55,humMax:80,soils:['Red Loamy','Alluvial','Black Cotton'],yieldRange:[10,20],seasons:['Kharif','Rabi'],desc:'High-value spice crop'},
  {name:'Jowar',     emoji:'🌾',phMin:5.5,phMax:8.5,tempMin:20,tempMax:40,rainMin:300,rainMax:1000,humMin:30,humMax:70,soils:['Black Cotton','Red Loamy','Sandy Loam'],yieldRange:[10,18],seasons:['Kharif','Rabi'],desc:'Drought-resistant millet'},
  {name:'Bajra',     emoji:'🌾',phMin:5.5,phMax:8.0,tempMin:25,tempMax:42,rainMin:250,rainMax:800,humMin:25,humMax:60,soils:['Sandy Loam','Red Loamy','Laterite'],yieldRange:[8,15],seasons:['Kharif'],desc:'Hot and dry climate millet'},
  {name:'Mustard',   emoji:'🌾',phMin:5.5,phMax:7.5,tempMin:5,tempMax:25,rainMin:250,rainMax:600,humMin:30,humMax:60,soils:['Alluvial','Sandy Loam','Red Loamy'],yieldRange:[7,12],seasons:['Rabi'],desc:'Cold season oilseed crop'},
];

const BASE_YIELD = {Rice:20,Wheat:22,Maize:22,Cotton:8,Sugarcane:300,Tomato:100,Groundnut:13,Soybean:12};

const OPTIMAL = {
  Rice:      {N:80,  P:40, K:40, temp:28, rain:900},
  Wheat:     {N:100, P:50, K:40, temp:18, rain:500},
  Maize:     {N:90,  P:45, K:45, temp:27, rain:650},
  Cotton:    {N:60,  P:30, K:30, temp:30, rain:700},
  Sugarcane: {N:100, P:60, K:80, temp:30, rain:1200},
  Tomato:    {N:70,  P:50, K:80, temp:25, rain:600},
  Groundnut: {N:20,  P:50, K:50, temp:28, rain:700},
  Soybean:   {N:30,  P:50, K:40, temp:27, rain:650},
};

const PROFIT_TIPS = {
  Rice:      {msp:2183, cost:35000, sale:2300, unit:'quintal'},
  Wheat:     {msp:2275, cost:28000, sale:2400, unit:'quintal'},
  Maize:     {msp:2090, cost:22000, sale:2200, unit:'quintal'},
  Cotton:    {msp:6620, cost:45000, sale:7000, unit:'quintal'},
  Sugarcane: {msp:315,  cost:40000, sale:340,  unit:'quintal'},
  Tomato:    {msp:0,    cost:55000, sale:3500, unit:'quintal'},
  Groundnut: {msp:6377, cost:42000, sale:6800, unit:'quintal'},
  Soybean:   {msp:4600, cost:32000, sale:4900, unit:'quintal'},
  Sunflower: {msp:6760, cost:35000, sale:7100, unit:'quintal'},
  Onion:     {msp:0,    cost:45000, sale:2200, unit:'quintal'},
};

const ROTATION_DB = {
  Rice:      ['Wheat','Lentils','Mustard','Chickpea'],
  Wheat:     ['Rice','Maize','Soybean','Sunflower'],
  Maize:     ['Wheat','Chickpea','Mustard','Lentils'],
  Cotton:    ['Wheat','Chickpea','Sunflower','Maize'],
  Sugarcane: ['Wheat','Lentils','Mustard'],
  Tomato:    ['Onion','Maize','Chickpea','Mustard'],
  Groundnut: ['Wheat','Maize','Soybean','Jowar'],
  Soybean:   ['Wheat','Maize','Cotton','Jowar'],
  default:   ['Legumes','Cereals','Oilseeds'],
};

module.exports = { CROPS, BASE_YIELD, OPTIMAL, PROFIT_TIPS, ROTATION_DB };
