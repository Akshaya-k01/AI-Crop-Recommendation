// ═══════════════════════════════════════════════════════
//  SMART FARMING ASSISTANT — FRONTEND (API-CONNECTED)
//  All AI/data logic now served from backend REST API
// ═══════════════════════════════════════════════════════

var cu = null, lang = 'en', chatLang = 'English';
var stats = {q:0,c:0,p:0,ch:0};
var isListening = false, recog = null, pChart = null;

// Backend API base URL — change port if needed
var API = 'http://localhost:3001/api';

// ── TRANSLATIONS ──
var T = {
  en:{appName:'Smart Farming Assistant',tagline:'AI-Powered Agriculture',login:'Login',register:'Register',
      email:'Email',password:'Password',name:'Full Name',location:'Location',farmSize:'Farm Size (acres)',
      soilType:'Soil Type',loginBtn:'Login to Dashboard',registerBtn:'Create Farmer Account',
      demoHint:'Enter email + password (min 6 chars)',
      dashboard:'Dashboard',overview:'Overview',cropMgmt:'Crop Management',soilPests:'Soil & Pests',
      market:'Market',assistants:'Assistants',aiAssistant:'AI Assistant',
      cropRec:'Crop Recommendation',yieldPred:'Yield Prediction',profitPred:'Profit Prediction',
      cropRotation:'Crop Rotation',soilHealth:'Soil Health',fertRec:'Fertilizer Rec.',
      pestDetect:'Pest Detection',pesticideRec:'Pesticide Rec.',marketPrices:'Market Prices',
      pricePred:'Price Prediction',chatbot:'AI Chatbot',voiceAssist:'Voice Assistant',profile:'My Profile',
      logout:'Logout',language:'Language',
      farmAcres:'Farm Acres',currentCrop:'Current Crop',estProfit:'Est. Profit',soilMoisture:'Soil Moisture',
      lastAnalysis:'Last analysis: Today',weeklyWeather:'Weekly Weather',locationSub:'Hyderabad, Telangana',
      marketTrend:'Market Trend',topCropsWeek:'Top crops this week',quickActions:'Quick Actions',
      fastAccess:'Fast access to AI tools',enterConditions:'Enter your farm conditions',
      soilPH:'Soil pH (0-14)',season:'Season',getRecommendations:'Get AI Recommendations',
      fillToSeeRec:'Fill the form to see recommendations',topCrops:'Top 3 Recommended Crops',
      aiSuggestions:'Rule-based AI analysis of your conditions',cropType:'Crop Type',
      mlYield:'ML-based yield estimate per acre',
      soilOverview:'Soil Health Overview',apmcSub:'APMC Market · Updated daily',crop:'Crop'},
  te:{appName:'స్మార్ట్ ఫార్మింగ్',tagline:'AI వ్యవసాయం',login:'లాగిన్',register:'నమోదు',
      email:'ఇమెయిల్',password:'పాస్వర్డ్',name:'పేరు',location:'స్థానం',farmSize:'ఎకరాలు',
      soilType:'నేల రకం',loginBtn:'లాగిన్',registerBtn:'అకౌంట్ తయారు చేయండి',
      demoHint:'డెమో: ఏదైనా ఇమెయిల్',
      dashboard:'డాష్బోర్డ్',overview:'అవలోకనం',cropMgmt:'పంట నిర్వహణ',soilPests:'నేల & తెగుళ్లు',
      market:'మార్కెట్',assistants:'సహాయకులు',aiAssistant:'AI సహాయకుడు',
      cropRec:'పంట సూచన',yieldPred:'దిగుబడి అంచనా',profitPred:'లాభం అంచనా',
      cropRotation:'పంట మార్పిడి',soilHealth:'నేల ఆరోగ్యం',fertRec:'ఎరువు సూచన',
      pestDetect:'తెగులు గుర్తింపు',pesticideRec:'పురుగుమందు',marketPrices:'మార్కెట్ ధరలు',
      pricePred:'ధర అంచనా',chatbot:'AI చాట్',voiceAssist:'వాయిస్',profile:'ప్రొఫైల్',
      logout:'లాగ్అవుట్',language:'భాష',farmAcres:'ఎకరాలు',currentCrop:'పంట',
      estProfit:'లాభం',soilMoisture:'తేమ',season:'సీజన్',soilPH:'pH',
      getRecommendations:'సూచనలు పొందండి',cropType:'పంట రకం',crop:'పంట',
      soilOverview:'నేల ఆరోగ్యం',apmcSub:'APMC మార్కెట్',
      lastAnalysis:'చివరి విశ్లేషణ: ఈరోజు',locationSub:'హైదరాబాద్',
      marketTrend:'మార్కెట్ ట్రెండ్',topCropsWeek:'ఈ వారం పంటలు',quickActions:'త్వరిత చర్యలు',
      fastAccess:'AI సాధనాలు',enterConditions:'వ్యవసాయ స్థితి నమోదు చేయండి',
      topCrops:'టాప్ 3 పంటలు',aiSuggestions:'AI విశ్లేషణ',fillToSeeRec:'ఫారమ్ నింపండి'},
  hi:{appName:'स्मार्ट फार्मिंग',tagline:'AI कृषि',login:'लॉगिन',register:'पंजीकरण',
      email:'ईमेल',password:'पासवर्ड',name:'नाम',location:'स्थान',farmSize:'एकड़',
      soilType:'मिट्टी',loginBtn:'लॉगिन',registerBtn:'खाता बनाएं',
      demoHint:'डेमो: कोई भी ईमेल',
      dashboard:'डैशबोर्ड',overview:'अवलोकन',cropMgmt:'फसल प्रबंधन',soilPests:'मिट्टी और कीट',
      market:'बाजार',assistants:'सहायक',aiAssistant:'AI सहायक',
      cropRec:'फसल सुझाव',yieldPred:'उपज',profitPred:'लाभ',
      cropRotation:'फसल चक्र',soilHealth:'मिट्टी',fertRec:'उर्वरक',
      pestDetect:'कीट',pesticideRec:'कीटनाशक',marketPrices:'बाजार मूल्य',
      pricePred:'मूल्य अनुमान',chatbot:'AI चैट',voiceAssist:'वॉइस',profile:'प्रोफाइल',
      logout:'लॉगआउट',language:'भाषा',farmAcres:'एकड़',currentCrop:'फसल',
      estProfit:'लाभ',soilMoisture:'नमी',season:'मौसम',soilPH:'pH',
      getRecommendations:'सुझाव पाएं',cropType:'फसल',crop:'फसल',
      soilOverview:'मिट्टी स्वास्थ्य',apmcSub:'APMC बाजार',
      lastAnalysis:'आखिरी विश्लेषण: आज',locationSub:'हैदराबाद',
      marketTrend:'बाजार ट्रेंड',topCropsWeek:'इस सप्ताह फसलें',quickActions:'त्वरित कार्य',
      fastAccess:'AI टूल्स',enterConditions:'खेत की स्थिति दर्ज करें',
      topCrops:'शीर्ष 3 फसलें',aiSuggestions:'AI विश्लेषण',fillToSeeRec:'फॉर्म भरें'}
};

