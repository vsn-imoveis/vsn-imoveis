(()=>{const U='https://jpdfynaioepcmgqlqlht.supabase.co',K='sb_publishable_bDiXCzTT1gXO_xbVGhnAXg_Muy4lx03';
const P={
'navy-gold':{navy:'#071F2D',navyDark:'#092B3C',navyDeep:'#041A27',gold:'#D6B36A',goldLight:'#E6C77F',light:'#F7F5F0',surface:'#FFFFFF',text:'#0B2940'},
cyrela:{navy:'#C8102E',navyDark:'#A20D25',navyDeep:'#76091B',gold:'#E8600A',goldLight:'#F0803A',light:'#FFFFFF',surface:'#FFFFFF',text:'#262626'},
eztec:{navy:'#9B2335',navyDark:'#5C2D0A',navyDeep:'#3E1C00',gold:'#5C2D0A',goldLight:'#754019',light:'#FAFAF8',surface:'#FFFFFF',text:'#30241F'},
tegra:{navy:'#000000',navyDark:'#171717',navyDeep:'#000000',gold:'#EBB92D',goldLight:'#F2CB65',light:'#F9F9F9',surface:'#FFFFFF',text:'#202020'},
even:{navy:'#E70000',navyDark:'#97470F',navyDeep:'#6E320B',gold:'#97470F',goldLight:'#B75F28',light:'#F0F0F0',surface:'#FFFFFF',text:'#242424'},
lavvi:{navy:'#1A2D4A',navyDark:'#142238',navyDeep:'#0D1726',gold:'#C9A84C',goldLight:'#D9BD78',light:'#FDFCF8',surface:'#FFFFFF',text:'#292929'},
lindenberg:{navy:'#8B2635',navyDark:'#6D1E2A',navyDeep:'#4C151E',gold:'#D4AF7A',goldLight:'#E1C69E',light:'#FAF8F5',surface:'#FFFFFF',text:'#302B29'},
mitre:{navy:'#1A1A1A',navyDark:'#333333',navyDeep:'#111111',gold:'#5A5A5A',goldLight:'#8A8177',light:'#F5F3EF',surface:'#FFFFFF',text:'#252525'}
};
const F={
modern:{body:'Manrope',heading:'Montserrat'},classic:{body:'Lato',heading:'Playfair Display'},editorial:{body:'Source Sans 3',heading:'Merriweather'},minimal:{body:'Inter',heading:'Inter'},
eztec:{body:'Sarabun',heading:'Sarabun'},tegra:{body:'Roboto',heading:'Roboto'},even:{body:'DM Sans',heading:'DM Sans'},cyrela:{body:'Lato',heading:'Playfair Display'},
luxury:{body:'Montserrat',heading:'Cormorant Garamond'},architect:{body:'DM Sans',heading:'DM Sans'},humanist:{body:'Nunito Sans',heading:'Libre Baskerville'},urban:{body:'Roboto',heading:'Oswald'}
};
const FONT_CSS='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Manrope:wght@400;500;600;700;800&family=Merriweather:wght@400;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&family=Sarabun:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700;900&family=DM+Sans:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@400;500;600;700&family=EB+Garamond:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&family=Nunito+Sans:wght@400;500;600;700;800&family=Raleway:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&display=swap';
function parseCustom(value){if(!String(value||'').startsWith('custom:'))return null;try{const p=JSON.parse(String(value).slice(7));return p&&p.navy&&p.gold&&p.light&&p.text?p:null}catch(_){return null}}
function rgb(hex){const v=String(hex||'#000000').replace('#','');if(!/^[0-9a-f]{6}$/i.test(v))return '6,29,45';return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16)).join(',')}
function apply(s){if(!s)return;const cfg=s.theme_customization||{};const custom=s.theme_colors&&s.theme_colors.navy?s.theme_colors:parseCustom(s.theme_palette);const base=custom||P[s.theme_palette]||P.cyrela;const p={...base,...(cfg.colors?{navy:cfg.colors.primary,gold:cfg.colors.secondary,goldLight:cfg.colors.accent||cfg.colors.secondary,light:cfg.colors.background,surface:cfg.colors.surface,text:cfg.colors.text,cta:cfg.colors.cta}: {})};const f={...(F[s.font_style]||F.modern),...(cfg.fonts||{})};const style=document.documentElement.style;style.setProperty('--site-heading-transform',cfg.typography?.uppercase?'uppercase':'none');
const vars={'--navy':p.navy,'--navy-dark':p.navyDark||p.navy,'--navy-deep':p.navyDeep||p.navyDark||p.navy,'--navy-rgb':rgb(p.navy),'--gold':p.gold,'--gold-light':p.goldLight||p.gold,'--text':p.text,'--text-rgb':rgb(p.text),'--site-surface':p.surface||p.light,'--site-background':p.light,'--site-footer':p.navyDark||p.navy,'--site-overlay-opacity':String(cfg.overlayOpacity??p.overlayOpacity??0.72),'--site-cta':p.cta||p.navy,'--site-card-radius':(cfg.shape?.cardRadius??8)+'px','--site-button-radius':(cfg.shape?.buttonRadius??20)+'px','--site-heading-weight':String(cfg.typography?.headingWeight??700),'--site-heading-spacing':(cfg.typography?.headingSpacing??0)+'em','--font-body':f.body,'--font-heading':f.heading};
Object.entries(vars).forEach(([k,v])=>style.setProperty(k,v));
const cyrelaStyleId='siteCyrelaControls';
let cyrelaStyle=document.getElementById(cyrelaStyleId);
if(s.theme_palette==='cyrela'){
 if(!cyrelaStyle){cyrelaStyle=document.createElement('style');cyrelaStyle.id=cyrelaStyleId;document.head.appendChild(cyrelaStyle)}
 cyrelaStyle.textContent=`
 .contact,.search-btn,.tab.active,.pagination button.active,.card .btn,.card button,.modal-content .btn-primary,.modal-content button.primary{background:#000!important;border-color:#000!important;color:#fff!important}
 .contact:hover,.search-btn:hover,.tab.active:hover,.pagination button.active:hover,.card .btn:hover,.card button:hover{background:var(--navy-dark,#A20D25)!important;border-color:var(--navy-dark,#A20D25)!important;color:#fff!important}
 .tab{background:#fff!important;border-color:#d8d8d8!important;color:#222!important}.tab.active{background:var(--site-cta,#C8102E)!important;border-color:var(--site-cta,#C8102E)!important;color:#fff!important}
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
if(!document.getElementById('siteThemeTypography')){const st=document.createElement('style');st.id='siteThemeTypography';st.textContent='body,button,input,select,textarea{font-family:var(--font-body),Arial,sans-serif!important}h1,h2,h3,h4,.section-title,.featured h2{font-family:var(--font-heading),Arial,sans-serif!important;font-weight:var(--site-heading-weight,700);letter-spacing:var(--site-heading-spacing,0);text-transform:var(--site-heading-transform,none)}.search,.property-card,.card,.modal-content{background-color:var(--site-surface,#fff);border-radius:var(--site-card-radius,8px)}.search-btn,.contact,.btn-primary{background:var(--site-cta,var(--navy))}button{border-radius:var(--site-button-radius,20px)}';document.head.appendChild(st)}
}
window.applySiteAppearance=apply;
window.loadSiteAppearance=async function(){try{const r=await fetch(U+'/rest/v1/site_settings?select=theme_palette,font_style,theme_customization&id=eq.true',{headers:{apikey:K,Authorization:'Bearer '+K}});if(!r.ok)return;const rows=await r.json();if(rows&&rows[0])apply(rows[0])}catch(e){console.warn('Não foi possível carregar o tema do site.',e)}};
window.loadSiteAppearance();
})();