(()=>{const U='https://jpdfynaioepcmgqlqlht.supabase.co',K='sb_publishable_bDiXCzTT1gXO_xbVGhnAXg_Muy4lx03';
const P={
cyrela:{navy:'#000000',navyDark:'#171717',navyDeep:'#0A0A0A',gold:'#777777',goldLight:'#909090',light:'#FFFFFF',surface:'#FFFFFF',text:'#242424'},
eztec:{navy:'#D01239',navyDark:'#A80F2D',navyDeep:'#5C2D0A',gold:'#5C2D0A',goldLight:'#B98257',light:'#F3F3F3',surface:'#FFFFFF',text:'#333333'},
tegra:{navy:'#000000',navyDark:'#171717',navyDeep:'#000000',gold:'#EBB92D',goldLight:'#F2CB65',light:'#F9F9F9',surface:'#FFFFFF',text:'#202020'},
even:{navy:'#111111',navyDark:'#333333',navyDeep:'#000000',gold:'#83B487',goldLight:'#A5C9A7',light:'#F6F6F6',surface:'#FFFFFF',text:'#252525',footer:'#83B487'},
lavvi:{navy:'#24364A',navyDark:'#1A2938',navyDeep:'#111E2A',gold:'#B49A6A',goldLight:'#C7B087',light:'#F8F6F1',surface:'#FFFFFF',text:'#2D3033'},
lindenberg:{navy:'#393735',navyDark:'#292725',navyDeep:'#1E1D1C',gold:'#A9875C',goldLight:'#C0A17A',light:'#F4F0E8',surface:'#FFFFFF',text:'#34312D'},
mitre:{navy:'#1A1A1A',navyDark:'#333333',navyDeep:'#111111',gold:'#8A8177',goldLight:'#A69D93',light:'#F5F3EF',surface:'#FFFFFF',text:'#252525'},\nhelbor:{navy:'#17365D',navyDark:'#102846',navyDeep:'#0A1C32',gold:'#B99A58',goldLight:'#36AEB0',light:'#F2F4F5',surface:'#FFFFFF',text:'#263442'}
};
const F={
modern:{body:'Manrope',heading:'Montserrat'},classic:{body:'Lato',heading:'Playfair Display'},editorial:{body:'Source Sans 3',heading:'Merriweather'},minimal:{body:'Inter',heading:'Inter'},
eztec:{body:'Sarabun',heading:'Sarabun'},tegra:{body:'Roboto',heading:'Roboto'},even:{body:'DM Sans',heading:'DM Sans'},cyrela:{body:'Lato',heading:'Playfair Display'},
luxury:{body:'Montserrat',heading:'Cormorant Garamond'},architect:{body:'DM Sans',heading:'DM Sans'},humanist:{body:'Nunito Sans',heading:'Libre Baskerville'},urban:{body:'Roboto',heading:'Oswald'},helbor:{body:'Manrope',heading:'Cormorant Garamond'}
};
const FONT_CSS='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Manrope:wght@400;500;600;700;800&family=Merriweather:wght@400;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&family=Sarabun:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700;900&family=DM+Sans:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@400;500;600;700&family=EB+Garamond:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&family=Nunito+Sans:wght@400;500;600;700;800&family=Raleway:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&display=swap';
function parseCustom(value){if(!String(value||'').startsWith('custom:'))return null;try{const p=JSON.parse(String(value).slice(7));return p&&p.navy&&p.gold&&p.light&&p.text?p:null}catch(_){return null}}
function rgb(hex){const v=String(hex||'#000000').replace('#','');if(!/^[0-9a-f]{6}$/i.test(v))return '6,29,45';return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16)).join(',')}
function apply(s){if(!s)return;const custom=s.theme_colors&&s.theme_colors.navy?s.theme_colors:parseCustom(s.theme_palette);const p=custom||P[s.theme_palette]||P.cyrela;const f=F[s.font_style]||F.modern;const style=document.documentElement.style;
const vars={'--navy':p.navy,'--navy-dark':p.navyDark||p.navy,'--navy-deep':p.navyDeep||p.navyDark||p.navy,'--navy-rgb':rgb(p.navy),'--gold':p.gold,'--gold-light':p.goldLight||p.gold,'--text':p.text,'--text-rgb':rgb(p.text),'--site-surface':p.surface||p.light,'--site-background':p.light,'--site-footer':p.footer||p.navyDark||p.navy,'--site-overlay-opacity':String(p.overlayOpacity??0.72),'--font-body':f.body,'--font-heading':f.heading};
Object.entries(vars).forEach(([k,v])=>style.setProperty(k,v));
document.documentElement.classList.add('site-theme-ready');
const bannerPaletteStyleId='siteBannerNoGradient';
let bannerPaletteStyle=document.getElementById(bannerPaletteStyleId);
if(!bannerPaletteStyle){bannerPaletteStyle=document.createElement('style');bannerPaletteStyle.id=bannerPaletteStyleId;document.head.appendChild(bannerPaletteStyle)}
bannerPaletteStyle.textContent=`.hero:before{background:var(--site-hero-image,url('/hero-v12.jpg')) center/cover no-repeat!important}`;

const cyrelaStyleId='siteCyrelaControls';
let cyrelaStyle=document.getElementById(cyrelaStyleId);
if(s.theme_palette==='cyrela'){
 if(!cyrelaStyle){cyrelaStyle=document.createElement('style');cyrelaStyle.id=cyrelaStyleId;document.head.appendChild(cyrelaStyle)}
 cyrelaStyle.textContent=`
 .contact,.search-btn,.tab.active,.pagination button.active,.card .btn,.card button,.modal-content .btn-primary,.modal-content button.primary{background:#000!important;border-color:#000!important;color:#fff!important}
 .contact:hover,.search-btn:hover,.tab.active:hover,.pagination button.active:hover,.card .btn:hover,.card button:hover{background:#292929!important;border-color:#292929!important;color:#fff!important}
 .tab{background:#fff!important;border-color:#d8d8d8!important;color:#222!important}.tab.active{background:#000!important;border-color:#000!important;color:#fff!important}
 .badge,.badge.loc{background:transparent!important;border:1px solid #fff!important;color:#fff!important}.hero .eyebrow{color:#fff!important}
 .field select:focus{border-color:#000!important;box-shadow:0 0 0 2px rgba(0,0,0,.12)!important}.all{color:#222!important}
 `;
}else if(cyrelaStyle){cyrelaStyle.remove()}
const brandStyleId='siteBrandControls';
let eztecStyle=document.getElementById('siteEztecControls');
if(s.theme_palette==='eztec'){
 if(!eztecStyle){eztecStyle=document.createElement('style');eztecStyle.id='siteEztecControls';document.head.appendChild(eztecStyle)}
 eztecStyle.textContent=`
 body{background:#F3F3F3!important;color:#333!important}
 .header{background:#fff!important;color:#555!important;box-shadow:0 2px 10px rgba(0,0,0,.06)}
 .header .nav a,.header .nav button,.header .menu a{color:#555!important}
 .brand-text,.brand-text #siteBrandName{color:#D01239!important}
 .brand-text small,.brand-text #siteBrandSub{color:#777!important}
 .contact,.search-btn,.tab.active,.pagination button.active,.card .btn,.card button,.modal-content .btn-primary,.modal-content button.primary{background:#D01239!important;border-color:#D01239!important;color:#fff!important}
 .contact:hover,.search-btn:hover,.tab.active:hover,.pagination button.active:hover,.card .btn:hover,.card button:hover{background:#A80F2D!important;border-color:#A80F2D!important;color:#fff!important}
 .tab{background:#fff!important;border-color:#ddd!important;color:#555!important}.tab.active{background:#F8E9ED!important;border-color:#F8E9ED!important;color:#D01239!important}
 .all{color:#5C2D0A!important}
 `;
}else if(eztecStyle){eztecStyle.remove()}

let evenStyle=document.getElementById('siteEvenControls');
if(s.theme_palette==='even'){
 if(!evenStyle){evenStyle=document.createElement('style');evenStyle.id='siteEvenControls';document.head.appendChild(evenStyle)}
 evenStyle.textContent=`
 body{background:#F6F6F6!important;color:#252525!important}
 .header,header,.topbar{background:#000!important;color:#fff!important}
 .header a,.header button,.header .nav a,.header .menu a{color:#fff!important}
 .contact,.search-btn,.tab.active,.pagination button.active,.card .btn,.card button,.modal-content .btn-primary,.modal-content button.primary{background:#111!important;border-color:#111!important;color:#fff!important}
 .contact:hover,.search-btn:hover,.tab.active:hover,.pagination button.active:hover,.card .btn:hover,.card button:hover{background:#333!important;border-color:#333!important;color:#fff!important}
 .tab{background:#fff!important;border-color:#222!important;color:#333!important}
 .badge,.status,.status-badge,.property-status{background:#83B487!important;color:#fff!important;border-color:#83B487!important}
 footer,.footer,.site-footer,.contact-bar,.fixed-contact-bar{background:#83B487!important;color:#fff!important}
 .all{color:#83B487!important}
 `;
}else if(evenStyle){evenStyle.remove()}

let brandStyle=document.getElementById(brandStyleId);
if(['eztec','even'].includes(s.theme_palette)){
 const primary=p.navy,hover=p.navyDark,accent=p.gold;
 if(!brandStyle){brandStyle=document.createElement('style');brandStyle.id=brandStyleId;document.head.appendChild(brandStyle)}
 brandStyle.textContent=`
 .contact,.search-btn,.tab.active,.pagination button.active,.card .btn,.card button,.modal-content .btn-primary,.modal-content button.primary{background:${primary}!important;border-color:${primary}!important;color:#fff!important}
 .contact:hover,.search-btn:hover,.tab.active:hover,.pagination button.active:hover,.card .btn:hover,.card button:hover{background:${hover}!important;border-color:${hover}!important;color:#fff!important}
 .tab{background:#fff!important;border-color:#ddd!important;color:#242424!important}.tab.active{background:${primary}!important;border-color:${primary}!important;color:#fff!important}
 .field select:focus{border-color:${primary}!important;box-shadow:0 0 0 2px ${primary}22!important}
 .all{color:${accent}!important}
 `;
}else if(brandStyle){brandStyle.remove()}

if(!document.getElementById('siteThemeFonts')){const l=document.createElement('link');l.id='siteThemeFonts';l.rel='stylesheet';l.href=FONT_CSS;document.head.appendChild(l)}
if(!document.getElementById('siteThemeTypography')){const st=document.createElement('style');st.id='siteThemeTypography';st.textContent='body,button,input,select,textarea{font-family:var(--font-body),Arial,sans-serif!important}h1,h2,h3,h4,.section-title,.featured h2{font-family:var(--font-heading),Arial,sans-serif!important}.search,.property-card,.card,.modal-content{background-color:var(--site-surface,#fff)}';document.head.appendChild(st)}
}
window.applySiteAppearance=apply;
window.loadSiteAppearance=async function(){try{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),2500);const r=await fetch(U+'/rest/v1/site_settings?select=theme_palette,font_style&id=eq.true',{headers:{apikey:K,Authorization:'Bearer '+K},signal:controller.signal});clearTimeout(timer);if(!r.ok)return;const rows=await r.json();if(rows&&rows[0])apply(rows[0])}catch(e){console.warn('Não foi possível carregar o tema do site.',e)}finally{document.documentElement.classList.add('site-theme-ready')}};
window.loadSiteAppearance();
})();