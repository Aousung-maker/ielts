# IELTS 8.0 Prep

แผนเรียน IELTS Academic 12 สัปดาห์ ภาษาไทย เป็นเว็บแอปไฟล์เดียว ไม่ต้อง build และไม่ต้องมีเซิร์ฟเวอร์

## ทำอะไรได้บ้าง

- **วัดระดับ:** 20 ข้อ บอกระดับ CEFR และ IELTS โดยประมาณ
- **เส้นทางของฉัน:** ตั้งเป้าคะแนนและเวลาเรียนต่อวัน แอปจะบอกว่าต้องใช้กี่ชั่วโมงและทันวันสอบไหม ชั่วโมงอ้างอิง guided learning hours ของ Cambridge English มีรายการ can-do ให้ติ๊กในแต่ละระดับ
- **บทเรียน 84 วัน:** แต่ละวันเรียนแบบ test–teach–test คือทดสอบก่อนเรียน เรียน ฝึก แล้วทดสอบหลังเรียน
- **ตัวช่วยประจำวัน:**
  - ตัวจับเวลาแต่ละช่วง และโหมดวันยุ่ง (ราว 1 ชั่วโมง)
  - ปฏิทินและจำนวนวันที่เรียนต่อเนื่อง
  - ทวนข้อที่เคยผิดแบบเว้นระยะ (spaced repetition)
- **คะแนน:**
  - บันทึกผลสอบจำลอง พร้อมกราฟ 4 ทักษะ
  - รูปแบบและเวลาข้อสอบจริง
  - ตารางแปลงจำนวนข้อที่ถูกเป็น band แยก Listening กับ Academic Reading
  - กฎการปัดคะแนนรวม
- **สื่อจาก Cambridge:** ลิงก์กิจกรรมฝึกฟรีตามทักษะและระดับ, Write & Improve, Speak & Improve, Cambridge Dictionary และข้อสอบตัวอย่างทางการ
- **ตรวจงานเขียนและพูดด้วย Claude:** ให้คะแนนตาม 4 เกณฑ์ของ IELTS ฟีเจอร์นี้ใช้ได้เฉพาะตอนเปิดแอปใน Claude ถ้าเปิดในเบราว์เซอร์ทั่วไป ปุ่มนี้จะถูกซ่อน
- **โหมดสว่างและมืด**

## วิธีใช้

เปิด `index.html` ในเบราว์เซอร์ได้เลย หรือนำขึ้นเว็บเป็น static site เช่น Vercel (มี `vercel.json` ให้แล้ว)

ความคืบหน้าเก็บไว้ใน localStorage ของเบราว์เซอร์ในเครื่องนั้น

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | หน้าตาและสไตล์ |
| `app.js` | การทำงานทั้งหมด |
| `content.js` | บทเรียน คำศัพท์ โจทย์เขียน และแบบวัดระดับ |

## ข้อควรรู้

- คะแนน band และจำนวนชั่วโมงในแอปเป็นค่าประมาณ ตัวเลขชั่วโมงนับเฉพาะเวลาเรียนแบบมีผู้สอน งานวิจัยพบว่าคนที่เรียนเข้มข้น 10–12 สัปดาห์ คะแนนเพิ่มเฉลี่ยราวครึ่ง band
- คนที่ยังไม่มีพื้นฐานภาษาอังกฤษควรปูพื้นระดับ A1–A2 ก่อนเริ่มแผน 84 วัน
- แอปนี้ไม่ได้เป็นของ และไม่ได้รับการรับรองจาก Cambridge University Press & Assessment, British Council หรือ IDP สื่อของ Cambridge ในแอปเป็นแค่ลิงก์ไปยังเว็บไซต์ของ Cambridge

## แหล่งอ้างอิง

- [Guided learning hours (Cambridge English)](https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours)
- [IELTS and the CEFR (ielts.org)](https://ielts.org/about-ielts/ielts-in-cefr-scale)
- [IELTS scores explained (British Council)](https://takeielts.britishcouncil.org/teach-ielts/test-information/ielts-scores-explained)
- [IELTS on computer (IDP)](https://ielts.idp.com/about/ielts-on-computer)
- [Elder & O'Loughlin (2003) Intensive English study and band score gain (ielts.org)](https://ielts.org/researchers/our-research/research-reports/investigating-the-relationship-between-intensive-english-language-study-and-band-score-gain-on-ielts)
