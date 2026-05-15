# 👗 Fashion Store - HTML/CSS/JavaScript Version

เว็บขายเสื้อผ้าแบบสมบูรณ์สำหรับฝึกเรียน พัฒนา และใช้งานจริง

## 📁 ไฟล์ที่มี

```
fashion-store/
├── index.html          # HTML หลักของเว็บ
├── style.css           # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # ไฟล์นี้
```

## 🚀 วิธีการใช้งาน

### ขั้นตอนที่ 1: ดาวน์โหลดไฟล์
- ดาวน์โหลด `index.html`, `style.css`, `script.js` มาไว้ในโฟลเดอร์เดียวกัน

### ขั้นตอนที่ 2: เปิดเว็บ
- **วิธีที่ 1:** Double-click `index.html` แล้วเว็บจะเปิดบน browser
- **วิธีที่ 2:** ใช้ VS Code + Live Server Extension
  1. เปิด VS Code
  2. Install "Live Server" extension
  3. Right-click `index.html` → "Open with Live Server"

### ขั้นตอนที่ 3: ทดสอบเว็บ
- ไปที่หน้าแรก (Home)
- ค้นหาและกรองสินค้า
- เพิ่มสินค้าลงตะกร้า
- สมัครสมาชิก/เข้าสู่ระบบ
- ดำเนินการชำระเงิน

---

## 🎯 ฟีเจอร์ที่มี

### 👤 ระบบสมาชิก
- ✅ สมัครสมาชิก (Register)
- ✅ เข้าสู่ระบบ (Login)
- ✅ ออกจากระบบ (Logout)
- ✅ บันทึกข้อมูลใน Local Storage

### 🛍️ ร้านค้า
- ✅ แสดงสินค้าทั้งหมด
- ✅ ค้นหาสินค้า (Search)
- ✅ กรองตามหมวดหมู่ (Filter by Category)
- ✅ ดูรายละเอียดสินค้า
- ✅ แสดงคะแนนและจำนวนที่ขาย

### 🛒 ตะกร้าสินค้า
- ✅ เพิ่มลงตะกร้า
- ✅ ปรับปริมาณ (Quantity Control)
- ✅ ลบสินค้า
- ✅ คำนวณราคารวม
- ✅ คำนวณค่าจัดส่ง (50 บาท)

### 💳 ชำระเงิน
- ✅ กรอกที่อยู่จัดส่ง
- ✅ เลือกวิธีการชำระเงิน
  - โอนเงินผ่านธนาคาร
  - ชำระเงินปลายทาง
  - บัตรเครดิต/เดบิต
- ✅ บันทึกคำสั่งซื้อ

### 📱 Responsive Design
- ✅ ใช้งานได้ดีบน Desktop
- ✅ ใช้งานได้ดีบน Tablet
- ✅ ใช้งานได้ดีบน Mobile

---

## 💾 Data Storage (Local Storage)

ข้อมูลทั้งหมดเก็บไว้ใน **Browser's Local Storage** (ไม่มี Backend)

### ข้อมูลที่เก็บ

1. **cart** - ตะกร้าสินค้า
   ```javascript
   [
     {
       id: 1,
       name: "เสื้อยืดคอวี",
       price: 299,
       quantity: 2,
       ...
     }
   ]
   ```

2. **user** - ข้อมูลผู้ใช้
   ```javascript
   {
     email: "user@example.com",
     name: "John Doe"
   }
   ```

3. **orders** - คำสั่งซื้อ
   ```javascript
   [
     {
       id: 1234567890,
       user: { email, name },
       items: [...],
       address: { name, address, province, zip },
       payment: "bank",
       total: 2698,
       date: "15/1/2024",
       status: "pending"
     }
   ]
   ```

### เรียกดูข้อมูล

**บน Browser Console (F12)**

```javascript
// ดูตะกร้า
console.log(JSON.parse(localStorage.getItem('cart')));

// ดูผู้ใช้
console.log(JSON.parse(localStorage.getItem('user')));

// ดูคำสั่งซื้อ
console.log(JSON.parse(localStorage.getItem('orders')));

// ลบข้อมูล
localStorage.clear();
```

---

## 🎨 ปรับแต่งสี

ทั้งหมดอยู่ที่บนสุดของไฟล์ `style.css`:

```css
:root {
    --primary-color: #ec4899;      /* สีชมพู */
    --primary-dark: #be185d;       /* สีชมพูเข้ม */
    --secondary-color: #9333ea;    /* สีม่วง */
    --light-bg: #fdf2f8;           /* พื้นหลังอ่อน */
    --white: #ffffff;              /* ขาว */
    --text-dark: #1f2937;          /* ข้อความเข้ม */
    --text-light: #6b7280;         /* ข้อความอ่อน */
}
```

### เปลี่ยนสี
เพียงแค่เปลี่ยนค่า hex code:
```css
--primary-color: #3b82f6;  /* เปลี่ยนเป็นน้ำเงิน */
```

---

## 🏗️ โครงสร้าง HTML

### Pages (หน้าต่าง ๆ)
- `homePage` - หน้าแรก
- `shopPage` - ร้านค้า
- `cartPage` - ตะกร้า
- `loginPage` - เข้าสู่ระบบ
- `registerPage` - สมัครสมาชิก
- `checkoutPage` - ชำระเงิน
- `aboutPage` - เกี่ยวกับเรา

