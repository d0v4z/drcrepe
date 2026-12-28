"""Builds the pages. Run after editing: python3 tools/build.py. Raise V when css or js change."""
import os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=6; SITE='https://drcrepelb.vercel.app/'
e=lambda s:html.escape(s,quote=True)
def T(tag,en,ar,cls='',x=''): return f'<{tag}{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}{" "+x if x else ""} data-en="{e(en)}" data-ar="{e(ar)}">{html.escape(en)}</{tag}>'
S=lambda en,ar:T('span',en,ar)
vb,d=open('tools/logo.txt').read().split('\n')
LOGO=f'<svg class="logo" viewBox="{vb}" role="img" aria-label="Dr. Crêpe"><path fill="currentColor" fill-rule="evenodd" d="{d}"/></svg>'
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300a.5.500 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3z"/></svg>'
BOX='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 10.500h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1zM3.500 10.500 6 4.500h12l2.500 6M9.500 14h5" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/></svg>'
PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.200-7-11.300A7 7 0 0 1 12 3a7 7 0 0 1 7 6.700C19 14.800 12 21 12 21zM12 12.300a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" fill="none" stroke="currentColor" stroke-width="1.700"/></svg>'
POUR='<div class="pour" id="pour" aria-hidden="true"><svg viewBox="0 0 1200 140" preserveAspectRatio="none"><path d="M0 0h1200v38c-40 0-52 22-92 22s-40-14-70-14-26 78-52 78-22-70-56-70-46 20-96 20-54-26-92-26-34 52-62 52-28-46-58-46-58 14-104 14-60-24-98-24-26 88-56 88-30-80-62-80-48 12-90 12S70 46 0 46z"/></svg></div>'
BTN=lambda en,ar,h,c='',x='':f'<a class="btn {c}" href="{h}" {x}>{S(en,ar)}</a>'
def page(path,title,desc,body,cur='',plain=False,noindex=False,cls=''):
    R='../' if '/' in path else ''
    if path=='404.html': R='/'
    out=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" data-r="{R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path.replace("index.html","")}">'}
