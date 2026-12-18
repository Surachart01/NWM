// Animated topology walkthroughs for unit 3. Coordinates use the SVG viewBox of each spec.
export const vlanColor={0:'#3d5a80',10:'#2f7f73',20:'#c0672a',bad:'#b3261e',dhcp:'#3d5a80',console:'#6a4c93',po:'#7b4fa8'};
const V10='VLAN 10 · บัญชี',V20='VLAN 20 · การตลาด';

const L5N=[{id:'A1',x:150,y:330,label:'PC-A1',sub:'ยังไม่มี IP',v:10},{id:'A2',x:330,y:330,label:'PC-A2',sub:'ยังไม่มี IP',v:10},{id:'MLS',x:240,y:180,label:'MLS1 · Switch 3560',sub:'DHCP Server ของ PC',w:105},{id:'R1',x:520,y:180,label:'R1 · Router 2911',sub:'มี DHCP ในตัว',w:88},{id:'SRV',x:760,y:180,label:'WEB-SERVER',sub:'203.0.113.10',w:75}],
L5L=[['A1','MLS','Fa0/1',10],['MLS','A2','Fa0/2',10],['MLS','R1','วง 192.168.1.0/24'],['R1','SRV','วง 203.0.113.0/24']],
L5T=[{x:240,y:52,text:'ภายในบริษัท'},{x:760,y:52,text:'อินเทอร์เน็ต (จำลอง)'},{x:385,y:128,text:'MLS1 Gig0/1 = รับจาก R1 (DHCP)'},{x:385,y:150,text:'R1 Gig0/0 = 192.168.1.1'},{x:650,y:128,text:'R1 Gig0/1'},{x:650,y:150,text:'= 203.0.113.1'},{x:240,y:395,text:'interface vlan 10 = 192.168.10.1 (Gateway ของ PC)'}];

const SNN=[{id:'PC',x:120,y:200,label:'PC-A1',sub:'ยังไม่มี IP',w:70},{id:'SW',x:400,y:200,label:'Switch',sub:'',w:80},{id:'OK',x:700,y:85,label:'DHCP Server จริง',sub:'แจก Gateway 192.168.10.1',w:110},{id:'BAD',x:700,y:315,label:'Router บ้าน (ตัวปลอม)',sub:'แจก Gateway 192.168.10.254',w:115,kind:'rogue'}];