var PAGE_TITLES = {
  dashboard:'Dashboard','crop-rec':'Crop Recommendation',yield:'Yield Prediction',
  profit:'Profit Prediction',rotation:'Crop Rotation',soil:'Soil Health',fertilizer:'Fertilizer Rec.',
  pest:'Pest Detection',pesticide:'Pesticide Rec.',market:'Market Prices','mkt-pred':'Price Prediction',
  chatbot:'AI Chatbot',voice:'Voice Assistant',profile:'My Profile'
};

// ═══════════════════════════════════════════════════════
//  API HELPERS
// ═══════════════════════════════════════════════════════
async function apiPost(path, body) {
  var res = await fetch(API + path, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body)
  });
  if (!res.ok) { var e = await res.json().catch(function(){return {error:'Server error'};}); throw new Error(e.error||'Request failed'); }
  return res.json();
}
async function apiGet(path) {
  var res = await fetch(API + path);
  if (!res.ok) { var e = await res.json().catch(function(){return {error:'Server error'};}); throw new Error(e.error||'Request failed'); }
  return res.json();
}

// ═══════════════════════════════════════════════════════
//  AUTH  → /api/users
// ═══════════════════════════════════════════════════════
function authTab(t) {
  document.querySelectorAll('.auth-tab').forEach(function(e,i){ e.classList.toggle('on',i===(t==='login'?0:1)); });
  document.getElementById('f-login').classList.toggle('on',t==='login');
  document.getElementById('f-reg').classList.toggle('on',t==='reg');
}
function demoLogin() {
  loginAs({name:'Demo Farmer',email:'demo@farm.in',loc:'Hyderabad, Telangana',acres:'5',soil:'Red Loamy',since:new Date().toLocaleDateString()});
  toast('Welcome! Demo mode — all features available &#127807;');
}
async function doLogin() {
  var em=document.getElementById('l-em').value.trim(), pw=document.getElementById('l-pw').value, err=document.getElementById('l-err');
  if (!em||pw.length<6){err.classList.add('on');return;}
  err.classList.remove('on');
  var fallback={name:em.split('@')[0]||'Farmer',email:em,loc:'Hyderabad, Telangana',acres:'5',soil:'Red Loamy',since:new Date().toLocaleDateString()};
  try {
    var data = await apiPost('/users/login',{email:em,password:pw});
    loginAs((data&&data.user)?data.user:fallback);
  } catch(e) {
    // Backend unavailable — log in locally so navigation works
    loginAs(fallback);
    toast('Offline mode — backend not running &#9888;&#65039;',4000);
  }
}
async function doReg() {
  var nm=document.getElementById('r-nm').value.trim(), em=document.getElementById('r-em').value.trim(),
      pw=document.getElementById('r-pw').value, lc=document.getElementById('r-lc').value.trim(),
      fs=document.getElementById('r-fs').value, st=document.getElementById('r-st').value,
      err=document.getElementById('r-err');
  if (!nm||!em||pw.length<6||!lc||!fs||!st){err.classList.add('on');return;}
  err.classList.remove('on');
  var fallback={name:nm,email:em,loc:lc,acres:fs,soil:st,since:new Date().toLocaleDateString()};
  try {
    var data = await apiPost('/users/register',{name:nm,email:em,password:pw,location:lc,acres:fs,soilType:st});
    loginAs((data&&data.user)?data.user:fallback);
    toast('Welcome, '+nm+'! Account created. &#127807;');
  } catch(e) {
    // Backend unavailable — create account locally and proceed
    loginAs(fallback);
    toast('Account created in offline mode &#127807;',4000);
  }
}
function loginAs(u) {
  cu=u; localStorage.setItem('sf_cur',JSON.stringify(u));
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app').classList.add('app-show');
  fillUser(u); initCharts(); loadMarket(); nav('dashboard');
}
function doLogout() {
  localStorage.removeItem('sf_cur'); cu=null;
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('app').classList.remove('app-show');
}
function fillUser(u) {
  var ini=(u.name||'F')[0].toUpperCase();
  ['sb-av','pf-av'].forEach(function(id){var el=document.getElementById(id);if(el)el.textContent=ini;});
  var s=function(id,v){var el=document.getElementById(id);if(el)el.textContent=v;};
  s('sb-nm',u.name||'Farmer'); s('sb-lc','\u{1F4CD} '+(u.loc||'Location'));
  s('tb-sub','Good day, '+(u.name||'Farmer')+' \u{1F349}');
  s('d-acres',u.acres||'5'); s('wx-info','28°C · '+(u.loc||'').split(',')[0]);
  s('pf-nm',u.name); s('pf-em',u.email);
  s('pf-acres',(u.acres||'5')+' Acres'); s('pf-soil',u.soil||'—'); s('pf-loc','\u{1F4CD} '+(u.loc||'—'));
  s('ii-nm',u.name); s('ii-em',u.email); s('ii-lc',u.loc||'—');
  s('ii-fs',(u.acres||'—')+' acres'); s('ii-st',u.soil||'—'); s('ii-ms',u.since||new Date().toLocaleDateString());
}

