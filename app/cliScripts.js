// CLI walkthroughs for unit 3. Each step: p = prompt where the command is typed, c = command,
// o = sample output (optional), m = mode after the command, n = explanation.
const U='User EXEC  ( > )',P='Privileged EXEC  ( # )',G='Global Configuration  ( (config)# )',I='Interface Configuration  ( (config-if)# )';

export const cliScripts={
cliBasics:{title:'เดินผ่านโหมดของ CLI ทีละคำสั่ง',device:'Switch0 · แท็บ CLI',steps:[
{p:'Switch>',c:'',m:U,n:'หลังกด Enter จะเห็น Switch> นี่คือโหมด User EXEC ใช้ดูข้อมูลได้เล็กน้อย ยังแก้ไขค่าอะไรไม่ได้ เปรียบเหมือนยืนอยู่หน้าเคาน์เตอร์'},
{p:'Switch>',c:'show version',o:'Cisco IOS Software, C2960 Software ...\n...\ncisco WS-C2960-24TT-L ...',m:U,n:'โหมดนี้ดูข้อมูลพื้นฐานได้ เช่น รุ่นของ Switch และเวอร์ชันของระบบปฏิบัติการ IOS'},
{p:'Switch>',c:'show running-config',o:'% Invalid input detected at \'^\' marker.',m:U,n:'ทดลองให้เห็นว่าโหมดนี้ไม่มีสิทธิ์ดูค่าที่ตั้งไว้ทั้งหมด ผู้ที่อยู่เพียงโหมดนี้จึงไม่เห็นรหัสผ่านและค่าสำคัญ'},
{p:'Switch>',c:'enable',m:P,n:'enable พาเข้าโหมด Privileged EXEC เครื่องหมายเปลี่ยนจาก > เป็น # โหมดนี้ดูค่าได้ทั้งหมดและสั่งบันทึกค่าได้ เปรียบเหมือนเข้าห้องผู้ดูแล'},
{p:'Switch#',c:'show running-config',o:'Building configuration...\n!\nhostname Switch\n!\ninterface FastEthernet0/1\n!\ninterface FastEthernet0/2\n --More--',m:P,n:'คำสั่งเดียวกับที่ทำไม่ได้ในโหมด > ตอนนี้ทำได้แล้ว แสดงค่าทั้งหมดของเครื่อง เมื่อพบ --More-- ให้กด Space เพื่อดูต่อ หรือกด q เพื่อหยุด'},
{p:'Switch#',c:'show ip interface brief',o:'Interface              IP-Address      OK? Method Status                Protocol\nFastEthernet0/1        unassigned      YES manual up                    up\nFastEthernet0/2        unassigned      YES manual up                    up\nFastEthernet0/3        unassigned      YES manual down                  down\n...',m:P,n:'คำสั่งที่ขึ้นต้นด้วย show ใช้ดูสถานะ ไม่เปลี่ยนค่าใด ๆ คำสั่งนี้บอกว่าพอร์ตไหนมีสายต่อ (up) และพอร์ตไหนว่าง (down)'},
{p:'Switch#',c:'hostname SW1',o:'% Invalid input detected at \'^\' marker.',m:P,n:'ทดลองให้เห็นว่าโหมด # ดูได้ทุกอย่าง แต่ยังแก้ไขค่าไม่ได้ การแก้ไขค่าต้องเข้าโหมด config ก่อน'},
{p:'Switch#',c:'configure terminal',o:'Enter configuration commands, one per line.  End with CNTL/Z.',m:G,n:'configure terminal พาเข้าโหมดแก้ไขค่าของทั้งเครื่อง สังเกตคำว่า (config) ที่เพิ่มขึ้นมา เปรียบเหมือนเข้าห้องเครื่อง'},
{p:'Switch(config)#',c:'hostname SW1',m:G,n:'คำสั่งเดียวกับขั้นก่อน แต่ครั้งนี้ทำได้ ชื่อหน้าเครื่องหมายเปลี่ยนเป็น SW1 ทันที ช่วยให้รู้ว่ากำลังพิมพ์คำสั่งอยู่บนเครื่องไหน'},
{p:'SW1(config)#',c:'show vlan brief',o:'% Invalid input detected at \'^\' marker.',m:G,n:'โหมด config ใช้แก้ไขค่า จึงพิมพ์คำสั่ง show โดยตรงไม่ได้'},
{p:'SW1(config)#',c:'do show vlan brief',o:'VLAN Name                             Status    Ports\n---- -------------------------------- --------- ----------------------\n1    default                          active    Fa0/1, Fa0/2, Fa0/3, Fa0/4\n...',m:G,n:'เติม do ข้างหน้าเพื่อใช้คำสั่ง show ได้โดยไม่ต้องออกจากโหมด config ผลแสดงว่าทุกพอร์ตอยู่ใน VLAN 1'},
{p:'SW1(config)#',c:'interface fastEthernet0/1',m:I,n:'เลือกพอร์ตที่ต้องการตั้งค่า เครื่องหมายเปลี่ยนเป็น (config-if) แปลว่าคำสั่งถัดไปมีผลกับพอร์ต Fa0/1 เท่านั้น'},
{p:'SW1(config-if)#',c:'description PC0',m:I,n:'ใส่คำอธิบายให้พอร์ต เพื่อให้คนที่มาดูแลต่อรู้ว่าพอร์ตนี้ต่อกับเครื่องใด'},
{p:'SW1(config-if)#',c:'shutdown',o:'%LINK-5-CHANGED: Interface FastEthernet0/1, changed state to administratively down\n%LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to down',m:I,n:'ปิดพอร์ต Fa0/1 ไฟที่สายของ PC0 เปลี่ยนเป็นสีแดง ถ้าสั่ง ping จาก PC0 ในขณะนี้จะได้ Request timed out แสดงว่าผู้ดูแลควบคุมเครื่องปลายทางได้ทีละพอร์ต'},
{p:'SW1(config-if)#',c:'no shutdown',o:'%LINK-5-CHANGED: Interface FastEthernet0/1, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to up',m:I,n:'เปิดพอร์ตกลับ คำว่า no หมายถึงยกเลิกคำสั่ง ไฟกลับเป็นสีเขียว และ PC0 ping ได้อีกครั้ง'},
{p:'SW1(config-if)#',c:'exit',m:G,n:'exit ถอยกลับขึ้นไป 1 ขั้น จากโหมดพอร์ตกลับมาโหมดแก้ไขค่าของทั้งเครื่อง'},
{p:'SW1(config)#',c:'end',m:P,n:'end กลับไปโหมด # ทันทีไม่ว่าอยู่ลึกแค่ไหน ใช้เมื่อตั้งค่าเสร็จแล้ว'},
{p:'SW1#',c:'copy running-config startup-config',o:'Destination filename [startup-config]? \nBuilding configuration...\n[OK]',m:P,n:'บันทึกค่าที่ตั้งไว้ลงหน่วยความจำถาวร ถ้าไม่บันทึก เมื่อปิดเครื่องค่าจะหายทั้งหมด เมื่อถามชื่อไฟล์ให้กด Enter'}
]},
cliVlan:{title:'สร้าง VLAN และกำหนดพอร์ตบน SW1',device:'SW1 · แท็บ CLI',steps:[
{p:'SW1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'vlan 10',m:'VLAN Configuration  ( (config-vlan)# )',n:'สร้าง VLAN หมายเลข 10'},
{p:'SW1(config-vlan)#',c:'name ACCOUNTING',m:'VLAN Configuration  ( (config-vlan)# )',n:'ตั้งชื่อ VLAN ให้รู้ว่าเป็นของแผนกบัญชี'},
{p:'SW1(config-vlan)#',c:'exit',m:G,n:'กลับสู่โหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'vlan 20',m:'VLAN Configuration  ( (config-vlan)# )',n:'สร้าง VLAN หมายเลข 20'},
{p:'SW1(config-vlan)#',c:'name MARKETING',m:'VLAN Configuration  ( (config-vlan)# )',n:'ตั้งชื่อ VLAN ของแผนกการตลาด'},
{p:'SW1(config-vlan)#',c:'exit',m:G,n:'กลับสู่โหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'interface fastEthernet0/1',m:I,n:'เลือกพอร์ตที่ต่อกับเครื่องบัญชี'},
{p:'SW1(config-if)#',c:'switchport mode access',m:I,n:'กำหนดให้พอร์ตนี้เป็น Access Port คือพอร์ตสำหรับเครื่องลูกข่าย อยู่ได้ VLAN เดียว'},
{p:'SW1(config-if)#',c:'switchport access vlan 10',m:I,n:'นำพอร์ตนี้เข้า VLAN 10'},
{p:'SW1(config-if)#',c:'interface fastEthernet0/2',m:I,n:'เลือกพอร์ตถัดไปได้เลยโดยไม่ต้อง exit'},
{p:'SW1(config-if)#',c:'switchport mode access',m:I,n:'กำหนดเป็น Access Port'},
{p:'SW1(config-if)#',c:'switchport access vlan 20',m:I,n:'นำพอร์ตนี้เข้า VLAN 20'},
{p:'SW1(config-if)#',c:'interface gigabitEthernet0/1',m:I,n:'เลือกพอร์ตที่ต่อไปยัง Switch อีกตัว'},
{p:'SW1(config-if)#',c:'switchport mode trunk',o:'%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/1, changed state to down\n%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/1, changed state to up',m:I,n:'กำหนดเป็น Trunk Port ใช้ส่งข้อมูลหลาย VLAN ในสายเส้นเดียว ข้อความ down แล้ว up เป็นเรื่องปกติ'},
{p:'SW1(config-if)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'SW1#',c:'show vlan brief',o:'VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------\n1    default                          active    Fa0/3, Fa0/4, ...\n10   ACCOUNTING                       active    Fa0/1\n20   MARKETING                        active    Fa0/2',m:P,n:'ตรวจว่า Fa0/1 อยู่ VLAN 10 และ Fa0/2 อยู่ VLAN 20 พอร์ต Trunk จะไม่แสดงในตารางนี้'},
{p:'SW1#',c:'show interfaces trunk',o:'Port        Mode         Encapsulation  Status        Native vlan\nGig0/1      on           802.1q         trunking      1',m:P,n:'ตรวจว่า Gig0/1 มีสถานะ trunking'}
]},
cliRouter:{title:'ตั้งค่า Router-on-a-stick บน R1',device:'R1 · แท็บ CLI',steps:[
{p:'Would you like to enter the initial configuration dialog? [yes/no]:',c:'no',m:U,n:'Router ใหม่มักถามคำถามนี้ ให้ตอบ no แล้วกด Enter เพื่อตั้งค่าเอง'},
{p:'Router>',c:'enable',m:P,n:'เข้าโหมด Privileged EXEC'},
{p:'Router#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'Router(config)#',c:'hostname R1',m:G,n:'ตั้งชื่อ Router'},
{p:'R1(config)#',c:'interface gigabitEthernet0/0',m:I,n:'เลือกพอร์ตจริงที่ต่อกับ SW1'},
{p:'R1(config-if)#',c:'no shutdown',o:'%LINK-5-CHANGED: Interface GigabitEthernet0/0, changed state to up',m:I,n:'พอร์ตของ Router ถูกปิดไว้ตั้งแต่แรก ต้องเปิดเองทุกครั้ง จุดนี้ลืมบ่อยที่สุด'},
{p:'R1(config-if)#',c:'interface gigabitEthernet0/0.10',m:'Subinterface Configuration  ( (config-subif)# )',n:'สร้างพอร์ตย่อย .10 สำหรับ VLAN 10 ตัวเลขหลังจุดตั้งให้ตรงกับ VLAN เพื่อให้จำง่าย'},
{p:'R1(config-subif)#',c:'encapsulation dot1Q 10',m:'Subinterface Configuration  ( (config-subif)# )',n:'บอกว่าพอร์ตย่อยนี้รับส่งข้อมูลที่ติดแท็ก VLAN 10'},
{p:'R1(config-subif)#',c:'ip address 192.168.10.1 255.255.255.0',m:'Subinterface Configuration  ( (config-subif)# )',n:'IP นี้จะเป็น Default Gateway ของเครื่องใน VLAN 10'},
{p:'R1(config-subif)#',c:'interface gigabitEthernet0/0.20',m:'Subinterface Configuration  ( (config-subif)# )',n:'สร้างพอร์ตย่อย .20 สำหรับ VLAN 20'},
{p:'R1(config-subif)#',c:'encapsulation dot1Q 20',m:'Subinterface Configuration  ( (config-subif)# )',n:'รับส่งข้อมูลที่ติดแท็ก VLAN 20'},
{p:'R1(config-subif)#',c:'ip address 192.168.20.1 255.255.255.0',m:'Subinterface Configuration  ( (config-subif)# )',n:'Default Gateway ของเครื่องใน VLAN 20'},
{p:'R1(config-subif)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'R1#',c:'show ip interface brief',o:'Interface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0     unassigned      YES unset  up                    up\nGigabitEthernet0/0.10  192.168.10.1    YES manual up                    up\nGigabitEthernet0/0.20  192.168.20.1    YES manual up                    up\n...',m:P,n:'ตรวจว่าพอร์ตย่อยทั้งสองมี IP และสถานะ up up'},
{p:'R1#',c:'write memory',o:'Building configuration...\n[OK]',m:P,n:'บันทึกค่า'}
]},
cliRouting:{title:'เพิ่มเส้นทางให้สำนักงานใหญ่และสาขาคุยกัน',device:'R1 และ R2 · แท็บ CLI',steps:[
{p:'R1#',c:'show ip route',o:'C    192.168.10.0/24 is directly connected, GigabitEthernet0/0.10\nC    192.168.20.0/24 is directly connected, GigabitEthernet0/0.20\nC    192.168.100.0/24 is directly connected, GigabitEthernet0/1\n...',m:P,n:'ก่อนเพิ่มเส้นทาง R1 รู้จักเฉพาะวงที่ต่อตรง (รหัส C) ยังไม่รู้จักวง 192.168.30.0 ของสาขา จึงส่งไปไม่ได้'},
{p:'R1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'R1(config)#',c:'ip route 192.168.30.0 255.255.255.0 192.168.100.2',m:G,n:'อ่านว่า ถ้าจะไปวง 192.168.30.0/24 ให้ส่งต่อให้ 192.168.100.2 ซึ่งคือ R2'},
{p:'R1(config)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'R1#',c:'show ip route',o:'S    192.168.30.0/24 [1/0] via 192.168.100.2\n...',m:P,n:'มีเส้นทางรหัส S (Static) เพิ่มขึ้นมา'},
{p:'R2(config)#',c:'ip route 0.0.0.0 0.0.0.0 192.168.100.1',m:G,n:'ฝั่ง R2 ใช้ Default Route คือ ถ้าไม่รู้ว่าจะไปที่ไหน ให้ส่งไปหา R1 สาขาเล็ก ๆ ที่มีทางออกทางเดียวนิยมใช้แบบนี้'},
{p:'R2(config)#',c:'do show ip route',o:'Gateway of last resort is 192.168.100.1 to network 0.0.0.0\n...\nS*   0.0.0.0/0 [1/0] via 192.168.100.1',m:G,n:'do ใช้สั่งคำสั่ง show ได้โดยไม่ต้องออกจากโหมดแก้ไขค่า รหัส S* คือ Default Route'}
]},
cliDhcp:{title:'ตั้ง MLS1 เป็น DHCP Server',device:'MLS1 · แท็บ CLI',steps:[
{p:'MLS1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'MLS1(config)#',c:'ip dhcp excluded-address 192.168.10.1 192.168.10.10',m:G,n:'กัน IP .1 ถึง .10 ไว้ไม่ให้แจก เพื่อใช้กับ Gateway, Server และ Printer'},
{p:'MLS1(config)#',c:'ip dhcp pool ACCOUNTING',m:'DHCP Configuration  ( (dhcp-config)# )',n:'สร้างชุดเลข IP ที่จะแจก (Pool) ให้แผนกบัญชี'},
{p:'MLS1(dhcp-config)#',c:'network 192.168.10.0 255.255.255.0',m:'DHCP Configuration  ( (dhcp-config)# )',n:'วงที่จะแจก IP'},
{p:'MLS1(dhcp-config)#',c:'default-router 192.168.10.1',m:'DHCP Configuration  ( (dhcp-config)# )',n:'Default Gateway ที่บอกให้ PC คือ IP ของ interface vlan 10 บน MLS1 เอง ไม่ใช่ IP ของ R1'},
{p:'MLS1(dhcp-config)#',c:'dns-server 203.0.113.10',m:'DHCP Configuration  ( (dhcp-config)# )',n:'DNS Server ที่บอกให้ PC ใช้ถามชื่อเว็บไซต์'},
{p:'MLS1(dhcp-config)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'MLS1#',c:'show ip dhcp binding',o:'IP address       Client-ID/              Lease expiration        Type\n                 Hardware address\n192.168.10.11    0001.6343.A1B2           --                     Automatic\n192.168.10.12    0002.17C4.9D10           --                     Automatic',m:P,n:'หลัง PC ทั้งสองเครื่องขอ IP แล้ว คำสั่งนี้แสดงว่าแจกเลขใดให้เครื่องใด (ดูจาก MAC Address)'}
]},
cliStp:{title:'ตรวจสอบ STP และกำหนด SW1 เป็น Root Bridge',device:'SW1 และ SW3 · แท็บ CLI',steps:[
{p:'SW1#',c:'show spanning-tree',o:'VLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    32769\n             Address     0001.4227.6A0C\n             Cost        4\n             Port        25(GigabitEthernet0/1)\n  Bridge ID  Priority    32769  (priority 32768 sys-id-ext 1)\n             Address     00D0.BA5C.12E3\n...',m:P,n:'ก่อนตั้งค่า: ไม่พบข้อความ This bridge is the root แปลว่า SW1 ยังไม่ใช่หัวหน้า (Root Bridge) เพราะมี Switch ตัวอื่นที่ MAC Address น้อยกว่า ผลของแต่ละไฟล์ต่างกันได้'},
{p:'SW1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'spanning-tree vlan 1 root primary',m:G,n:'ลดหมายเลขของ SW1 จาก 32768 เหลือ 24576 ให้น้อยกว่า Switch ตัวอื่น SW1 จึงได้เป็นหัวหน้า'},
{p:'SW1(config)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'SW1#',c:'show spanning-tree',o:'VLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    24577\n             Address     00D0.BA5C.12E3\n             This bridge is the root\n...\nInterface        Role Sts Cost      Prio.Nbr Type\n---------------- ---- --- --------- -------- --------\nGi0/1            Desg FWD 4         128.25   P2p\nGi0/2            Desg FWD 4         128.26   P2p',m:P,n:'หลังตั้งค่า: พบข้อความ This bridge is the root แปลว่า SW1 เป็นหัวหน้าแล้ว พอร์ตของหัวหน้าเปิดทุกพอร์ต (FWD)'},
{p:'SW3#',c:'show spanning-tree',o:'Interface        Role Sts Cost      Prio.Nbr Type\n---------------- ---- --- --------- -------- --------\nFa0/1            Desg FWD 19        128.1    P2p\nGi0/1            Root FWD 4         128.25   P2p\nGi0/2            Altn BLK 4         128.26   P2p',m:P,n:'ตัวอย่างบน SW3: Gi0/2 มีคำว่า BLK คือพอร์ตที่ถูกปิด ตรงกับจุดสีส้มบนสาย SW2 – SW3 ในเครื่องจริงอาจเกิดที่ SW2 แทน'},
{p:'SW1(config)#',c:'spanning-tree mode rapid-pvst',m:G,n:'สำหรับขั้นที่ 7: เปลี่ยนเป็นแบบเร็ว (Rapid PVST+) ให้สลับไปใช้สายสำรองได้ในไม่กี่วินาที ต้องพิมพ์ให้ครบทั้ง 3 Switch'}
]},
cliLacp:{title:'รวม Fa0/23–24 เป็น Port-channel 1 ด้วย LACP',device:'SW1 · ทำแบบเดียวกันบน SW2',steps:[
{p:'SW1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'interface range fastEthernet0/23 - 24',m:'Interface Range  ( (config-if-range)# )',n:'เลือกพอร์ตทั้งสองที่จะรวม พอร์ตทุกพอร์ตในกลุ่มต้องมีความเร็วและค่าตั้งเหมือนกัน'},
{p:'SW1(config-if-range)#',c:'channel-group 1 mode active',o:'Creating a port-channel interface Port-channel 1',m:'Interface Range  ( (config-if-range)# )',n:'นำพอร์ตเข้ากลุ่ม 1 ด้วย LACP แบบ active (เริ่มเจรจาเอง) อีกฝั่งตั้ง active หรือ passive ก็ได้ แต่ห้าม passive ทั้งคู่'},
{p:'SW1(config-if-range)#',c:'exit',m:G,n:'กลับสู่โหมดแก้ไขค่า'},
{p:'SW1(config)#',c:'interface port-channel 1',m:I,n:'เข้าไปตั้งค่าลิงก์รวม Po1 ค่าที่ตั้งตรงนี้มีผลกับทุกพอร์ตในกลุ่ม'},
{p:'SW1(config-if)#',c:'switchport mode trunk',m:I,n:'ให้ลิงก์รวมเป็น Trunk ส่งได้ทุก VLAN'},
{p:'SW1(config-if)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'SW1#',c:'show etherchannel summary',o:'Flags:  D - down        P - in port-channel\n        S - Layer2      U - in use\n...\nGroup  Port-channel  Protocol    Ports\n------+-------------+-----------+------------------------\n1      Po1(SU)           LACP   Fa0/23(P) Fa0/24(P)',m:P,n:'ผลที่ถูกต้องคือ Po1(SU) และทุกพอร์ตมี (P) ถ้าเห็น (SD) หรือ (I) แปลว่าอีกฝั่งยังไม่ได้ตั้งหรือค่าตั้งไม่ตรงกัน'}
]},
cliNat:{title:'เปิด NAT บน R1',device:'R1 · แท็บ CLI',steps:[
{p:'R1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'R1(config)#',c:'interface gigabitEthernet0/0',m:I,n:'เลือกอินเทอร์เฟซฝั่งภายในบริษัท (192.168.10.1)'},
{p:'R1(config-if)#',c:'ip nat inside',m:I,n:'กำหนดให้อินเทอร์เฟซนี้เป็นฝั่งภายใน (inside)'},
{p:'R1(config-if)#',c:'interface gigabitEthernet0/1',m:I,n:'เลือกอินเทอร์เฟซฝั่งที่ออกสู่อินเทอร์เน็ต (203.0.113.2)'},
{p:'R1(config-if)#',c:'ip nat outside',m:I,n:'กำหนดให้อินเทอร์เฟซนี้เป็นฝั่งภายนอก (outside)'},
{p:'R1(config-if)#',c:'exit',m:G,n:'กลับสู่โหมดแก้ไขค่า'},
{p:'R1(config)#',c:'access-list 1 permit 192.168.10.0 0.0.0.255',m:G,n:'สร้างรายชื่อเครื่องที่อนุญาตให้ทำ NAT คือทุกเครื่องในวง 192.168.10.0'},
{p:'R1(config)#',c:'ip nat inside source list 1 interface gigabitEthernet0/1 overload',m:G,n:'เมื่อเครื่องในรายชื่อส่งข้อมูลออกอินเทอร์เน็ต ให้แปลง IP ผู้ส่งเป็น IP ของ Gig0/1 (203.0.113.2) คำว่า overload หมายถึงให้ทุกเครื่องใช้ IP นี้ร่วมกัน'},
{p:'R1(config)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'R1#',c:'show ip nat translations',o:'Pro  Inside global      Inside local       Outside local      Outside global\ntcp 203.0.113.2:1025   192.168.10.11:1025 8.8.8.8:80         8.8.8.8:80\ntcp 203.0.113.2:1026   192.168.10.12:1025 8.8.8.8:80         8.8.8.8:80',m:P,n:'Inside local คือ IP จริงของเครื่องภายในบริษัท Inside global คือ IP ที่อินเทอร์เน็ตมองเห็น PC1 และ PC2 ใช้ 203.0.113.2 เหมือนกัน แต่หมายเลขพอร์ตต่างกัน หมายเลขพอร์ตที่แสดงบนเครื่องของผู้เรียนอาจไม่ตรงกับตัวอย่างนี้'}
]},
cliAcl:{title:'เขียนรายชื่อ ACL และติดที่ R1',device:'R1 · แท็บ CLI',steps:[
{p:'R1#',c:'configure terminal',m:G,n:'เข้าโหมดแก้ไขค่า'},
{p:'R1(config)#',c:'access-list 5 deny 192.168.20.0 0.0.0.255',m:G,n:'รายชื่อเลข 5 บรรทัดแรก: ห้ามทุกเครื่องในวงการตลาด 192.168.20.x'},
{p:'R1(config)#',c:'access-list 5 permit any',m:G,n:'บรรทัดที่สอง: เครื่องอื่นผ่านได้ทั้งหมด หากไม่มีบรรทัดนี้ บรรทัด deny any ที่ซ่อนอยู่ท้ายรายชื่อจะห้ามทุกเครื่อง'},
{p:'R1(config)#',c:'interface gigabitEthernet0/0.10',m:'Subinterface Configuration  ( (config-subif)# )',n:'เลือกขาที่เป็นทางเข้าแผนกบัญชี'},
{p:'R1(config-subif)#',c:'ip access-group 5 out',m:'Subinterface Configuration  ( (config-subif)# )',n:'ติดรายชื่อเลข 5 ที่ขานี้ เพื่อตรวจข้อมูลที่กำลังออกจาก R1 เข้าไปในแผนกบัญชี'},
{p:'R1(config-subif)#',c:'end',m:P,n:'กลับสู่โหมด #'},
{p:'R1#',c:'show access-lists',o:'Standard IP access list 5\n    10 deny 192.168.20.0 0.0.0.255 (4 match(es))\n    20 permit any (4 match(es))',m:P,n:'เลข 10 และ 20 คือเลขบรรทัดที่ Router ใส่ให้เอง ตัวเลข match(es) คือจำนวนครั้งที่มีข้อมูลตรงกับบรรทัดนั้น'}
]}
};
