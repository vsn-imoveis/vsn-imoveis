(()=>{const U='https://jpdfynaioepcmgqlqlht.supabase.co',K='sb_publishable_bDiXCzTT1gXO_xbVGhnAXg_Muy4lx03';
const P={
cyrela:{navy:'#0A0C10',navyDark:'#17191D',navyDeep:'#090A0C',gold:'#0A0C10',goldLight:'#FFFFFF',light:'#FFFFFF',surface:'#FFFFFF',text:'#282828',overlayOpacity:0.35},
eztec:{navy:'#9B2335',navyDark:'#5C2D0A',navyDeep:'#3E1C00',gold:'#B98257',goldLight:'#D19A70',light:'#FAF8F3',surface:'#FFFFFF',text:'#30241F'},
tegra:{navy:'#000000',navyDark:'#171717',navyDeep:'#000000',gold:'#EBB92D',goldLight:'#F2CB65',light:'#F9F9F9',surface:'#FFFFFF',text:'#202020'},
even:{navy:'#E70000',navyDark:'#97470F',navyDeep:'#6E320B',gold:'#97470F',goldLight:'#B75F28',light:'#F0F0F0',surface:'#FFFFFF',text:'#242424'},
lavvi:{navy:'#24364A',navyDark:'#1A2938',navyDeep:'#111E2A',gold:'#B49A6A',goldLight:'#C7B087',light:'#F8F6F1',surface:'#FFFFFF',text:'#2D3033'},
lindenberg:{navy:'#393735',navyDark:'#292725',navyDeep:'#1E1D1C',gold:'#A9875C',goldLight:'#C0A17A',light:'#F4F0E8',surface:'#FFFFFF',text:'#34312D'},
mitre:{navy:'#1A1A1A',navyDark:'#333333',navyDeep:'#111111',gold:'#8A8177',goldLight:'#A69D93',light:'#F5F3EF',surface:'#FFFFFF',text:'#252525'}
};
const F={
modern:{body:'Manrope',heading:'Montserrat'},classic:{body:'Lato',heading:'Playfair Display'},editorial:{body:'Source Sans 3',heading:'Merriweather'},minimal:{body:'Inter',heading:'Inter'},
eztec:{body:'Sarabun',heading:'Sarabun'},tegra:{body:'Roboto',heading:'Roboto'},even:{body:'DM Sans',heading:'DM Sans'},cyrela:{body:'Lato',heading:'Playfair Display'},
luxury:{body:'Montserrat',heading:'Cormorant Garamond'},architect:{body:'DM Sans',heading:'DM Sans'},humanist:{body:'Nunito Sans',heading:'Libre Baskerville'},urban:{body:'Roboto',heading:'Oswald'}
};
const FONT_CSS='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Manrope:wght@400;500;600;700;800&family=Merriweather:wght@400;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&family=Sarabun:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700;900&family=DM+Sans:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@400;500;600;700&family=EB+Garamond:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&family=Nunito+Sans:wght@400;500;600;700;800&family=Raleway:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&display=swap';
function parseCustom(value){if(!String(value||'').startsWith('custom:'))return null;try{const p=JSON.parse(String(value).slice(7));return p&&p.navy&&p.gold&&p.light&&p.text?p:null}catch(_){return null}}
function rgb(hex){const v=String(hex||'#000000').replace('#','');if(!/^[0-9a-f]{6}$/i.test(v))return '6,29,45';return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16)).join(',')}
function apply(s){if(!s)return;const custom=s.theme_colors&&s.theme_colors.navy?s.theme_colors:parseCustom(s.theme_palette);const p=custom||P[s.theme_palette]||P.cyrela;const f=F[s.font_style]||F.modern;const style=document.documentElement.style;
const vars={'--navy':p.navy,'--navy-dark':p.navyDark||p.navy,'--navy-deep':p.navyDeep||p.navyDark||p.navy,'--navy-rgb':rgb(p.navy),'--gold':p.gold,'--gold-light':p.goldLight||p.gold,'--text':p.text,'--text-rgb':rgb(p.text),'--site-surface':p.surface||p.light,'--site-background':p.light,'--site-footer':p.navyDark||p.navy,'--site-overlay-opacity':String(p.overlayOpacity??0.72),'--font-body':f.body,'--font-heading':f.heading};
Object.entries(vars).forEach(([k,v])=>style.setProperty(k,v));
document.documentElement.dataset.siteTheme=custom?'custom':(s.theme_palette||'cyrela');
if(!document.getElementById('siteThemeFonts')){const l=document.createElement('link');l.id='siteThemeFonts';l.rel='stylesheet';l.href=FONT_CSS;document.head.appendChild(l)}
if(!document.getElementById('siteThemeTypography')){const st=document.createElement('style');st.id='siteThemeTypography';st.textContent='body,button,input,select,textarea{font-family:var(--font-body),Arial,sans-serif!important}h1,h2,h3,h4,.section-title,.featured h2{font-family:var(--font-heading),Arial,sans-serif!important}.search,.property-card,.card,.modal-content{background-color:var(--site-surface,#fff)}html[data-site-theme=cyrela] .gold-text,html[data-site-theme=cyrela] .eyebrow{color:#fff!important}html[data-site-theme=cyrela] .tab.active,html[data-site-theme=cyrela] .search-btn,html[data-site-theme=cyrela] .badge{background:#0A0C10!important;border-color:#0A0C10!important;color:#fff!important}html[data-site-theme=cyrela] .contact{background:#0A0C10!important;color:#fff!important}html[data-site-theme=cyrela] .hero{color:#fff!important}html[data-site-theme=cyrela] .hero h1,html[data-site-theme=cyrela] .hero h1 span{color:#fff!important}';document.head.appendChild(st)}
}
window.applySiteAppearance=apply;
window.loadSiteAppearance=async function(){try{const r=await fetch(U+'/rest/v1/site_settings?select=theme_palette,font_style&id=eq.true',{headers:{apikey:K,Authorization:'Bearer '+K}});if(!r.ok)return;const rows=await r.json();if(rows&&rows[0])apply(rows[0])}catch(e){console.warn('Não foi possível carregar o tema do site.',e)}};
window.loadSiteAppearance();
})();