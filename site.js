(() => {
  const R = document.documentElement;
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  R.dataset.theme = get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  // code | name | Home | Comics | Illustration & memes | About | Coming soon
  const T = `en|English|Home|Comics|Illustration & memes|About|Coming soon
hi|हिन्दी|होम|कॉमिक्स|चित्र और मीम|परिचय|जल्द आ रहा है
bn|বাংলা|হোম|কমিকস|চিত্র ও মিম|পরিচিতি|শীঘ্রই আসছে
te|తెలుగు|హోమ్|కామిక్స్|చిత్రాలు & మీమ్స్|గురించి|త్వరలో వస్తుంది
mr|मराठी|मुख्यपृष्ठ|कॉमिक्स|चित्रे आणि मीम्स|आमच्याविषयी|लवकरच येत आहे
ta|தமிழ்|முகப்பு|காமிக்ஸ்|ஓவியங்கள் & மீம்ஸ்|எங்களைப் பற்றி|விரைவில்
gu|ગુજરાતી|હોમ|કોમિક્સ|ચિત્રો અને મીમ્સ|વિશે|ટૂંક સમયમાં
kn|ಕನ್ನಡ|ಮುಖಪುಟ|ಕಾಮಿಕ್ಸ್|ಚಿತ್ರಗಳು & ಮೀಮ್ಸ್|ನಮ್ಮ ಬಗ್ಗೆ|ಶೀಘ್ರದಲ್ಲೇ
ml|മലയാളം|ഹോം|കോമിക്സ്|ചിത്രങ്ങളും മീമുകളും|ഞങ്ങളെക്കുറിച്ച്|ഉടൻ വരുന്നു
pa|ਪੰਜਾਬੀ|ਮੁੱਖ ਪੰਨਾ|ਕਾਮਿਕਸ|ਚਿੱਤਰ ਅਤੇ ਮੀਮ|ਸਾਡੇ ਬਾਰੇ|ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ
or|ଓଡ଼ିଆ|ମୂଳପୃଷ୍ଠା|କମିକ୍ସ|ଚିତ୍ର ଓ ମିମ୍|ଆମ ବିଷୟରେ|ଶୀଘ୍ର ଆସୁଛି
as|অসমীয়া|ঘৰ|কমিকছ|চিত্ৰ আৰু মিম|আমাৰ বিষয়ে|সোনকালে আহিছে
ur|اردو|ہوم|کامکس|تصاویر اور میمز|تعارف|جلد آ رہا ہے
es|Español|Inicio|Cómics|Ilustración y memes|Acerca de|Próximamente
fr|Français|Accueil|BD|Illustrations et mèmes|À propos|Bientôt
de|Deutsch|Start|Comics|Illustrationen & Memes|Über uns|Demnächst
pt|Português|Início|Quadrinhos|Ilustração e memes|Sobre|Em breve
ru|Русский|Главная|Комиксы|Иллюстрации и мемы|О нас|Скоро
zh|中文|首页|漫画|插画与梗图|关于|敬请期待
ja|日本語|ホーム|コミック|イラストとミーム|概要|近日公開
ko|한국어|홈|만화|일러스트와 밈|소개|출시 예정
ar|العربية|الرئيسية|قصص مصورة|رسوم وميمز|من نحن|قريبًا
id|Bahasa Indonesia|Beranda|Komik|Ilustrasi & meme|Tentang|Segera hadir
tr|Türkçe|Ana sayfa|Çizgi roman|İllüstrasyon ve memler|Hakkında|Çok yakında
it|Italiano|Home|Fumetti|Illustrazioni e meme|Chi siamo|Prossimamente
sw|Kiswahili|Mwanzo|Katuni|Michoro na meme|Kuhusu|Inakuja hivi karibuni`.split('\n').map(l => l.split('|'));
  let lang = get('lang') || navigator.language.slice(0, 2);
  if (!T.some(r => r[0] === lang)) lang = 'en';
  window.uiLang = lang;
  // Each work is one folder: info.json (files) + subtitles.json (words per language)
  window.loadWork = async (root, id) => {
    const dir = `${root}/${encodeURIComponent(id)}/`;
    const json = f => fetch(dir + f).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    const [info, subs] = await Promise.all([json('info.json'), json('subtitles.json')]);
    return { ...info, id, dir, words: l => ({ ...subs.en, ...subs[l || window.uiLang] }) };
  };
  window.loadShelf = async root => {
    const ids = await fetch(root + '/list.json').then(r => r.json()).catch(() => []);
    return Promise.all(ids.map(id => loadWork(root, id)));
  };
  addEventListener('DOMContentLoaded', () => {
    document.querySelector('footer')?.insertAdjacentHTML('afterbegin', '<p style="width:100%">Please don’t take anything here too seriously. If you have a problem with any comic, illustration, meme or anything else here, email <a href="mailto:rgn.works.official@gmail.com?subject=Please%20check%20this%20on%20RGN%20Comics">rgn.works.official@gmail.com</a> and we will update or delete it.</p>');
    const nav = document.getElementById('nav'), here = location.pathname.split('/').pop().replace('.html', '') || 'index';
    const links = [['index', './'], ['comics', 'comics.html'], ['gallery', 'gallery.html'], ['about', 'about.html']];
    nav.outerHTML = `<nav class="top"><a class="brand" href="./"><img src="logo.png" alt="">RGN Comics</a><div class="links">${links.map(([k, u], i) =>
      `<a href="${u}" data-t="${i + 2}"${here === k || (here === 'reader' && k === 'comics') ? ' aria-current="page"' : ''}></a>`).join('')}<a href="https://rgnlabs.in">RGN Laboratory</a></div><div><select id="ui" aria-label="Language">${T.map(r => `<option value="${r[0]}">${r[1]}</option>`).join('')}</select> <button id="theme"></button></div></nav>`;
    const ui = document.getElementById('ui'), btn = document.getElementById('theme');
    const say = () => document.querySelectorAll('[data-t]').forEach(e => {
      e.textContent = T.find(r => r[0] === ui.value)[e.dataset.t];
      e.lang = ui.value; e.dir = 'auto';
    });
    const icon = () => { const d = R.dataset.theme === 'dark'; btn.textContent = d ? '☀' : '☾'; btn.setAttribute('aria-label', d ? 'Use light theme' : 'Use dark theme'); };
    ui.value = lang; say(); icon();
    ui.onchange = () => { put('lang', ui.value); window.uiLang = ui.value; say(); dispatchEvent(new Event('lang')); };
    btn.onclick = () => { R.dataset.theme = R.dataset.theme === 'dark' ? 'light' : 'dark'; put('theme', R.dataset.theme); icon(); };
  });
})();
