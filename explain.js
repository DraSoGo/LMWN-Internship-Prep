// Stable question and option IDs are independent of displayed letters.
const reasoning = `หาอาการที่บอกว่ากดพลาด~Look for unintended purchases|วัดยอดซื้อสำเร็จแม้คนกดผิด~Counts even accidental purchases|วัดความเร็ว ไม่เห็นข้อผิดพลาด~Measures speed without detecting mistakes|เปิดแอปบ่อยไม่ได้บอกว่าสั่งถูก~Visits reveal no order errors
ยึดเวลาที่สัญญากับลูกค้า~Check the delivery promise|ระยะสั้นก็ส่งช้าได้~Short routes can still be late|จำนวนงานต่อชั่วโมงวัดกำลังส่ง~Throughput ignores deadlines|จำนวนสินค้าบอกขนาดตะกร้า~Basket size ignores arrival
ดูผลต่อร้านตอนรับของ~Isolate merchant pickup impact|เวลาขับเกิดก่อนถึงร้าน~Driving precedes pickup|เปิดแอปอาจเป็นงานอื่น~Sessions include unrelated tasks|ค่าจัดส่งไม่ได้วัดการรบกวน~Fees miss disruption
หาผลตอบแทนหลังต้นทุนต่อเวลาทำงาน~Account for costs and waiting|รายรับต่อเที่ยวไม่หักต้นทุนหรือเวลารอ~Gross fares omit costs and idle time|จำนวนคนสมัครไม่ได้วัดรายได้~Recruitment does not measure income|จำนวนลูกค้าสะท้อนอุปสงค์~Demand is not take-home pay
หาสัญญาณว่าผู้ใช้ไม่อยากรับอีก~Find rejection of further alerts|อาจเปิดบ่อยแต่รำคาญ~Opens can coexist with fatigue|เป็นปริมาณที่ทีมส่ง~Measures sender volume|ความเร็วในการกดไม่บอกความรำคาญ~Fast taps need not mean satisfaction
ลองผิดเร็ว 5 และช้า 5 นาที~Try errors of +5 and −5|บวกแล้วหักล้างเป็นศูนย์ทั้งที่ผิดสองครั้ง~Signed errors cancel to zero|ไม่มีเวลาจริงให้เทียบ~Predictions alone lack actual times|ไม่มีค่าที่ทำนายให้เทียบ~Actuals alone lack predictions
ตรวจว่าปัญหาเดิมยังอยู่หลังปิดเคสไหม~Track unresolved cases after closure|ข้อความเยอะอาจมาจากบอตพูดซ้ำ~Messages can reflect repetition|ปิดเร็วอาจเพราะยอมแพ้~Quick exits may mean abandonment|เปิดหน้าช่วยเหลืออาจเป็นเรื่องใหม่~Help visits may concern new issues
ตรวจข้อบกพร่องในรายการที่เผยแพร่~Inspect published items|ฉบับร่างยังไม่ถึงลูกค้า~Drafts are unpublished|แก้ราคาเยอะไม่แปลว่าราคาหาย~Edits need not mean missing prices|รายได้มีปัจจัยอื่นปน~Revenue has unrelated drivers
ดูว่าค้นแล้วไปถึงร้านเปิดได้ไหม~Track reaching an available shop|แสดงคำแนะนำยังไม่ถึงร้าน~Suggestions are intermediate|พิมพ์สั้นก็หาไม่เจอได้~Short queries can fail|ค้นบ่อยอาจเพราะหาไม่เจอ~Repeated searches can mean failure
เทียบลูกค้าหายไปที่ได้กับไม่ได้ข้อเสนอ~Compare dormant users against holdout|เป็นคนที่ใช้อยู่แล้ว ผิดกลุ่ม~Active buyers are the wrong cohort|เห็นโฆษณายังไม่กลับมาซื้อ~Impressions are not purchases|รวมคนที่จะซื้ออยู่แล้ว~Includes buyers who would return anyway
แยกผลของวันออกจากผลป้าย~Separate weekday and banner effects|เพิ่มวันโดยยังผูกป้ายกับวันแบบเดิม~Same calendar bias persists|จำนวนเท่ากันแต่ช่วงเวลาต่างกัน~Equal counts leave timing unequal|ตัดคนใหม่ออกแต่วันยังต่าง~Restricts audience without fixing timing
ให้คนเดิมเห็นราคาเดิม~Keep a stable user experience|รีโหลดแล้วกลุ่มอาจเปลี่ยน~Reloads can switch arms|สลับทุกครั้งทำให้คนเดิมเห็นสองราคา~Visits cross treatments|ยอดซื้อเดิมทำให้กลุ่มต่างกันแต่แรก~Prior spending biases assignment
แยกตลาดที่แย่งงานเดียวกัน~Separate competing pools|คนขับเดียวอาจรับงานทั้งสองฝั่ง~Drivers cross arms|รุ่นมือถือไม่แยกตลาดงาน~Devices share job pools|ลูกค้าสองกลุ่มยังใช้คนขับร่วม~Customers share drivers
ตรวจว่ากลุ่มที่เห็นตรงกับการสุ่มไหม~Validate assignment against exposure|กลุ่มใหญ่ไม่ได้แปลว่าดีกว่า~Size is not performance|ถ่วงรายได้ไม่แก้ข้อมูลหาย~Revenue weights cannot recover missing logs|ตัดคนเก่าเพิ่มอคติ~Excluding returnees adds bias
ดูว่ากำหนดจุดหยุดก่อนเห็นผลไหม~Check the stopping rule|เลือกยอดสูงสุดขยายความบังเอิญ~Selecting the peak inflates luck|ทิ้งผลลบทำให้เอนเอียง~Discarding losses biases results|เลือกกลุ่มใหม่หลังเห็นผล~Changes population after seeing results
ถามว่าใครมีแนวโน้มสมัครเอง~Identify who volunteers|ไม่มีข้อมูลว่าธีมสัมพันธ์กับการสมัคร~No link to theme choice|รูปแบบคะแนนไม่อธิบายความภักดีเดิม~Point format misses prior loyalty|โลโก้เดียวกันไม่แยกกลุ่ม~Shared branding cannot explain selection
ดูว่าช่วงจาก −1 ถึง +5 มีศูนย์ไหม~Check whether zero lies in the interval|ยังมีค่าติดลบในช่วง~Negative effects remain possible|มีศูนย์ในช่วงไม่ได้พิสูจน์ว่าเท่าศูนย์~Including zero does not prove zero|ข้อมูลรวมไม่ได้แยกรายกลุ่ม~An aggregate cannot prove subgroup effects
จำลองสิ่งที่รู้จริงตอนทำนาย~Respect prediction time|สุ่มข้ามเวลาอาจเห็นอนาคต~Shuffling can leak future data|สอบด้วยข้อมูลฝึกทำให้ดูดีเกินจริง~Training scores are optimistic|ตัดผู้ซื้อใหม่ออกและไม่คุมเวลา~Excludes new buyers without enforcing time
ตัดสินใจเฉพาะมือถือ~Target mobile users|ภาพรวมอาจถูกดึงด้วยเดสก์ท็อป~Desktop can dominate the average|ลบข้อมูลกลุ่มที่จะปล่อยจริง~Removes the target audience|คนละอุปกรณ์และคนละตัววัด~Different devices and outcomes
มีโอกาสเจอผลบวกโดยบังเอิญจาก 30 ตัววัด~Account for 30 chances to find a win|เลือกเฉพาะผู้ชนะโดยยังไม่ยืนยัน~Acts on a selected outlier|ลบข้อมูลไม่ลดจำนวนครั้งที่ลองไปแล้ว~Deleting results cannot undo tests|การปัดเลขไม่แก้ปัญหาทดสอบหลายครั้ง~Rounding ignores multiple testing
ยอดเงินจริงคงเดิมหลังย้ายระบบวัดผล~Provider totals stayed flat|เพิ่มการตลาดไม่บอกว่ารายการไหนหาย~Ads cannot reconcile events|เปลี่ยนราคาไปรบกวนข้อมูล~Price changes confound diagnosis|เพิ่มไรเดอร์ไม่แก้การบันทึก~Riders do not fix telemetry
แยกสิ่งที่เปลี่ยนเฉพาะรุ่นที่เสีย~Isolate the affected release|รวมรุ่นแล้วกลบอาการ~Pooling hides the regression|ค่าธรรมเนียมกระทบทุกเวอร์ชัน~Fees affect unaffected versions too|เลือกเฉพาะคนสำเร็จจึงพลาดคนยกเลิก~Excludes cancellations
ดูคนรอช้าที่สุดแทนคนตรงกลาง~Inspect the slow tail|มูลค่าไม่ใช่เวลารอ~Value is not latency|ค่ากลางซ่อนกลุ่มช้า~Median hides outliers|จำนวนเปิดไม่บอกระยะเวลา~Volume omits duration
หาเวลาที่เพิ่มก่อนออกเดินทาง~Delay arose before travel|โหลดแผนที่อยู่ขั้นเดินทาง~Map loading occurs later|เส้นทางแก้ช่วงที่เวลาไม่เพิ่ม~Travel time is flat|แจ้งเตือนหลังส่งช้าเกินไป~Ratings come after delivery
ตั้งสูตรข้อร้องเรียน ÷ ออเดอร์ แล้วแทน 2C ÷ 2N~Substitute 2C divided by 2N|คูณเฉพาะตัวตั้ง~Doubles only complaints|คูณเฉพาะตัวหาร~Doubles only orders|คูณสองตัวเข้าหากันแทนการหาร~Multiplies instead of dividing
ตรวจน้ำหนักแต่ละเมืองในค่าเฉลี่ย~Inspect traffic weights|ขัดกับอัตรารายเมืองคงเดิม~Local rates are unchanged|สัดส่วนเปลี่ยนแม้ยอดรวมคงที่ได้~Shares can shift at constant volume|ไม่จำเป็นต้องเกิดบั๊กเพื่ออธิบายผล~Mix alone explains the drop
หาอุปสรรคตรงหน้ากรอกที่อยู่~Focus on address entry|เวลารับของอยู่หลังสั่ง~Pickup comes later|ยอดรวมไม่ระบุช่องที่ผิด~Totals cannot identify invalid fields|ธนาคารเกี่ยวกับขั้นจ่าย~Approval measures payment
ดูว่าสต็อกเก่ากว่าคำสั่งซื้อหรือไม่~Check inventory freshness|รูปไม่ระบุเวลาที่ซิงก์~Photos lack sync evidence|ส่งช้าไม่อธิบายสต็อกก่อนสั่ง~Delivery follows stock checks|สีคูปองไม่ทดสอบการซิงก์~Colours do not test sync
กำไรคือรายรับหักต้นทุน~Profit subtracts costs|คนลงทะเบียนอาจไม่ซื้อ~Signups need not buy|เวลาในแอปไม่บอกต้นทุน~Session length omits costs|ยอดดูยังไม่ใช่ส่วนต่างกำไร~Views do not reveal margin
ไล่จุดเชื่อมต่อเฉพาะธนาคารที่ล้มเหลว~Isolate the failing bank|รวมทุกเคสแล้วกลบธนาคารนั้น~All tickets dilute bank-specific evidence|เวลาร้านไม่อธิบายความต่างธนาคาร~Shop hours do not isolate the bank|แคชค้นหาอยู่คนละระบบ~Search cache is unrelated
หยุดความเสียหายที่ยังเกิดอยู่~Contain ongoing harm|แบบสำรวจไม่หยุดการหักซ้ำ~Surveys leave charges running|ภาพเคลื่อนไหวไม่ปิดช่องผิด~Animations leave the fault active|ขยายผลเพิ่มผู้เสียหาย~Rollout expands harm
หมดเวลาอาจจ่ายสำเร็จไปแล้ว~The first charge might have succeeded|รหัสใหม่เสี่ยงหักซ้ำ~Fresh ID risks a duplicate|ยังไม่มีหลักฐานว่าจ่ายสำเร็จ~Success is unconfirmed|ยังไม่ได้ตรวจหรือคืนเงินจริง~No refund is verified
ต้องหยุดชั่วคราวโดยเก็บเมนู~Pause temporarily and preserve menus|ลบแล้วต้องสร้างใหม่~Deletes saved work|ปิดถาวรเกินช่วงเร่งด่วน~Permanent change outlasts rush|ซ่อนแจ้งเตือนแต่ยังรับงาน~Hidden alerts still allow orders
ให้เลือกปลายทางได้แม้ไม่ให้สิทธิ์~Preserve choice without location access|บังคับสิทธิ์จึงไปต่อไม่ได้~Permission wall blocks progress|ที่อยู่เดิมอาจไม่ใช่ปลายทาง~Old address may be wrong|เมืองใกล้สุดไม่ใช่ที่อยู่ยืนยัน~Nearby city is not a confirmed address
ลดวงความเสียหายถ้าทายผิด~Limit initial exposure|ปล่อยทุกคนก่อนตรวจช้าเกินไป~Weekly review follows full exposure|ถาวรทำให้ย้อนยาก~Permanent rollout impedes reversal|ปิดระบบวัดแล้วไม่รู้เมื่อไรควรหยุด~No signals to stop on
ราคาอาจขึ้นกับเส้นทางใหม่~Price depends on the new route|ใช้ราคาเก่าทั้งที่ระยะเปลี่ยน~Old fee ignores distance change|ปลายทางยังผิด~Old route misses correction|หลังจบเที่ยวแก้ก่อนส่งไม่ได้~Cancellation comes too late
ต้องอ่านข้อมูลที่เคยยืนยันเมื่อออฟไลน์~Read confirmed details offline|รีเฟรชต้องใช้เครือข่าย~Refresh needs connectivity|ลบข้อมูลเดียวที่ยังอ่านได้~Erases the usable copy|ขอใหม่ไม่ได้เมื่อออฟไลน์~Requests cannot reach server
เปรียบเทียบ 4 ÷ 2 กับ 6 ÷ 6~Compare 4/2 against 6/6|คำนวณ B ถูกแต่ได้น้อยกว่า A~B is calculated correctly but yields less|ลืมหารแรงสองวัน~Ignores two days of effort|ลืมหารแรงหกวัน~Ignores six days of effort
ลูกค้าต้องเห็นยอดก่อนตัดสินใจ~Show cost before commitment|ใบเสร็จมาหลังจ่าย~Receipt comes after payment|ต้องไปค้นเองอาจไม่เห็น~Help pages may go unseen|ยอดย่อยขาดค่าบังคับ~Subtotal omits mandatory fees
ต้องอิงเวลาที่เชื่อถือได้ตอนใช้สิทธิ์~Use authoritative checkout time|นาฬิกาเครื่องอาจตั้งผิด~Device time may be wrong|ป้ายค้างเป็นปัญหาตั้งต้น~Cached banner is already stale|เปิดแอปก่อนหมดอายุแต่จ่ายหลังได้~Launch may precede expiry by hours
เก่าสุดต้องออกก่อน~Oldest leaves first|Stack เอาล่าสุดออก~Newest leaves first|เลือกค่าสูงสุด~Selects highest key|เก็บค่าไม่ซ้ำไม่รับประกันลำดับ~No guaranteed arrival order
ย้อนการแก้ครั้งล่าสุดก่อน~Reverse the last edit|เอาเก่าสุดออก~Oldest first|เลือกค่าน้อยสุด~Smallest key first|ค้นตามรหัสไม่รับประกันลำดับ~Key lookup lacks recency order
จำนวนเส้นน้อยสุดคือชั้นใกล้สุด~Fewest edges means nearest layer|ลงลึกอาจเจอทางยาวก่อน~Depth can find a longer path first|เยี่ยมรากก่อนแต่ยังลงลึก~Root first still explores depth|จดระหว่างลูก ไม่ไล่ชั้น~Root between children ignores distance
รวมต้นทุนย้าย 1 + 2 + 4 + … แล้วหารจำนวนครั้ง~Sum doubling copies then divide by appends|จำนวนรอบขยายไม่ใช่ต้นทุนเฉลี่ย~Counts growth events, not average cost|เป็นครั้งที่ต้องย้ายทั้งก้อน~One resizing append may cost this|ไม่ได้คัดลอกทั้งชุดทุกครั้ง~No full copy on every append
ตารางที่ต้องเก็บทุกร้านต้องอยู่ซ้าย~Preserve the shop side|ทิ้งร้านที่ไม่มีคู่~Drops unmatched shops|จับทุกคู่และว่างเมื่อไม่มีออเดอร์~Cartesian product vanishes with no orders|เก็บทุกออเดอร์ ไม่เก็บทุกร้าน~Preserves orders instead of shops
ต้องใช้ผลรวมที่เกิดหลังจัดกลุ่ม~Filter aggregated groups|คัดก่อนคำนวณกลุ่ม~Filters before grouping|เรียงโดยไม่ตัดกลุ่ม~Sorts groups|ตัดแถวซ้ำไม่ตรวจผลรวม~Removes duplicates
โจทย์อยู่หลัง commit แล้ว~The commit has finished|ครบชุดหรือย้อนทั้งชุด~All or nothing|ควบคุมงานพร้อมกัน~Concurrent visibility|รักษากฎความถูกต้อง~Preserves invariants
ต้องตรวจว่ารหัสอยู่ในตารางแม่~Check the parent record|เติมค่าเริ่มต้นได้แม้รหัสไม่มีจริง~A default need not exist upstream|ห้ามซ้ำแต่ไม่ตรวจตารางแม่~Uniqueness ignores parent existence|มีค่าก็ยังอ้างรหัสปลอมได้~Nonempty IDs may still be invalid
วาดวงรอ A → B → A~Trace the circular wait|ถูกแย่งโอกาส ไม่จำเป็นต้องรอเป็นวง~Priority starvation needs no cycle|สลับผู้ใช้ CPU ไม่อธิบายล็อก~Switching tasks does not explain locks|เลือกหน้าหน่วยความจำออก~Evicts memory pages
แยกพื้นที่ร่วมกับสถานะขณะรัน~Separate shared data and execution state|เก็บการเรียกของแต่ละ thread~Per-thread calls|จำตำแหน่งคำสั่งของแต่ละ thread~Per-thread instruction address|เก็บสถานะคำนวณของแต่ละ thread~Per-thread computation state
ต้องแปลงชื่อเป็นที่อยู่~Map a name to an address|ส่งข้อมูลแบบเชื่อถือได้~Reliable transport|ส่งอีเมล~Mail delivery|เข้าระบบระยะไกล~Remote login
ขอทรัพยากรที่หาไม่พบ~Requested resource is missing|สร้างสำเร็จ~Created|เซิร์ฟเวอร์ผิดพลาดภายใน~Server failure|ย้ายถาวร~Permanent redirect
TTL คืออายุที่อนุญาตให้ใช้สำเนา~TTL controls reuse duration|โดยทั่วไปดึงต้นทางน้อยลง~Usually fewer origin reads|สำเนาอยู่นานมักเจอมากขึ้น~Longer retention tends to increase hits|หมดอายุช้าลง~Expiry becomes slower
รวมผู้รอข้อมูลเดียวกัน~Share one in-flight fetch|เพิ่มคำขอในช่วงที่แน่น~Amplifies the burst|ทุกคำขอไปต้นทาง~All reads reach origin|หมดอายุบ่อยขึ้น~More frequent expiry
BST ต้องอ่านซ้าย ราก ขวา~BST needs left, root, right|รากอยู่ท้าย~Root last|รากอยู่แรก~Root first|แยกตามความลึกไม่ใช่ขนาด~Depth order ignores keys
ต้องหยิบค่าสูงสุดซ้ำได้เร็ว~Keep maximum accessible|ตามลำดับเข้า~Arrival order|ตามลำดับย้อนกลับ~Reverse arrival|ค้นสมาชิกแต่ไม่เรียงค่าสูงสุด~Membership without max ordering
ต้องสลับวิธีคำนวณ~Swap algorithms|แจ้งผู้ติดตามเมื่อเกิดเหตุ~Notifies subscribers|จำกัดจำนวน instance~Controls instance count|สร้างของทีละขั้น~Builds objects in stages
ต้องควบคุมช่องทางแก้ข้อมูล~Control writes to state|สืบทอดจากคลาสแม่~Inherits behaviour|ใช้ชื่อเดียวต่างพารามิเตอร์~Different parameter signatures|เรียกตัวเอง~Self invocation
ทดสอบฟังก์ชันเดียว~One isolated function|ตรวจทั้งเส้นทางผู้ใช้~Full journey|วัดภายใต้ภาระงาน~Tests traffic capacity|ตรวจหลายส่วนร่วมกัน~Checks component interactions
ต้องให้ API กับตัวเชื่อมฐานข้อมูลทำงานด้วยกัน~Exercise the API and adapter together|หน้าจอแยกไม่แตะตัวเชื่อม~UI alone bypasses adapter|เปรียบเทียบหน้าตา~Only appearance|ตรวจรูปแบบโค้ด~Only formatting
เก็บออเดอร์ถาวรและแยกงานส่งช้า~Persist first and defer slow work|อาจส่งทั้งที่บันทึกล้มเหลว~Receipt may precede failed commit|เครื่องล่มแล้วหาย~Lost on crash|ยังบังคับลูกค้ารอ~Still blocks checkout
150 − 120 = 30 งานค้างต่อวินาที~150 − 120 = 30 pending jobs per second|120 × 20 คืองานที่เสร็จ~120 × 20 counts completed jobs|150 × 20 คืองานเข้า~150 × 20 counts arrivals|ค้างแค่วินาทีเดียว~Only one second of growth
รหัสเดิมต้องอยู่แม้ระบบเริ่มใหม่~Identity must survive restart|เวลาใหม่ทำให้ดูเหมือนงานใหม่~New timestamps defeat deduplication|เพิ่มคนทำไม่ตรวจซ้ำ~Extra workers cannot identify duplicates|รอนานขึ้นยังรับซ้ำได้~Long waits cannot guarantee uniqueness
ทุกเครื่องต้องอ่านสถานะเดียวกัน~Every replica needs shared state|อยู่ในโปรเซสเดียว~Local to one process|อยู่บนเครื่องเดียว~Local to one replica|บันทึกตรวจปัญหาไม่ใช่สถานะที่เชื่อถือได้~Debug records are not authoritative
100 − 99.95 = 0.05%|5 ÷ 20000 = 0.025%|20 ÷ 20000 = 0.1%|100 ÷ 20000 = 0.5%
รุ่นเก่าต้องอ่านเขียนได้ระหว่างเปลี่ยน~Keep old clients working during migration|ลบช่องที่รุ่นเก่ายังใช้~Deletes a required field|ชื่อเก่าหาไม่เจอ~Old name stops resolving|รุ่นเก่าไม่ได้ส่งค่าใหม่~Older writers omit new values
ต้องพิสูจน์ว่าข้อมูลกู้กลับมาใช้ได้~Verify restored data is usable|จำนวนไฟล์ไม่บอกว่าเสียไหม~Count misses corruption|ตารางเวลาไม่รับประกันผล~Schedule is no recovery test|ไฟล์ใหม่ก็เสียได้~Recent files can be corrupt
ต้องทดสอบข้อมูลที่สองระบบส่งหากัน~Exercise exchanged data|รูปแบบโค้ดไม่ตรวจสัญญาข้อมูล~Style ignores the contract|รวมไฟล์หน้าเว็บไม่เรียก API~Bundling skips the API|การตั้งรุ่นไม่ทดสอบพฤติกรรม~Version tags test nothing
ตามดูจุดที่ร้านสับสนจริง~Observe the merchant task|จำนวนติดตั้งไม่บอกอุปสรรค~Installs omit friction|สีของคู่แข่งไม่บอกสาเหตุร้านนี้~Competitor colours do not explain this task|คนพัฒนาไม่ใช่ผู้ใช้กลุ่มนี้~Engineers are not the observed merchants
ตรวจว่าร้านรับงานน้อยลงเพราะปิดนานไหม~Check if availability fell|ขนาดภาพไม่บอกเวลาปิด~Image size omits closures|จุดสมัครไม่บอกการเปิดรับ~Signup location misses availability|สีไม่ได้วัดเวลาที่เสียไป~Colour misses downtime
วัดเวลาทำงานตั้งแต่ขอจนเสร็จ~Measure elapsed task time|เข้าหลายครั้งอาจเพราะติดขัด~Visits can mean friction|เชิญอบรมไม่บอกเวลาที่ประหยัด~Invitations omit time saved|จำนวนป้ายไม่วัดความเร็ว~Labels omit task duration
หากลไกป้องกันการเกิดซ้ำ~Seek repeat prevention|คนแก้ล่าสุดอาจไม่ใช่ต้นเหตุ~Last editor need not be causal|อาการหายแต่ยังไม่ได้ป้องกัน~Recovery alone leaves recurrence risk|ลิสต์คนผิดข้ามปัจจัยระบบ~Individual blame ignores system gaps
1000 เมตรเท่ากับ 1 กิโลเมตร~1000 metres equal one kilometre|จำนวนรอบฝึกไม่แก้ระยะดิบ~Training rounds cannot fix raw units|ขนาดโมเดลไม่เปลี่ยนข้อมูลดิบ~Model size leaves raw inputs unchanged|จำนวนผู้ใช้ไม่อธิบายสเกลระยะ~Volume does not explain distance scaling
เลือกค่าที่ตอนกดสั่งยังไม่รู้~Find the field unavailable at checkout|รู้ของในตะกร้าแล้ว~Basket is known|รู้ตำแหน่งร้านแล้ว~Shop address is known|ฝนขณะนั้นวัดได้แล้ว~Current weather is observable
ตัดเครื่องหมายก่อนเฉลี่ย 6, 4, 2~Take magnitudes 6, 4, 2 first|เฉลี่ยแบบมีเครื่องหมายจึงหักล้าง~Signed errors cancel|เป็นค่าสูงสุด~Maximum magnitude|รวมแต่ยังไม่หารสาม~Sum before dividing by three
แยกข้อมูลเข้าจากผลทำนายจริง~Separate inputs from measured errors|ยังไม่มีผลวัดความแม่นยำ~No accuracy data yet|ไม่มีข้อมูลคุณภาพคำตอบจริง~No label-quality evidence|ยังไม่มีหลักฐานว่ารุ่นใหม่เป็นเหตุ~No evidence implicating the release
seen = {} → {9} → {9,3} → {9,3,8}|ยังนับซ้ำหนึ่งรายการ~Counts one duplicate|นับครบห้ารวมรหัสซ้ำ~Includes both repeats|เป็นจำนวนที่ข้าม ไม่ใช่ที่จ่าย~Counts skipped orders
503 → 1 · 503 → 2 · 200 → 3|นับเฉพาะครั้งที่ล้มเหลว~Counts failures only|เลย break ไปครั้งที่สี่~Ignores break|นับเฉพาะครั้งสำเร็จ~Counts successes only
200 → 2 · 500 → ✕ · 200 → 5|รวม 3 ของสถานะ 500 ด้วย~Includes failed batch of three|เก็บเฉพาะสถานะ 500~Keeps only failed batch|รวม 3 + 5 แทน 2 + 5~Includes three instead of two
1 → 2 → 4 → min(8,4) = 4|รวม 8 รอบท้ายโดยไม่จำกัดเพดาน~Uses eight without capping|หยุดหลังสามรอบ~Stops after three waits|เกินเพราะถ้าเริ่ม 2 แทน 1 จะเพิ่มหนึ่งหน่วยในผลรวมเมื่อคงรอบอื่นไว้~Would require 2 instead of 1 in the first term with the others fixed`.split('\n').map(r=>r.split('|').map(t=>t.split('~')))
function solution(v){
 const id=v.id
 if(id>=280){
  const [focus,...wrong]=reasoning[id-280].map(t=>T(t[0],t[1]||t[0]))
  return [focus,wrong]
 }
 const k=id%56,x=2+Math.floor(id/56),y=x+1,n=10*x,p=5*x
 const [a,b,c,d]=v.a,seq=(len,fn)=>Array.from({length:len},(_,j)=>fn(j))
 const sum=seq(x,j=>j+1).join(' + '),fib=[0,1,1,2,3,5,8,13,21,34]
 const base=[
 '×2 → +'+y+' → ×2 → +'+y+' → ×2',
 [y,y+2,y+4,y+6].join(' → '),
 '200 × '+(100+n)+'% = '+(200+2*n)+' → × '+(100-n)+'%',
 (100-n)*3+' ÷ '+(100-n)+' × 100',
 x+' × 3 = '+3*x+' / h → × '+y+' h',
 2*x+' min → 1 + 2 = 3 → 6 ÷ 3 = 2',
 '2/'+(x+2)+' × 1/'+(x+1)+' = 2/'+((x+2)*(x+1)),
 'P(0) = '+(100-n)+'% × '+(100-n)+'% = '+(10-x)**2+'%',
 (n+40)+' − '+p+' = '+(40+p)+' · '+n+' − '+p+' = '+p,
 (n+30)+' + '+(n+10)+' − '+p+' = '+(2*n+40-p)+' → 150 − '+(2*n+40-p),
 a.split('').join(' → '),
 b[0]+' ⇒ ¬'+String.fromCharCode(65+x%5)+' · '+c[0]+' ⇒ '+b[0],
 '['+[x,n,y]+'] → ['+[x,n]+'] → ['+x+'] → ['+[x,p]+']',
 seq(6,j=>(x+j)%10).join(' → ')+' → ?',
 seq(x+3,j=>2**(x+2-j)).join(' → '),
 'n log n ÷ n² = log n ÷ n → 0',
 n+' − '+x+' NULL',
 x+' × '+y,
 'BEGIN → A − '+n+' → B ✕ → ROLLBACK',
 '10 − '+x+' = '+(10-x)+' · 9 − '+(10-x),
 (4*x+1)+' = 4 × '+x+' + 1',
 seq(x,()=>3).join(' + ')+' ms',
 '40 + 10 = 50 ms → × '+x,
 'max('+seq(x,j=>20+10*j).join(', ')+')',
 '('+n+' × 1 + '+(100-n)+' × 11) ÷ 100',
 '['+[x,y]+'] → ['+[y,x]+'] → ['+[x,n]+']',
 'i = '+x+' → 2 × '+x+' + 1',
 n+' nodes = 1 root + '+(n-1)+' children',
 'Base reference → Subclass object → override fee()',
 '0 → '+seq(x,j=>j+1).join(' → '),
 n+' ✓ · '+(n+1)+' ✕',
 seq(x,()=>'K').join(' + ')+' → {K}',
 sum,
 seq(Math.floor(Math.log2(n))+2,j=>n>>j).join(' → '),
 'b[0] = a[0] + a[1] = '+x+' + '+y,
 x+' + 1 = '+y+' → '+seq(y,()=>y).join(' + '),
 seq(Math.floor((x+3)/2),j=>x+3-2*j).join(' + ')+' + 1',
 fib.slice(0,x+4).join(' → '),
 (n+1)+' = 3 × '+Math.floor((n+1)/3)+' + '+(n+1)%3,
 '"'+x+'" + 2 → "'+x+'2" → "'+x+'23"',
 seq(x,j=>1+2*j).join(', ')+' < '+(2*x+1),
 '['+[x,y,n,p]+'] → ['+[n,p]+'] → '+n+' + '+p,
 'j = 1 ✓ · j = 2 ✕ → '+sum,
 seq(x,j=>2*j+1).join(' + '),
 'i = '+x+' → fs[0]() + fs[1]() = '+x+' + '+x,
 'v = '+x+' + 3 = '+(x+3)+' → w = '+x+' + '+(x+3),
 seq(x+1,j=>'['+[x+j,y+j]+']').join(' → '),
 seq(6,j=>[0,0,x,x,x*2,2*x+y][j]).join(' → '),
 n+' ÷ 200 × 100',
 '1000 − '+(500+n)+' = '+(500-n)+' · '+(500+n)+' − '+n+' = 500',
 '('+(n+p)+' − '+n+') ÷ '+n+' × 100',
 (2*n+10)+' ÷ 200 = '+(n+5)+'% → '+(n+5)+' − '+n,
 n+' ÷ 100 × 100',
 '('+n+' + '+3*(n+20)+') ÷ 400 × 100',
 '20 − 5 = 15 → 15 × '+n,
 n*10+' ÷ '+n
 ][k]
 const exact={
 2:T('ใช้ฐานเดิมทั้งสองครั้ง|บวกผลขาดทุนกลับเป็นกำไร|หักส่วนต่างน้อยไป ราคาใหม่ต้องลดจาก '+(200+2*n),'Uses the original base twice|Turns the loss into a gain|Understates the discount from '+(200+2*n)),
 7:T('เป็นโอกาสล้มเหลวทั้งคู่|คิดคำขอเดียว|บวกตรง ๆ ทำให้นับกรณีล้มเหลวทั้งคู่ซ้ำ','Both fail|Only one request considered|Adds rates and double-counts joint failures'),
 10:[b[0]+' ≺ '+b[1]+' ✕',c[1]+' ≺ '+c[2]+' ✕',d[2]+' ≺ '+d[3]+' ✕'].map((s,i)=>s+' · '+T('ต้องเป็น ','Required ')+[a[0]+ ' ≺ '+a[1],a[1]+' ≺ '+a[2],a[2]+' ≺ '+a[3]][i]).join('|'),
 11:T('ถ้าทำงาน ตัวที่กำลังรันอยู่จะต้องหยุด|ถ้าทำงานจะบังคับให้ '+b[0]+' ทำงาน ซึ่งขัดกับข้อมูล|ไม่มีเงื่อนไขบังคับสถานะตัวนี้','Would stop the running process|Would force '+b[0]+' to run, contradicting the observation|No rule constrains this process'),
 12:T('ถูกเอาออกครั้งที่สอง|ถูกเอาออกครั้งแรก|เพิ่งใส่บนสุด ไม่ใช่ล่างสุด','Removed on second pop|Removed on first pop|New top, not the bottom'),
 15:T('โตช้ากว่าพจน์กำลังสอง|โตเร็วเกินจริง ไม่มีพจน์กำลังสาม|เชิงเส้นต่ำกว่าพจน์หลัก','Grows slower than the quadratic term|Cubic grows too fast for a tight bound|Linear misses the dominant term'),
 18:T('รักษากฎความถูกต้องของข้อมูล|ควบคุมงานที่ทำพร้อมกัน|รักษาผลที่ commit แล้ว','Preserves invariants|Controls concurrency|Preserves committed data'),
 25:T('เพิ่งถูกอ่านจึงยังอยู่|เป็นตัวที่เพิ่งเพิ่ม|เต็มแล้วและตัวใหม่ยังไม่มี ต้องเอาออกหนึ่งตัว','Recently refreshed|Incoming key|Full cache plus a miss requires eviction'),
 26:T('เป็นลูกขวา 2i+2|ใช้สูตรแบบเริ่มที่ 1|เลยลูกขวาไปอีกหนึ่งช่อง','Right child 2i+2|Uses one-based indexing|One beyond the right child'),
 27:T('นับ root ว่ามีแม่ด้วย|เกินสองเส้นจนเกิดวงจร|ขาดหนึ่งเส้นจึงเชื่อมไม่ครบ','Counts a parent edge for root|Two extra edges create cycles|One edge short of connected'),
 28:T('เรียกของแม่โดยมองข้าม virtual|ไม่ได้เรียกทั้งคู่มาบวกกัน|ลูกคืนค่าที่กำหนดไว้ ไม่ใช่ศูนย์','Ignores virtual dispatch|Overrides do not add returns|The override returns a nonzero fee'),
 30:T('ทั้งสองค่ายังรับได้|ทั้งสองค่าเกินเพดาน|ทั้งสองค่าต่ำกว่าเพดาน','Both accepted|Both above limit|Both below the upper limit'),
 31:T('ขัดกับครั้งแรกที่สำเร็จ|นับคำขอซ้ำเป็นการจ่ายใหม่|มากกว่าจำนวนคำขอจริงเสียอีก','First charge succeeded|Counts retries as new charges|Exceeds even the request count'),
 34:T('ค่าเก่าก่อนเขียน|เป็นค่าที่นำมาบวกอย่างเดียว|เป็นช่อง 2 ซึ่งไม่ได้อ่าน','Old value|Only the addend|Index two was never read'),
 35:T('คิดว่าเปลี่ยนแค่แถวแรก|ใช้ผลรวมก่อนเปลี่ยน|คิดค่าเพียงแถวเดียว','Assumes only first row changes|Sum before update|Only one row'),
 39:T('บวก 2 กับ 3 ก่อน ทั้งที่ไม่มีวงเล็บ|แปลงข้อความเป็นเลขโดยไม่มีคำสั่ง|จบด้วย 2 แต่คำสั่งสุดท้ายต้องต่อ 3','Adds 2 and 3 first without parentheses|Treats the initial string as numeric|Ends in 2 despite appending 3 last'),
 41:T('รวมตัวที่เท่าขอบทั้งที่ใช้ >|ลืมบวก '+p+' ซึ่งผ่านเกณฑ์|ลืมบวก '+n+' ซึ่งผ่านเกณฑ์','Includes equality despite >|Omits qualifying '+p+'|Omits qualifying '+n),
 44:T('คิดว่าปิดค่าแยกแต่ละรอบแบบ let|นับผลฟังก์ชันเดียว|บวกเกินหนึ่ง ทั้งสองอ่านตัวแปรเดียวกัน','Assumes per-iteration let bindings|Only one callback|One too high. Both callbacks read the same value'),
 49:T('หาย '+(500-n)+' คน น้อยกว่า 500|จำนวนต่างกัน '+n+' คน|มีจำนวนครบทั้งสามขั้นแล้ว','Loses '+(500-n)+', fewer than 500|Losses differ by '+n+'|All three counts are available'),
 50:T('เป็นผลต่างแบบจุดเปอร์เซ็นต์|ไม่เท่ากับส่วนเพิ่มหารฐานเดิม|รวมฐานเดิม 100% เข้าไปด้วย','Percentage point gap|Not the gain divided by baseline|Includes the starting 100%'),
 54:T('ไม่หักเงินอุดหนุน|หักเงินอุดหนุนสองครั้ง|บวกเงินอุดหนุนเป็นรายได้','Ignores subsidy|Subtracts subsidy twice|Adds subsidy as revenue')
 }[k]
 const wrong=[b,c,d].map((choice,j)=>{
 if(exact)return exact.split('|')[j]
 const z=parseFloat(choice),ans=parseFloat(a),diff=z-ans
 const why={
 0:'÷ 2 → '+z/2+' ≠ '+(4*x+3*y),
 1:'− '+(x+3*y+6)+' → '+(z-x-3*y-6)+' ≠ '+(y+6),
 3:'× '+(100-n)+'% → '+z*(100-n)/100+' ≠ '+(100-n)*3,
 4:'÷ '+y+' h → '+ +(z/y).toFixed(2)+' ≠ '+3*x+' / h',
 5:'× 3/'+(2*x)+' → '+z*3/(2*x)+' ≠ 6',
 6:T('ต้องมีคู่ทอง '+z+' คู่ แต่มีคู่ทองคู่เดียว','Requires '+z+' gold pairs when only one exists'),
 8:T('ถ้าตอบค่านี้ ต้องมีคนใช้ทั้งคู่ ','Implied overlap ')+((40+2*n-z)/2)+' ≠ '+p,
 9:T('จะเหลือคนใช้บริการอย่างน้อยหนึ่ง ','Implied union ')+(150-z)+' ≠ '+(2*n+40-p),
 13:'('+z+' − '+x+' + 10) % 10 = '+((z-x+10)%10)+' ≠ 6',
 14:'2^'+z+' = '+2**z+' ≠ '+2**(x+2),
 16:T('เท่ากับข้าม NULL ','Implied NULL count ')+(n-z)+' ≠ '+x,
 17:T('จะมีรีวิวต่อเมนู ','Reviews per dish ')+z/x+' ≠ '+y,
 19:T('เท่ากับลดสต็อกจริง ','Effective decrements ')+(x-z)+' ≠ 1',
 20:z<x+1?T('จุได้แค่ ','Capacity only ')+4*z+' KiB < '+(4*x+1):T('เกินจำนวนขั้นต่ำ เหลือว่างทั้งหน้า ','Unneeded whole pages ')+(z-x-1),
 21:z+' ÷ 3 = '+z/3+' ≠ '+x+' jobs',
 22:z+' − '+40*x+' = '+(z-40*x)+' ≠ '+10*x+' ms CPU',
 23:diff<0?T('ยังเหลืองานช้าที่สุดอีก ','Slowest still needs ')+(-diff)+' ms':T('ทุกงานจบไปแล้ว ','All jobs already finished ')+diff+' ms '+T('ก่อนเวลานี้','earlier'),
 24:T('จะต้องใช้เวลารวม ','Implied total ')+100*z+' ≠ '+100*ans+' ms',
 29:T('ถอยจากค่าที่ตอบไปก่อนสร้างกล่อง จะได้ค่าเริ่มต้น ','Implied starting count ')+diff+' ≠ 0',
 32:T('หักผลรวมก่อนรอบสุดท้าย จะเหลือพจน์สุดท้าย ','Implied last term ')+(x+diff)+' ≠ '+x,
 33:diff<0?T('ยังเหลือ a = ','Still a = ')+(n>>z):T('ต้องวนต่อหลัง a เป็น 0 อีก ','Extra iterations after zero ')+diff,
 36:T('ลบพจน์ที่บวกไว้ จะเหลือค่าฐาน ','Implied base return ')+(1+diff)+' ≠ 1',
 37:T('ลบพจน์ก่อนหน้าแล้วต้องได้พจน์ก่อนหน้านั้น ','Subtract previous term to recover its predecessor. ')+z+' − '+fib[x+2]+' = '+(z-fib[x+2])+' ≠ '+fib[x+1],
 38:T('หักผลหารออกจะเหลือเศษ ','Implied remainder ')+(z-Math.floor((n+1)/3))+' ≠ '+(n+1)%3,
 40:diff<0?T('ยังไม่ได้นับดัชนี ','Misses index ')+(2*z+1):T('นับถึงตำแหน่ง ','Counts through index ')+(2*z-1)+' ≥ '+(2*x+1),
 42:T('ลบผลรวมรอบก่อนหน้า จะเหลือค่าที่บวกรอบสุดท้าย ','Implied final contribution ')+(x+diff)+' ≠ '+x,
 43:T('หักผลรวมเลขคี่ก่อนหน้า จะได้พจน์สุดท้าย ','Implied final odd term ')+(2*x-1+diff)+' ≠ '+(2*x-1),
 45:T('ต้องเพิ่ม a ด้วย ','Implied increment ')+(z-x)+' ≠ '+(x+3),
 46:T('หัวเพิ่มทีละ 1 จึงต้องหมุน ','With front rising by one, implied rotations ')+(z-x)+' ≠ '+x,
 47:T('หลังบวก '+x+' สองครั้ง ต้องบวกท้ายด้วย ','After two additions of '+x+', implied last term ')+(z-2*x)+' ≠ '+y,
 48:T('จาก 200 คนจะต้องจ่าย ','Implied payers among 200 ')+2*z+' ≠ '+n,
 51:T('จะทำให้ B มีจำนวนสำเร็จ ','Implied B successes ')+2*(n+z)+' ≠ '+(2*n+10),
 52:T('จะต้องมีคนเดิมกลับมา ','Returning original members required ')+z+' ≠ '+n,
 53:T('จาก 400 คน ต้องกลับมา ','Returnees required out of 400 ')+4*z+' ≠ '+4*ans,
 55:T('คูณลูกค้าใหม่กลับแล้วจะใช้งบ ','Implied spend for new buyers ')+z*n+' ≠ '+10*n
 }[k]
 return T('ลองแทนค่า ','Check ')+choice+' → '+why
 })
 return [T(...methodHints[k])+" · "+base,wrong]
}
function detailed(v,order,answer){
 const [work,wrong]=solution(v),reason=v.w.split('|')[en?0:1],letter=j=>'ABCD'[order.indexOf(j)]
 const title=answer==null?T('เว้นว่าง','Skipped'):answer===0?T('ตอบถูก','Correct'):T('ยังไม่ถูก','Incorrect')
 const l=recapFor(v)
 return `<section class="strip rationale"><h3>${title} · ${letter(0)}. ${esc(v.a[0])}</h3>
 <ol>${[[T('หลักที่ใช้','Principle'),T(l[2],l[1])],[T('ไล่จากข้อมูลในโจทย์','Work through the evidence'),work],[T('ทำไมจึงเลือก ','Why choose ')+letter(0),reason]].map(([h,t])=>`<li><b>${h}</b><p>${esc(t)}</p></li>`).join('')}</ol>
 ${translation(v)}
 <h3>${T('เทียบทีละตัวเลือก','Check each option')}</h3>
 ${order.map((j,i)=>`<div class="choicewhy ${j===0?'right':j===answer?'miss':''}"><b>${j?'✕':'✓'} ${'ABCD'[i]}. ${esc(v.a[j])} ${j===answer?T(' · คุณเลือก',' · Your choice'):''}</b><p>${esc(j?wrong[j-1]:reason)}</p></div>`).join('')}
 ${btn(T('ทบทวน · ','Review · ')+l[0],`reviewSkill(${v.id})`,'link')}</section>`
}