// ═══════════ NAV ═══════════
function nav(pg) {
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('on');});
  document.querySelectorAll('.ni').forEach(function(n){n.classList.remove('on');});
  var el=document.getElementById('p-'+pg);
  if(el){el.classList.add('on');}
  document.querySelectorAll('.ni').forEach(function(n){if((n.getAttribute('onclick')||'').indexOf("'"+pg+"'")!==-1)n.classList.add('on');});
  var tb=document.getElementById('tb-title'); if(tb)tb.textContent=PAGE_TITLES[pg]||pg;
  var pw=document.querySelector('.pw'); if(pw)pw.scrollTop=0;
  var sb=document.getElementById('sidebar'); if(sb&&window.innerWidth<900)sb.classList.remove('open');
}
function toggleSb(){document.getElementById('sidebar').classList.toggle('open');}

// ═══════════ LANGUAGE ═══════════
function setLang(l) {
  lang=l;
  document.querySelectorAll('.lb').forEach(function(b){
    b.classList.toggle('on',(l==='en'&&b.textContent==='EN')||(l==='te'&&b.textContent.includes('తె'))||(l==='hi'&&b.textContent.includes('हि')));
  });
  var d=T[l]||T.en;
  document.querySelectorAll('[data-t]').forEach(function(el){var k=el.getAttribute('data-t');if(d[k])el.textContent=d[k];});
}
function setChatLang(l) {
  chatLang=l;
  ['English','Telugu','Hindi'].forEach(function(x){
    var m={English:'en',Telugu:'te',Hindi:'hi'};
    var el=document.getElementById('cl-'+m[x]);if(el)el.classList.toggle('on',x===l);
  });
}

// ═══════════ STATS + UTILS ═══════════
function updStats() {
  var s=function(id,v){var el=document.getElementById(id);if(el)el.textContent=v;};
  s('st-q',stats.q);s('st-c',stats.c);s('st-p',stats.p);s('st-ch',stats.ch);
}
function rb(id,html){var el=document.getElementById(id);if(!el)return;el.innerHTML='<div class="rb"><div class="rb-hd">&#129302; AI Analysis Result</div><div class="rb-body">'+html+'</div></div>';}
function loading(id,msg){var el=document.getElementById(id);if(!el)return;el.innerHTML='<div class="spin-row"><div class="spin"></div><span>'+(msg||'Analyzing...')+'</span></div>';}

// ═══════════════════════════════════════════════════════
//  ENGINE 1 — CROP RECOMMENDATION → POST /api/crops/recommend
// ═══════════════════════════════════════════════════════
async function runCropRec() {
  var soil=document.getElementById('cr-soil').value, ph=document.getElementById('cr-ph').value,
      temp=document.getElementById('cr-temp').value, rain=document.getElementById('cr-rain').value,
      hum=document.getElementById('cr-hum').value, season=document.getElementById('cr-season').value;
  if(!ph||!temp||!rain||!hum){toast('Please fill all fields!');return;}
  loading('cr-result','Analysing crop suitability...');
  stats.q++;stats.c+=3;updStats();
  try {
    var data=await apiPost('/crops/recommend',{ph,temperature:temp,rainfall:rain,humidity:hum,soilType:soil,season});
    var top3=data.recommendations.slice(0,3);
    var html='';
    top3.forEach(function(c,i){
      var yld=c.yieldRange?c.yieldRange[0]+'-'+c.yieldRange[1]+' qtl/acre':'—';
      html+='<div class="crop-res-card"><div class="crk">'+(i+1)+'</div>'+
        '<div class="cri"><div class="crn">'+(c.emoji||'🌾')+' '+c.name+'</div>'+
        '<div class="crd">Yield: <strong style="color:var(--green2)">'+yld+'</strong> &nbsp;|&nbsp; '+(c.seasons||[]).join(', ')+'</div>'+
        '<div class="crd" style="margin-top:3px">'+c.desc+'</div></div>'+
        '<div class="crs"><div class="crpct">'+c.score+'%</div>'+
        '<div class="crbar"><div class="crfill" style="width:'+c.score+'%"></div></div>'+
        '<div style="font-size:10px;color:var(--muted);margin-top:3px">Match</div></div></div>';
    });
    html+='<div class="rb" style="margin-top:12px"><div class="rb-hd">&#128203; Growing Tips</div><div class="rb-body">'+
      '<p>Based on your conditions ('+soil+' soil, pH '+ph+', '+temp+'°C, '+rain+'mm), <strong>'+top3[0].name+'</strong> is your best match at '+top3[0].score+'% suitability.</p>'+
      '<p>Follow government MSP for better returns. Monitor weather before sowing.</p></div></div>';
    document.getElementById('cr-result').innerHTML=html;
  } catch(e) {
    document.getElementById('cr-result').innerHTML='<div class="rb"><div class="rb-body" style="color:var(--red)">&#9888; Backend unavailable. Start the server first.<br><small>'+e.message+'</small></div></div>';
  }
}

