"""Starting menu. Run: python3 tools/data.py  (writes js/data.js). Prices are in LBP; the live copy is edited in /admin.
None = the price was not on the menu we were given, the site says it is confirmed on WhatsApp."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
B=lambda en,ar:{'en':en,'ar':ar}
M=[]
def add(id,cat,s,en,ar,den,dar,price,img='',best=False,opts=None):
    M.append(dict(id=id,cat=cat,sauce=s,name=B(en,ar),desc=B(den,dar),price=price,opts=opts,img=f'img/m/{img}.webp' if img else '',badge='',best=best,hidden=False,soldout=False))
k=1000
mini=lambda p:[dict(**B('8 pieces','8 حبات'),price=p*k),dict(**B('12 pieces','12 حبة'),price=None),dict(**B('24 pieces','24 حبة'),price=None)]
add('ny','deal','dr','New Year’s offer','عرض راس السنة','One crêpe with the sauce you choose, plus 24 mixed mini pancakes.','كريب وحدة بالصوص يلي بتنقّيه، مع 24 ميني بانكيك مشكّل.',None,'',False,[dict(**B('Nutella','نوتيلا'),price=900*k),dict(**B('White chocolate','شوكولا بيضا'),price=900*k),dict(**B('Lotus','لوتس'),price=900*k)])
M[-1]['img']='img/offer.webp'
add('c-dr','crepe','dr','Dr Crêpe','دكتور كريب','Chocolate and white chocolate, with strawberry, banana and mango.','شوكولا وشوكولا بيضا، مع فريز وموز ومانغا.',700*k,'dr',True)
add('c-nutella','crepe','nutella','Nutella','نوتيلا','A folded crêpe under a full layer of Nutella.','كريب مطوية وفوقها طبقة نوتيلا كاملة.',450*k,'c-nutella')
add('c-lotus','crepe','lotus','Lotus','لوتس','Lotus spread, crushed biscuit and a whole Biscoff on top.','صوص لوتس، بسكوت مطحون وحبة بيسكوف كاملة.',450*k,'lotus',True)
add('c-white','crepe','white','White','شوكولا بيضا','Thick white chocolate, all the way to the edge.','شوكولا بيضا سميكة من الطرف للطرف.',450*k,'c-white')
add('c-kinder','crepe','kinder','Kinder','كيندر','Milk and white chocolate swirl with Kinder pieces.','شوكولا بالحليب وشوكولا بيضا مع قطع كيندر.',550*k,'c-kinder')
add('c-pistachio','crepe','pistachio','Pistachio','فستق حلبي','Pistachio sauce feathered with white chocolate.','صوص فستق حلبي مع خطوط شوكولا بيضا.',500*k,'c-pistachio')
add('c-belgian','crepe','belgian','Belgian','بلجيكية','Belgian chocolate.','شوكولا بلجيكية.',600*k)
add('c-dubai','crepe','dubai','Dubai','دبي','','',700*k)
add('p-dr','mini','dr','Dr Mini','دكتور ميني','Three sauces, with strawberry, banana and mango.','تلات صوصات، مع فريز وموز ومانغا.',None,'drmini',True,mini(350))
add('p-mix','mini','mix','Mix','مشكّل','Nutella, white chocolate and Lotus, side by side.','نوتيلا، شوكولا بيضا ولوتس حد بعض.',None,'p-mix',False,mini(300))
add('p-nutella','mini','nutella','Nutella','نوتيلا','Round minis covered in Nutella.','حبات ميني مغطّايين بالنوتيلا.',None,'p-nutella',False,mini(300))
add('p-lotus','mini','lotus','Lotus','لوتس','Round minis covered in Lotus sauce.','حبات ميني مغطّايين بصوص اللوتس.',None,'p-lotus',False,mini(300))
add('p-pistachio','mini','pistachio','Pistachio','فستق حلبي','Round minis covered in pistachio sauce.','حبات ميني مغطّايين بصوص الفستق.',None,'p-pistachio',False,mini(300))
add('w-kinder','waffle','kinder','Kinder waffle','وافل كيندر','Milk chocolate with Kinder pieces on top.','شوكولا بالحليب مع قطع كيندر.',550*k,'kinderwaffle')
add('w-pistachio','waffle','pistachio','Pistachio waffle','وافل فستق','A waffle under glossy pistachio sauce.','وافل تحت صوص فستق حلبي.',550*k,'w-pistachio')
add('w-lotus','waffle','lotus','Lotus waffle','وافل لوتس','A waffle under warm Lotus sauce.','وافل تحت صوص لوتس.',550*k,'w-lotus')
add('w-white','waffle','white','White waffle','وافل أبيض','A waffle under white chocolate.','وافل تحت شوكولا بيضا.',550*k,'w-white')
add('w-belgian','waffle','belgian','Belgian waffle','وافل بلجيكي','Belgian chocolate.','شوكولا بلجيكية.',650*k,'w-belgian')
add('w-nutella','waffle','nutella','Nutella waffle','وافل نوتيلا','A waffle covered in Nutella.','وافل مغطّى بالنوتيلا.',550*k)
add('w-dubai','waffle','dubai','Dubai waffle','وافل دبي','','',700*k)
add('s-pancake','special','dr','Dr Pancake','دكتور بانكيك','Feathered chocolate, Oreo, Lotus crumbs and strawberry.','شوكولا مخطّطة، أوريو، فتات لوتس وفريز.',700*k,'drpancake',True)
add('s-fettuccine','special','kinder','Fettuccine','فيتوتشيني','Crêpe cut into ribbons, with milk and white chocolate.','كريب مقطّعة شرايح، مع شوكولا بالحليب وشوكولا بيضا.',650*k,'fettuccine')
add('s-brownie','special','nutella','Brownie Roll','رول براوني','Brownie rolled inside, chocolate poured over.','براوني ملفوف من جوّا وشوكولا من فوق.',650*k,'brownie')
add('s-banana','special','belgian','Banana Roll','رول موز','Chocolate roll with sliced banana.','رول شوكولا مع شرحات موز.',550*k,'banana')
C=[dict(id='crepe',en='Crêpes',ar='كريب'),dict(id='mini',en='Minis',ar='ميني'),dict(id='waffle',en='Waffles',ar='وافل'),dict(id='special',en='Specials',ar='سبيشال'),dict(id='deal',en='Offers',ar='العروض')]
off=lambda:{'on':False,'en':'','ar':''}
I=dict(wa='96170937717',phone='70 937 717',insta='dr.crepe.lb',rate=90000,addr=B('Corniche el Mazraa, by Gamal Abdel Nasser Mosque','كورنيش المزرعة، حد جامع جمال عبد الناصر'),map='Gamal Abdel Nasser Mosque Corniche el Mazraa Beirut',announce=off(),closed=off(),delivery=B('',''))
open('js/data.js','w').write('/* Dr. Crêpe: starting menu, prices in Lebanese pounds. The live copy is edited in /admin. */\nwindow.DRC='+json.dumps(dict(cats=C,menu=M,offers=[],info=I),ensure_ascii=False,indent=0)+';\n')
print(len(M),'items')