export const animSpecs={
access:{title:'เข้าไปตั้งค่า Switch ได้อย่างไร',w:760,h:380,legend:[[vlanColor.console,'สาย Console (ต่อตรงที่ตัวเครื่อง)'],['#9aa89f','สาย LAN (ผ่านเครือข่าย)']],
nodes:[{id:'LT',x:110,y:90,label:'Laptop ช่าง',sub:'โปรแกรม PuTTY',w:72},{id:'SW',x:380,y:200,label:'SW1',sub:'ยังไม่มีชื่อและ IP',w:80},{id:'AD',x:650,y:90,label:'PC ผู้ดูแล',sub:'โต๊ะทำงาน',w:70},{id:'X',x:650,y:310,label:'เครื่องอื่น',sub:'ผู้ไม่ได้รับอนุญาต',w:76}],
links:[['LT','SW','สาย Console','console'],['SW','AD','สาย LAN'],['SW','X','สาย LAN']],
steps:[
{title:'Switch ใหม่แกะกล่อง',text:'Managed Switch ใหม่ส่งข้อมูลได้ทันที แต่ยังไม่มีชื่อ ไม่มีรหัสผ่าน และไม่มี IP สำหรับจัดการ ใครเสียบสายเข้ามาก็แก้ไขค่าได้'},
{moves:[{from:'LT',to:'SW',label:'enable'}],hl:['LT','SW'],title:'ครั้งแรก: ต่อสาย Console',text:'ช่างนำ Laptop ต่อสาย Console เข้ากับพอร์ต Console ของ Switch โดยตรง แล้วเปิดโปรแกรม Terminal เช่น PuTTY ใช้ได้แม้ Switch ยังไม่มี IP ใน Packet Tracer การคลิกแท็บ CLI ก็คือสิ่งนี้'},
{at:'SW',atLabel:'ชื่อ · รหัสผ่าน · IP',subs:{SW:'SW1 · 192.168.1.2'},hl:['SW'],title:'ตั้งค่าพื้นฐาน',text:'ตั้งชื่อ ตั้งรหัสผ่าน และกำหนด IP สำหรับจัดการ แล้วบันทึกค่า งานนี้ทำครั้งเดียวตอนติดตั้ง'},
{moves:[{from:'AD',to:'SW',label:'SSH 192.168.1.2'}],subs:{SW:'SW1 · 192.168.1.2'},hl:['AD'],title:'ครั้งต่อไป: จัดการผ่านเครือข่าย',text:'เมื่อ Switch มี IP แล้ว ผู้ดูแลเข้าจัดการจากโต๊ะทำงานได้ด้วย SSH ซึ่งเข้ารหัสข้อมูล ไม่ต้องเดินไปที่ตู้ Rack'},
{moves:[{from:'SW',to:'AD',label:'Password: · SW1#'}],subs:{SW:'SW1 · 192.168.1.2'},hl:['AD','SW'],title:'หน้าจอเหมือนต่อสาย Console',text:'ถามรหัสผ่านก่อน แล้วได้หน้าจอ CLI แบบเดียวกัน คำสั่งชุดเดียวกันทุกประการ'},
{moves:[{from:'X',to:'SW',label:'ขอเข้าจัดการ',bad:true}],drops:[{at:'SW',label:'ต้องมีรหัสผ่าน · จำกัดเครื่องที่เข้าได้',dx:-260,dy:85}],subs:{SW:'SW1 · 192.168.1.2'},hl:['X'],title:'กันคนที่ไม่ได้รับอนุญาต',text:'นี่คือเหตุผลที่ต้องตั้งรหัสผ่านทันทีตั้งแต่ครั้งแรก และจำกัดเครื่องที่เข้าจัดการได้ด้วย ACL ใน Lab 9'}
]},
gateway:{title:'PC ตัดสินใจอย่างไรว่าจะส่งตรงหรือส่งให้ Gateway',w:760,h:400,legend:[[vlanColor[10],'VLAN 10 · 192.168.10.0/24'],[vlanColor[20],'VLAN 20 · 192.168.20.0/24'],['#5b4636','Trunk']],
nodes:[{id:'R1',x:380,y:75,label:'R1 = Default Gateway',sub:'.10.1 (VLAN 10) · .20.1 (VLAN 20)',w:150},{id:'SW',x:380,y:235,label:'SW1',sub:'',w:58},{id:'A1',x:110,y:235,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'A2',x:650,y:340,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M1',x:650,y:160,label:'PC-M1',sub:'192.168.20.11',v:20}],
links:[['SW','R1','Trunk','trunk'],['A1','SW','',10],['SW','A2','',10],['SW','M1','',20]],
tables:{
same:{title:'PC-A1 คิดก่อนส่ง: นำ IP มา AND กับ Subnet Mask 255.255.255.0',headers:['','IP','Network ที่ได้'],rows:[['ตัวเอง','192.168.10.11','192.168.10.0'],['ปลายทาง PC-A2','192.168.10.12','192.168.10.0 → วงเดียวกัน ส่งตรง']]},
diff:{title:'PC-A1 คิดก่อนส่ง: นำ IP มา AND กับ Subnet Mask 255.255.255.0',headers:['','IP','Network ที่ได้'],rows:[['ตัวเอง','192.168.10.11','192.168.10.0'],['ปลายทาง PC-M1','192.168.20.11','192.168.20.0 → คนละวง ส่งให้ Gateway']]}},
steps:[
{title:'Default Gateway คือประตูทางออกของวง',text:'ทุกเครื่องต้องรู้ IP ของ Default Gateway ใน VLAN ของตัวเอง ในบริษัทนี้ Gateway ของ VLAN 10 คือ 192.168.10.1 และของ VLAN 20 คือ 192.168.20.1 ซึ่งอยู่บน R1 ทั้งคู่'},
{at:'A1',atLabel:'คิดก่อนส่ง',atV:10,table:{name:'same',hl:1},hl:['A1'],title:'ส่งหาเครื่องในวงเดียวกัน',text:'ก่อนส่ง PC นำ IP ของตัวเองและของปลายทางมา AND กับ Subnet Mask ได้ Network เดียวกัน จึงส่งตรงผ่าน Switch'},
{moves:[{from:'A1',to:'SW',label:'ถึง .10.12',v:10}],table:{name:'same',hl:1},hl:['SW'],title:'ส่งตรงผ่าน Switch',text:'ใช้ ARP ถามหา MAC ของ PC-A2 แล้วส่งเฟรมตรงถึงเครื่อง'},
{moves:[{from:'SW',to:'A2',label:'ถึง .10.12',v:10}],table:{name:'same',hl:1},hl:['A2'],title:'ไม่ต้องผ่าน Router',text:'การคุยภายในวงเดียวกันไม่เกี่ยวกับ Router เลย'},
{at:'A1',atLabel:'คิดก่อนส่ง',atV:10,table:{name:'diff',hl:1},hl:['A1'],title:'ส่งหาเครื่องต่างวง',text:'Network ไม่ตรงกัน PC จึงไม่ส่งตรง แต่ส่งให้ Default Gateway 192.168.10.1 โดยใช้ MAC ของ Gateway เป็นปลายทาง ส่วน IP ปลายทางยังเป็น 192.168.20.11'},
{moves:[{from:'A1',to:'SW',label:'ถึง .20.11 ผ่าน GW',v:10}],table:{name:'diff',hl:1},hl:['SW'],title:'ส่งไปหา Gateway',text:'Switch ส่งเฟรมต่อไปทางสาย Trunk ที่ต่อกับ R1'},
{moves:[{from:'SW',to:'R1',label:'ถึง .20.11',tag:'10',v:10}],hl:['R1'],title:'R1 รับจาก VLAN 10',text:'R1 รู้ว่าข้อมูลมาจาก VLAN 10 เพราะแท็ก และดูตาราง Routing ว่าวง 192.168.20.0 อยู่ทางพอร์ตย่อยของ VLAN 20'},
{moves:[{from:'R1',to:'SW',label:'ถึง .20.11',tag:'20',v:20}],hl:['R1'],title:'R1 ส่งต่อไป VLAN 20',text:'นี่คือ Inter-VLAN Routing: Router รับจาก VLAN หนึ่งแล้วส่งออกไปอีก VLAN หนึ่ง'},
{moves:[{from:'SW',to:'M1',label:'ถึง .20.11',v:20}],hl:['A1','M1'],title:'ถึงปลายทาง',text:'สรุป: วงเดียวกันส่งตรง ต่างวงส่งให้ Gateway ถ้าไม่ได้ตั้ง Default Gateway ที่ PC เครื่องนั้นจะคุยได้เฉพาะในวงตัวเอง'}
]},
modes:{title:'เดินระหว่าง "ห้อง" ของ CLI',w:760,h:230,
nodes:[{id:'U',x:95,y:120,label:'Switch>',sub:'User EXEC',w:80},{id:'P',x:285,y:120,label:'Switch#',sub:'Privileged EXEC',w:80},{id:'G',x:475,y:120,label:'Switch(config)#',sub:'Global Config',w:86},{id:'I',x:665,y:120,label:'(config-if)#',sub:'Interface',w:80}],
links:[['U','P'],['P','G'],['G','I']],
steps:[
{at:'U',atLabel:'คุณอยู่ที่นี่',hl:['U'],title:'เริ่มที่ห้องหน้าเคาน์เตอร์',text:'เปิดแท็บ CLI แล้วกด Enter จะอยู่ที่ Switch> ดูข้อมูลได้เล็กน้อย ยังแก้ไขค่าไม่ได้'},
{moves:[{from:'U',to:'P',label:'enable'}],hl:['P'],title:'enable → ห้องผู้ดูแล',text:'Prompt เปลี่ยนจาก > เป็น # ตอนนี้ใช้คำสั่ง show ดูค่าทั้งหมด และบันทึกค่าได้'},
{moves:[{from:'P',to:'G',label:'configure terminal'}],hl:['G'],title:'configure terminal → ห้องเครื่อง',text:'มีคำว่า (config) เพิ่มขึ้น ตอนนี้แก้ไขค่าของทั้งเครื่องได้ เช่น hostname, enable secret, vlan'},
{moves:[{from:'G',to:'I',label:'interface fa0/1'}],hl:['I'],title:'interface → เข้าตู้ของพอร์ต',text:'Prompt เป็น (config-if)# คำสั่งที่พิมพ์ต่อจากนี้มีผลกับพอร์ต Fa0/1 เท่านั้น เช่น switchport access vlan 10'},
{moves:[{from:'I',to:'G',label:'exit'}],hl:['G'],title:'exit → ถอยกลับ 1 ห้อง',text:'exit ถอยออกมาทีละขั้น จากห้องพอร์ตกลับมาห้องเครื่อง'},
{moves:[{from:'G',to:'I',label:'interface fa0/2'}],hl:['I'],title:'เข้าพอร์ตอื่นต่อ',text:'ตั้งค่าพอร์ต Fa0/2 ต่อได้ทันที'},
{moves:[{from:'I',to:'P',label:'end'}],hl:['P'],title:'end → กลับห้องผู้ดูแลทันที',text:'ไม่ว่าอยู่ลึกแค่ไหน end พากลับมาที่ # ในครั้งเดียว ใช้เมื่อตั้งค่าเสร็จ แล้วต่อด้วย write memory เพื่อบันทึก'},
{moves:[{from:'P',to:'U',label:'disable'}],hl:['U'],title:'disable → กลับหน้าเคาน์เตอร์',text:'สรุป: ไปข้างหน้าด้วย enable → configure terminal → interface และถอยกลับด้วย exit, end, disable'}
]},

vlanConcept:{title:'ก่อนและหลังแบ่ง VLAN บน Switch ตัวเดียว',w:760,h:380,legend:[[vlanColor[0],'ยังไม่แบ่ง (VLAN 1 ทั้งหมด)'],[vlanColor[10],'VLAN 10 · บัญชี'],[vlanColor[20],'VLAN 20 · การตลาด']],
nodes:[{id:'SW',x:380,y:190,label:'SW1',sub:'Switch ตัวเดียว',w:70},{id:'A1',x:110,y:85,label:'บัญชี 1',sub:'Fa0/1'},{id:'A2',x:110,y:295,label:'บัญชี 2',sub:'Fa0/2'},{id:'M1',x:650,y:85,label:'การตลาด 1',sub:'Fa0/3'},{id:'M2',x:650,y:295,label:'การตลาด 2',sub:'Fa0/4'}],
links:[['A1','SW'],['A2','SW'],['M1','SW'],['M2','SW']],
steps:[
{title:'เครือข่ายแบน (Flat Network)',text:'บริษัทเสียบทั้งแผนกบัญชีและการตลาดไว้กับ Switch ตัวเดียว ทุกพอร์ตอยู่ VLAN 1 ซึ่งเป็นค่าเริ่มต้น ทุกเครื่องจึงอยู่ในเครือข่ายเดียวกันหมด'},
{moves:[{from:'A1',to:'SW',label:'Broadcast'}],hl:['A1'],title:'บัญชี 1 ส่ง Broadcast',text:'Broadcast คือข้อความที่ส่งถึงทุกเครื่อง เช่น ARP ที่ถามหา MAC หรือ DHCP ที่ถามหา Server เกิดขึ้นตลอดเวลา'},
{moves:[{from:'SW',to:'A2',label:'Broadcast'},{from:'SW',to:'M1',label:'Broadcast'},{from:'SW',to:'M2',label:'Broadcast'}],hl:['A2','M1','M2'],title:'ทุกเครื่องได้รับ',text:'Broadcast ไปถึงทุกเครื่อง รวมถึงแผนกการตลาดที่ไม่เกี่ยวข้อง ถ้าบริษัทมีหลายร้อยเครื่อง Broadcast จะท่วมจนเครือข่ายช้า และข้อมูลของแต่ละแผนกก็ไม่ได้แยกออกจากกัน'},
{nv:{A1:10,A2:10,M1:20,M2:20},lv:{0:10,1:10,2:20,3:20},title:'แบ่ง VLAN = กั้นห้องเสมือน',text:'ตั้งพอร์ตของบัญชีเป็น VLAN 10 และพอร์ตของการตลาดเป็น VLAN 20 ไม่ต้องซื้อ Switch เพิ่มหรือเดินสายใหม่ Switch ตัวเดียวทำงานเหมือนมี 2 ตัวที่ไม่ได้ต่อถึงกัน'},
{nv:{A1:10,A2:10,M1:20,M2:20},lv:{0:10,1:10,2:20,3:20},moves:[{from:'A1',to:'SW',label:'Broadcast',v:10}],hl:['A1'],title:'บัญชี 1 ส่ง Broadcast อีกครั้ง',text:'Switch ดูว่าข้อมูลเข้ามาทางพอร์ตที่อยู่ VLAN อะไร ในที่นี้คือ VLAN 10'},
{nv:{A1:10,A2:10,M1:20,M2:20},lv:{0:10,1:10,2:20,3:20},moves:[{from:'SW',to:'A2',label:'Broadcast',v:10}],drops:[{at:'M1',label:'คนละ VLAN',dx:-60,dy:52},{at:'M2',label:'คนละ VLAN',dx:-60,dy:52}],hl:['A2'],title:'ส่งเฉพาะใน VLAN เดียวกัน',text:'Switch ส่ง Broadcast ไปเฉพาะพอร์ตที่อยู่ VLAN 10 แผนกการตลาดไม่ได้รับเลย เครือข่ายเบาลงและข้อมูลแยกตามแผนก'},
{nv:{A1:10,A2:10,M1:20,M2:20},lv:{0:10,1:10,2:20,3:20},moves:[{from:'A1',to:'SW',label:'ping การตลาด',v:10}],drops:[{at:'SW',label:'ข้าม VLAN ไม่ได้',dy:52}],hl:['A1','M1'],title:'ต่าง VLAN คุยกันตรง ๆ ไม่ได้',text:'แม้อยู่ Switch ตัวเดียวกัน แต่ต่าง VLAN ก็เหมือนอยู่คนละเครือข่าย ถ้าต้องการให้คุยกันต้องส่งผ่าน Router ซึ่งตรวจและควบคุมได้ว่าใครคุยกับใครได้ (Lab 3 และ Lab 9)'}
]},
vlan:{title:'Broadcast ใน VLAN และการติดแท็กบน Trunk',w:760,h:360,legend:[[vlanColor[10],V10],[vlanColor[20],V20],['#5b4636','Trunk (ส่งได้ทุก VLAN)']],
nodes:[{id:'A1',x:90,y:90,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'M1',x:90,y:280,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'S1',x:290,y:185,label:'SW1',sub:'อาคาร 1',w:58},{id:'S2',x:470,y:185,label:'SW2',sub:'อาคาร 2',w:58},{id:'A2',x:670,y:90,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M2',x:670,y:280,label:'PC-M2',sub:'192.168.20.12',v:20}],
links:[['A1','S1','Fa0/1',10],['M1','S1','Fa0/2',20],['S1','S2','Gig0/1 Trunk','trunk'],['S2','A2','Fa0/1',10],['S2','M2','Fa0/2',20]],
steps:[
{title:'สองแผนก สองสี',text:'สีเขียวคือ VLAN 10 แผนกบัญชี สีส้มคือ VLAN 20 แผนกการตลาด เส้นหนาระหว่าง Switch คือ Trunk ที่ส่งได้ทุก VLAN ในสายเส้นเดียว'},
{moves:[{from:'A1',to:'S1',label:'ARP',v:10}],hl:['A1'],title:'PC-A1 ถามหา PC-A2',text:'PC-A1 ส่ง ARP แบบ Broadcast เข้าพอร์ต Fa0/1 ซึ่งอยู่ VLAN 10'},
{moves:[{from:'S1',to:'S2',label:'ARP',tag:'10',v:10}],drops:[{at:'M1',label:'คนละ VLAN ไม่ได้รับ',dx:-40,dy:56}],hl:['S1'],title:'SW1 ส่งเฉพาะ VLAN 10 และติดแท็ก',text:'SW1 ส่ง Broadcast เฉพาะพอร์ต VLAN 10 และพอร์ต Trunk ก่อนออก Trunk จะติดแท็ก 802.1Q หมายเลข 10 ส่วน PC-M1 ไม่ได้รับเลย'},
{moves:[{from:'S2',to:'A2',label:'ARP',v:10}],drops:[{at:'M2',label:'คนละ VLAN ไม่ได้รับ',dx:-120,dy:56}],hl:['S2'],title:'SW2 อ่านแท็ก แล้วถอดออก',text:'SW2 เห็นแท็ก 10 จึงส่งต่อเฉพาะพอร์ต VLAN 10 และถอดแท็กออกก่อนถึง PC-A2 เครื่องลูกข่ายจึงไม่ต้องรู้จักแท็กเลย'},
{moves:[{from:'A2',to:'S2',label:'ตอบกลับ',v:10}],hl:['A2'],title:'PC-A2 ตอบกลับ',text:'PC-A2 ตอบ MAC ของตัวเองกลับไปหา PC-A1'},
{moves:[{from:'S2',to:'S1',label:'ตอบกลับ',tag:'10',v:10}],hl:['S2'],title:'ข้าม Trunk พร้อมแท็ก 10',text:'ทุกครั้งที่ข้อมูลวิ่งบน Trunk จะมีแท็กบอก VLAN เสมอ'},
{moves:[{from:'S1',to:'A1',label:'ตอบกลับ',v:10}],hl:['A1','A2'],title:'สำเร็จ: VLAN เดียวกันข้าม Switch ได้',text:'PC-A1 และ PC-A2 อยู่คนละอาคาร แต่อยู่ VLAN เดียวกัน จึงคุยกันได้ผ่านสาย Trunk'},
{moves:[{from:'A1',to:'S1',label:'ping',v:10}],drops:[{at:'S1',label:'ไม่มี Router ไปต่อไม่ได้',dy:58}],hl:['A1','M1'],title:'ลอง ping ไป PC-M1',text:'PC-M1 อยู่ VLAN 20 และคนละวง IP ต้องส่งผ่าน Default Gateway แต่ยังไม่มี Router ข้อมูลจึงไปไม่ถึง Lab 3 จะแก้ปัญหานี้'}
]},

intervlan:{title:'Router-on-a-stick: ข้อมูลข้าม VLAN วิ่งผ่านเส้นทางใด',w:760,h:420,legend:[[vlanColor[10],V10],[vlanColor[20],V20],['#5b4636','Trunk (ส่งได้ทุก VLAN)']],
nodes:[{id:'R1',x:230,y:70,label:'R1 = Default Gateway',sub:'Gig0/0.10 = .10.1 · Gig0/0.20 = .20.1',w:170},{id:'S1',x:230,y:215,label:'SW1',sub:'อาคาร 1',w:58},{id:'S2',x:530,y:215,label:'SW2',sub:'อาคาร 2',w:58},{id:'A1',x:85,y:345,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'M1',x:300,y:345,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'A2',x:460,y:345,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M2',x:680,y:345,label:'PC-M2',sub:'192.168.20.12',v:20}],
links:[['S1','R1','Gig0/2 – Gig0/0 Trunk','trunk'],['S1','S2','Gig0/1 Trunk','trunk'],['A1','S1','Fa0/1',10],['S1','M1','Fa0/2',20],['A2','S2','Fa0/1',10],['S2','M2','Fa0/2',20]],
tables:{
a1:{title:'PC-A1 คิดก่อนส่ง: นำ IP มา AND กับ Subnet Mask 255.255.255.0',headers:['','IP','Network ที่ได้'],rows:[['ตัวเอง PC-A1','192.168.10.11','192.168.10.0'],['ปลายทาง PC-M1','192.168.20.11','192.168.20.0 → คนละวง ส่งให้ Gateway 192.168.10.1']]},
a2:{title:'PC-A2 คิดก่อนส่ง: นำ IP มา AND กับ Subnet Mask 255.255.255.0',headers:['','IP','Network ที่ได้'],rows:[['ตัวเอง PC-A2','192.168.10.12','192.168.10.0'],['ปลายทาง PC-M2','192.168.20.12','192.168.20.0 → คนละวง ส่งให้ Gateway 192.168.10.1']]},
tr:{title:'ผลคำสั่ง tracert 192.168.20.11 บน PC-A1',headers:['Hop','IP ที่ตอบ','คืออะไร'],rows:[['1','192.168.10.1','Gateway ของ VLAN 10 คือ R1 Gig0/0.10'],['2','192.168.20.11','ปลายทาง PC-M1']]}},
steps:[
{title:'ผังเดียวกับไฟล์ Lab 3',text:'นำผัง Lab 2 มาเพิ่ม R1 ต่อที่ SW1 พอร์ต Gig0/2 สายระหว่าง SW1 กับ R1 และสายระหว่าง SW1 กับ SW2 เป็น Trunk ส่วน R1 มีพอร์ตย่อย .10 และ .20 เป็น Default Gateway ของแต่ละ VLAN'},
{at:'A1',atLabel:'คิดก่อนส่ง',atV:10,table:{name:'a1',hl:1},hl:['A1'],title:'กรณีที่ 1: PC-A1 ping PC-M1',text:'ก่อนส่ง PC-A1 ตรวจว่าปลายทางอยู่วงเดียวกันหรือไม่ ผลคือคนละวง จึงไม่ส่งตรง แต่ส่งให้ Default Gateway 192.168.10.1'},
{moves:[{from:'A1',to:'S1',label:'ping .20.11',v:10}],hl:['A1','S1'],title:'ช่วงที่ 1: PC-A1 ถึง SW1',text:'ข้อมูลเข้าพอร์ต Fa0/1 ของ SW1 ซึ่งเป็น Access Port ของ VLAN 10 ยังไม่มีแท็ก'},
{moves:[{from:'S1',to:'R1',label:'ping .20.11',tag:'10',v:10}],hl:['S1','R1'],title:'ช่วงที่ 2: SW1 ส่งขึ้น Trunk ไป R1',text:'SW1 ติดแท็ก 10 แล้วส่งขึ้นสาย Trunk R1 รับที่พอร์ตย่อย Gig0/0.10 เพราะตั้ง encapsulation dot1Q 10 ไว้'},
{at:'R1',atLabel:'ดูตาราง Routing',atV:20,hl:['R1'],title:'R1 ตัดสินใจ',text:'R1 ดูตาราง Routing พบบรรทัด C 192.168.20.0/24 ต่อตรงที่ Gig0/0.20 จึงส่งออกทางพอร์ตย่อยนั้น ขั้นนี้คือ Inter-VLAN Routing'},
{moves:[{from:'R1',to:'S1',label:'ping .20.11',tag:'20',v:20}],hl:['R1','S1'],title:'ช่วงที่ 3: R1 ส่งกลับลงสายเส้นเดิม',text:'ข้อมูลลงมาทางสายเส้นเดิม แต่เปลี่ยนเป็นแท็ก 20 สีของข้อมูลเปลี่ยนจากเขียวเป็นส้ม แปลว่าย้ายจาก VLAN 10 ไป VLAN 20 แล้ว'},
{moves:[{from:'S1',to:'M1',label:'ping .20.11',v:20}],hl:['A1','M1'],title:'ช่วงที่ 4: ถึง PC-M1',text:'SW1 อ่านแท็ก 20 ถอดแท็กออก แล้วส่งออกพอร์ต Fa0/2 ของ VLAN 20 ขากลับ PC-M1 จะส่งให้ Gateway 192.168.20.1 แล้ววิ่งย้อนทางเดิม'},
{table:{name:'tr',hl:0},hl:['R1','M1'],notes:[{x:585,y:80,text:'tracert เห็น 2 Hop'},{x:585,y:104,text:'Hop 1 = R1 · Hop 2 = PC-M1'}],title:'ทำไม tracert จึงเห็น 2 Hop',text:'Hop คือ Router ที่ข้อมูลผ่าน Hop แรกคือ R1 ซึ่งตอบด้วย IP Gateway 192.168.10.1 Hop ที่สองคือปลายทาง Switch ไม่นับเป็น Hop เพราะทำงานที่ Layer 2'},
{at:'A2',atLabel:'คิดก่อนส่ง',atV:10,table:{name:'a2',hl:1},hl:['A2','M2'],title:'กรณีที่ 2: PC-A2 ping PC-M2',text:'สองเครื่องนี้ต่อกับ SW2 ตัวเดียวกัน แต่อยู่คนละ VLAN ลองทายก่อนว่าข้อมูลจะวิ่งตรงผ่าน SW2 หรือไม่'},
{moves:[{from:'A2',to:'S2',label:'ping .20.12',v:10}],hl:['A2','S2'],title:'ช่วงที่ 1: PC-A2 ถึง SW2',text:'PC-A2 ส่งให้ Gateway 192.168.10.1 ซึ่งอยู่บน R1 ไม่ได้อยู่บน SW2'},
{moves:[{from:'S2',to:'S1',label:'ping .20.12',tag:'10',v:10}],hl:['S2','S1'],title:'ช่วงที่ 2: ข้าม Trunk ไป SW1',text:'SW2 ไม่มีทางส่งข้าม VLAN เอง จึงส่งขึ้น Trunk ไป SW1 พร้อมแท็ก 10'},
{moves:[{from:'S1',to:'R1',label:'ping .20.12',tag:'10',v:10}],hl:['S1','R1'],title:'ช่วงที่ 3: SW1 ส่งต่อไป R1',text:'R1 รับที่ Gig0/0.10'},
{moves:[{from:'R1',to:'S1',label:'ping .20.12',tag:'20',v:20}],hl:['R1'],title:'ช่วงที่ 4: R1 เปลี่ยนเป็น VLAN 20',text:'R1 ส่งออก Gig0/0.20 ด้วยแท็ก 20'},
{moves:[{from:'S1',to:'S2',label:'ping .20.12',tag:'20',v:20}],hl:['S1','S2'],title:'ช่วงที่ 5: ข้าม Trunk กลับไป SW2',text:'SW1 ส่งข้อมูลแท็ก 20 กลับไปทาง Trunk ที่ต่อกับ SW2'},
{moves:[{from:'S2',to:'M2',label:'ping .20.12',v:20}],hl:['A2','M2'],title:'ช่วงที่ 6: ถึง PC-M2',text:'สองเครื่องอยู่ Switch ตัวเดียวกัน แต่ข้อมูลต้องวิ่งไปถึง R1 แล้วกลับมา 6 ช่วง เพราะการข้าม VLAN ต้องผ่าน Router เสมอ'},
{moves:[{from:'A1',to:'S1',label:'ping .20.11',v:10}],drops:[{at:'S1',label:'ไปต่อไม่ได้',dx:-150,dy:-10}],notes:[{x:585,y:80,text:'สาเหตุที่พบบ่อย'},{x:585,y:104,text:'ลืม Gateway ที่ PC · ลืม no shutdown ที่ R1'},{x:585,y:128,text:'พอร์ต SW1 ที่ต่อ R1 ไม่ใช่ Trunk'}],hl:['A1'],title:'ถ้า ping ข้าม VLAN ไม่ได้',text:'ให้ตรวจตามเส้นทางข้อมูล เริ่มจาก ping Gateway ของตัวเองก่อน ถ้าไม่ได้ ปัญหาอยู่ระหว่าง PC กับ R1 ถ้า ping Gateway ได้ แต่ ping เครื่องปลายทางไม่ได้ ให้ตรวจ Gateway ของเครื่องปลายทาง'}
]},

routing:{title:'Router ค้นตาราง Routing ก่อนส่งทุกครั้ง',w:760,h:250,
nodes:[{id:'A1',x:85,y:130,label:'PC-A1',sub:'192.168.10.11',w:70},{id:'R1',x:290,y:130,label:'R1',sub:'สำนักงานใหญ่',w:62},{id:'R2',x:480,y:130,label:'R2',sub:'สาขา',w:62},{id:'B1',x:680,y:130,label:'PC-B1',sub:'192.168.30.11',w:70}],
links:[['A1','R1','ผ่าน SW1'],['R1','R2','192.168.100.0/24'],['R2','B1','ผ่าน SW3']],
tables:{
R1a:{title:'ตาราง Routing ของ R1 (ก่อนเพิ่มเส้นทาง)',headers:['รหัส','วงปลายทาง','ส่งออกทาง'],rows:[['C','192.168.10.0/24','Gig0/0.10'],['C','192.168.20.0/24','Gig0/0.20'],['C','192.168.100.0/24','Gig0/1'],['–','192.168.30.0/24 ?','ไม่มีในตาราง']]},
R1b:{title:'ตาราง Routing ของ R1 (หลังเพิ่ม Static Route)',headers:['รหัส','วงปลายทาง','ส่งออกทาง'],rows:[['C','192.168.10.0/24','Gig0/0.10'],['C','192.168.20.0/24','Gig0/0.20'],['C','192.168.100.0/24','Gig0/1'],['S','192.168.30.0/24','via 192.168.100.2 (R2)']]},
R2:{title:'ตาราง Routing ของ R2',headers:['รหัส','วงปลายทาง','ส่งออกทาง'],rows:[['C','192.168.30.0/24','Gig0/0'],['C','192.168.100.0/24','Gig0/1'],['S*','0.0.0.0/0 (ทุกวงที่ไม่รู้จัก)','via 192.168.100.1 (R1)']]}},
steps:[
{table:{name:'R1a'},title:'ส่งจากสำนักงานใหญ่ไปสาขา',text:'PC-A1 ต้องการ ping PC-B1 ที่สาขา วง 192.168.30.0/24'},
{moves:[{from:'A1',to:'R1',label:'ping'}],hl:['R1'],table:{name:'R1a',hl:3},title:'R1 ค้นตาราง',text:'R1 หาบรรทัดที่ตรงกับวง 192.168.30.0 ในตาราง Routing'},
{at:'R1',atLabel:'ping',drops:[{at:'R1',label:'ไม่รู้จักวงนี้ → ทิ้ง'}],hl:['R1'],table:{name:'R1a',hl:3},title:'ยังไม่มีเส้นทาง → ทิ้งข้อมูล',text:'R1 รู้จักเฉพาะวงที่ต่อตรง (รหัส C) จึงทิ้งข้อมูล PC-A1 เห็น Request timed out หรือ Destination host unreachable'},
{at:'R1',atLabel:'ip route ...',hl:['R1'],table:{name:'R1b',hl:3},title:'เพิ่ม Static Route บน R1',text:'ผู้ดูแลพิมพ์ ip route 192.168.30.0 255.255.255.0 192.168.100.2 ตารางมีบรรทัดรหัส S เพิ่มขึ้น'},
{moves:[{from:'R1',to:'R2',label:'ping'}],hl:['R1'],table:{name:'R1b',hl:3},title:'R1 ส่งต่อให้ R2',text:'ตอนนี้ R1 รู้แล้วว่าวง 192.168.30.0 ต้องส่งให้ 192.168.100.2'},
{moves:[{from:'R2',to:'B1',label:'ping'}],hl:['R2'],table:{name:'R2',hl:0},title:'R2 ส่งให้ PC-B1',text:'วง 192.168.30.0 ต่อตรงกับ R2 (รหัส C) จึงส่งถึงปลายทางได้'},
{moves:[{from:'B1',to:'R2',label:'ตอบกลับ'}],hl:['B1'],table:{name:'R2',hl:2},title:'ขากลับต้องมีเส้นทางด้วย',text:'คำตอบไปที่ 192.168.10.11 ซึ่ง R2 ไม่ได้ต่อตรง R2 จึงใช้ Default Route (S*)'},
{moves:[{from:'R2',to:'R1',label:'ตอบกลับ'}],hl:['R2'],table:{name:'R2',hl:2},title:'R2 ส่งตาม Default Route',text:'ทุกวงที่ R2 ไม่รู้จัก ส่งไปหา R1 ทั้งหมด'},
{moves:[{from:'R1',to:'A1',label:'ตอบกลับ'}],hl:['A1','B1'],table:{name:'R1b',hl:0},title:'สำเร็จทั้งขาไปและขากลับ',text:'ping ผ่านเมื่อมีเส้นทางครบทั้งสองทิศ ถ้าเพิ่มเส้นทางฝั่งเดียว ข้อมูลจะไปถึงแต่คำตอบกลับไม่ถึง'}
]},

staticDynamic:{title:'Static Route กับ Dynamic Routing เมื่อสายหลักขาด',w:760,h:370,legend:[[vlanColor[0],'ข้อมูล ping'],[vlanColor[20],'ข้อความ OSPF ที่ Router แลกเส้นทางกัน'],[vlanColor.bad,'สายขาด']],
nodes:[{id:'A1',x:75,y:150,label:'PC-A1',sub:'192.168.10.11'},{id:'R1',x:230,y:150,label:'R1',sub:'สำนักงานใหญ่',w:58},{id:'R3',x:380,y:300,label:'R3',sub:'เส้นทางสำรอง',w:58},{id:'R2',x:530,y:150,label:'R2',sub:'สาขา',w:58},{id:'B1',x:690,y:150,label:'PC-B1',sub:'192.168.30.11'}],
links:[['A1','R1',''],['R1','R2','เส้นทางหลัก'],['R1','R3','สำรอง'],['R3','R2','สำรอง'],['R2','B1','']],
tables:{
s1:{title:'ตาราง Routing ของ R1 · ผู้ดูแลพิมพ์เอง (Static)',headers:['รหัส','วงปลายทาง','ส่งต่อให้'],rows:[['S','192.168.30.0/24','R2 (เส้นทางหลัก)']]},
s2:{title:'ตาราง Routing ของ R1 · ผู้ดูแลพิมพ์แก้ใหม่',headers:['รหัส','วงปลายทาง','ส่งต่อให้'],rows:[['S','192.168.30.0/24','R3 (เส้นทางสำรอง)']]},
o0:{title:'ตาราง Routing ของ R1 · Router เรียนรู้เอง (OSPF)',headers:['รหัส','วงปลายทาง','ส่งต่อให้'],rows:[['–','ยังไม่มีเส้นทาง','–']]},
o1:{title:'ตาราง Routing ของ R1 · Router เรียนรู้เอง (OSPF)',headers:['รหัส','วงปลายทาง','ส่งต่อให้'],rows:[['O','192.168.30.0/24','R2 (ทางที่สั้นที่สุด)']]},
o2:{title:'ตาราง Routing ของ R1 · OSPF คำนวณใหม่เอง',headers:['รหัส','วงปลายทาง','ส่งต่อให้'],rows:[['O','192.168.30.0/24','R3 (ทางที่เหลืออยู่)']]}},
steps:[
{title:'สองเส้นทางไปสาขา',text:'จากสำนักงานใหญ่ไปสาขามีสองเส้นทาง คือเส้นทางหลักผ่าน R1 ไป R2 โดยตรง และเส้นทางสำรองที่อ้อมผ่าน R3 ภาพนี้เปรียบเทียบว่าเมื่อสายหลักขาด Static Route กับ Dynamic Routing ทำงานต่างกันอย่างไร'},
{at:'R1',atLabel:'ผู้ดูแลพิมพ์ ip route',hl:['R1'],table:{name:'s1',hl:0},title:'แบบที่ 1 Static Route: ผู้ดูแลพิมพ์เอง',text:'ผู้ดูแลพิมพ์เส้นทางไปวง 192.168.30.0 ให้ส่งต่อให้ R2 Router จะทำตามที่พิมพ์ไว้ทุกประการ ไม่ตรวจเองว่าเส้นทางยังใช้ได้หรือไม่'},
{moves:[{from:'R1',to:'R2',label:'ping'}],hl:['R1','R2'],table:{name:'s1',hl:0},title:'ใช้งานได้ตามปกติ',text:'ข้อมูลจาก PC-A1 วิ่งผ่านเส้นทางหลักไปถึงสาขา'},
{down:[1],hl:['R1','R2'],table:{name:'s1',hl:0},title:'สายหลักขาด',text:'สายระหว่าง R1 กับ R2 ขาด แต่ตาราง Routing ของ R1 ยังเหมือนเดิม เพราะเป็นค่าที่ผู้ดูแลพิมพ์ไว้'},
{down:[1],moves:[{from:'A1',to:'R1',label:'ping'}],drops:[{at:'R1',label:'ตารางยังชี้ไป R2 → ส่งไม่ได้',dx:-200,dy:62}],hl:['R1'],table:{name:'s1',hl:0},title:'ส่งไม่ถึง แม้มีเส้นทางสำรอง',text:'R1 ยังพยายามส่งไป R2 ตามตาราง ทั้งที่มีเส้นทางผ่าน R3 อยู่ สาขาใช้งานไม่ได้จนกว่าผู้ดูแลจะแก้ไข'},
{down:[1],at:'R1',atLabel:'ผู้ดูแลแก้ ip route',hl:['R1'],table:{name:'s2',hl:0},title:'ผู้ดูแลต้องแก้เอง',text:'ผู้ดูแลต้องรู้ปัญหาก่อน แล้วเข้าไปพิมพ์เส้นทางใหม่ให้ส่งไป R3 ระหว่างที่ยังไม่แก้ เครือข่ายใช้งานไม่ได้ นี่คือข้อจำกัดของ Static Route'},
{table:{name:'o0',hl:0},title:'แบบที่ 2 Dynamic Routing (OSPF)',text:'ต่อสายกลับเป็นปกติ แล้วเปลี่ยนมาใช้ OSPF ผู้ดูแลไม่ต้องพิมพ์เส้นทางทีละบรรทัด เพียงสั่งให้ Router แต่ละตัวประกาศวงที่ตนต่ออยู่'},
{moves:[{from:'R2',to:'R1',label:'OSPF',v:20},{from:'R2',to:'R3',label:'OSPF',v:20}],hl:['R1','R2','R3'],table:{name:'o1',hl:0},title:'Router แลกเส้นทางกันเอง',text:'R2 บอก Router ข้างเคียงว่าตนต่อกับวง 192.168.30.0 R1 จึงเรียนรู้เส้นทางเอง และเลือกเส้นทางที่ดีที่สุดคือส่งตรงให้ R2 บรรทัดนี้มีรหัส O'},
{moves:[{from:'R1',to:'R2',label:'ping'}],hl:['R1','R2'],table:{name:'o1',hl:0},title:'ใช้งานได้ตามปกติ',text:'ข้อมูลวิ่งผ่านเส้นทางหลักเหมือนแบบ Static'},
{down:[1],at:'R1',atLabel:'คำนวณเส้นทางใหม่',atV:20,hl:['R1'],table:{name:'o2',hl:0},title:'สายหลักขาด Router ปรับตัวเอง',text:'R1 ตรวจพบว่าสายไป R2 ขาด จึงคำนวณเส้นทางใหม่เองภายในไม่กี่วินาที ตารางเปลี่ยนเป็นส่งต่อให้ R3 โดยผู้ดูแลไม่ต้องพิมพ์อะไร'},
{down:[1],moves:[{from:'R1',to:'R3',label:'ping'}],hl:['R1','R3'],table:{name:'o2',hl:0},title:'อ้อมผ่านเส้นทางสำรอง',text:'ข้อมูลวิ่งไปทาง R3'},
{down:[1],moves:[{from:'R3',to:'R2',label:'ping'}],hl:['R3','R2'],table:{name:'o2',hl:0},title:'ถึงสาขา',text:'R3 ส่งต่อให้ R2'},
{down:[1],moves:[{from:'R2',to:'B1',label:'ping'}],hl:['A1','B1'],table:{name:'o2',hl:0},title:'สรุป',text:'Static Route ง่ายและควบคุมได้ชัดเจน แต่เมื่อเส้นทางเปลี่ยนต้องแก้เอง เหมาะกับเครือข่ายเล็กหรือสาขาที่มีทางออกทางเดียว Dynamic Routing ปรับตัวเองอัตโนมัติ เหมาะกับเครือข่ายใหญ่ที่มีหลายเส้นทาง'}
]},

recap:{title:'ข้อมูลวิ่งอย่างไร: ห้องเดียวกัน ข้ามห้อง และข้ามไปสาขา',w:860,h:420,legend:[[vlanColor[10],'ห้องเขียว · VLAN 10 บัญชี'],[vlanColor[20],'ห้องส้ม · VLAN 20 การตลาด'],['#5b4636','Trunk'],[vlanColor[0],'ข้อมูลที่ออกไปสาขา']],
nodes:[{id:'R1',x:300,y:95,label:'R1 = ประตู',sub:'มีสมุดบอกทาง',w:80},{id:'S1',x:300,y:230,label:'SW1 = ทางเดิน',sub:'',w:66},{id:'A1',x:110,y:365,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'A2',x:300,y:365,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M1',x:490,y:365,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'R2',x:600,y:95,label:'R2',sub:'ตึกสาขา',w:70},{id:'B1',x:790,y:95,label:'PC-B1',sub:'192.168.30.11'}],
links:[['S1','R1','Trunk','trunk'],['A1','S1','',10],['A2','S1','',10],['S1','M1','',20],['R1','R2','สายระหว่างตึก'],['R2','B1','']],
tables:{
r1a:{title:'สมุดบอกทางของ R1 (คำสั่ง show ip route)',headers:['รหัส','ปลายทาง','ไปทางไหน'],rows:[['C','192.168.10.0 ห้องเขียว','ต่ออยู่กับตัวเอง'],['C','192.168.20.0 ห้องส้ม','ต่ออยู่กับตัวเอง'],['C','192.168.100.0 สายไป R2','ต่ออยู่กับตัวเอง'],['–','192.168.30.0 สาขา','ไม่มีในบันทึก']]},
r1b:{title:'สมุดบอกทางของ R1 หลังเขียน Static Route',headers:['รหัส','ปลายทาง','ไปทางไหน'],rows:[['C','192.168.10.0 ห้องเขียว','ต่ออยู่กับตัวเอง'],['C','192.168.20.0 ห้องส้ม','ต่ออยู่กับตัวเอง'],['C','192.168.100.0 สายไป R2','ต่ออยู่กับตัวเอง'],['S','192.168.30.0 สาขา','ส่งให้ R2 (192.168.100.2)']]},
r2:{title:'สมุดบอกทางของ R2',headers:['รหัส','ปลายทาง','ไปทางไหน'],rows:[['C','192.168.30.0 สาขา','ต่ออยู่กับตัวเอง'],['C','192.168.100.0 สายไป R1','ต่ออยู่กับตัวเอง'],['S*','ทุกที่ที่ไม่รู้จัก (0.0.0.0/0)','ส่งให้ R1 (192.168.100.1)']]}},
steps:[
{title:'ภาพเดียวที่ต้องจำ',text:'VLAN คือห้องของแต่ละแผนก Switch คือทางเดินภายในตึก Router คือประตูระหว่างห้องและทางออกไปตึกอื่น และ Router มีสมุดบอกทางที่เรียกว่าตาราง Routing'},
{moves:[{from:'A1',to:'S1',label:'ถึง A2',v:10}],hl:['A1','A2'],title:'กรณีที่ 1: คุยกับคนในห้องเดียวกัน',text:'PC-A1 กับ PC-A2 อยู่ห้องเขียวเหมือนกัน ข้อมูลเดินไปตามทางเดินคือ Switch'},
{moves:[{from:'S1',to:'A2',label:'ถึง A2',v:10}],hl:['A1','A2'],title:'ถึงเลย ไม่ต้องผ่านประตู',text:'คุยกันในห้องเดียวกันไม่เกี่ยวกับ Router เลย นี่คือสิ่งที่ทำได้ตั้งแต่ Lab 2'},
{at:'A1',atLabel:'M1 อยู่คนละห้อง',atV:10,hl:['A1','M1'],title:'กรณีที่ 2: คุยกับคนต่างห้อง',text:'PC-A1 ดูแล้วว่า PC-M1 อยู่คนละวง จึงต้องเดินออกทางประตูห้องตัวเองก่อน ประตูนี้คือ Default Gateway 192.168.10.1 ที่ตั้งไว้ในเครื่อง'},
{moves:[{from:'A1',to:'S1',label:'ถึง M1',v:10}],hl:['A1','S1'],title:'เดินไปที่ประตู',text:'ข้อมูลยังเป็นสีเขียว เพราะยังอยู่ในห้องเขียว'},
{moves:[{from:'S1',to:'R1',label:'ถึง M1',tag:'10',v:10}],hl:['R1'],title:'ถึงประตูห้องเขียว',text:'Switch ส่งขึ้นสาย Trunk ไปหา R1 ป้ายแท็ก 10 บอกว่ามาจากห้องเขียว'},
{moves:[{from:'R1',to:'S1',label:'ถึง M1',tag:'20',v:20}],hl:['R1'],title:'R1 พาเข้าประตูห้องส้ม',text:'R1 เปลี่ยนเป็นแท็ก 20 แล้วส่งกลับลงสายเส้นเดิม สีของข้อมูลเปลี่ยนจากเขียวเป็นส้ม จุดนี้คือ Inter-VLAN Routing'},
{moves:[{from:'S1',to:'M1',label:'ถึง M1',v:20}],hl:['A1','M1'],title:'ถึง PC-M1 (Lab 3)',text:'สรุป: ข้ามห้องต้องผ่านประตูเสมอ ถ้าเครื่องไม่ได้ตั้ง Default Gateway ก็จะหาประตูไม่เจอ'},
{moves:[{from:'S1',to:'R1',label:'ถึง B1',tag:'10',v:10}],hl:['A1','B1'],table:{name:'r1a',hl:3},title:'กรณีที่ 3: ส่งไปตึกสาขา',text:'PC-A1 ต้องการส่งถึง PC-B1 ที่สาขา ข้อมูลออกประตู R1 เหมือนกรณีที่ 2 แต่คราวนี้ R1 ต้องเปิดสมุดหาว่าวง 192.168.30.0 ไปทางไหน'},
{at:'R1',atLabel:'เปิดสมุด',drops:[{at:'R1',label:'ไม่มีในสมุด → ทิ้ง',dx:-190,dy:62}],hl:['R1'],table:{name:'r1a',hl:3},title:'ไม่มีในสมุด ข้อมูลถูกทิ้ง',text:'R1 รู้จักเฉพาะวงที่ต่ออยู่กับตัวเอง (รหัส C) วงสาขาต่ออยู่กับ R2 R1 จึงไม่รู้จัก นี่คือเหตุผลที่ตอนเริ่ม Lab 4 ping ไปสาขาไม่ได้'},
{at:'R1',atLabel:'เขียน ip route เพิ่ม',hl:['R1'],table:{name:'r1b',hl:3},title:'ผู้ดูแลเขียนทางเพิ่มลงสมุด',text:'คำสั่ง ip route 192.168.30.0 255.255.255.0 192.168.100.2 อ่านว่า ถ้าจะไปวงสาขา ให้ส่งให้ R2 สมุดจึงมีบรรทัดรหัส S เพิ่มขึ้น'},
{moves:[{from:'R1',to:'R2',label:'ถึง B1'}],hl:['R1','R2'],table:{name:'r1b',hl:3},title:'R1 ส่งต่อให้ R2',text:'ตอนนี้ R1 รู้ทางแล้ว จึงส่งข้ามสายระหว่างตึกไปหา R2'},
{moves:[{from:'R2',to:'B1',label:'ถึง B1'}],hl:['R2','B1'],table:{name:'r2',hl:0},title:'ถึง PC-B1 แต่ยังไม่จบ',text:'วงสาขาต่ออยู่กับ R2 เอง (รหัส C) จึงส่งถึง PC-B1 ได้ แต่ ping ต้องได้คำตอบกลับมาด้วย'},
{moves:[{from:'B1',to:'R2',label:'ตอบกลับ'}],hl:['B1','R2'],table:{name:'r2',hl:2},title:'ขากลับใช้สมุดของ R2',text:'คำตอบต้องกลับไปหา 192.168.10.11 ซึ่ง R2 ไม่ได้ต่ออยู่ R2 จึงใช้บรรทัด S* ที่เขียนว่า ทุกที่ที่ไม่รู้จัก ให้ส่งให้ R1 บรรทัดนี้คือ Default Route'},
{moves:[{from:'R2',to:'R1',label:'ตอบกลับ'}],hl:['R2','R1'],table:{name:'r2',hl:2},title:'กลับถึง R1',text:'ถ้าลืมเขียนบรรทัดนี้ให้ R2 ข้อมูลไปถึงสาขาได้ แต่คำตอบกลับไม่ได้ ping จึงยังไม่ผ่าน'},
{moves:[{from:'R1',to:'S1',label:'ตอบกลับ',tag:'10',v:10}],hl:['R1'],table:{name:'r1b',hl:0},title:'R1 ส่งเข้าห้องเขียว',text:'R1 รู้จักห้องเขียวอยู่แล้ว (รหัส C) จึงส่งเข้าห้องได้ทันที'},
{moves:[{from:'S1',to:'A1',label:'ตอบกลับ',v:10}],hl:['A1','B1'],title:'สำเร็จทั้งขาไปและขากลับ (Lab 4)',text:'สรุปทั้งหมด: ห้องเดียวกัน เดินผ่านทางเดินได้เลย ข้ามห้อง ต้องออกประตูคือ Gateway ไปตึกอื่น Router ต้องมีทางในสมุดทั้งขาไปและขากลับ'}
]},

lab1Topo:{static:true,title:'แผนผัง Lab 1: PC 2 เครื่องกับ Switch 1 ตัว',w:640,h:220,cables:['PC – Switch: Copper Straight-Through (หรือให้โปรแกรมเลือกอัตโนมัติ)'],legend:[['#9aa89f','วงเดียวกัน 192.168.1.0/24']],
nodes:[{id:'P0',x:100,y:130,label:'PC0',sub:'192.168.1.10'},{id:'S',x:320,y:130,label:'Switch0',sub:'Switch 2960',w:58},{id:'P1',x:540,y:130,label:'PC1',sub:'192.168.1.20'}],
links:[['P0','S','Switch Fa0/1'],['S','P1','Switch Fa0/2']],
steps:[{title:'แผนผัง Lab 1',text:'',notes:[{x:320,y:45,text:'Subnet Mask 255.255.255.0 ทั้งสองเครื่อง'}]}]},

lab5Topo:{static:true,title:'แผนผัง Lab 5: R1 แจก IP ให้ MLS1 และ MLS1 แจก IP ให้ PC',w:860,h:420,cables:['PC – Switch Layer 3: Copper Straight-Through','Switch Layer 3 – Router: Copper Straight-Through','Router – Server: Copper Cross-Over'],legend:[[vlanColor[10],'VLAN 10 · บัญชี · 192.168.10.0/24 (MLS1 แจก)'],['#9aa89f','วง 192.168.1.0/24 (R1 แจก) และฝั่งอินเทอร์เน็ต']],
nodes:L5N,links:L5L,
steps:[{title:'แผนผัง Lab 5',text:'',notes:L5T}]},

lab5Flow:{title:'ผู้แจก IP สองชั้น แล้วข้อมูลออกอินเทอร์เน็ตอย่างไร',w:860,h:420,legend:[[vlanColor.dhcp,'ชั้นนอก: R1 แจก IP ให้ MLS1 และข้อมูลที่ออกนอกบริษัท'],[vlanColor[10],'ชั้นใน: MLS1 แจก IP ให้ PC และข้อมูลในห้องบัญชี']],
nodes:L5N,links:L5L,
tables:{rb0:{title:'ตาราง DHCP ของ R1 (show ip dhcp binding)',headers:['IP Address ที่แจก','ผู้รับ'],rows:[['–','ยังไม่ได้แจกให้ใคร']]},rb1:{title:'ตาราง DHCP ของ R1 (show ip dhcp binding)',headers:['IP Address ที่แจก','ผู้รับ'],rows:[['192.168.1.10','MLS1 (พอร์ต Gig0/1)']]},mb0:{title:'ตาราง DHCP ของ MLS1 (show ip dhcp binding)',headers:['IP Address ที่แจก','ผู้รับ'],rows:[['–','ยังไม่ได้แจกให้ใคร']]},mb1:{title:'ตาราง DHCP ของ MLS1 (show ip dhcp binding)',headers:['IP Address ที่แจก','ผู้รับ'],rows:[['192.168.10.11','PC-A1']]},m:{title:'สมุดบอกทางของ MLS1 (show ip route)',headers:['รหัส','ปลายทาง','ไปทางไหน'],rows:[['C','192.168.10.0/24 ห้องบัญชี','ต่ออยู่กับตัวเอง (interface vlan 10)'],['C','192.168.1.0/24 สายไป R1','ต่ออยู่กับตัวเอง (Gig0/1)'],['S*','ทุกที่ที่ไม่รู้จัก (0.0.0.0/0)','ส่งให้ R1 (192.168.1.1)']]},r:{title:'สมุดบอกทางของ R1 (show ip route)',headers:['รหัส','ปลายทาง','ไปทางไหน'],rows:[['C','192.168.1.0/24 สายไป MLS1','ต่ออยู่กับตัวเอง (Gig0/0)'],['C','203.0.113.0/24 ฝั่งอินเทอร์เน็ต','ต่ออยู่กับตัวเอง (Gig0/1)'],['S','192.168.10.0/24 ห้องบัญชี','ส่งให้ MLS1 (192.168.1.10)']]}},
steps:[
{title:'ระบบนี้มีผู้แจก IP สองชั้น',text:'R1 ทำงานเหมือน Router บ้าน คือมี DHCP ในตัว และแจก IP ให้ MLS1 หนึ่งเลข จากนั้น MLS1 ซึ่งเป็น Switch Layer 3 จะแจก IP ให้ PC ทุกเครื่องเอง เหมือนอินเทอร์เน็ตที่บ้าน ที่ผู้ให้บริการแจก IP ให้ Router บ้าน แล้ว Router บ้านแจกให้มือถือ'},
{moves:[{from:'MLS',to:'R1',label:'D: ขอ IP'}],hl:['MLS'],table:{name:'rb0',hl:0},title:'ชั้นนอก D – MLS1 ขอ IP จาก R1',text:'พอร์ต Gig0/1 ของ MLS1 ตั้งเป็น ip address dhcp จึงตะโกนขอ IP ในวง 192.168.1.0 ผู้ที่ได้ยินมีเพียง R1'},
{moves:[{from:'R1',to:'MLS',label:'O: เสนอ .1.10'}],hl:['R1'],table:{name:'rb0',hl:0},title:'ชั้นนอก O – R1 เสนอ IP',text:'R1 เปิด Pool ROUTER-LAN เลข .1 ถึง .9 ถูกกันไว้ จึงเสนอเลขแรกที่ว่าง คือ 192.168.1.10'},
{moves:[{from:'MLS',to:'R1',label:'R: ขอใช้'}],hl:['MLS'],table:{name:'rb0',hl:0},title:'ชั้นนอก R – MLS1 ขอใช้เลขนี้',text:'MLS1 ตอบว่าขอใช้ 192.168.1.10'},
{moves:[{from:'R1',to:'MLS',label:'A: ตกลง'}],hl:['R1','MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10'},table:{name:'rb1',hl:0},title:'ชั้นนอก A – MLS1 ได้ IP แล้ว',text:'R1 จดลงตารางว่าแจก 192.168.1.10 ให้ MLS1 ตารางของ R1 จะมีเพียงแถวเดียว เพราะผู้ที่ขอ IP จาก R1 มีแค่ MLS1'},
{at:'R1',atLabel:'เขียนทางกลับ',hl:['R1'],subs:{MLS:'Gig0/1 = 192.168.1.10'},table:{name:'r',hl:2},title:'ผู้ดูแลเขียนทางกลับให้ R1',text:'ผู้ดูแลตรวจว่า MLS1 ได้เลข 192.168.1.10 แล้วเขียนบน R1 ว่า ถ้าจะไปห้องบัญชี (192.168.10.0) ให้ส่งให้ 192.168.1.10 ถ้าไม่เขียน R1 จะไม่รู้จักห้องบัญชี เพราะห้องนี้อยู่หลัง MLS1'},
{moves:[{from:'A1',to:'MLS',label:'D: ขอ IP',v:10}],drops:[{at:'MLS',label:'เสียงตะโกนของ PC ไม่ข้ามไปถึง R1',dx:150,dy:-60}],hl:['A1','MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10'},table:{name:'mb0',hl:0},title:'ชั้นใน D – PC-A1 ขอ IP',text:'PC-A1 ตะโกนขอ IP ในห้องบัญชี (VLAN 10) เสียงตะโกนอยู่แค่ในห้องนี้ พอร์ตที่ต่อกับ R1 เป็นอีกวงหนึ่ง R1 จึงไม่ได้ยิน และไม่มีทางแจก IP ให้ PC'},
{moves:[{from:'MLS',to:'A1',label:'O: เสนอ .10.11',v:10}],hl:['MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10'},table:{name:'mb0',hl:0},title:'ชั้นใน O – MLS1 เสนอ IP',text:'MLS1 เปิด Pool ACCOUNTING ของตัวเอง เลข .1 ถึง .10 ถูกกันไว้ จึงเสนอ 192.168.10.11'},
{moves:[{from:'A1',to:'MLS',label:'R: ขอใช้',v:10}],hl:['A1'],subs:{MLS:'Gig0/1 = 192.168.1.10'},table:{name:'mb0',hl:0},title:'ชั้นใน R – PC-A1 ขอใช้เลขนี้',text:'PC-A1 ตอบว่าขอใช้ 192.168.10.11'},
{moves:[{from:'MLS',to:'A1',label:'A: ตกลง',v:10}],hl:['A1','MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'mb1',hl:0},title:'ชั้นใน A – PC-A1 ได้ IP แล้ว',text:'PC-A1 ได้ IP 192.168.10.11, Gateway 192.168.10.1 ซึ่งเป็น IP ของ MLS1 เอง และ DNS 203.0.113.10'},
{at:'A1',atLabel:'เปิด www.nvc.com',hl:['A1'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},title:'PC-A1 ต้องการเปิดเว็บไซต์',text:'PC-A1 ถาม DNS ว่า www.nvc.com คือ IP ใด ได้คำตอบเป็น 203.0.113.10 ซึ่งอยู่คนละวง จึงส่งออกทางประตูห้อง คือ Gateway 192.168.10.1 (MLS1)'},
{moves:[{from:'A1',to:'MLS',label:'ถึง .113.10',v:10}],hl:['MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'m',hl:2},title:'ถึงประตูห้อง MLS1 เปิดสมุด',text:'MLS1 ไม่มีวง 203.0.113.0 ในสมุด จึงใช้บรรทัด S* ที่บอกว่า ทุกที่ที่ไม่รู้จัก ให้ส่งให้ R1 (192.168.1.1)'},
{moves:[{from:'MLS',to:'R1',label:'ถึง .113.10'}],hl:['MLS','R1'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'m',hl:2},title:'MLS1 ส่งต่อให้ R1',text:'ข้อมูลวิ่งไปตามสายวง 192.168.1.0 ถึง R1'},
{moves:[{from:'R1',to:'SRV',label:'ถึง .113.10'}],hl:['R1','SRV'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'r',hl:1},title:'R1 ส่งออกอินเทอร์เน็ต',text:'R1 รู้จักวง 203.0.113.0 เพราะต่ออยู่กับตัวเอง (รหัส C) จึงส่งถึง WEB-SERVER'},
{moves:[{from:'SRV',to:'R1',label:'ตอบกลับ'}],hl:['R1'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'r',hl:2},title:'ขากลับ: R1 ใช้ทางที่เขียนไว้',text:'คำตอบต้องกลับไปที่ 192.168.10.11 R1 ใช้บรรทัด S ที่ผู้ดูแลเขียนไว้ ถ้า MLS1 ได้ IP เลขใหม่ในวันหลัง บรรทัดนี้จะชี้ผิดทันที งานจริงจึงจอง IP ของ MLS1 ไว้ หรือตั้งเป็น IP คงที่'},
{moves:[{from:'R1',to:'MLS',label:'ตอบกลับ'}],hl:['R1','MLS'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'r',hl:2},title:'R1 ส่งคืนให้ MLS1',text:'R1 ส่งคำตอบไปที่ 192.168.1.10'},
{moves:[{from:'MLS',to:'A1',label:'ตอบกลับ',v:10}],hl:['A1','SRV'],subs:{MLS:'Gig0/1 = 192.168.1.10',A1:'192.168.10.11'},table:{name:'m',hl:0},title:'สำเร็จ เปิดเว็บไซต์ได้',text:'MLS1 รู้จักห้องบัญชีอยู่แล้ว (รหัส C) จึงส่งถึง PC-A1 สรุป: R1 แจก IP ให้ MLS1 ส่วน MLS1 แจก IP ให้ PC เป็นคนละวงคนละชั้นกัน และ R1 ต้องมีทางกลับมาหาวงของ PC เสมอ'}
]},

lab6Topo:{static:true,title:'แผนผัง Lab 6: Switch 3 ตัวต่อเป็นวง',w:760,h:410,cables:['Switch – Switch: Copper Cross-Over','PC – Switch: Copper Straight-Through'],legend:[['#5b4636','สายระหว่าง Switch'],['#9aa89f','สายต่อ PC · วง 192.168.1.0/24']],
nodes:[{id:'S1',x:380,y:80,label:'SW1',sub:'Root (ขั้นที่ 6)',w:66},{id:'S2',x:190,y:240,label:'SW2',sub:'',w:58},{id:'S3',x:570,y:240,label:'SW3',sub:'',w:58},{id:'P1',x:190,y:360,label:'PC1',sub:'192.168.1.11'},{id:'P2',x:570,y:360,label:'PC2',sub:'192.168.1.12'}],
links:[['S1','S2','SW1 Gig0/1 – SW2 Gig0/1','trunk'],['S1','S3','SW1 Gig0/2 – SW3 Gig0/1','trunk'],['S2','S3','Gig0/2 – Gig0/2','trunk'],['S2','P1','Fa0/1'],['S3','P2','Fa0/1']],
steps:[{title:'แผนผัง Lab 6',text:'',notes:[{x:380,y:205,text:'สายเส้นนี้ทำให้เกิดวง'},{x:380,y:325,text:'เมื่อ SW1 เป็น Root: STP ปิดพอร์ตฝั่งหนึ่งของสาย SW2 – SW3'},{x:380,y:349,text:'(จุดสีส้มที่ค้างอยู่ใน Packet Tracer)'}]}]},

ex7Square:{static:true,title:'แผนผังแบบฝึกหัดข้อ 2: Switch 4 ตัวต่อเป็นสี่เหลี่ยม',w:760,h:420,cables:['Switch – Switch: Copper Cross-Over','PC – Switch: Copper Straight-Through'],legend:[['#5b4636','สายระหว่าง Switch'],['#9aa89f','สายต่อ PC · วง 192.168.1.0/24']],
nodes:[{id:'S1',x:260,y:110,label:'SW1',sub:'',w:58},{id:'S2',x:520,y:110,label:'SW2',sub:'',w:58},{id:'S3',x:520,y:310,label:'SW3',sub:'',w:58},{id:'S4',x:260,y:310,label:'SW4',sub:'',w:58},{id:'P1',x:90,y:110,label:'PC1',sub:'192.168.1.11'},{id:'P2',x:680,y:310,label:'PC2',sub:'192.168.1.13'}],
links:[['S1','S2','เส้นที่ 1','trunk'],['S2','S3','เส้นที่ 2','trunk'],['S3','S4','เส้นที่ 3','trunk'],['S4','S1','เส้นที่ 4','trunk'],['P1','S1','Fa0/1'],['P2','S3','Fa0/1']],
steps:[{title:'แผนผังข้อ 2',text:'',notes:[{x:390,y:205,text:'สาย 4 เส้นต่อกันเป็นวง 1 วง'},{x:390,y:390,text:'พอร์ตที่ใช้ของแต่ละเส้นดูจากตารางด้านล่าง'}]}]},

lab7Topo:{static:true,title:'แผนผัง Lab 7: รวมสาย 2 เส้นระหว่าง SW1 และ SW2 เป็น Port-channel 1',w:760,h:340,cables:['Switch – Switch: Copper Cross-Over (เลือกพอร์ต Fa0/23 และ Fa0/24 เอง)','PC – Switch: Copper Straight-Through'],legend:[[vlanColor.po,'สายคู่ Fa0/23 และ Fa0/24 = Port-channel 1 (Po1)'],['#9aa89f','สายต่อ PC · วง 192.168.1.0/24']],
nodes:[{id:'P1',x:100,y:185,label:'PC1',sub:'192.168.1.11'},{id:'S1',x:285,y:185,label:'SW1',sub:'Switch 2960',w:58},{id:'S2',x:475,y:185,label:'SW2',sub:'Switch 2960',w:58},{id:'P2',x:660,y:185,label:'PC2',sub:'192.168.1.12'}],
links:[['S1','S2','Fa0/23 – Fa0/23','po',-22],['S1','S2','Fa0/24 – Fa0/24','po',22],['P1','S1','Fa0/1'],['S2','P2','Fa0/1']],
steps:[{title:'แผนผัง Lab 7',text:'',notes:[{x:380,y:65,text:'ก่อนรวมสาย: STP ปิด 1 เส้น (มีจุดสีส้มค้าง 1 จุด)'},{x:380,y:305,text:'หลังรวมด้วย LACP: เป็น Port-channel 1 (Po1) สีเขียวทั้ง 2 เส้น'}]}]},

lab8Topo:{static:true,title:'แผนผัง Lab 8: บริษัทออกอินเทอร์เน็ตผ่าน ISP',w:860,h:360,cables:['สายที่ต่อเข้า Switch: Copper Straight-Through','สายที่ไม่ผ่าน Switch: Copper Cross-Over'],legend:[['#9aa89f','สายทั่วไป']],
nodes:[{id:'P1',x:80,y:120,label:'PC1',sub:'192.168.10.11'},{id:'P2',x:80,y:290,label:'PC2',sub:'192.168.10.12'},{id:'S1',x:240,y:205,label:'SW1',sub:'2960',w:56},{id:'R1',x:420,y:205,label:'R1',sub:'Router บริษัท',w:84},{id:'ISP',x:610,y:205,label:'ISP',sub:'อินเทอร์เน็ต',w:84},{id:'SRV',x:785,y:205,label:'SERVER',sub:'8.8.8.8',w:70}],
links:[['P1','S1','Fa0/1'],['P2','S1','Fa0/2'],['S1','R1','Gig0/1 – Gig0/0'],['R1','ISP','Gig0/1 – Gig0/0'],['ISP','SRV','Gig0/1']],
steps:[{title:'แผนผัง Lab 8',text:'',notes:[{x:200,y:45,text:'ในบริษัท (inside) · Private IP'},{x:700,y:45,text:'อินเทอร์เน็ต (outside)'},{x:420,y:280,text:'Gig0/0 = 192.168.10.1'},{x:420,y:304,text:'Gig0/1 = 203.0.113.2'},{x:610,y:280,text:'Gig0/0 = 203.0.113.1'},{x:610,y:304,text:'Gig0/1 = 8.8.8.1'}]}]},

reviewTopo:{static:true,title:'แผนผัง Lab ทบทวน: สำนักงานที่มีทุกเรื่องในไฟล์เดียว',w:860,h:420,cables:['PC – Switch และ Switch – Router: Copper Straight-Through','Switch – Switch, Router – Router และ Router – Server: Copper Cross-Over'],legend:[[vlanColor[10],'VLAN 10 · บัญชี'],[vlanColor[20],'VLAN 20 · การตลาด'],['#5b4636','Trunk'],[vlanColor.po,'Port-channel 1 (สาย 2 เส้น)'],['#e8a33d','ตำแหน่งที่ติด ACL 5']],
nodes:[{id:'R1',x:300,y:90,label:'R1',sub:'Router 2911',w:70},{id:'ISP',x:540,y:90,label:'ISP',sub:'Router 2911',w:70},{id:'SRV',x:760,y:90,label:'SERVER',sub:'8.8.8.8',w:74},{id:'S1',x:300,y:240,label:'SW1',sub:'Switch 2960',w:62},{id:'S2',x:580,y:240,label:'SW2',sub:'Switch 2960',w:62},{id:'A1',x:300,y:370,label:'PC-A1',sub:'บัญชี · DHCP',v:10,w:84},{id:'M1',x:580,y:370,label:'PC-M1',sub:'การตลาด · DHCP',v:20,w:84}],
links:[['R1','ISP','Gig0/1 – Gig0/0'],['ISP','SRV','Gig0/1'],['S1','R1','SW1 Gig0/1 – R1 Gig0/0','trunk'],['S1','S2','Fa0/23','po',-16],['S1','S2','Fa0/24','po',16],['A1','S1','Fa0/1',10],['M1','S2','Fa0/1',20]],
steps:[{title:'แผนผัง Lab ทบทวน',text:'',block:[{link:2,at:'R1',label:'ACL 5',t:.3}],notes:[{x:120,y:60,text:'R1 Gig0/0.10 = 192.168.10.1'},{x:120,y:84,text:'R1 Gig0/0.20 = 192.168.20.1'},{x:120,y:108,text:'R1 Gig0/1 = 203.0.113.2'},{x:540,y:150,text:'ISP Gig0/0 = 203.0.113.1'},{x:540,y:174,text:'ISP Gig0/1 = 8.8.8.1'},{x:165,y:244,text:'Root Bridge = SW1'}]}]},

lab9Topo:{static:true,cables:['PC – Router: Copper Cross-Over (ทั้ง 3 เส้น)'],title:'แผนผัง Lab 9: R1 กับ PC 3 เครื่อง และตำแหน่งที่ติด ACL 5',w:760,h:360,legend:[[vlanColor[10],'บัญชี · 192.168.10.0/24'],[vlanColor[20],'การตลาด · 192.168.20.0/24'],['#9aa89f','สาขา · 192.168.30.0/24'],['#e8a33d','ตำแหน่งที่ติด ACL 5']],
nodes:[{id:'M1',x:120,y:80,label:'PC-M1',sub:'การตลาด 192.168.20.11',v:20,w:82},{id:'B1',x:120,y:280,label:'PC-B1',sub:'สาขา 192.168.30.11',w:82},{id:'R1',x:380,y:180,label:'R1',sub:'Router 2911',w:70},{id:'A1',x:650,y:180,label:'PC-A1',sub:'บัญชี 192.168.10.11',v:10,w:82}],
links:[['M1','R1','Gig0/2',20],['B1','R1','Gig0/1'],['R1','A1','Gig0/0',10]],
steps:[{title:'แผนผัง Lab 9',text:'',block:[{link:2,at:'R1',label:'ACL 5'}],notes:[{x:515,y:120,text:'ACL 5 ขาออก (out)',bad:true},{x:380,y:262,text:'Gig0/0 = 192.168.10.1'},{x:380,y:286,text:'Gig0/1 = 192.168.30.1'},{x:380,y:310,text:'Gig0/2 = 192.168.20.1'}]}]},

lab2Topo:{static:true,cables:['PC – Switch: Copper Straight-Through','Switch – Switch: Copper Cross-Over'],title:'แผนผัง Lab 2: สองอาคาร สองแผนก',w:760,h:370,legend:[[vlanColor[10],'VLAN 10 · บัญชี · 192.168.10.0/24'],[vlanColor[20],'VLAN 20 · การตลาด · 192.168.20.0/24'],['#5b4636','Trunk']],
nodes:[{id:'A1',x:90,y:110,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'M1',x:90,y:300,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'S1',x:290,y:205,label:'SW1',sub:'Switch 2960',w:58},{id:'S2',x:470,y:205,label:'SW2',sub:'Switch 2960',w:58},{id:'A2',x:670,y:110,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M2',x:670,y:300,label:'PC-M2',sub:'192.168.20.12',v:20}],
links:[['A1','S1','Fa0/1',10],['M1','S1','Fa0/2',20],['S1','S2','Gig0/1 – Gig0/1 · Trunk · Cross-Over','trunk'],['S2','A2','Fa0/1',10],['S2','M2','Fa0/2',20]],
steps:[{title:'แผนผัง Lab 2',text:'',notes:[{x:190,y:40,text:'อาคาร 1'},{x:570,y:40,text:'อาคาร 2'}]}]},

lab3Topo:{static:true,cables:['PC – Switch: Copper Straight-Through','Switch – Switch: Copper Cross-Over','Switch – Router: Copper Straight-Through'],title:'แผนผัง Lab 3: เพิ่ม R1 ต่อที่ SW1',w:760,h:420,legend:[[vlanColor[10],'VLAN 10 · Gateway 192.168.10.1'],[vlanColor[20],'VLAN 20 · Gateway 192.168.20.1'],['#5b4636','Trunk']],
nodes:[{id:'R1',x:230,y:75,label:'R1 (ใหม่) · Router 2911',sub:'Gig0/0.10 = 192.168.10.1 · Gig0/0.20 = 192.168.20.1',w:205},{id:'S1',x:230,y:220,label:'SW1',sub:'อาคาร 1',w:58},{id:'S2',x:530,y:220,label:'SW2',sub:'อาคาร 2',w:58},{id:'A1',x:85,y:350,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'M1',x:300,y:350,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'A2',x:460,y:350,label:'PC-A2',sub:'192.168.10.12',v:10},{id:'M2',x:680,y:350,label:'PC-M2',sub:'192.168.20.12',v:20}],
links:[['S1','R1','SW1 Gig0/2 – R1 Gig0/0 · Straight-Through','trunk'],['S1','S2','Gig0/1 Trunk · Cross-Over','trunk'],['A1','S1','Fa0/1',10],['S1','M1','Fa0/2',20],['A2','S2','Fa0/1',10],['S2','M2','Fa0/2',20]],
steps:[{title:'แผนผัง Lab 3',text:'',notes:[{x:590,y:66,text:'สิ่งที่เพิ่มจาก Lab 2'},{x:590,y:90,text:'R1 และสาย Straight-Through'},{x:590,y:114,text:'จาก SW1 Gig0/2 ไป R1 Gig0/0'}]}]},

lab4Topo:{static:true,cables:['PC – Switch: Copper Straight-Through','Switch – Router: Copper Straight-Through','Router – Router (R1 กับ R2): Copper Cross-Over'],title:'แผนผัง Lab 4: สำนักงานใหญ่และสาขา',w:860,h:400,legend:[[vlanColor[10],'VLAN 10 · 192.168.10.0/24'],[vlanColor[20],'VLAN 20 · 192.168.20.0/24'],['#5b4636','Trunk'],['#9aa89f','สายทั่วไป (ไม่ใช่ Trunk)']],
nodes:[{id:'A1',x:75,y:100,label:'PC-A1',sub:'192.168.10.11',v:10},{id:'M1',x:75,y:280,label:'PC-M1',sub:'192.168.20.11',v:20},{id:'S1',x:215,y:190,label:'SW1',sub:'จาก Lab 3',w:46},{id:'R1',x:370,y:190,label:'R1',sub:'สำนักงานใหญ่',w:66},{id:'R2',x:615,y:190,label:'R2 (ใหม่)',sub:'สาขา',w:66},{id:'S3',x:615,y:320,label:'SW3 (ใหม่)',sub:'',w:58},{id:'B1',x:765,y:320,label:'PC-B1 (ใหม่)',sub:'192.168.30.11',w:66}],
links:[['A1','S1','',10],['M1','S1','',20],['S1','R1','Trunk','trunk'],['R1','R2','วง 192.168.100.0/24 · Cross-Over'],['R2','S3',''],['S3','B1','']],
steps:[{title:'แผนผัง Lab 4',text:'',notes:[{x:215,y:40,text:'สำนักงานใหญ่ (ต่อจาก Lab 3)'},{x:640,y:40,text:'สาขาใหม่ · วง 192.168.30.0/24'},{x:370,y:142,text:'Gig0/1 = 192.168.100.1'},{x:615,y:142,text:'Gig0/1 = 192.168.100.2'},{x:715,y:262,text:'Gig0/0 = 192.168.30.1'},{x:765,y:378,text:'Gateway 192.168.30.1'}]}]},

snoopOff:{title:'ภาพที่ 1: ยังไม่เปิด DHCP Snooping',w:860,h:400,legend:[[vlanColor.dhcp,'ข้อความจากตัวจริง หรือจาก PC'],[vlanColor.bad,'ข้อความจากตัวปลอม']],
nodes:SNN,links:[['PC','SW','พอร์ตทั่วไป'],['SW','OK','พอร์ตทั่วไป'],['SW','BAD','พอร์ตทั่วไป','bad']],
steps:[
{hl:['BAD'],subs:{SW:'ยังไม่เปิด Snooping'},title:'สถานการณ์',text:'บริษัทมี DHCP Server จริงอยู่แล้ว วันหนึ่งพนักงานนำ Router Wi-Fi จากบ้านมาเสียบกับพอร์ตในบริษัท Router บ้านเปิดการแจก IP ไว้ตั้งแต่ออกจากโรงงาน จึงกลายเป็นตัวแจก IP ตัวที่สองโดยไม่มีใครตั้งใจ'},
{moves:[{from:'PC',to:'SW',label:'Discover: ขอ IP'}],hl:['PC'],subs:{SW:'ยังไม่เปิด Snooping'},title:'PC ตะโกนขอ IP',text:'PC-A1 เพิ่งเปิดเครื่อง ยังไม่รู้ว่าใครเป็นผู้แจก IP จึงตะโกนถามทั้งวง (Broadcast)'},
{moves:[{from:'SW',to:'OK',label:'Discover'},{from:'SW',to:'BAD',label:'Discover'}],hl:['SW'],subs:{SW:'ยังไม่เปิด Snooping'},title:'ทั้งสองตัวได้ยินคำขอ',text:'Switch ส่งเสียงตะโกนไปทุกพอร์ต ทั้งตัวจริงและตัวปลอมจึงได้ยิน'},
{moves:[{from:'OK',to:'SW',label:'Offer'},{from:'BAD',to:'SW',label:'Offer ปลอม',bad:true}],hl:['OK','BAD'],subs:{SW:'ยังไม่เปิด Snooping'},title:'ทั้งสองตัวเสนอ IP',text:'ตัวจริงเสนอ Gateway 192.168.10.1 ตัวปลอมเสนอ Gateway 192.168.10.254 ซึ่งเป็นตัวมันเอง Switch ไม่ได้ตรวจอะไร จึงส่งต่อให้ PC ทั้งสองข้อเสนอ'},
{moves:[{from:'SW',to:'PC',label:'Offer ปลอม',bad:true}],hl:['PC'],subs:{SW:'ยังไม่เปิด Snooping',PC:'GW 192.168.10.254 (ผิด)'},title:'PC รับข้อเสนอที่มาถึงก่อน',text:'PC แยกไม่ออกว่าใครเป็นตัวจริง จึงรับข้อเสนอที่มาถึงก่อน ถ้าข้อเสนอของตัวปลอมมาถึงก่อน PC จะได้ Gateway ผิด'},
{moves:[{from:'PC',to:'SW',label:'ข้อมูลออกเน็ต',bad:true}],hl:['PC'],subs:{SW:'ยังไม่เปิด Snooping',PC:'GW 192.168.10.254 (ผิด)'},title:'PC ส่งข้อมูลไปที่ Gateway ที่ได้มา',text:'เมื่อเปิดเว็บไซต์ PC จะส่งข้อมูลไปที่ Gateway ซึ่งตอนนี้คือตัวปลอม'},
{moves:[{from:'SW',to:'BAD',label:'ข้อมูลออกเน็ต',bad:true}],hl:['BAD'],subs:{SW:'ยังไม่เปิด Snooping',PC:'GW 192.168.10.254 (ผิด)'},title:'ผลที่ตามมา',text:'ข้อมูลไปตกที่ตัวปลอม ถ้าเป็น Router บ้านที่เสียบโดยไม่ตั้งใจ PC จะออกอินเทอร์เน็ตไม่ได้ ถ้าเป็นผู้ไม่หวังดี ข้อมูลและรหัสผ่านจะถูกดักอ่าน ปัญหาเกิดเพียงบางเครื่อง จึงหาสาเหตุได้ยาก'}
]},

snoopOn:{title:'ภาพที่ 2: เปิด DHCP Snooping แล้ว',w:860,h:400,legend:[[vlanColor.dhcp,'ข้อความจากตัวจริง หรือจาก PC'],[vlanColor.bad,'ข้อความจากตัวปลอม']],
nodes:SNN,links:[['PC','SW','Untrusted'],['SW','OK','Trusted'],['SW','BAD','Untrusted','bad']],
steps:[
{hl:['SW'],subs:{SW:'เปิด Snooping'},title:'ผู้ดูแลเปิด DHCP Snooping',text:'ผู้ดูแลบอก Switch ว่าพอร์ตที่ต่อไปหา DHCP Server จริงเป็นพอร์ตที่เชื่อถือได้ (Trusted) พอร์ตอื่นทั้งหมดเป็นพอร์ตทั่วไป (Untrusted) Switch ใช้กฎข้อเดียว: คำตอบแจก IP ต้องมาจากพอร์ต Trusted เท่านั้น'},
{moves:[{from:'PC',to:'SW',label:'Discover: ขอ IP'}],hl:['PC'],subs:{SW:'เปิด Snooping'},title:'PC ตะโกนขอ IP เหมือนเดิม',text:'การขอ IP ส่งได้จากทุกพอร์ต Snooping ไม่ได้ห้าม PC ขอ IP'},
{moves:[{from:'SW',to:'OK',label:'Discover'},{from:'SW',to:'BAD',label:'Discover'}],hl:['SW'],subs:{SW:'เปิด Snooping'},title:'ทั้งสองตัวยังได้ยินคำขอ',text:'Switch ยังส่งเสียงตะโกนไปทุกพอร์ตเหมือนเดิม'},
{moves:[{from:'OK',to:'SW',label:'Offer'},{from:'BAD',to:'SW',label:'Offer ปลอม',bad:true}],drops:[{at:'SW',label:'ทิ้ง: มาจากพอร์ต Untrusted',dx:-40,dy:95}],hl:['SW'],subs:{SW:'เปิด Snooping'},title:'Switch ตรวจว่าคำตอบมาจากพอร์ตใด',text:'ข้อเสนอจากตัวจริงมาทางพอร์ต Trusted จึงผ่านได้ ข้อเสนอจากตัวปลอมมาทางพอร์ต Untrusted Switch จึงทิ้งทันที'},
{moves:[{from:'SW',to:'PC',label:'Offer'}],hl:['PC'],subs:{SW:'เปิด Snooping'},title:'PC ได้ข้อเสนอจากตัวจริงเท่านั้น',text:'PC ไม่เคยเห็นข้อเสนอของตัวปลอมเลย จึงไม่มีทางเลือกผิด'},
{moves:[{from:'SW',to:'PC',label:'Ack'}],hl:['PC','OK'],subs:{SW:'เปิด Snooping',PC:'GW 192.168.10.1 (ถูก)'},title:'ได้ค่าที่ถูกต้อง',text:'PC ขอและได้รับการยืนยันจากตัวจริง (Request และ Ack) Router บ้านยังเสียบอยู่ แต่แจก IP ให้ใครไม่ได้ เพราะคำตอบของมันถูกทิ้งที่ Switch ทุกครั้ง'}
]},

dhcp:{title:'DORA และ DHCP Snooping กัน Server ปลอม',w:760,h:360,legend:[[vlanColor.dhcp,'ข้อความ DHCP'],[vlanColor.bad,'ข้อความจาก Server ปลอม']],
nodes:[{id:'PC',x:95,y:185,label:'PC-A1',sub:'ยังไม่มี IP',w:74},{id:'S1',x:340,y:185,label:'SW1',sub:'DHCP Snooping',w:72},{id:'R1',x:620,y:75,label:'R1',sub:'DHCP Server จริง',w:80},{id:'RG',x:620,y:300,label:'Server ปลอม',sub:'แจก Gateway ผิด',w:80,kind:'rogue'}],
links:[['PC','S1','Untrusted'],['S1','R1','Trusted','trunk'],['S1','RG','Untrusted','bad']],
steps:[
{title:'เครื่องใหม่ยังไม่มี IP',text:'PC-A1 ตั้งค่าเป็น DHCP มี Server จริงคือ R1 และมีคนนำ Server ปลอมมาเสียบที่ Fa0/3 พอร์ตทาง R1 ตั้งเป็น Trusted พอร์ตอื่นเป็น Untrusted'},
{moves:[{from:'PC',to:'S1',label:'D: Discover'}],hl:['PC'],title:'D – Discover',text:'PC-A1 ตะโกนถามทั้งวง (Broadcast) ว่ามี DHCP Server ไหม'},
{moves:[{from:'S1',to:'R1',label:'Discover'},{from:'S1',to:'RG',label:'Discover'}],hl:['S1'],title:'Switch กระจาย Broadcast',text:'Switch ส่ง Broadcast ไปทุกพอร์ตใน VLAN เดียวกัน ทั้ง R1 และ Server ปลอมได้ยินคำถาม'},
{moves:[{from:'R1',to:'S1',label:'O: Offer'},{from:'RG',to:'S1',label:'Offer ปลอม',bad:true}],drops:[{at:'S1',label:'ทิ้ง Offer จากพอร์ต Untrusted',dx:-210,dy:80}],hl:['S1'],title:'O – Offer และ Snooping ทำงาน',text:'ทั้งสองตอบ Offer แต่ Offer ที่มาจากพอร์ต Untrusted ถูก Switch ทิ้งทันที นี่คือหน้าที่ของ DHCP Snooping'},
{moves:[{from:'S1',to:'PC',label:'Offer .10.11'}],hl:['PC'],title:'PC ได้รับ Offer จาก R1 เท่านั้น',text:'R1 เสนอ IP 192.168.10.11 พร้อม Gateway 192.168.10.1 และ DNS'},
{moves:[{from:'PC',to:'S1',label:'R: Request'}],hl:['PC'],title:'R – Request',text:'PC-A1 ตอบว่าขอใช้ IP ที่ R1 เสนอ'},
{moves:[{from:'S1',to:'R1',label:'Request'}],hl:['S1'],title:'คำขอถึง R1',text:'R1 บันทึกว่า IP นี้ถูกใช้แล้ว ดูได้ด้วย show ip dhcp binding'},
{moves:[{from:'R1',to:'S1',label:'A: Ack'}],hl:['R1'],title:'A – Acknowledge',text:'R1 ยืนยันการใช้ IP'},
{moves:[{from:'S1',to:'PC',label:'Ack'}],hl:['PC'],subs:{PC:'192.168.10.11 · GW .1'},title:'ได้ IP ถูกต้อง',text:'PC-A1 ได้ IP, Gateway และ DNS ที่ถูกต้องจาก R1 ถ้าไม่เปิด DHCP Snooping อาจได้ค่าจาก Server ปลอมแทนและใช้งานไม่ได้'}
]},
stp:{title:'ทำไมต้องมี STP: Broadcast Storm และการปิดพอร์ตตัดวง',w:760,h:410,legend:[['#5b4636','สายระหว่าง Switch'],['#e8a33d','พอร์ตที่ STP ปิด (BLK)']],
nodes:[{id:'S1',x:380,y:75,label:'SW1',sub:'Core',w:60},{id:'S2',x:170,y:235,label:'SW2',sub:'',w:60},{id:'S3',x:590,y:235,label:'SW3',sub:'',w:60},{id:'P1',x:170,y:360,label:'PC1',sub:'',w:54},{id:'P2',x:590,y:360,label:'PC2',sub:'',w:54}],
links:[['S1','S2','Gig0/1','trunk'],['S1','S3','Gig0/2','trunk'],['S2','S3','Gig0/2','trunk'],['P1','S2','Fa0/1'],['P2','S3','Fa0/1']],
steps:[
{title:'ต่อสายสำรองเป็นวงสามเหลี่ยม',text:'บริษัทต่อ Switch 3 ตัวเป็นวง เพื่อให้มีทางสำรองเมื่อสายเส้นใดเส้นหนึ่งขาด แต่ถ้าไม่มี STP การต่อเป็นวงจะทำให้เครือข่ายล่ม'},
{moves:[{from:'P1',to:'S2',label:'Broadcast',bad:true}],hl:['P1'],title:'สมมติว่าไม่มี STP',text:'PC1 ส่ง Broadcast หนึ่งครั้ง เช่น ARP'},
{moves:[{from:'S2',to:'S1',label:'Broadcast',bad:true},{from:'S2',to:'S3',label:'Broadcast',bad:true}],hl:['S2'],title:'Switch ส่ง Broadcast ออกทุกพอร์ต',text:'SW2 ส่งต่อไปทั้ง SW1 และ SW3'},
{moves:[{from:'S1',to:'S3',label:'Broadcast',bad:true},{from:'S3',to:'S1',label:'Broadcast',bad:true}],notes:[{x:380,y:205,text:'วนซ้ำไม่รู้จบ',bad:true}],hl:['S1','S3'],title:'เริ่มวน',text:'SW1 และ SW3 ต่างก็ส่งต่อให้กันอีก เฟรมเดิมวนกลับมาที่ SW2'},
{moves:[{from:'S1',to:'S2',label:'Broadcast',bad:true},{from:'S3',to:'S2',label:'Broadcast',bad:true}],notes:[{x:380,y:205,text:'Broadcast Storm',bad:true}],hl:['S1','S2','S3'],title:'Broadcast Storm',text:'Ethernet ไม่มีตัวนับอายุแบบ TTL เฟรมจึงวนและเพิ่มจำนวนเรื่อย ๆ จน Switch และทุกเครื่องทำงานไม่ไหว เครือข่ายล่มทั้งระบบภายในไม่กี่วินาที'},
{moves:[{from:'S1',to:'S2',label:'BPDU'},{from:'S1',to:'S3',label:'BPDU'}],subs:{S1:'Root Bridge'},hl:['S1'],title:'เปิด STP: เลือก Root Bridge',text:'Switch ส่งข้อความ BPDU หากันเพื่อเลือกศูนย์กลาง ตัวที่มี Bridge ID ต่ำที่สุดได้เป็น Root Bridge (Bridge ID = Priority + MAC Address) ในภาพนี้ผู้ดูแลกำหนดให้ SW1 เป็น Root ด้วยคำสั่ง spanning-tree vlan 1 root primary'},
{block:[{link:2,at:'S3'}],subs:{S1:'Root Bridge'},hl:['S3'],title:'ปิดหนึ่งพอร์ตเพื่อตัดวง',text:'SW2 และ SW3 ต่างเลือกสายที่ตรงไปหา SW1 เป็นทางหลัก สาย SW2–SW3 จึงไม่จำเป็น STP ปิดพอร์ตฝั่งหนึ่งของสายนี้ (BLK) วงจึงขาด ในภาพสมมติว่าเป็นฝั่ง SW3 เครื่องจริงตรวจสอบได้ด้วย show spanning-tree'},
{moves:[{from:'P1',to:'S2',label:'Broadcast'}],block:[{link:2,at:'S3'}],subs:{S1:'Root Bridge'},hl:['P1'],title:'ส่ง Broadcast อีกครั้ง',text:'PC1 ส่ง Broadcast แบบเดิม'},
{moves:[{from:'S2',to:'S1',label:'Broadcast'},{from:'S2',to:'S3',label:'Broadcast'}],drops:[{at:'S3',label:'พอร์ต BLK ไม่รับ',dx:-150,dy:-62}],block:[{link:2,at:'S3'}],subs:{S1:'Root Bridge'},hl:['S2'],title:'พอร์ต BLK ไม่รับและไม่ส่ง',text:'เฟรมที่เข้าทางพอร์ต BLK ถูกทิ้ง วงจึงไม่เกิด'},
{moves:[{from:'S1',to:'S3',label:'Broadcast'}],block:[{link:2,at:'S3'}],subs:{S1:'Root Bridge'},hl:['S1'],title:'ไปถึง SW3 ทางเดียว',text:'SW3 ได้รับผ่าน SW1 เพียงทางเดียว'},
{moves:[{from:'S3',to:'P2',label:'Broadcast'}],block:[{link:2,at:'S3'}],subs:{S1:'Root Bridge'},hl:['P2'],title:'ทุกเครื่องได้รับครั้งเดียว',text:'Broadcast ถึงทุกเครื่องเพียงครั้งเดียว ไม่วน'},
{down:[0],subs:{S1:'Root Bridge'},hl:['S2','S3'],title:'สาย SW1–SW2 ขาด',text:'Switch รู้จาก BPDU ว่าเส้นทางเปลี่ยน พอร์ตที่เคย BLK บน SW3 จึงเปิดใช้งาน (FWD) เองโดยอัตโนมัติ ค่าเริ่มต้นใช้เวลาประมาณ 30–50 วินาที ถ้าใช้ Rapid PVST+ ใช้เวลาเพียงไม่กี่วินาที'},
{moves:[{from:'S2',to:'S3',label:'ping'}],down:[0],subs:{S1:'Root Bridge'},hl:['S2'],title:'ใช้เส้นทางสำรอง',text:'ข้อมูลจาก PC1 วิ่งผ่านสาย SW2–SW3 ที่เคยถูกปิด'},
{moves:[{from:'S3',to:'P2',label:'ping'}],down:[0],subs:{S1:'Root Bridge'},hl:['P1','P2'],title:'เครือข่ายยังใช้งานได้',text:'นี่คือประโยชน์ของ STP: มีสายสำรองได้โดยไม่เกิดวง และสลับไปใช้สายสำรองเองเมื่อสายหลักขาด'}
]},

lacp:{title:'EtherChannel: รวมสายหลายเส้นเป็นลิงก์เดียว',w:760,h:260,legend:[['#5b4636','สาย Trunk'],['#e8a33d','พอร์ตที่ STP ปิด']],
nodes:[{id:'S1',x:150,y:130,label:'SW1',sub:'',w:62},{id:'S2',x:610,y:130,label:'SW2',sub:'',w:62}],
links:[['S1','S2','Fa0/23','trunk',-22],['S1','S2','Fa0/24','trunk',22]],
steps:[
{title:'ต่อสาย 2 เส้นระหว่าง Switch',text:'บริษัทต้องการแบนด์วิดท์เพิ่มและมีสายสำรอง จึงต่อสาย 2 เส้น พอร์ต Fa0/23 และ Fa0/24'},
{block:[{link:1,at:'S2'}],hl:['S2'],title:'STP ปิดสายเส้นหนึ่ง',text:'สาย 2 เส้นระหว่าง Switch คู่เดียวกันคือวงในมุมมองของ STP จึงถูกปิด 1 เส้น ใช้งานได้จริงเพียง 100 Mbps'},
{moves:[{from:'S1',to:'S2',label:'ข้อมูล',link:0}],block:[{link:1,at:'S2'}],title:'ข้อมูลวิ่งได้เส้นเดียว',text:'สายอีกเส้นว่างอยู่เฉย ๆ เสียประโยชน์'},
{notes:[{x:380,y:70,text:'Port-channel 1 (Po1) · 2 × 100 Mbps'}],hl:['S1','S2'],title:'รวมสายด้วย LACP',text:'ตั้ง channel-group 1 mode active ที่ Fa0/23–24 ทั้งสองฝั่ง LACP ตกลงกันรวม 2 สายเป็นลิงก์เดียวชื่อ Po1 STP มองเป็นสายเดียวจึงไม่ปิดพอร์ตใดเลย'},
{moves:[{from:'S1',to:'S2',label:'ข้อมูล A',link:0},{from:'S2',to:'S1',label:'ข้อมูล B',link:1}],notes:[{x:380,y:70,text:'Port-channel 1 (Po1) · 2 × 100 Mbps'}],title:'ใช้ได้ทั้งสองเส้นพร้อมกัน',text:'ทราฟฟิกถูกกระจายไปทั้งสองสาย ได้แบนด์วิดท์รวมมากขึ้น'},
{moves:[{from:'S1',to:'S2',label:'ข้อมูล',link:0}],down:[1],notes:[{x:380,y:70,text:'Po1 เหลือ 1 สาย ยังทำงานอยู่'}],title:'สายขาดหนึ่งเส้น',text:'Po1 ยังทำงานต่อด้วยสายที่เหลือทันที ไม่ต้องรอ STP คำนวณใหม่ ผู้ใช้แทบไม่รู้สึกว่าสายขาด'}
]},

nat:{title:'NAT: R1 เปลี่ยน IP ภายในเป็น IP ภายนอก',w:760,h:250,
nodes:[{id:'PC',x:80,y:150,label:'PC1',sub:'192.168.10.11',w:70},{id:'R1',x:300,y:150,label:'R1 (NAT)',sub:'ฝั่งใน | ฝั่งนอก',w:70},{id:'ISP',x:510,y:150,label:'ISP',sub:'อินเทอร์เน็ต',w:60},{id:'SV',x:690,y:150,label:'Server',sub:'8.8.8.8',w:62}],
links:[['PC','R1','ฝั่งใน'],['R1','ISP','ฝั่งนอก · 203.0.113.2'],['ISP','SV','']],
tables:{
none:{title:'ตาราง NAT บน R1 (show ip nat translations)',headers:['IP จริงของเครื่อง','IP ที่ภายนอกเห็น','ปลายทาง'],rows:[['–','–','–']]},
one:{title:'ตาราง NAT บน R1 (show ip nat translations)',headers:['IP จริงของเครื่อง','IP ที่ภายนอกเห็น','ปลายทาง'],rows:[['192.168.10.11:1025','203.0.113.2:1025','8.8.8.8:80']]}},
steps:[
{title:'IP ภายในใช้บนอินเทอร์เน็ตไม่ได้',text:'PC1 ใช้ IP ภายใน 192.168.10.11 ดูก่อนว่าถ้ายังไม่เปิด NAT จะเกิดอะไรขึ้น'},
{moves:[{from:'PC',to:'R1',label:'จาก 192.168.10.11'}],hl:['PC'],title:'ยังไม่เปิด NAT',text:'PC1 เปิดเว็บ 8.8.8.8 ข้อมูลออกไปที่ R1'},
{moves:[{from:'R1',to:'ISP',label:'จาก 192.168.10.11'}],hl:['R1'],title:'R1 ส่งต่อออกไป',text:'ผู้ส่งยังเป็น IP ภายใน 192.168.10.11'},
{moves:[{from:'ISP',to:'SV',label:'จาก 192.168.10.11'}],hl:['SV'],title:'ขาไปถึง Server',text:'Server ต้องตอบกลับไปที่ 192.168.10.11'},
{moves:[{from:'SV',to:'ISP',label:'ถึง 192.168.10.11'}],drops:[{at:'ISP',label:'ไม่มีเส้นทางไป Private IP'}],hl:['ISP'],title:'ขากลับไปไม่ถึง',text:'อุปกรณ์บนอินเทอร์เน็ตไม่รู้ว่า 192.168.10.11 อยู่ที่ใด จึงทิ้งข้อมูลไป PC1 จึงเปิดเว็บไม่ได้'},
{at:'R1',atLabel:'NAT',table:{name:'none'},hl:['R1'],title:'เปิด NAT บน R1',text:'บอก R1 ว่าพอร์ตใดเป็นฝั่งใน พอร์ตใดเป็นฝั่งนอก แล้วเปิด NAT ตาราง NAT ตอนนี้ยังว่าง'},
{moves:[{from:'PC',to:'R1',label:'จาก 192.168.10.11:1025'}],table:{name:'none'},hl:['PC'],title:'ส่งใหม่อีกครั้ง',text:'PC1 ส่งออกมาเหมือนเดิม ตัวเลข 1025 คือหมายเลขพอร์ตที่ PC1 ใช้'},
{moves:[{from:'R1',to:'ISP',label:'จาก 203.0.113.2:1025'}],table:{name:'one',hl:0},hl:['R1'],title:'R1 เปลี่ยน IP ผู้ส่ง',text:'R1 เปลี่ยน IP ผู้ส่งเป็น 203.0.113.2 แล้วจดลงตาราง NAT ว่าเปลี่ยนให้ PC1'},
{moves:[{from:'ISP',to:'SV',label:'จาก 203.0.113.2:1025'}],table:{name:'one',hl:0},hl:['SV'],title:'Server เห็นแต่ IP ภายนอก',text:'Server ไม่รู้ว่าเครื่องจริงคือ 192.168.10.11'},
{moves:[{from:'SV',to:'ISP',label:'ถึง 203.0.113.2:1025'}],table:{name:'one',hl:0},hl:['ISP'],title:'ตอบกลับไปที่ IP สาธารณะ',text:'อินเทอร์เน็ตรู้จัก 203.0.113.2 จึงส่งกลับมาถึง R1 ได้'},
{moves:[{from:'ISP',to:'R1',label:'ถึง 203.0.113.2:1025'}],table:{name:'one',hl:0},hl:['R1'],title:'ถึง R1',text:'R1 ดูตาราง NAT ว่าพอร์ต 1025 เป็นของเครื่องใด'},
{moves:[{from:'R1',to:'PC',label:'ถึง 192.168.10.11:1025'}],table:{name:'one',hl:0},hl:['PC','SV'],title:'แปลงกลับและส่งถึงเครื่องจริง',text:'R1 เปลี่ยนกลับเป็น 192.168.10.11 แล้วส่งให้ PC1 เปิดเว็บได้สำเร็จ'}
]},

natLetter:{title:'ข้อมูลทุกชิ้นมีผู้ส่งและผู้รับ',w:760,h:270,
nodes:[{id:'PC',x:130,y:140,label:'PC1',sub:'192.168.10.11'},{id:'SV',x:630,y:140,label:'Web Server',sub:'8.8.8.8',w:70}],
links:[['PC','SV','']],
steps:[
{hl:['PC','SV'],title:'ทุกเครื่องมีที่อยู่',text:'PC1 มี IP 192.168.10.11 ส่วนเครื่องแม่ข่ายเว็บ (Web Server) มี IP 8.8.8.8 เปรียบได้กับบ้านแต่ละหลังที่มีบ้านเลขที่ของตนเอง'},
{moves:[{from:'PC',to:'SV',label:'ขอหน้าเว็บ'}],notes:[{x:380,y:205,text:'ผู้รับ: 8.8.8.8'},{x:380,y:230,text:'ผู้ส่ง: 192.168.10.11'}],hl:['PC'],title:'PC1 ส่งคำขอออกไป',text:'ข้อมูลที่ส่งออกไปมีทั้งที่อยู่ผู้รับและที่อยู่ผู้ส่ง เช่นเดียวกับการจ่าหน้าซองจดหมาย'},
{at:'SV',atLabel:'อ่านผู้ส่ง',notes:[{x:380,y:215,text:'ต้องตอบกลับไปที่ 192.168.10.11'}],hl:['SV'],title:'Web Server ดูว่าใครเป็นผู้ส่ง',text:'Web Server จะส่งคำตอบกลับไปยังที่อยู่ของผู้ส่ง'},
{moves:[{from:'SV',to:'PC',label:'หน้าเว็บ'}],notes:[{x:380,y:205,text:'ผู้รับ: 192.168.10.11'},{x:380,y:230,text:'ผู้ส่ง: 8.8.8.8'}],hl:['PC'],title:'ส่งคำตอบกลับไปที่ผู้ส่ง',text:'PC1 ได้รับหน้าเว็บ'},
{hl:['PC'],notes:[{x:380,y:215,text:'คำตอบจะกลับไปที่ IP ของผู้ส่งเสมอ'}],title:'ข้อควรจำ',text:'หาก IP ของผู้ส่งใช้บนอินเทอร์เน็ตไม่ได้ คำตอบจะกลับมาไม่ถึง หัวข้อถัดไปจะแสดงให้เห็นว่าเหตุใดจึงเป็นเช่นนั้น'}
]},

natSame:{title:'IP ภายในซ้ำกันได้ จึงใช้บนอินเทอร์เน็ตไม่ได้',w:760,h:320,
nodes:[{id:'A',x:120,y:80,label:'PC ร้าน ก',sub:'192.168.1.10'},{id:'B',x:120,y:240,label:'PC บ้าน ข',sub:'192.168.1.10'},{id:'NET',x:400,y:160,label:'อินเทอร์เน็ต',sub:'',w:66},{id:'SV',x:650,y:160,label:'Web Server',sub:'8.8.8.8',w:70}],
links:[['A','NET',''],['B','NET',''],['NET','SV','']],
steps:[
{hl:['A','B'],title:'IP ภายใน (Private IP)',text:'ร้าน ก และบ้าน ข ต่างกำหนด IP ภายในเป็น 192.168.1.10 ได้ เพราะใช้เฉพาะในเครือข่ายของตนเอง เปรียบได้กับห้องเลขที่ 101 ซึ่งมีอยู่ในทุกคอนโด'},
{moves:[{from:'A',to:'NET',label:'ผู้ส่ง 192.168.1.10'}],hl:['A'],title:'ร้าน ก ขอหน้าเว็บ',text:'ข้อมูลออกไปพร้อมที่อยู่ผู้ส่ง 192.168.1.10'},
{moves:[{from:'NET',to:'SV',label:'ผู้ส่ง 192.168.1.10'}],hl:['SV'],title:'ขาไปถึง Web Server',text:'ขาไปไม่มีปัญหา เพราะ 8.8.8.8 เป็นที่อยู่ที่ไม่ซ้ำกับผู้ใด'},
{at:'SV',atLabel:'ตอบใคร',hl:['A','B'],notes:[{x:400,y:300,text:'มีหลายเครื่องที่ใช้ 192.168.1.10 จะส่งไปเครื่องใด',bad:true}],title:'Web Server ต้องตอบกลับไปที่ 192.168.1.10',text:'ในโลกมีเครื่องที่ใช้ 192.168.1.10 อยู่นับล้านเครื่อง อินเทอร์เน็ตไม่รู้ว่าต้องส่งไปที่ร้าน ก หรือบ้าน ข'},
{moves:[{from:'SV',to:'NET',label:'ถึง 192.168.1.10'}],drops:[{at:'NET',label:'ไม่รู้ว่าอยู่ที่ไหน'}],hl:['NET'],title:'คำตอบหลงทาง',text:'อุปกรณ์บนอินเทอร์เน็ตจึงทิ้งข้อมูลนี้ไป นี่คือเหตุผลที่ IP ภายในใช้ติดต่อบนอินเทอร์เน็ตไม่ได้'},
{subs:{A:'Public 203.0.113.2',B:'Public 198.51.100.7'},hl:['A','B'],title:'IP สาธารณะ (Public IP) ไม่ซ้ำกันทั้งโลก',text:'IP ที่ใช้บนอินเทอร์เน็ตต้องไม่ซ้ำกับผู้ใด ผู้ให้บริการอินเทอร์เน็ต (ISP) เป็นผู้จัดสรรให้ และโดยทั่วไปแต่ละบ้านหรือบริษัทจะได้รับเพียง 1 หมายเลข'}
]},

natNo:{title:'ถ้าไม่มี NAT: ขาไปถึง แต่ขากลับไปไม่ถึง',w:760,h:260,
nodes:[{id:'PC',x:80,y:150,label:'PC1',sub:'192.168.10.11',w:70},{id:'R1',x:300,y:150,label:'R1',sub:'Router บริษัท',w:66},{id:'ISP',x:510,y:150,label:'อินเทอร์เน็ต',sub:'ISP',w:66},{id:'SV',x:690,y:150,label:'Web Server',sub:'8.8.8.8',w:64}],
links:[['PC','R1',''],['R1','ISP',''],['ISP','SV','']],
steps:[
{hl:['PC','R1'],title:'PC1 อยู่ในบริษัท',text:'PC1 ใช้ IP ภายใน 192.168.10.11 และต้องผ่าน Router R1 ก่อนออกอินเทอร์เน็ต'},
{moves:[{from:'PC',to:'R1',label:'ผู้ส่ง 192.168.10.11'}],hl:['PC'],title:'PC1 ขอหน้าเว็บ',text:'ข้อมูลถูกส่งมาที่ R1'},
{moves:[{from:'R1',to:'ISP',label:'ผู้ส่ง 192.168.10.11'}],hl:['R1'],title:'R1 ส่งต่อไปโดยไม่เปลี่ยนแปลงข้อมูล',text:'ผู้ส่งยังเป็น IP ภายใน 192.168.10.11'},
{moves:[{from:'ISP',to:'SV',label:'ผู้ส่ง 192.168.10.11'}],hl:['SV'],title:'ขาไปถึง Web Server',text:'Web Server ต้องตอบกลับไปที่ 192.168.10.11'},
{moves:[{from:'SV',to:'ISP',label:'ถึง 192.168.10.11'}],drops:[{at:'ISP',label:'ไม่รู้ว่าอยู่ที่ไหน'}],hl:['ISP'],title:'ขากลับไปไม่ถึง',text:'อุปกรณ์บนอินเทอร์เน็ตไม่รู้ว่า 192.168.10.11 อยู่ที่ใด จึงทิ้งข้อมูลไป PC1 จึงเปิดเว็บไม่ได้'}
]},

natYes:{title:'เมื่อเปิดใช้ NAT: R1 เปลี่ยนที่อยู่ผู้ส่ง แล้วบันทึกลงตาราง',w:760,h:260,
nodes:[{id:'PC',x:80,y:150,label:'PC1',sub:'192.168.10.11',w:70},{id:'R1',x:300,y:150,label:'R1 (NAT)',sub:'203.0.113.2',w:66},{id:'ISP',x:510,y:150,label:'อินเทอร์เน็ต',sub:'ISP',w:66},{id:'SV',x:690,y:150,label:'Web Server',sub:'8.8.8.8',w:64}],
links:[['PC','R1','ฝั่งใน'],['R1','ISP','ฝั่งนอก'],['ISP','SV','']],
tables:{
none:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น','ติดต่อกับ'],rows:[['–','–','–']]},
one:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น','ติดต่อกับ'],rows:[['PC1 192.168.10.11','203.0.113.2','8.8.8.8']]}},
steps:[
{at:'R1',atLabel:'NAT',table:{name:'none'},hl:['R1'],title:'เปิดใช้ NAT ที่ R1',text:'บริษัทได้รับ IP สาธารณะ 203.0.113.2 จาก ISP มา 1 หมายเลข R1 จะใช้หมายเลขนี้แทนเครื่องทุกเครื่องในบริษัท ขณะนี้ตาราง NAT ยังว่างอยู่'},
{moves:[{from:'PC',to:'R1',label:'ผู้ส่ง 192.168.10.11'}],table:{name:'none'},hl:['PC'],title:'PC1 ขอหน้าเว็บอีกครั้ง',text:'ข้อมูลถูกส่งมาที่ R1 เช่นเดิม'},
{moves:[{from:'R1',to:'ISP',label:'ผู้ส่ง 203.0.113.2',v:20}],table:{name:'one',hl:0},hl:['R1'],title:'R1 เปลี่ยนที่อยู่ผู้ส่ง แล้วบันทึกลงตาราง',text:'R1 เปลี่ยนที่อยู่ผู้ส่งจาก 192.168.10.11 เป็น 203.0.113.2 และบันทึกไว้ว่าเป็นข้อมูลของ PC1'},
{moves:[{from:'ISP',to:'SV',label:'ผู้ส่ง 203.0.113.2',v:20}],table:{name:'one'},hl:['SV'],title:'Web Server เห็นเพียง IP สาธารณะ',text:'Web Server ไม่รู้ว่าผู้ส่งที่แท้จริงคือ 192.168.10.11'},
{moves:[{from:'SV',to:'ISP',label:'ถึง 203.0.113.2',v:20}],table:{name:'one'},hl:['ISP'],title:'ตอบกลับไปที่ IP สาธารณะ',text:'203.0.113.2 ไม่ซ้ำกับผู้ใดในโลก อุปกรณ์บนอินเทอร์เน็ตจึงส่งคำตอบมาถึงบริษัทนี้ได้ถูกต้อง'},
{moves:[{from:'ISP',to:'R1',label:'ถึง 203.0.113.2',v:20}],table:{name:'one',hl:0},hl:['R1'],title:'คำตอบถึง R1 และ R1 ตรวจสอบตาราง',text:'ตารางระบุว่าคำตอบจาก 8.8.8.8 เป็นของ PC1'},
{moves:[{from:'R1',to:'PC',label:'ถึง 192.168.10.11'}],table:{name:'one',hl:0},hl:['PC'],title:'เปลี่ยนกลับและส่งต่อให้ PC1',text:'R1 เปลี่ยนที่อยู่ผู้รับกลับเป็น 192.168.10.11 ตามที่บันทึกไว้ PC1 จึงเปิดเว็บได้สำเร็จ'}
]},

natTwo:{title:'หลายเครื่องใช้ IP สาธารณะร่วมกัน โดยแยกด้วยหมายเลขพอร์ต',w:760,h:320,
nodes:[{id:'P1',x:80,y:80,label:'PC1',sub:'192.168.10.11',w:70},{id:'P2',x:80,y:240,label:'PC2',sub:'192.168.10.12',w:70},{id:'R1',x:330,y:160,label:'R1 (NAT)',sub:'203.0.113.2',w:66},{id:'ISP',x:610,y:160,label:'อินเทอร์เน็ต',sub:'ISP',w:66}],
links:[['P1','R1',''],['P2','R1',''],['R1','ISP','']],
tables:{
none:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น'],rows:[['–','–']]},
one:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น'],rows:[['PC1 192.168.10.11','203.0.113.2 พอร์ต 1025']]},
two:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น'],rows:[['PC1 192.168.10.11','203.0.113.2 พอร์ต 1025'],['PC2 192.168.10.12','203.0.113.2 พอร์ต 1026']]}},
steps:[
{table:{name:'none'},hl:['P1','P2','R1'],title:'มี 2 เครื่อง แต่มี IP สาธารณะเพียงหมายเลขเดียว',text:'PC1 และ PC2 ต้องใช้ 203.0.113.2 ร่วมกัน เมื่อคำตอบกลับมา R1 จะรู้ได้อย่างไรว่าเป็นของเครื่องใด'},
{moves:[{from:'P1',to:'R1',label:'ผู้ส่ง .11',link:0},{from:'P2',to:'R1',label:'ผู้ส่ง .12',link:1}],table:{name:'none'},hl:['P1','P2'],title:'ส่งออกมาพร้อมกัน',text:'ทั้งสองเครื่องขอหน้าเว็บในเวลาเดียวกัน'},
{moves:[{from:'R1',to:'ISP',label:'203.0.113.2 พอร์ต 1025',v:20}],table:{name:'one',hl:0},hl:['R1','P1'],title:'ข้อมูลของ PC1 ได้รับพอร์ต 1025',text:'R1 เปลี่ยนที่อยู่ผู้ส่งเป็น 203.0.113.2 กำหนดหมายเลขพอร์ต 1025 และบันทึกไว้ว่าเป็นของ PC1'},
{moves:[{from:'R1',to:'ISP',label:'203.0.113.2 พอร์ต 1026',v:20}],table:{name:'two',hl:1},hl:['R1','P2'],title:'ข้อมูลของ PC2 ได้รับพอร์ต 1026',text:'หมายเลขพอร์ตทำหน้าที่คล้ายบัตรคิว PC1 ได้คิว 1025 และ PC2 ได้คิว 1026 เมื่อคำตอบกลับมาพร้อมเลขคิว R1 จึงรู้ว่าเป็นของเครื่องใด'},
{moves:[{from:'ISP',to:'R1',label:'ถึง 203.0.113.2 พอร์ต 1026',v:20}],table:{name:'two',hl:1},hl:['R1'],title:'คำตอบกลับมาที่พอร์ต 1026',text:'R1 ตรวจสอบตาราง พบว่าพอร์ต 1026 เป็นของ PC2'},
{moves:[{from:'R1',to:'P2',label:'ถึง 192.168.10.12'}],table:{name:'two',hl:1},hl:['P2'],title:'ส่งต่อให้ PC2 ได้ถูกเครื่อง',text:'แม้ทั้งสองเครื่องใช้ IP สาธารณะเดียวกัน R1 ก็ส่งคำตอบให้ได้ถูกเครื่อง'},
{table:{name:'two'},hl:['R1'],title:'NAT รูปแบบนี้เรียกว่า PAT',text:'หลายเครื่องใช้ IP สาธารณะเดียวกัน โดยแยกกันด้วยหมายเลขพอร์ต บ้านและบริษัทส่วนใหญ่ใช้รูปแบบนี้ และเป็นรูปแบบที่จะตั้งค่าใน Lab 8'}
]},

natStranger:{title:'บุคคลภายนอกเริ่มติดต่อเข้ามาเองไม่ได้',w:760,h:260,
nodes:[{id:'PC',x:80,y:150,label:'PC1',sub:'192.168.10.11',w:70},{id:'R1',x:300,y:150,label:'R1 (NAT)',sub:'203.0.113.2',w:66},{id:'ISP',x:510,y:150,label:'อินเทอร์เน็ต',sub:'ISP',w:66},{id:'X',x:690,y:150,label:'บุคคลภายนอก',sub:'บนอินเทอร์เน็ต',w:64,kind:'rogue'}],
links:[['PC','R1',''],['R1','ISP',''],['ISP','X','']],
tables:{one:{title:'ตาราง NAT บน R1',headers:['เครื่องต้นทาง','แปลงเป็น','ติดต่อกับ'],rows:[['PC1 192.168.10.11','203.0.113.2','8.8.8.8']]}},
steps:[
{table:{name:'one'},hl:['X'],title:'มีบุคคลภายนอกบนอินเทอร์เน็ต',text:'บุคคลภายนอกทราบ IP สาธารณะของบริษัทคือ 203.0.113.2 จึงลองส่งข้อมูลเข้ามาเอง โดยที่ไม่มีเครื่องใดในบริษัทติดต่อออกไปก่อน'},
{moves:[{from:'X',to:'ISP',label:'ถึง 203.0.113.2',bad:true}],table:{name:'one'},hl:['X'],title:'ส่งเข้ามาที่ IP สาธารณะ',text:'ข้อมูลเดินทางมาถึงบริษัทได้ เพราะ 203.0.113.2 เป็นที่อยู่ที่มีอยู่จริงบนอินเทอร์เน็ต'},
{moves:[{from:'ISP',to:'R1',label:'ถึง 203.0.113.2',bad:true}],table:{name:'one'},hl:['R1'],title:'R1 ตรวจสอบตาราง NAT',text:'ในตารางมีเพียงรายการที่ PC1 ติดต่อกับ 8.8.8.8 ไม่มีรายการใดที่ติดต่อกับบุคคลภายนอกรายนี้'},
{drops:[{at:'R1',label:'ไม่รู้ว่าจะส่งให้เครื่องใด'}],table:{name:'one'},hl:['R1','PC'],title:'R1 ทิ้งข้อมูล',text:'บุคคลภายนอกจึงเข้าถึงเครื่องในบริษัทโดยตรงไม่ได้ อย่างไรก็ตาม NAT ไม่ได้ตรวจว่าข้อมูลใดเป็นอันตราย การตรวจเป็นหน้าที่ของ Firewall'}
]},

fwRules:{title:'Firewall: ด่านตรวจตามกฎ',w:760,h:320,
nodes:[{id:'U',x:100,y:80,label:'ลูกค้า',sub:'บนอินเทอร์เน็ต'},{id:'X',x:100,y:240,label:'บุคคลภายนอก',sub:'บนอินเทอร์เน็ต',kind:'rogue'},{id:'FW',x:380,y:160,label:'Firewall',sub:'ด่านตรวจ',w:62},{id:'WS',x:660,y:80,label:'Web Server',sub:'ของบริษัท'},{id:'PC',x:660,y:240,label:'PC พนักงาน',sub:'ในบริษัท'}],
links:[['U','FW',''],['X','FW',''],['FW','WS',''],['FW','PC','']],
tables:{rules:{title:'กฎบน Firewall (ตรวจจากบนลงล่าง)',headers:['ข้อ','ข้อมูลที่เข้ามา','ผล'],rows:[['1','ขอเปิดเว็บของบริษัท','ให้ผ่าน'],['2','ข้อมูลอื่นทั้งหมด','ไม่ให้ผ่าน']]}},
steps:[
{table:{name:'rules'},hl:['FW'],title:'Firewall คือด่านตรวจ',text:'Firewall ตั้งอยู่ระหว่างอินเทอร์เน็ตกับบริษัท ข้อมูลทุกชุดต้องผ่านการตรวจตามกฎที่ผู้ดูแลเครือข่ายกำหนดไว้'},
{moves:[{from:'U',to:'FW',label:'ขอเปิดเว็บ'}],table:{name:'rules',hl:0},hl:['U','FW'],title:'ลูกค้าขอเปิดเว็บของบริษัท',text:'Firewall ตรวจสอบกฎทีละข้อ และพบว่าข้อมูลนี้ตรงกับกฎข้อ 1'},
{moves:[{from:'FW',to:'WS',label:'ขอเปิดเว็บ'}],table:{name:'rules',hl:0},hl:['WS'],title:'ตรงกับกฎข้อ 1 จึงให้ผ่าน',text:'ลูกค้าเปิดเว็บของบริษัทได้'},
{moves:[{from:'X',to:'FW',label:'ขอเข้าถึง PC พนักงาน',bad:true}],table:{name:'rules',hl:1},hl:['X','FW'],title:'บุคคลภายนอกขอเข้าถึงเครื่องพนักงาน',text:'ข้อมูลนี้ไม่ตรงกับกฎข้อ 1 Firewall จึงตรวจต่อที่กฎข้อ 2'},
{drops:[{at:'FW',label:'ไม่ให้ผ่าน'}],table:{name:'rules',hl:1},hl:['FW','PC'],title:'ตรงกับกฎข้อ 2 จึงถูกสกัดไว้',text:'Firewall ทิ้งข้อมูลนี้ เครื่องพนักงานจึงปลอดภัย'},
{table:{name:'rules'},hl:['FW'],title:'NAT และ Firewall ทำหน้าที่ต่างกัน',text:'NAT ทำหน้าที่แปลง IP ผู้ส่ง ส่วน Firewall ทำหน้าที่ตัดสินว่าจะให้ข้อมูลผ่านหรือไม่ เราเตอร์ที่ใช้ในบ้านและอุปกรณ์ขององค์กรหลายรุ่นทำได้ทั้งสองหน้าที่ในเครื่องเดียว'}
]},

fwState:{title:'Firewall แบบจดจำการเชื่อมต่อ (Stateful)',w:760,h:320,
nodes:[{id:'PC',x:90,y:160,label:'PC1',sub:'พนักงาน'},{id:'FW',x:350,y:160,label:'Firewall',sub:'Stateful',w:62},{id:'SV',x:640,y:80,label:'Web Server',sub:'8.8.8.8'},{id:'X',x:640,y:240,label:'บุคคลภายนอก',sub:'บนอินเทอร์เน็ต',kind:'rogue'}],
links:[['PC','FW',''],['FW','SV',''],['FW','X','']],
tables:{
none:{title:'บันทึกการเชื่อมต่อของ Firewall',headers:['เครื่องในบริษัท','ติดต่อไปหา'],rows:[['–','–']]},
one:{title:'บันทึกการเชื่อมต่อของ Firewall',headers:['เครื่องในบริษัท','ติดต่อไปหา'],rows:[['PC1','8.8.8.8']]}},
steps:[
{table:{name:'none'},hl:['FW'],title:'นโยบายของบริษัท',text:'เครื่องในบริษัทติดต่อออกไปได้ แต่บุคคลภายนอกเริ่มติดต่อเข้ามาเองไม่ได้ Firewall แบบ Stateful จะบันทึกไว้ว่าเครื่องใดติดต่อออกไปหาปลายทางใด'},
{moves:[{from:'PC',to:'FW',label:'ขอหน้าเว็บ'}],table:{name:'none'},hl:['PC'],title:'PC1 ติดต่อออกไปหา 8.8.8.8',text:'PC1 เป็นฝ่ายเริ่มต้นการติดต่อ'},
{moves:[{from:'FW',to:'SV',label:'ขอหน้าเว็บ'}],table:{name:'one',hl:0},hl:['FW','SV'],title:'Firewall บันทึกไว้ แล้วให้ผ่าน',text:'Firewall บันทึกว่า PC1 ติดต่อไปหา 8.8.8.8'},
{moves:[{from:'SV',to:'FW',label:'หน้าเว็บ'}],table:{name:'one',hl:0},hl:['FW'],title:'คำตอบกลับมา',text:'Firewall ตรวจสอบบันทึก และพบว่าเป็นคำตอบที่ PC1 รออยู่'},
{moves:[{from:'FW',to:'PC',label:'หน้าเว็บ'}],table:{name:'one',hl:0},hl:['PC'],title:'ตรงกับที่บันทึกไว้ จึงให้ผ่าน',text:'PC1 ได้รับหน้าเว็บ'},
{moves:[{from:'X',to:'FW',label:'ขอเข้าถึง PC1',bad:true}],table:{name:'one'},hl:['X','FW'],title:'บุคคลภายนอกติดต่อเข้ามาเอง',text:'Firewall ตรวจสอบบันทึกอีกครั้ง'},
{drops:[{at:'FW',label:'ไม่มีในบันทึก'}],table:{name:'one'},hl:['FW'],title:'ไม่มีในบันทึก จึงถูกสกัดไว้',text:'ไม่มีเครื่องใดในบริษัทติดต่อไปหาผู้ส่งรายนี้ก่อน Firewall จึงไม่ให้ผ่าน'},
{table:{name:'one'},hl:['FW'],title:'Stateful และ Stateless',text:'Firewall แบบไม่จดจำการเชื่อมต่อ (Stateless) ไม่มีการบันทึก ตรวจข้อมูลทีละชุดตามกฎเพียงอย่างเดียว ตัวอย่างคือ ACL บน Router ซึ่งจะได้เรียนใน Lab 9'}
]},

aclList:{title:'R1 อ่านรายชื่อ ACL จากบนลงล่าง',w:760,h:330,legend:[[vlanColor[20],'แผนกการตลาด'],['#9aa89f','สาขา'],[vlanColor[10],'แผนกบัญชี']],
nodes:[{id:'M1',x:110,y:80,label:'PC-M1',sub:'การตลาด 192.168.20.11',v:20,w:82},{id:'B1',x:110,y:250,label:'PC-B1',sub:'สาขา 192.168.30.11',w:82},{id:'R1',x:380,y:165,label:'R1',sub:'Router',w:56},{id:'A1',x:650,y:165,label:'PC-A1',sub:'บัญชี 192.168.10.11',v:10,w:82}],
links:[['M1','R1','Gig0/2',20],['B1','R1','Gig0/1'],['R1','A1','Gig0/0',10]],
tables:{
list:{title:'รายชื่อ access-list 5',headers:['บรรทัด','กฎ','ความหมาย'],rows:[['10','deny 192.168.20.0 0.0.0.255','ห้ามเครื่องของแผนกการตลาด'],['20','permit any','เครื่องอื่นผ่านได้ทั้งหมด'],['ซ่อนอยู่','deny any','นอกจากนี้ ห้ามทั้งหมด']]},
listNo:{title:'รายชื่อ access-list 5 (ลืมพิมพ์ permit any)',headers:['บรรทัด','กฎ','ความหมาย'],rows:[['10','deny 192.168.20.0 0.0.0.255','ห้ามเครื่องของแผนกการตลาด'],['ซ่อนอยู่','deny any','นอกจากนี้ ห้ามทั้งหมด']]}},
steps:[
{table:{name:'list'},hl:['R1'],title:'โจทย์: ห้ามการตลาดเข้าเครื่องบัญชี',text:'ตอนนี้ทุกเครื่องติดต่อกันได้ หัวหน้าสั่งว่าห้ามแผนกการตลาดเข้าเครื่องของแผนกบัญชี แต่เครื่องอื่นยังเข้าได้ตามปกติ จึงเขียนรายชื่อ 2 บรรทัดให้ R1 ใช้ตรวจ'},
{moves:[{from:'M1',to:'R1',label:'ผู้ส่ง 192.168.20.11',v:20}],table:{name:'list',hl:0},hl:['M1','R1'],title:'เครื่องการตลาด ping เครื่องบัญชี',text:'R1 อ่านรายชื่อจากบรรทัด 10 ก่อน และตรวจว่าผู้ส่งอยู่ในวง 192.168.20.x หรือไม่'},
{at:'R1',atLabel:'ping',atV:20,drops:[{at:'R1',label:'ตรงบรรทัด 10 → ห้ามผ่าน',dy:72}],table:{name:'list',hl:0},hl:['R1'],title:'ตรงบรรทัด 10 จึงห้ามผ่าน',text:'ผู้ส่งอยู่ในวง 192.168.20.x จึงตรงกับบรรทัด 10 R1 ทิ้งข้อมูลทันที และไม่อ่านบรรทัดที่เหลือ'},
{moves:[{from:'B1',to:'R1',label:'ผู้ส่ง 192.168.30.11'}],table:{name:'list',hl:0},hl:['B1','R1'],title:'เครื่องสาขา ping เครื่องบัญชี',text:'R1 อ่านบรรทัด 10 ก่อน ผู้ส่ง 192.168.30.11 ไม่ได้อยู่ในวง 192.168.20.x จึงไม่ตรง R1 จึงอ่านบรรทัดถัดไป'},
{moves:[{from:'R1',to:'A1',label:'ผู้ส่ง 192.168.30.11'}],table:{name:'list',hl:1},hl:['R1','A1'],title:'ตรงบรรทัด 20 จึงให้ผ่าน',text:'บรรทัด 20 คือ permit any หมายถึงเครื่องใดก็ผ่านได้ ข้อมูลจากสาขาจึงไปถึงเครื่องบัญชี'},
{table:{name:'list',hl:2},hl:['R1'],title:'บรรทัดที่ซ่อนอยู่ท้ายรายชื่อ',text:'ท้ายรายชื่อทุกชุด Router จะเติมบรรทัด deny any ให้เองโดยที่มองไม่เห็น หากอ่านจนจบแล้วไม่ตรงกับบรรทัดใดเลย ข้อมูลจะถูกห้ามผ่าน'},
{moves:[{from:'B1',to:'R1',label:'ผู้ส่ง 192.168.30.11'}],table:{name:'listNo',hl:0},hl:['B1','R1'],title:'หากลืมพิมพ์บรรทัด permit any',text:'รายชื่อเหลือเพียงบรรทัด 10 ผู้ส่งจากสาขาไม่ตรงกับบรรทัด 10 R1 จึงอ่านต่อไปจนถึงบรรทัดที่ซ่อนอยู่'},
{at:'R1',atLabel:'ping',drops:[{at:'R1',label:'ตรงบรรทัดที่ซ่อนอยู่ → ห้ามผ่าน',dy:72}],table:{name:'listNo',hl:1},hl:['R1'],title:'สาขาถูกห้ามไปด้วย',text:'ไม่มีบรรทัดใดอนุญาต ข้อมูลจึงตรงกับบรรทัด deny any ที่ซ่อนอยู่ จึงต้องปิดท้ายรายชื่อด้วย permit any ทุกครั้ง'}
]},

aclWhere:{title:'นำรายชื่อไปติดที่ขาใดของ R1',w:760,h:330,legend:[[vlanColor[20],'แผนกการตลาด'],['#9aa89f','สาขา'],[vlanColor[10],'แผนกบัญชี']],
nodes:[{id:'M1',x:110,y:80,label:'PC-M1',sub:'การตลาด 192.168.20.11',v:20,w:82},{id:'B1',x:110,y:250,label:'PC-B1',sub:'สาขา 192.168.30.11',w:82},{id:'R1',x:380,y:165,label:'R1',sub:'Router',w:56},{id:'A1',x:650,y:165,label:'PC-A1',sub:'บัญชี 192.168.10.11',v:10,w:82}],
links:[['M1','R1','Gig0/2',20],['B1','R1','Gig0/1'],['R1','A1','Gig0/0',10]],
steps:[
{moves:[{from:'M1',to:'R1',label:'ping',v:20},{from:'R1',to:'A1',label:'ping',v:20,delay:.9}],hl:['M1','A1'],title:'เขียนรายชื่อแล้ว แต่ยังห้ามไม่ได้',text:'การพิมพ์ access-list เป็นเพียงการเขียนรายชื่อเก็บไว้ใน R1 ข้อมูลจากการตลาดยังไปถึงเครื่องบัญชีได้ จนกว่าจะนำรายชื่อไปติดที่ขาใดขาหนึ่งของ R1'},
{block:[{link:2,at:'R1',label:'ACL 5'}],hl:['R1','A1'],title:'ติดที่ขา Gig0/0 ซึ่งเป็นทางเข้าแผนกบัญชี',text:'ข้อมูลทุกชุดที่จะเข้าแผนกบัญชีต้องออกจาก R1 ทางขา Gig0/0 จึงติดรายชื่อไว้ที่ขานี้ เปรียบเหมือนให้พนักงานรักษาความปลอดภัยยืนที่ประตูห้องบัญชี'},
{block:[{link:2,at:'R1',label:'ACL 5'}],moves:[{from:'R1',to:'A1',label:'ออกจาก R1'}],notes:[{x:515,y:262,text:'out = ข้อมูลกำลังออกจาก R1'}],hl:['R1'],title:'ตรวจในทิศทางขาออก (out)',text:'ข้อมูลที่จะเข้าแผนกบัญชีกำลังออกจาก R1 ทางขา Gig0/0 จึงตรวจในทิศทางขาออก (out) ให้มองจากตัว R1 เสมอว่าข้อมูลกำลังเข้ามาหรือกำลังออกไป'},
{block:[{link:2,at:'R1',label:'ACL 5'}],moves:[{from:'M1',to:'R1',label:'ping',v:20}],hl:['M1','R1'],title:'การตลาด ping เครื่องบัญชี',text:'R1 หาเส้นทางแล้วพบว่าต้องส่งออกทางขา Gig0/0 ก่อนส่งออกจึงตรวจกับรายชื่อ ACL 5'},
{block:[{link:2,at:'R1',label:'ACL 5'}],at:'R1',atLabel:'ping',atV:20,drops:[{at:'R1',dx:86,dy:72,label:'บรรทัด 10 → ห้ามผ่าน'}],hl:['R1'],title:'ถูกห้ามที่ประตูห้องบัญชี',text:'ผู้ส่งมาจากวงการตลาด จึงตรงกับบรรทัด 10 ข้อมูลถูกทิ้งก่อนเข้าแผนกบัญชี'},
{block:[{link:2,at:'R1',label:'ACL 5'}],moves:[{from:'M1',to:'R1',label:'ping',v:20},{from:'R1',to:'B1',label:'ping',v:20,delay:.9}],hl:['M1','B1'],title:'การตลาดยังติดต่อสาขาได้',text:'ข้อมูลที่ไปสาขาออกจาก R1 ทางขา Gig0/1 ไม่ได้ผ่านขา Gig0/0 จึงไม่ถูกตรวจ แผนกการตลาดจึงยังติดต่อสาขาได้ตามปกติ ตรงตามคำสั่งของหัวหน้า'},
{block:[{link:0,at:'R1',label:'ACL 5',t:.27}],moves:[{from:'M1',to:'R1',label:'ping สาขา',v:20}],hl:['M1','R1'],title:'หากติดผิดที่: ขาของแผนกการตลาด',text:'ถ้านำรายชื่อไปติดที่ขา Gig0/2 ในทิศทางขาเข้า (in) ข้อมูลทุกชุดจากการตลาดจะถูกตรวจทันทีที่เข้ามาใน R1 ไม่ว่าจะไปที่ใด'},
{block:[{link:0,at:'R1',label:'ACL 5',t:.27}],drops:[{at:'R1',dx:-73,dy:-100,label:'ห้ามผ่าน'}],hl:['R1'],title:'การตลาดติดต่อสาขาไม่ได้ไปด้วย',text:'การตลาดถูกห้ามทั้งหมด แม้จะติดต่อสาขาซึ่งหัวหน้าไม่ได้สั่งห้าม จึงต้องติดรายชื่อที่ขาซึ่งใกล้แผนกที่ต้องการป้องกันมากที่สุด'}
]}
};
