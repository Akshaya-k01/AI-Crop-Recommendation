// ── Market & Price Data ──
const MKT_DATA = [
  {crop:'Rice',      price:2180, msp:2183, change:+1.2, vol:'12,500 Q', market:'Kurnool APMC',   trend:'up'},
  {crop:'Wheat',     price:2310, msp:2275, change:-0.5, vol:'8,200 Q',  market:'Warangal APMC',  trend:'down'},
  {crop:'Maize',     price:1950, msp:2090, change:+0.8, vol:'6,100 Q',  market:'Nizamabad APMC', trend:'up'},
  {crop:'Cotton',    price:6850, msp:6620, change:+2.1, vol:'3,400 Q',  market:'Adilabad APMC',  trend:'up'},
  {crop:'Soybean',   price:4550, msp:4600, change:-1.1, vol:'4,800 Q',  market:'Sangareddy APMC',trend:'down'},
  {crop:'Groundnut', price:6700, msp:6377, change:+0.9, vol:'5,200 Q',  market:'Kurnool APMC',   trend:'up'},
  {crop:'Tomato',    price:3400, msp:0,    change:+5.2, vol:'9,800 Q',  market:'Gadwal APMC',    trend:'up'},
  {crop:'Onion',     price:2150, msp:0,    change:-2.3, vol:'7,300 Q',  market:'Hyderabad APMC', trend:'down'},
  {crop:'Chilli',    price:8500, msp:0,    change:+1.7, vol:'2,100 Q',  market:'Khammam APMC',   trend:'up'},
  {crop:'Turmeric',  price:7200, msp:0,    change:+3.4, vol:'1,800 Q',  market:'Nizamabad APMC', trend:'up'},
];

const PRICE_TRENDS = {
  Rice:0.02, Wheat:-0.01, Maize:-0.008, Cotton:0.015,
  Tomato:0.05, Onion:0.08, Groundnut:0.012,
};

const SEASONALITY = {
  Rice:      [1.0,0.98,0.95,0.92,0.94,0.97,1.05,1.08,1.05,1.02,1.0,1.02],
  Wheat:     [1.05,1.08,1.10,1.08,1.05,1.02,1.0,0.98,0.96,0.98,1.0,1.02],
  Tomato:    [0.85,0.80,0.85,0.90,1.10,1.30,1.35,1.25,1.10,0.95,0.88,0.85],
  Onion:     [1.20,1.30,1.10,0.80,0.75,0.90,1.05,1.10,1.15,1.05,0.95,1.10],
  Cotton:    [1.0,1.0,1.02,1.05,1.08,1.05,0.98,0.95,0.95,0.97,1.0,1.02],
  Groundnut: [1.0,1.0,1.02,1.05,1.08,1.10,1.08,1.05,0.98,0.95,0.97,1.0],
};

module.exports = { MKT_DATA, PRICE_TRENDS, SEASONALITY };
