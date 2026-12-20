# Builds units.json for Boğaz Vista: 9 villas. Sources on the developer's Drive (folder "Bogaz Vista"):
#  - Drone/Bogaz-Vista-Villa-No.jpg   villa numbers on the site plan
#  - Drone/Site Plan-m2.jpg           plot area of each villa ("Arsa")
#  - Drone/Pools-m2.png               pool area of each villa
#  - Site Plan/1-2-9-sold-BV.jpg      status: 1, 2, 9 sold, 6 reserved, the rest available
#  - Presentation (EN/RU/TR)          room areas of Blue View 2+1 and Elegant 3+1
# The developer has no price list: prices are 0 ("on request") until the manager sets them in the admin panel.
import json,os
here=os.path.dirname(os.path.abspath(__file__))
UPD='2026-12-20'
# Room areas from the presentation (m²). Living area = sum of the rooms, without garage, terraces and pool.
TYPES={
 'bv':{'rooms':'2+1','net':121,'ter':65.7,'roof':40,'garage':'20–25'},   # 12+2+55.5+5+17.5 | 4.5+2+5+17.5 ; terraces 26.5+31.5+7.7
 'el':{'rooms':'3+1','net':154,'ter':21.5,'roof':80,'garage':'18–25'},   # 15.5+32+29.5+3.8 | 8.3+4.5+12.8+22+25.5 ; balcony 21.5 (+ covered terrace 15–50)
}
#   no type plot pool status
V=[(1,'bv',296,16,'s'),(2,'bv',256,22,'s'),(3,'el',380,40,'a'),(4,'el',315,33,'a'),(5,'el',385,40,'a'),
   (6,'el',426,33,'r'),(7,'el',368,33,'a'),(8,'el',410,33,'a'),(9,'el',390,33,'s')]
us=[]
for no,t,plot,pool,st in V:
    T=TYPES[t]
    us.append({'id':str(no),'label':'№ '+str(no),'blk':str(no),'t':t,'rooms':T['rooms'],'floor':'Отдельная вилла · 2 этажа и терраса на крыше',
               'net':T['net'],'ter':T['ter'],'roof':T['roof'],'pool':pool,'plot':plot,'garage':T['garage'],'price':0,'st':st,'upd':UPD})
json.dump({'bv':us},open(os.path.join(here,'units.json'),'w'),ensure_ascii=False,indent=1)
print('ok',len(us),'villas')