// The first step identifies the operation this question actually tests.
const methodHints=`ขีดเส้นระหว่างเลขแต่ละคู่ ลองเขียนว่าคูณหรือบวกอะไร เริ่มรอบใหม่หลังทำครบสองเครื่องหมาย|Label each gap with an operation and repeat the pair of operations.
ลบเลขติดกันทีละคู่ ดูว่าผลต่างเพิ่มเท่าไร แล้วนำผลต่างถัดไปบวกตัวสุดท้าย|Subtract neighbours, extend the gaps, then add the new gap to the last term.
คิดยอดหลังขึ้นราคาก่อน จากนั้นเอายอดใหม่นั้นเป็นฐานของส่วนลด|Compute the raised price. Apply the discount to that larger amount.
ให้ราคาก่อนลดเป็น 100 ส่วน ราคาที่จ่ายคือส่วนที่เหลือ หารหาหนึ่งส่วนก่อนคูณกลับ|Treat the original as 100 parts. Find the cost of one remaining part and scale up.
หางานทั้งทีมในหนึ่งชั่วโมง แล้วคูณชั่วโมงที่มี|Find team output per hour and multiply by hours.
ใช้เวลาที่เครื่องช้าพิมพ์ครบหนึ่งชุดเป็นหนึ่งรอบ เครื่องเร็วพิมพ์ครบสองชุดในเวลาเดียวกัน|Use one slow batch as a cycle. The fast printer completes two in that time.
ต้องหยิบทองทั้งสองครั้ง คูณโอกาสครั้งแรกด้วยโอกาสครั้งที่สองหลังเอาทองออกไปหนึ่งใบ|Multiply the first gold chance by the second chance after removing a gold ticket.
อย่างน้อยหนึ่งครั้งเป็นกรณีตรงข้ามกับไม่พลาดเลย จึงหาโอกาสสำเร็จทั้งสองก่อน|At least one failure is the complement of two successes. Multiply the two success chances first.
แยกคนใช้บริการเดียวในแต่ละฝั่งโดยลบคนใช้ทั้งคู่ออกจากทั้งสองกลุ่ม แล้วค่อยบวก|Subtract overlap from each group separately and add the exclusive groups.
รวมสมาชิกสองกลุ่ม หักคนซ้ำครั้งเดียว แล้วลบผลจากจำนวนคนทั้งหมด|Count the union once per person and subtract it from the population.
เปลี่ยนทุกเงื่อนไขเป็นลูกศรจากคนก่อนหน้าไปคนถัดไป แล้วต่อเป็นสายเดียว|Draw each precedence as an arrow and chain the constraints.
เริ่มจากตัวที่รู้ว่ากำลังทำงาน ถ้ากฎใดบังคับให้มันหยุด สาเหตุของกฎนั้นต้องไม่เกิด|Start with the running process. Any trigger that would stop it must be absent.
เขียนกองจากล่างไปบนทางขวา ทุกครั้งที่ Pop ให้ขีดตัวขวาสุดออก|Write bottom to top from left to right. Cross out the rightmost item per pop.
จดทุกช่องที่ถูกใช้โดยเริ่มจาก front แล้วเดินไปช่องถัดไปหลังสมาชิกตัวสุดท้าย|List occupied slots from the front. The next slot follows the last occupied one.
หารสองจนเหลือหนึ่ง นับจำนวนลูกศร ไม่รวมจำนวนตั้งต้น|Halve to one and count transitions, excluding the starting value.
เทียบอัตราโตโดยหารแต่ละพจน์ด้วย n² พจน์ที่เหลือเป็นค่าคงที่บวกคือตัวกำหนด|Divide by n². Lower-order terms vanish and the quadratic coefficient remains.
COUNT ที่ระบุชื่อคอลัมน์นับเฉพาะแถวที่มีค่า จึงลบจำนวนช่องว่างจากจำนวนแถว|COUNT of a column ignores NULL. Subtract missing values from total rows.
ตราบใดที่จับคู่ด้วยร้านอย่างเดียว แต่ละเมนูจะมีจำนวนแถวเท่ากับจำนวนรีวิว|Joining on shop alone gives every dish one row per review.
มองหาคำว่า both or neither ปัญหาคือหักสำเร็จเพียงฝั่งเดียว จึงต้องยกเลิกเป็นชุด|Both or neither signals a partial transfer that must be undone as a unit.
คำนวณสต็อกที่ควรเหลือถ้าลดครบทุกครั้ง แล้วเทียบกับค่าที่ทุกงานเขียนทับกันคือ 9|Compare the intended final count with the shared stale write of nine.
แยกจำนวนหน้าเต็มออกก่อน เศษแม้เพียง 1 KiB ยังต้องใช้หน้าใหม่|Count complete pages first. Even one leftover KiB requires another page.
มีแกนเดียว งานคำนวณทุกงานจึงต้องใช้เวลาต่อกันจนครบ|One core must supply all CPU time. Sum the required durations.
เวลาไปกลับนับครั้งเดียวต่อคำขอ บวกเวลาประมวลผลแล้วคูณจำนวนคำขอ|Count the round trip once, add processing and multiply by sequential calls.
เริ่มพร้อมกัน จึงอ่านเวลาที่มากที่สุดเพราะต้องรอให้ครบทุกงาน|All calls start together. The last completion determines elapsed time.
คูณจำนวนครั้งที่พบกับเวลาที่ใช้ ทำแบบเดียวกันกับครั้งที่ไม่พบ แล้วหารผลรวมด้วย 100|Weight hit and miss costs by their counts, then divide by 100 reads.
เรียงจากเก่าสุดไปใหม่สุด เมื่ออ่านซ้ำให้ย้ายคีย์นั้นไปขวา แล้วค่อยตัดตัวซ้ายตอนเต็ม|Order keys oldest to newest. Refresh repeats to the right and evict from the left.
โจทย์นับดัชนีจากศูนย์ ให้แทนตำแหน่งแม่ลงในสูตรลูกซ้าย|Use the parent index in the zero-based left-child formula.
เลือกรากหนึ่งตัว ที่เหลือมีเส้นเชื่อมไปแม่คนละหนึ่งเส้น|Choose one root. Count one parent edge per remaining node.
ดูชนิดจริงของ object เพราะคำว่า virtual ทำให้เลือก method ตอนรัน|Virtual dispatch uses the actual runtime object to choose the method.
static ทำให้ทุกกล่องแก้ตัวนับเดียวกัน เริ่มจากศูนย์แล้วขยับครั้งละหนึ่ง|All boxes update one shared counter. Start at zero and count constructions.
หาค่าสุดท้ายที่ผ่านและจำนวนเต็มถัดไปที่ตก ต้องได้ทั้งสองฝั่งในคู่เดียว|Pair the highest accepted integer with the very next rejected one.
นับจำนวนรหัสงานที่ต่างกันแทนจำนวนครั้งที่คำขอมาถึง|Count distinct operation keys rather than network arrivals.
เขียนค่า j ทุกครั้งที่ลูปทำงาน หยุดก่อนเลขขอบขวาของ range แล้วบวกทั้งหมด|List j up to but excluding the range stop and sum those values.
แต่ละลูกศรคือการหารจำนวนเต็มหนึ่งครั้งและเพิ่ม b หนึ่งหน่วย เมื่อลงถึงศูนย์ให้หยุด|Each arrow represents one integer division and one increment. Stop at zero.
วาด a และ b ชี้ array เดียวกัน อ่านช่อง 0 และ 1 ก่อนเขียนผลกลับช่อง 0|Both names point to one array. Read slots zero and one before writing slot zero.
ทุกแถวชี้ list ชั้นในเดียวกัน เพิ่มหนึ่งครั้งแล้วอ่านค่าที่เปลี่ยนจากทุกแถว|Each row points to the same inner list. Mutate once and read that value per row.
แตกการเรียกโดยลดทีละสอง เมื่อถึง 0 หรือ 1 ให้แทนด้วยค่าที่ return จริงคือ 1|Expand by twos. Replace either terminal input zero or one with the return value one.
ตั้งค่า f(0) และ f(1) ก่อน แล้วบวกสองค่าล่าสุดเพื่อได้ค่าถัดไป เริ่มนับจากดัชนีศูนย์|Seed indices zero and one. Add the preceding two values to obtain each next value.
แบ่งเป็นผลหารเต็มและเศษ จากนั้นบวกสองค่านี้ตามวงเล็บในโค้ด|Separate quotient and remainder and add them as the expression requires.
เริ่มทางซ้ายด้วยข้อความ เครื่องหมายบวกจึงต่ออักขระทีละตัว|The first operand is a string. Append each following value from the left.
เริ่มตำแหน่ง 1 ข้ามทีละสองก่อนถึงขอบขวา len ถามจำนวนตำแหน่งที่ได้|Start at index one and step by two before the exclusive stop. Count selected indices.
คัดค่าที่มากกว่าขอบจริง ๆ แล้วใช้ศูนย์เป็นค่าเริ่มบวก|Keep only strictly larger values. Start the accumulator at zero.
ทุกครั้งที่เริ่มวงใน j เท่ากับ 1 จึงบวก i ได้ครั้งหนึ่ง ที่ 2 จะหยุดก่อนบวก|Each inner loop adds i once at j equal to one. The break at two precedes addition.
continue ข้ามเลขคู่ เขียนเฉพาะเลขคี่ที่ไปถึงคำสั่งบวก|Continue skips even values. List only the odd additions.
ฟังก์ชันถูกเรียกหลังจบลูปทั้งคู่ จึงอ่านค่า var เมื่อเงื่อนไขลูปเป็นเท็จแล้ว|Both functions run after the loop. Read the shared var at termination.
แยก v สำเนา กับ w ที่เขียนกลับ a ได้ บวก 3 กับสำเนาก่อน|Separate the copy v from the reference w. Add three to the copy first.
อ่านหัวทางซ้าย เอาหัวออก บวก 2 แล้วต่อด้านขวา หนึ่งรอบต่อหนึ่งลูกศร|Read the left front, remove it, add two and append on the right. Each arrow is one rotation.
ตรวจสมาชิกก่อนใส่เสมอ จดผลรวมหลังอ่านแต่ละตัว หากเจอครั้งแรกยอดคงที่|Check membership before insertion. Track the sum after each item, unchanged for first visits.
คำว่า overall ใช้ผู้ใช้ทั้งหมดเป็นฐาน แม้บางคนไม่ได้เริ่มจ่าย|Overall conversion starts from all users, including those who never start checkout.
ถามจำนวนคนที่หาย ให้ลบปลายออกจากต้นของแต่ละช่วง ไม่ต้องหาเปอร์เซ็นต์|Subtract end from start at each step. Compare losses in people rather than rates.
ลบอัตราเก่าออกจากใหม่ก่อน แล้วเทียบส่วนเพิ่มกับอัตราเก่า|Subtract the old rate first. Divide the increase by the old rate.
ทำให้ทั้งสองกลุ่มเป็นอัตราต่อร้อย แล้วลบกันโดยไม่หารฐานซ้ำ|Convert both rates to percentages and subtract directly for percentage points.
คัดเฉพาะคนที่สมัครวันแรกแล้วกลับมา ตัดคนเข้าใหม่ออกก่อนคิดอัตรา|Count day-one signups returning on day seven. Exclude new arrivals.
แปลงอัตราแต่ละกลุ่มกลับเป็นคน รวมคนกลับมาแล้วหารด้วยขนาดรวมของสองกลุ่ม|Recover returnee counts from both rates. Divide their sum by the combined population.
หักเงินอุดหนุนต่อครั้งก่อนคูณจำนวนออเดอร์เพิ่ม|Subtract the subsidy per transaction before multiplying by additional orders.
ต้นทุนหาลูกค้าใหม่หารด้วยจำนวนผู้ซื้อครั้งแรกเท่านั้น|Divide campaign spend by first-time buyers only.`.split('\n').map(r=>r.split('|'))