// ═══════════════════════════════════════════════════════
//  ENGINE 2 — YIELD PREDICTION → POST /api/crops/yield
// ═══════════════════════════════════════════════════════
async function runYield() {
  var crop=document.getElementById('yp-crop').value, land=parseFloat(document.getElementById('yp-land').value)||1,
      n=document.getElementById('yp-n').value, p=document.getElementById('yp-p').value,
      k=document.getElementById('yp-k').value, temp=document.getElementById('yp-temp').value,
      rain=document.getElementById('yp-rain').value;
  loading('yp-result','Calculating yield estimate...');
  stats.q++;stats.c++;updStats();
  try {
    var data=await apiPost('/crops/yield',{crop,temperature:temp,rainfall:rain,nitrogen:n,phosphorus:p,potassium:k});
    var ypa=data.estimatedYield, total=+(ypa*land).toFixed(1), f=data.factor;
    var grade=f>=1.1?'Excellent':f>=0.9?'Good':'Fair';
    var gc=grade==='Excellent'?'#52c96e':grade==='Good'?'#f0b84a':'#e05555';
    var bc=grade==='Excellent'?'bg':grade==='Good'?'by':'br';
    var tips=[];
    if(+n<60)tips.push('Nitrogen is low — apply Urea to boost yield by ~15%');
    if(+p<40)tips.push('Phosphorus deficiency — use DAP for root development');
    if(+k<150)tips.push('Low Potassium — apply MOP to improve grain quality');
    if(!tips.length)tips.push('Good nutrient balance — maintain current inputs');
    document.getElementById('yp-result').innerHTML=
      '<div style="text-align:center;padding:16px 0 10px">'+
        '<div style="font-size:50px;font-weight:900;color:'+gc+';font-family:Lora,serif">'+ypa+' qtl</div>'+
        '<div style="font-size:12px;color:var(--muted);margin-top:6px;text-transform:uppercase;letter-spacing:1px">Yield per Acre</div>'+
        '<div style="margin-top:9px"><span class="badge '+bc+'">'+grade+'</span></div></div>'+
      '<hr class="div">'+
      '<div class="flex-sb" style="padding:6px 0;font-size:13px"><span style="color:var(--muted)">Total for '+land+' acres</span><span style="color:var(--cream);font-weight:700">'+total+' quintals</span></div>'+
      '<div class="flex-sb" style="padding:6px 0;font-size:13px"><span style="color:var(--muted)">Efficiency Factor</span><span style="color:var(--green2);font-weight:700">'+(Math.round(f*100))+'%</span></div>'+
      '<hr class="div"><div style="font-size:12px;font-weight:700;color:var(--glow);margin-bottom:7px">Improvement Tips:</div>'+
      tips.map(function(t){return '<div style="font-size:12px;color:#b8c4b0;margin-bottom:4px">&#10003; '+t+'</div>';}).join('');
  } catch(e){rb('yp-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}

// ═══════════════════════════════════════════════════════
//  ENGINE 3 — PROFIT PREDICTION → POST /api/crops/profit
// ═══════════════════════════════════════════════════════
async function runProfit() {
  var crop=document.getElementById('pp-crop').value, land=parseFloat(document.getElementById('pp-land').value)||1,
      cost=parseFloat(document.getElementById('pp-cost').value)||0,
      price=parseFloat(document.getElementById('pp-price').value)||0,
      yld=parseFloat(document.getElementById('pp-yld').value)||0;
  if(!cost||!price||!yld){toast('Please fill all fields!');return;}
  loading('pp-result','Calculating profitability...');
  stats.q++;updStats();
  try {
    var data=await apiPost('/crops/profit',{crop,acres:land,yieldQtl:yld,sellingPrice:price});
    var profit=data.netProfit, roi=data.roi;
    var pc=profit>=0?'#52c96e':'#e05555', pl=profit>=0?'Estimated Profit':'Estimated Loss';
    var rc=roi>=25?'bg':roi>=10?'by':'br';
    document.getElementById('pp-result').innerHTML=
      '<div class="profit-hero"><div class="profit-num" style="color:'+pc+'">&#8377;'+Math.abs(profit).toLocaleString('en-IN')+'</div><div class="profit-lbl">'+pl+'</div></div>'+
      '<hr class="div">'+
      '<div class="flex-sb" style="padding:5px 0;font-size:13px"><span style="color:var(--muted)">Total Investment</span><span style="color:var(--cream);font-weight:700">&#8377;'+data.totalCost.toLocaleString('en-IN')+'</span></div>'+
      '<div class="flex-sb" style="padding:5px 0;font-size:13px"><span style="color:var(--muted)">Gross Revenue</span><span style="color:#52c96e;font-weight:700">&#8377;'+data.grossRevenue.toLocaleString('en-IN')+'</span></div>'+
      '<div class="flex-sb" style="padding:5px 0;font-size:13px"><span style="color:var(--muted)">ROI</span><span class="badge '+rc+'">'+roi+'%</span></div>'+
      '<div class="flex-sb" style="padding:5px 0;font-size:13px"><span style="color:var(--muted)">MSP Reference</span><span style="color:var(--gold2);font-weight:700">&#8377;'+data.msp+'/qtl</span></div>'+
      '<hr class="div"><div class="rb"><div class="rb-hd">&#128161; Advice</div><div class="rb-body"><p>MSP of &#8377;'+data.msp+'/qtl is your floor price — register at APMC for MSP protection.</p></div></div>';
  } catch(e){rb('pp-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}

// ═══════════════════════════════════════════════════════
//  ENGINE 4 — SOIL HEALTH → POST /api/soil/health
// ═══════════════════════════════════════════════════════
async function runSoil() {
  var n=document.getElementById('sh-n').value, p=document.getElementById('sh-p').value,
      k=document.getElementById('sh-k').value, ph=document.getElementById('sh-ph').value,
      oc=document.getElementById('sh-oc').value||'0.5', type=document.getElementById('sh-type').value;
  if(!n||!p||!k||!ph){toast('Please fill N, P, K and pH!');return;}
  loading('sh-result','Analysing soil health...');
  stats.q++;updStats();
  try {
    var data=await apiPost('/soil/health',{soilType:type,ph,nitrogen:n,phosphorus:p,potassium:k,organic:oc});
    var overall=data.score, grade=data.label;
    var gc=overall>=80?'#52c96e':overall>=65?'#f0b84a':overall>=45?'#e8873a':'#e05555';
    var ns=Math.min(100,Math.round((+n/80)*100)), ps=Math.min(100,Math.round((+p/60)*100)),
        ks=Math.min(100,Math.round((+k/250)*100)),
        phs=(+ph>=6&&+ph<=7.5)?100:(+ph>=5.5&&+ph<=8)?70:(+ph>=5&&+ph<=8.5)?45:25;
    var recs=[];
    if(data.nutrients.nitrogen.status==='Deficient')   recs.push('<strong>Low Nitrogen:</strong> Apply Urea @ '+Math.round((80-+n)*2.2)+' kg/acre.');
    if(data.nutrients.phosphorus.status==='Deficient') recs.push('<strong>Low Phosphorus:</strong> Apply DAP @ '+Math.round((60-+p)*1.3)+' kg/acre.');
    if(data.nutrients.potassium.status==='Deficient')  recs.push('<strong>Low Potassium:</strong> Apply MOP @ '+Math.round((250-+k)*0.4)+' kg/acre.');
    if(+ph<5.5)recs.push('<strong>Acidic (pH '+ph+'):</strong> Apply lime @ 500–1000 kg/acre.');
    if(+ph>7.8)recs.push('<strong>Alkaline (pH '+ph+'):</strong> Apply gypsum @ 200–400 kg/acre.');
    if(+oc<0.5)recs.push('<strong>Low Organic Carbon:</strong> Add compost or green manure.');
    if(!recs.length)recs.push('<strong>Excellent balance!</strong> Maintain with regular composting.');
    if(data.tips&&data.tips.length)recs.push('<strong>Soil Tips:</strong> '+data.tips.join(' | '));
    document.getElementById('sh-result').innerHTML=
      '<div class="soil-score-wrap"><div class="soil-score-num" style="color:'+gc+'">'+overall+'</div><div class="soil-score-lbl">'+grade+' Soil Health</div></div><hr class="div">'+
      '<div class="nb"><div class="nb-top"><span>Nitrogen (N) — '+n+' mg/kg</span><span>'+ns+'/100</span></div><div class="nb-track"><div class="nb-fill nc" style="width:'+ns+'%"></div></div></div>'+
      '<div class="nb"><div class="nb-top"><span>Phosphorus (P) — '+p+' mg/kg</span><span>'+ps+'/100</span></div><div class="nb-track"><div class="nb-fill pc" style="width:'+ps+'%"></div></div></div>'+
      '<div class="nb"><div class="nb-top"><span>Potassium (K) — '+k+' mg/kg</span><span>'+ks+'/100</span></div><div class="nb-track"><div class="nb-fill kc" style="width:'+ks+'%"></div></div></div>'+
      '<div class="nb"><div class="nb-top"><span>Soil pH — '+ph+'</span><span>'+phs+'/100</span></div><div class="nb-track"><div class="nb-fill phc" style="width:'+phs+'%"></div></div></div>'+
      '<div class="rb" style="margin-top:12px"><div class="rb-hd">&#129514; Improvement Plan</div><div class="rb-body"><ul>'+recs.map(function(r){return '<li>'+r+'</li>';}).join('')+'</ul></div></div>';
  } catch(e){rb('sh-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}

// ═══════════════════════════════════════════════════════
//  ENGINE 5 — FERTILIZER → POST /api/soil/fertilizer
// ═══════════════════════════════════════════════════════
async function runFert() {
  var crop=document.getElementById('fr-crop').value, soil=document.getElementById('fr-soil').value,
      n=document.getElementById('fr-n').value||'50', p=document.getElementById('fr-p').value||'30',
      k=document.getElementById('fr-k').value||'200';
  loading('fr-result','Building fertilizer schedule...');
  stats.q++;updStats();
  try {
    var data=await apiPost('/soil/fertilizer',{crop,acres:1,soilN:n,soilP:p,soilK:k});
    var html='<h3>'+crop+' — Fertilizer Schedule (per acre)</h3>';
    Object.entries(data.schedule).forEach(function(entry){
      var stageName=entry[0], d=entry[1];
      html+='<h4>&#127807; '+stageName.replace(/_/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();})+'</h4><ul>';
      if(d.urea>0)html+='<li><strong>Urea (46% N):</strong> '+d.urea+' kg</li>';
      if(d.dap>0) html+='<li><strong>DAP (18-46-0):</strong> '+d.dap+' kg</li>';
      if(d.mop>0) html+='<li><strong>MOP (60% K₂O):</strong> '+d.mop+' kg</li>';
      html+='</ul><p style="font-size:12px;color:var(--muted)">'+d.notes+'</p>';
    });
    html+='<h4>&#9888;&#65039; Safety Tips</h4><ul>'+
      '<li>Apply to moist soil — never dry</li>'+
      '<li>Avoid applying before heavy rain</li>'+
      '<li>Wear gloves during application</li></ul>';
    rb('fr-result',html);
  } catch(e){rb('fr-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}

// ═══════════════════════════════════════════════════════
//  ENGINE 6 — CROP ROTATION → GET /api/crops/rotation/:crop
// ═══════════════════════════════════════════════════════
async function runRotation() {
  var crop=document.getElementById('rot-crop').value, cond=document.getElementById('rot-cond').value;
  loading('rot-result','Generating rotation plan...');
  stats.q++;updStats();
  try {
    var data=await apiGet('/crops/rotation/'+encodeURIComponent(crop));
    var html='<h3>&#127807; Rotation Plan for '+crop+'</h3><p>'+data.reason+'</p>'+
      '<h4>Recommended Next Crops:</h4><ul>'+
      data.suggestedNext.map(function(c){return '<li><strong>'+c+'</strong></li>';}).join('')+'</ul>'+
      '<h4>&#9874;&#65039; Soil Condition: '+cond+'</h4>'+
      '<p>Rotating crops helps replenish nutrients, break pest cycles, and maintain long-term productivity.</p>'+
      '<h4>&#128203; General Tips</h4><ul>'+
      '<li>Follow cereals with legumes to restore nitrogen</li>'+
      '<li>Alternate deep-rooted and shallow-rooted crops</li>'+
      '<li>Avoid same-family crops in consecutive seasons</li></ul>';
    rb('rot-result',html);
  } catch(e){rb('rot-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}

// ═══════════════════════════════════════════════════════
//  ENGINE 7 — PEST DETECTION → GET /api/pests/detect
// ═══════════════════════════════════════════════════════
function previewLeaf(e) {
  var f=e.target.files[0]; if(!f)return;
  var reader=new FileReader();
  reader.onload=function(ev){
    var img=document.getElementById('leaf-prev'); img.src=ev.target.result; img.style.display='block';
    document.getElementById('pd-btn').disabled=false;
  };
  reader.readAsDataURL(f);
}
async function runPestDetect() {
  var crop=document.getElementById('pd-crop').value;
  loading('pd-result','Analysing crop for pests...');
  stats.q++;stats.p++;updStats();
  try {
    var data=await apiGet('/pests/detect?crop='+encodeURIComponent(crop));
    var pests=data.pests||data.matched;
    if(!pests||!pests.length){rb('pd-result','<span style="color:var(--muted)">No pest data for this crop yet.</span>');return;}
    var pest=pests[Math.floor(Math.random()*pests.length)];
    document.getElementById('pd-result').innerHTML=
      '<div style="text-align:center;padding:12px 0 15px">'+
        '<div style="font-size:34px;margin-bottom:8px">&#129442;</div>'+
        '<div style="font-size:17px;font-weight:800;color:var(--cream);font-family:Lora,serif">'+pest.name+'</div>'+
      '</div><hr class="div">'+
      '<div style="font-size:12px;font-weight:700;color:var(--glow);margin-bottom:6px">Identified Symptoms:</div>'+
      pest.symptoms.map(function(s){return '<div style="font-size:12px;color:#b8c4b0;margin-bottom:3px">&#8226; '+s+'</div>';}).join('')+
      '<div style="font-size:12px;font-weight:700;color:var(--gold2);margin:10px 0 5px">Cause:</div>'+
      '<div style="font-size:12px;color:#b8c4b0">'+pest.cause+'</div>'+
      '<div style="font-size:12px;font-weight:700;color:var(--green2);margin:10px 0 5px">Spread Risk:</div>'+
      '<div style="font-size:12px;color:#b8c4b0">'+pest.spread+'</div>'+
      '<div style="margin-top:14px"><button class="btn btn-gold btn-sm" onclick="goPesticide(\''+pest.name+'\',\''+crop+'\')">&#128138; Get Pesticide Plan &#8594;</button></div>';
  } catch(e){rb('pd-result','<span style="color:var(--red)">&#9888; '+e.message+'</span>');}
}
function goPesticide(disease,crop) {
  var pd=document.getElementById('psr-pest');if(pd)pd.value=disease;
  var pc=document.getElementById('psr-crop');if(pc)pc.value=crop;
  nav('pesticide');
}

// ═══════════════════════════════════════════════════════
//  ENGINE 8 — PESTICIDE → GET /api/pests/pesticide/:disease
// ═══════════════════════════════════════════════════════
async function runPesticide() {
  var crop=document.getElementById('psr-crop').value, pest=document.getElementById('psr-pest').value,
      level=document.getElementById('psr-lvl').value, area=parseFloat(document.getElementById('psr-area').value)||5,
      irr=document.getElementById('psr-irr').value;
  if(!pest){toast('Enter pest/disease name!');return;}
  loading('psr-result','Building pesticide plan...');
  stats.q++;updStats();
  try {
    var data=await apiGet('/pests/pesticide/'+encodeURIComponent(pest));
    var db=data.recommendation;
    var waterVol=irr==='Drip'?150:irr==='Sprinkler'?200:500;
    var levMult=level.indexOf('Mild')!==-1?1:level.indexOf('Mod')!==-1?1.2:level.indexOf('Severe')!==-1?1.5:2;
    var totalCost=Math.round(400*area*levMult);
    rb('psr-result',
      '<h3>&#128138; Treatment Plan: '+pest+'</h3>'+
      '<h4>&#9881;&#65039; Chemical Treatment</h4><ul>'+
      '<li><strong>Product:</strong> '+db.chemical+'</li>'+
      '<li><strong>Dose:</strong> '+db.dose+'</li>'+
      '<li><strong>Total Water:</strong> '+(waterVol*area)+' L for '+area+' acres ('+irr+')</li>'+
      '<li><strong>Repeat:</strong> Every '+db.interval+'</li>'+
      '<li><strong>Safety:</strong> '+db.safety+'</li></ul>'+
      '<h4>&#127807; Biological Alternative</h4><p>'+db.bio+'</p>'+
      '<h4>&#9888;&#65039; Safety Precautions</h4><ul>'+
      '<li>&#128084; Wear gloves, mask, full-sleeve clothing</li>'+
      '<li>&#9940; Do not eat/drink/smoke during spraying</li>'+
      '<li>&#128167; Wash hands thoroughly after application</li></ul>'+
      '<hr class="div"><div class="flex-sb"><span style="color:var(--muted);font-size:12px">Estimated Cost</span>'+
      '<span style="color:var(--green2);font-weight:800;font-size:16px">&#8377;'+totalCost.toLocaleString('en-IN')+'</span></div>');
  } catch(e) {
    rb('psr-result',
      '<h3>&#128138; Generic Plan: '+pest+'</h3><ul>'+
      '<li>Consult your nearest KVK (Krishi Vigyan Kendra)</li>'+
      '<li>Apply Mancozeb 75WP @ 2.5 g/L as broad-spectrum fungicide</li>'+
      '<li>Or Imidacloprid 17.8 SL @ 0.5 ml/L for sucking pests</li>'+
      '<li>Kisan Call Centre: <strong>1800-180-1551</strong> (free, 24/7)</li></ul>');
  }
}

// ═══════════════════════════════════════════════════════
//  MARKET PRICES → GET /api/market/prices
// ═══════════════════════════════════════════════════════
async function loadMarket() {
  try {
    var data=await apiGet('/market/prices');
    var b=document.getElementById('mkt-body'); if(!b)return;
    b.innerHTML=data.prices.map(function(r){
      var up=r.change>=0;
      return '<tr>'+
        '<td style="font-weight:600;color:var(--cream)">'+r.crop+'</td>'+
        '<td>&#8377;'+r.price.toLocaleString('en-IN')+'</td>'+
        '<td>&#8377;'+r.msp+'</td>'+
        '<td style="font-weight:700;color:var(--cream)">&#8377;'+r.price.toLocaleString('en-IN')+'</td>'+
        '<td class="'+(up?'pup':'pdn')+'">'+(up?'&#9650;':'&#9660;')+' '+Math.abs(r.change)+'%</td>'+
        '<td style="color:var(--muted);font-size:11.5px">'+r.market+'</td>'+
        '<td><span class="badge '+(up?'bg':'br')+'">'+(up?'Rising':'Falling')+'</span></td>'+
      '</tr>';
    }).join('');
    toast('Market prices loaded &#10003;');
  } catch(e){console.warn('Market load failed:',e.message);}
}

// ═══════════════════════════════════════════════════════
//  PRICE PREDICTION → GET /api/market/predict/:crop
// ═══════════════════════════════════════════════════════
async function runPricePred() {
  var crop=document.getElementById('mp-crop').value, horizon=document.getElementById('mp-horizon').value,
      region=document.getElementById('mp-region').value, price=parseFloat(document.getElementById('mp-price').value)||2000;
  stats.q++;updStats();
  try {
    var months=Math.max(1,Math.ceil(parseInt(horizon)/30));
    var data=await apiGet('/market/predict/'+encodeURIComponent(crop)+'?months='+Math.min(months,12));
    var preds=data.predictions, prices=preds.map(function(p){return p.price;}), labels=preds.map(function(p){return p.month;});
    var futPrice=prices[prices.length-1]||price;
    var pct=(((futPrice-price)/price)*100).toFixed(1);
    var ac=parseFloat(pct)>=0?'#52c96e':'#e05555', ar=parseFloat(pct)>=0?'&#9650; +':'&#9660; ';
    if(pChart)pChart.destroy();
    var ctx=document.getElementById('price-chart');
    if(ctx){pChart=new Chart(ctx.getContext('2d'),{type:'line',
      data:{labels:labels,datasets:[{label:'Predicted Price',data:prices,borderColor:'rgba(240,184,74,0.9)',backgroundColor:'rgba(240,184,74,0.08)',borderWidth:2,tension:0.4,pointRadius:3,fill:true}]},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{labels:{color:'#a8f5bc',font:{size:11}}}},
        scales:{x:{ticks:{color:'#6b9a76',font:{size:10}},grid:{color:'rgba(80,185,100,0.07)'}},
                y:{ticks:{color:'#6b9a76',font:{size:10},callback:function(v){return '₹'+v;}},grid:{color:'rgba(80,185,100,0.07)'}}}}});}
    var ins=document.getElementById('mp-insight');
    if(ins)ins.innerHTML='<span style="color:'+ac+';font-weight:700">'+ar+pct+'%</span> expected &mdash; Predicted: <strong style="color:var(--cream)">&#8377;'+futPrice.toLocaleString('en-IN')+'/qtl</strong>';
    var an=document.getElementById('mp-analysis');
    if(an)an.innerHTML='<div class="rb"><div class="rb-hd">&#128302; AI Price Analysis</div><div class="rb-body">'+
      '<h3>Forecast: '+crop+' in '+region+'</h3>'+
      '<p>'+crop+' prices expected to '+(parseFloat(pct)>=0?'rise by '+pct+'%':'fall by '+Math.abs(pct)+'%')+'.</p>'+
      '<h4>Selling Advice:</h4><ul>'+
      (parseFloat(pct)>5?'<li>Consider holding stock for better price.</li>':'<li>Sell at current prices — limited upside expected.</li>')+
      '<li>Monitor daily APMC arrival data before selling.</li>'+
      '<li>Use e-NAM portal to compare prices across markets.</li></ul></div></div>';
  } catch(e){toast('Price prediction unavailable: '+e.message);}
}

// ═══════════════════════════════════════════════════════
//  CHATBOT → POST /api/chat/message
// ═══════════════════════════════════════════════════════
function addMsg(role,text) {
  var box=document.getElementById('chat-msgs');
  var div=document.createElement('div');div.className='msg '+role;
  if(role==='bot'){div.innerHTML='<div class="mf">&#129302; Krishi AI</div>'+text.replace(/\n/g,'<br>');}
  else{div.textContent=text;}
  box.appendChild(div);box.scrollTop=box.scrollHeight;
  return div;
}
async function sendChat() {
  var inp=document.getElementById('chat-inp');var text=inp.value.trim();if(!text)return;
  inp.value='';addMsg('user',text);
  stats.q++;stats.ch++;updStats();
  var thinking=addMsg('bot','<div class="spin-row"><div class="spin"></div>Thinking...</div>');
  try {
    var data=await apiPost('/chat/message',{question:text,language:chatLang});
    thinking.innerHTML='<div class="mf">&#129302; Krishi AI</div>'+data.answer.replace(/\n/g,'<br>');
  } catch(e) {
    thinking.innerHTML='<div class="mf">&#129302; Krishi AI</div>Could not reach backend. Ensure the server is running on port 3001.';
  }
  document.getElementById('chat-msgs').scrollTop=9999;
}
function askSugg(btn){
  document.getElementById('chat-inp').value=btn.textContent.replace(/^[^\w\u0C00-\u0C7F\u0900-\u097F]+/,'').trim();
  sendChat();
}

// ═══════════════════════════════════════════════════════
//  VOICE ASSISTANT → POST /api/chat/message
// ═══════════════════════════════════════════════════════
function toggleVoice(){if(isListening)stopVoice();else startVoice();}
function startVoice() {
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Speech recognition needs Chrome browser.');return;}
  recog=new SR();recog.lang=document.getElementById('v-lang').value;
  recog.continuous=false;recog.interimResults=true;
  recog.onstart=function(){isListening=true;document.getElementById('vbtn').classList.add('active');document.getElementById('vstatus').textContent='&#128308; Listening...';document.getElementById('vtrans').textContent='';};
  recog.onresult=function(e){document.getElementById('vtrans').textContent=Array.from(e.results).map(function(r){return r[0].transcript;}).join('');};
  recog.onend=async function(){
    isListening=false;document.getElementById('vbtn').classList.remove('active');
    var q=document.getElementById('vtrans').textContent;
    if(!q){document.getElementById('vstatus').textContent='Tap to speak';return;}
    document.getElementById('vstatus').textContent='Processing...';
    stats.q++;updStats();
    try {
      var data=await apiPost('/chat/message',{question:q,language:chatLang});
      var ans=data.answer;
      document.getElementById('vstatus').textContent='Done &#10003;';
      var out=document.getElementById('vout');out.innerHTML=ans.replace(/\n/g,'<br>');out.classList.add('on');
      addVoiceHist(q,ans);
      if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(ans);u.lang=recog.lang;u.rate=0.9;window.speechSynthesis.speak(u);}
    } catch(e){document.getElementById('vstatus').textContent='Error — check backend';}
  };
  recog.onerror=function(){isListening=false;document.getElementById('vbtn').classList.remove('active');document.getElementById('vstatus').textContent='Error — try again';};
  recog.start();
}
function stopVoice(){if(recog)recog.stop();}
function clearVoice(){
  document.getElementById('vtrans').textContent='';
  document.getElementById('vout').textContent='';
  document.getElementById('vout').classList.remove('on');
  document.getElementById('vstatus').textContent='Tap to speak';
}
function addVoiceHist(q,a) {
  var box=document.getElementById('v-hist');
  var noEl=box.firstChild;if(noEl&&noEl.textContent.indexOf('No voice')!==-1)noEl.remove();
  var div=document.createElement('div');
  div.style.cssText='background:rgba(14,36,20,.7);border:1px solid var(--border);border-radius:var(--rsm);padding:11px;font-size:12px';
  div.innerHTML='<div style="color:var(--green2);font-weight:700;margin-bottom:5px">&#127908; '+q+'</div><div style="color:#b8c4b0;line-height:1.6">'+a.replace(/\n/g,'<br>')+'</div>';
  box.insertBefore(div,box.firstChild);
}

// ═══════════════════════════════════════════════════════
//  CHARTS (static dashboard charts — no API needed)
// ═══════════════════════════════════════════════════════
function initCharts() {
  var wc=document.getElementById('wx-chart');
  if(wc){new Chart(wc.getContext('2d'),{type:'bar',data:{
    labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets:[
      {label:'Temp°C',data:[26,28,29,27,30,31,28],backgroundColor:'rgba(82,201,110,0.55)',borderColor:'#52c96e',borderWidth:1,borderRadius:5,yAxisID:'y'},
      {label:'Rain mm',data:[2,0,5,12,0,3,1],type:'line',borderColor:'rgba(74,158,255,0.8)',backgroundColor:'rgba(74,158,255,0.1)',borderWidth:2,yAxisID:'y1',tension:0.4,fill:true,pointRadius:4}
    ]},options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:'#a8f5bc',font:{size:10}}}},
      scales:{x:{ticks:{color:'#6b9a76',font:{size:10}},grid:{display:false}},
              y:{ticks:{color:'#6b9a76',font:{size:10}},grid:{color:'rgba(80,185,100,0.07)'}},
              y1:{position:'right',ticks:{color:'rgba(74,158,255,0.7)',font:{size:10}},grid:{display:false}}}}});}
  var mc=document.getElementById('mkt-mini-chart');
  if(mc){new Chart(mc.getContext('2d'),{type:'line',data:{
    labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets:[
      {label:'Rice',  data:[2100,2120,2150,2130,2180,2210,2180],borderColor:'rgba(82,201,110,0.9)',borderWidth:2,tension:0.4,pointRadius:0,fill:false},
      {label:'Wheat', data:[1780,1760,1740,1770,1750,1730,1750],borderColor:'rgba(240,184,74,0.9)',borderWidth:2,tension:0.4,pointRadius:0,fill:false},
      {label:'Tomato',data:[3200,3350,3100,3400,3500,3450,3400],borderColor:'rgba(232,135,58,0.9)',borderWidth:2,tension:0.4,pointRadius:0,fill:false}
    ]},options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:'#a8f5bc',font:{size:10}}}},
      scales:{x:{ticks:{color:'#6b9a76',font:{size:10}},grid:{display:false}},
              y:{ticks:{color:'#6b9a76',font:{size:10},callback:function(v){return '₹'+v;}},grid:{color:'rgba(80,185,100,0.07)'}}}}}}); }
  var pc=document.getElementById('price-chart');
  if(pc&&!pChart){pChart=new Chart(pc.getContext('2d'),{type:'line',
    data:{labels:['Run prediction'],datasets:[{label:'Predicted Price',data:[0],borderColor:'rgba(80,185,100,0.3)',borderWidth:1}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#4e8860',font:{size:11}}}},scales:{x:{ticks:{color:'#4e8860'}},y:{ticks:{color:'#4e8860'}}}}}});}
}

// ═══════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════
function toast(msg,dur){
  dur=dur||3000;
  var w=document.getElementById('toast'),d=document.createElement('div');
  d.className='tm';d.innerHTML=msg;w.appendChild(d);
  setTimeout(function(){d.classList.add('out');setTimeout(function(){d.remove();},380);},dur);
}

// ═══════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════
window.addEventListener('DOMContentLoaded',function(){
  var saved=localStorage.getItem('sf_cur');
  if(saved){
    try{
      var u=JSON.parse(saved);
      if(u&&u.email){loginAs(u);}else{localStorage.removeItem('sf_cur');}
    }catch(e){localStorage.removeItem('sf_cur');}
  }
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape')document.getElementById('sidebar').classList.remove('open');
});
