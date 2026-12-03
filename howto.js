// KL standard "how to use" one-liners for the routine video. The app recognises the product type from its name
// (or the step name) and fills the line in; every line can be changed in the app and the change is kept on this iPad.
window.KLHowTo=(function(){
  const TYPES=[
    // [key, label, standard line, test on product name + step]
    ['tretinoin','Tretinoin',"At night only: on clean, completely dry skin, smooth a pea-sized amount over your whole face, then your moisturiser. Start with 2 nights a week, as in your guide.",/\b(tretinoin|retin ?a|retacnyl|airol|treclin|altreno|retin\b)/],
    ['azelaic','Azelaic acid',"Massage a thin layer over the whole area Dr Jodie showed you, not just on single spots. Start once a day, then as advised in your guide.",/\b(azelaic|skinoren|finacea|azelac)/],
    ['pads','Pore pads / exfoliating pads',"Once or twice a week at night, sweep one pad over clean, dry skin, avoiding your eyes. Don’t use them on your tretinoin nights.",/\b(pore pads?|toner pads?|peel(ing)? pads?|exfoliat\w* pads?|pads?)\b/],
    ['vitc','Vitamin C serum',"Every morning, press 3 to 4 drops into clean, dry skin, then follow with your moisturiser and SPF 50.",/\b(vitamin c|vit c|vita c|ascorbic|ascorbyl|c ?serum|c 15|c ?e ferulic)\b/],
    ['ha','Hyaluronic acid serum',"Press 2 to 3 drops into damp skin after cleansing, then seal it in straight away with your moisturiser.",/\b(hyaluronic|hyalu\w*|ha serum|b5 serum)\b/],
    ['oil','Oil or gel-to-oil cleanser',"Massage one pump onto dry skin, then add a splash of water to turn it milky and rinse well.",/\b(cleansing oil|cleansing balm|oil cleans\w*|gel to oil|balm cleans\w*|first cleanse|oil cleanse)\b/],
    ['sleep','Sleeping mask',"Two or three nights a week, smooth a thin layer over your night cream as your very last step, and rinse it off in the morning.",/\b(sleeping (mask|pack)|overnight mask|sleep(ing)? mask)\b/],
    ['spf','SPF',"Every morning, apply two finger-lengths of SPF 50 as your last step, covering your face, neck and ears.",/\b(spf\s?\d*|sun ?screen|sun ?cream|sun ?block|sun serum|sun stick|sun)\b/],
    ['cleanser','Cleanser',"Massage a small amount onto damp skin for about 30 seconds, then rinse with lukewarm water and pat dry.",/\b(cleanser|cleansing|cleanse|face ?wash|wash|foam|foaming|lait)\b/],
    ['toner','Toner',"Pour a few drops into your palms and gently press them into your skin after cleansing. No cotton pad needed.",/\b(toner|toning)\b/],
    ['essence','Essence',"Pat a few drops into your skin after your toner, before your serum.",/\b(essence|first treatment)\b/],
    ['night','Rich night cream',"As your last step at night, warm a small amount between your fingertips and gently press it over your face and neck.",/\b(night cream|rich cream|night|luxe|nuit)\b/],
    ['serum','Serum',"After your toner, press 2 to 3 drops into your skin, then follow with your moisturiser.",/\b(serum|ampoule|ampule|booster|concentrate|drops)\b/],
    ['moist','Moisturiser',"Warm a pea-sized amount between your fingertips, then gently press it into slightly damp skin, from the centre of your face outwards.",/\b(moistur\w*|cream|creme|gel cream|lotion|emulsion|hydrate|barrier)\b/]];
  const KEY='kl-howto-lines';
  let mine={};try{mine=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
  const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,'').replace(/-/g,' ').replace(/[^a-z0-9+]+/g,' ').trim();
  const STEP={cleanse:'cleanser','oil cleanse':'oil',toner:'toner',essence:'essence',serum:'serum',moisturise:'moist',moisturiser:'moist',spf:'spf',exfoliate:'pads',mask:'sleep'};
  const api={
    types:TYPES.map(t=>({key:t[0],label:t[1]})),
    line(key){const t=TYPES.find(x=>x[0]===key);if(!t)return '';return (mine[key]&&mine[key].trim())||t[2]},
    standard(key){const t=TYPES.find(x=>x[0]===key);return t?t[2]:''},
    set(key,v){if(v&&v.trim()&&v.trim()!==api.standard(key))mine[key]=v.trim();else delete mine[key];try{localStorage.setItem(KEY,JSON.stringify(mine))}catch(e){}},
    // product name first; the step name only when the name says nothing
    typeOf(product,step){const n=norm(product);if(n)for(const t of TYPES)if(t[3].test(n))return t[0];
      const s=norm(step);if(STEP[s])return STEP[s];if(s)for(const t of TYPES)if(t[3].test(s))return t[0];return ''},
    // true when the line is one the app filled in (so it may be replaced when the product changes)
    isAuto(how){const h=(how||'').trim();if(!h)return true;return TYPES.some(t=>h===t[2]||h===(mine[t[0]]||'').trim())}
  };
  return api})();