<meta name="theme-color" content="#0b090a">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}img/og.jpg?v={V}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="{R}fonts/gloock.woff2" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('drc-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}if(sessionStorage.getItem('drc-pour')){{h.classList.add('poured');sessionStorage.removeItem('drc-pour')}}}}catch(e){{}}}})(document.documentElement);window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}}</script>
</head>
<body class="{cls}">
'''
    if not plain: out+=f'''<a class="skip" href="#main">{S('Skip to the page','روح عالصفحة')}</a>
<header class="hd" id="hd"><div class="wrap">
<a class="hm{' on' if cur=='menu' else ''}" href="{R}menu/">{S('Menu','المنيو')}</a><a class="hm hv" href="{R}#visit">{S('Find us','وين نحنا')}</a>
<a class="lg" href="{R or './'}">{LOGO}</a>
<button type="button" class="lang" id="lang" aria-label="العربية">عربي</button><a class="bx" id="bx" href="{R}order/">{BOX}<b id="bxn"></b><span class="vh">{S('Your box','علبتك')}</span></a>
</div></header>
<p class="note" data-lv-annc hidden></p><p class="note red" data-lv-closed hidden></p>
'''
    out+=f'<main id="main">{body}</main>\n'
    if not plain: out+=f'''<footer class="ft"><div class="wrap">
<a class="lg" href="{R or './'}">{LOGO}</a>
<div class="fl"><a href="{R}menu/">{S('Menu','المنيو')}</a><a href="{R}order/">{S('Your box','علبتك')}</a><a data-ig target="_blank" rel="noopener" href="https://www.instagram.com/dr.crepe.lb/">Instagram</a><a data-wa data-hi target="_blank" rel="noopener" href="https://wa.me/96170937717">WhatsApp</a><a data-tel href="tel:+96170937717"><bdi>70 937 717</bdi></a></div>
<p>{S('Corniche el Mazraa, by Gamal Abdel Nasser Mosque.','كورنيش المزرعة، حد جامع جمال عبد الناصر.')} {S('Photos by Dr. Crêpe.','الصور من دكتور كريب.')} <a href="https://yalawebsite.com" target="_blank" rel="noopener">{S('Website by Yalla Website','الموقع من يلا ويبسايت')}</a></p>
</div></footer>
<a class="wa" id="wa" data-wa data-hi target="_blank" rel="noopener" href="https://wa.me/96170937717">{WA}<span class="vh">WhatsApp</span></a>
<a class="bar" id="bar" href="{R}order/" inert><span id="bari"></span><b id="bart"></b></a>
'''
    out+=f'''{POUR}
<p class="vh" id="say" aria-live="polite"></p>
<script src="{R}js/data.js?v={V}"></script>
<script src="{R}js/live.js?v={V}" data-site="drcrepe"></script>
<script src="{R}js/app.js?v={V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path) or '.',exist_ok=True); open(path,'w').write(out)

home=f'''<section class="hero" id="hero">
<div class="hp"><img src="img/t-dr.webp" width="1079" height="1434" alt="Dr Crêpe: chocolate and white chocolate with strawberry, banana and mango, in its box" fetchpriority="high"></div>
<div class="wrap"><div class="ht">
<h1>{T('span','Crêpes, minis and waffles,','كريب، ميني بانكيك ووافل،')} {T('span','drowned in the sauce you pick.','غرقانين بالصوص يلي بتنقّيه.')}</h1>
<p>{S('On Corniche el Mazraa, by Gamal Abdel Nasser Mosque. We deliver, pack to go, or you sit with us.','عكورنيش المزرعة، حد جامع جمال عبد الناصر. منوصّل، بتاخد معك، أو بتقعد عنّا.')}</p>
<div class="cta">{BTN('Order now','اطلب هلّق','menu/','big cr')}{BTN('See the $10 offer','شوف عرض الـ $10','#offer','ghost','data-deal')}</div>
</div></div></section>

<section class="offer" id="offer" data-deal><div class="wrap">
<div class="ot rv">{T('h2','Two boxes for New Year’s, $10.','علبتين لراس السنة، بـ $10.','','id="oh"')}
<p id="od">{S('One crêpe with the sauce you choose, plus 24 mixed mini pancakes.','كريب وحدة بالصوص يلي بتنقّيه، مع 24 ميني بانكيك مشكّل.')}</p>
<fieldset class="chip" id="oc"><legend>{S('Sauce for the crêpe','صوص الكريب')}</legend><div></div></fieldset>
<div class="og"><span class="ac" id="oa"></span><small id="ol"></small></div></div>
<div class="oi rv"><img src="img/offer.webp" width="1500" height="1074" loading="lazy" alt="A Lotus crêpe box and a box of 24 mixed mini pancakes"></div>
</div></section>

<section class="sauce" id="sauce"><div class="wrap">
{T('h2','Which sauce are you?','أي صوص إنت؟','rv')}
<div class="lanes rv" id="lanes" role="tablist"></div>
<div class="stage" id="stage"></div>
<p class="more rv">{S('There is Belgian and Dubai too.','وفي كمان بلجيكية ودبي.')} <a href="menu/">{S('See every flavour','شوف كل النكهات')}</a></p>
</div></section>

<section class="wall" id="wall" aria-label="Menu"></section>

<section class="lid"><div class="wrap">
<div class="lt rv"><p class="say1" lang="ar-Latn" dir="ltr">Pa2ousi ya Cornflakes.</p>
<p>{S('That is what you read when you open the lid. On the outside it says:','هيك مكتوب جوّا الغطا. ومن برّا مكتوب:')}</p>
<p class="say2" dir="ltr">Awal marra bchuf <span lang="ar">حلو</span> byekol <span lang="ar">حلو</span>.</p>
{BTN('Fill a box','عبّي علبة','menu/','big cr')}</div>
<img class="rv" src="img/t-box.webp" width="1079" height="1434" loading="lazy" alt="The closed Dr. Crêpe box">
</div></section>

<section class="visit" id="visit"><img src="img/counter.webp" width="1700" height="586" loading="lazy" alt="The counter at Dr. Crêpe">
<div class="wrap"><div class="rv">{T('h2','Corniche el Mazraa, by Gamal Abdel Nasser Mosque.','كورنيش المزرعة، حد جامع جمال عبد الناصر.')}</div>
<div class="vr rv"><p>{S('Sit in, take a box with you, or have it sent to your door.','اقعد عنّا، خود علبة معك، أو منبعتلك ياها عالبيت.')}</p><p data-lv-delivery hidden></p>
<div class="cta">{BTN('Get directions','كيف بوصل','https://www.google.com/maps/search/?api=1&query=Gamal+Abdel+Nasser+Mosque+Corniche+el+Mazraa+Beirut','','data-map target="_blank" rel="noopener"')}<a class="btn line" data-tel href="tel:+96170937717"><span><bdi>70 937 717</bdi></span></a></div></div></div></section>'''
page('index.html','Dr. Crêpe, crêpes and waffles on Corniche el Mazraa, Beirut','Crêpes from 450,000 LBP, 24 mini pancakes to share and waffles drowned in Nutella, Lotus, pistachio or white chocolate. Delivery, takeaway and dine in on Corniche el Mazraa, Beirut.',home,cls='home')

menu=f'''<section class="mh"><div class="wrap">{T('h1','What are we pouring?','شو منصبّ؟')}
<p>{S('Prices are in dollars, with Lebanese pounds next to them. Pay cash when you get it.','الأسعار بالدولار وحدها بالليرة. بتدفع كاش وقت تستلم.')}</p></div></section>
<nav class="tabs" id="tabs" role="tablist" aria-label="Menu"></nav>
<a class="deal" id="deal" href="../#offer" hidden></a>
<div class="wrap list" id="list" role="tabpanel"></div>
<div class="wrap nx" id="nx"></div>'''
page('menu/index.html','Menu and prices, Dr. Crêpe Beirut','Every crêpe, mini pancake box, waffle and special at Dr. Crêpe, with photos and prices in USD and LBP. Order on WhatsApp.',menu,cur='menu',cls='menu')

R=lambda n,L:''.join(f'<label><input type="radio" name="{n}" value="{v}"{" checked" if not i else ""}>{S(en,ar)}</label>' for i,(v,en,ar) in enumerate(L))
order=f'''<div class="wrap emp" id="emp" hidden>{T('h1','Your box is empty.','علبتك فاضية.')}<p>{S('Pick a crêpe first, then come back to send it.','نقّي كريب أول شي، وبعدين رجاع ابعتها.')}</p>{BTN('Open the menu','افتح المنيو','../menu/','big')}</div>
<form class="wrap ord" id="ord" novalidate hidden>
<section class="ob">{T('h1','In your box','بعلبتك')}<div id="lines"></div><div class="up" id="up"></div>
<div class="tot"><span>{S('Total','المجموع')}</span><b id="tot"></b><small id="lbp"></small></div><p class="fine" id="ask" hidden></p></section>
<section class="of"><fieldset class="seg"><legend>{S('How do you want it?','كيف بدّك ياها؟')}</legend><div>{R('t',[('delivery','Delivery','توصيل'),('takeaway','Takeaway','بمرّ آخدها'),('dinein','Dine in','بقعد عندكن')])}</div></fieldset>
<label class="fd">{S('Name','الاسم')}<input name="n" autocomplete="name"></label>
<label class="fd">{S('Phone','الرقم')}<input name="p" type="tel" inputmode="tel" autocomplete="tel" dir="ltr"></label>
<div id="dl"><label class="fd">{S('Area, street, building, floor','المنطقة، الشارع، البناية، الطابق')}<textarea name="a" rows="2" autocomplete="street-address"></textarea></label>
<button type="button" class="loc" id="loc">{PIN}<span></span></button></div>
<label class="fd">{S('Anything to change? (optional)','بدّك تغيّر شي؟ (إذا في)')}<input name="o"></label>
<p class="err" id="err" role="alert"></p>
<button class="btn big full send">{WA}{S('Send the order on WhatsApp','ابعت الطلب عالواتساب')}</button>
<p class="fine" id="fee"></p><p class="fine" data-lv-delivery hidden></p></section></form>'''
page('order/index.html','Your order, Dr. Crêpe','Send your Dr. Crêpe order on WhatsApp.',order,noindex=True,cls='order')

page('inhousemenu/index.html','Menu, Dr. Crêpe','The Dr. Crêpe menu for tables.',f'<div class="tm"><div class="tl">{LOGO}</div><div id="tbl"></div></div>',plain=True,noindex=True,cls='table')
page('404.html','Page not found, Dr. Crêpe','This page does not exist.',f'''<div class="wrap emp">{T('h1','Nothing in this box.','ما في شي بهالعلبة.')}<p>{S('The page moved or never existed.','الصفحة تغيّرت أو ما كانت موجودة.')}</p>{BTN('Open the menu','افتح المنيو','/menu/','big')}</div>''',noindex=True,cls='nf')
open('robots.txt','w').write('User-agent: *\nDisallow: /admin/\nDisallow: /inhousemenu/\n')
print('built v',V)