### Navigation
```javascript
showPage('home');       // ไปหน้าแรก
showPage('shop');       // ไปร้านค้า
showPage('cart');       // ไปตะกร้า
showPage('login');      // ไปเข้าสู่ระบบ
showPage('checkout');   // ไปชำระเงิน
```

---

## 🔧 Functions ที่สำคัญ

### Cart Management
```javascript
addToCart(productId)              // เพิ่มสินค้า
removeFromCart(productId)         // ลบสินค้า
updateQuantity(productId, qty)   // เปลี่ยนปริมาณ
```

### Authentication
```javascript
handleLogin(event)                // ล็อกอิน
handleRegister(event)             // สมัครสมาชิก
logout()                          // ออกจากระบบ
```

### Checkout
```javascript
handleCheckout(event)             // บันทึกคำสั่งซื้อ
proceedCheckout()                 // ไปหน้าชำระเงิน
```

### Utilities
```javascript
showNotification(message)         // แสดงข้อความแจ้งเตือน
filterByCategory(category)        // กรองตามหมวดหมู่
filterProducts()                  // ค้นหาสินค้า
```

---

## 📝 แก้ไข & เพิ่มเติม

### เพิ่มสินค้าใหม่

ในไฟล์ `script.js` ที่ส่วน `const products = [...]`

```javascript
{
    id: 9,
    name: 'ชื่อสินค้า',
    category: 'หมวดหมู่',
    price: 999,
    image: '😀',  // emoji แทนรูป
    rating: 4.5,
    sold: 100
}
```

### เปลี่ยนชื่อร้าน

ในไฟล์ `index.html` หา `<h1>👗 FashionHub</h1>` แล้วแก้ไข

### เปลี่ยนค่าจัดส่ง

ในไฟล์ `script.js` หา `const shippingCost = 50;` แล้วเปลี่ยนค่า

---

## ⚠️ ข้อจำกัด (Limitations)

1. **ไม่มี Backend**
   - ข้อมูลเก็บในเบราวเซอร์เท่านั้น
   - ถ้าลบ Local Storage ข้อมูลจะหายไป
   - ไม่สามารถใช้บน browsers ที่ต่างกัน (ข้อมูลไม่ซิงค์)

2. **ไม่มี Database**
   - สินค้า hardcoded ในไฟล์ script.js
   - ต้องแก้ไข code เพื่อเพิ่มสินค้า

3. **ไม่มี Payment Processing**
   - ไม่เชื่อมต่อ payment gateway จริง
   - ชำระเงินเป็นแค่สมมติฐาน

4. **ไม่มี Email Notifications**
   - ไม่ส่งอีเมลยืนยัน
   - ไม่ส่งอีเมลแจ้งสถานะ

5. **ไม่มี Authentication แบบแท้**
   - ไม่มี password hashing
   - ไม่มี JWT tokens
   - ข้อมูลผู้ใช้เก็บแบบ plain text

---

## 🚀 Upgrade to Full Stack

ถ้าต้องการเพิ่มขึ้น Backend คุณสามารถ:

1. **ติดตั้ง Backend**
   - Node.js + Express.js (จากไฟล์ server.js ที่ให้มา)
   - MongoDB เป็น Database

2. **เปลี่ยน Fetch URLs**
   - เปลี่ยนจาก Local Storage เป็น API calls
   - ตัวอย่าง:
   ```javascript
   // ก่อน (Local Storage)
   addToCart(productId) { ... }
   
   // หลัง (API)
   async addToCart(productId) {
       const response = await fetch('/api/cart/add', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ productId })
       });
   }
   ```

3. **Enable Database Features**
   - บันทึกสินค้าในฐานข้อมูล
   - บันทึกคำสั่งซื้อถาวร
   - ติดตามประวัติ

---

## 🆘 ป้องกันปัญหาทั่วไป

### "ไฟล์ CSS/JS ไม่โหลด"
✅ ตรวจสอบ:
- ไฟล์ 3 ไฟล์อยู่ในโฟลเดอร์เดียวกัน
- ชื่อไฟล์ถูกต้อง (case-sensitive)
- ใช้ Live Server แทน File Protocol

### "ตะกร้าหายเมื่อรีโหลด"
✅ ตรวจสอบ:
- Local Storage ถูกเปิดใช้งาน
- ไม่ได้ล้าง Local Storage
- ใช้เบราวเซอร์เดียวกัน

### "Login ไม่ได้"
✅ ตรวจสอบ:
- ป้อนอีเมล + รหัสผ่าน
- เปิด Console (F12) ดูเมสเสจข้อผิดพลาด
- ลองล้าง Local Storage: `localStorage.clear()`

---

## 📚 เรียนรู้เพิ่มเติม

### JavaScript Features ที่ใช้
- ✅ ES6 Classes
- ✅ Arrow Functions
- ✅ Template Literals
- ✅ Array Methods (map, filter, find)
- ✅ Local Storage API
- ✅ DOM Manipulation
- ✅ Event Handling

### CSS Features ที่ใช้
- ✅ CSS Grid
- ✅ Flexbox
- ✅ CSS Variables
- ✅ Media Queries (Responsive)
- ✅ CSS Animations
- ✅ CSS Transitions

---

## 📄 License

MIT License - สามารถใช้ได้อย่างอิสระ

---

## 💬 คำถาม?

ดูที่ Comments ในโค้ด หรือ ลองอ่าน code ให้เข้าใจ!

Happy Coding! 🚀✨
