# FarmConnect Complete End-to-End Testing Guide

## Website URL
**http://127.0.0.1:8000/#**

---

## ✅ TEST 1: Farmer Registration & Login Flow

### Step 1: Farmer Registration
1. Click **"शेतकरी लॉगिन" (Farmer Login)** button - **OR** go to `#/farmer-register`
2. Click **"येथे पंजीकरण करा" (Register here)** link
3. Fill the form:
   - **Name:** Raj Sharma
   - **Phone:** 9876543210
   - **Village:** Baramati
   - **Farm Size:** Medium (2 - 5 acres)
   - **Password:** test1234

4. Click **"नोंदणी करा" (Register)** button
5. ✅ **Expected:** 
   - "✅ नोंदणी यशस्वी! कृपया लॉगिन करा." notification
   - Auto-login to Farmer Dashboard showing crops list
   - Header shows "👤 Raj Sharma" as logged-in user

### Step 2: Farmer Dashboard
- ✅ See "My Crops" section
- ✅ See "Farmer Dashboard" with stats
- ✅ View any listed crops in the dashboard

### Step 3: Logout & Login
1. Click **"Logout"** button
2. Click **"शेतकरी लॉगिन" (Farmer Login)**
3. Enter:
   - **Phone:** 9876543210
   - **Password:** test1234
4. Click **"लॉगिन करा" (Login)**
5. ✅ **Expected:** Should login successfully and see the farmer dashboard

---

## ✅ TEST 2: Buyer Registration & Login Flow

### Step 1: Buyer Registration
1. Click **"खरेदी लॉगिन" (Buyer Login)** button - **OR** go to `#/buyer-register`
2. Click **"येथे नोंदणी करा" (Register here)** link
3. Fill the form:
   - **Business Name:** Saheli Kirana Store
   - **Business Type:** Kirana Shop
   - **Phone:** 9123456789
   - **Delivery Address:** Kotthrud, Pune
   - **Password:** test1234

4. Click **"नोंदणी करा" (Register as Buyer)** button
5. ✅ **Expected:**
   - "✅ नोंदणी यशस्वी! कृपया लॉगिन करा." notification
   - Auto-login to Buyer Marketplace
   - Header shows "🛒 Saheli Kirana Store" as logged-in user

### Step 2: Buyer Marketplace
- ✅ See "Available Crops" section with "Buy" buttons
- ✅ See Smart Crop Search functionality
- ✅ See list of crops from farmers

### Step 3: Buy Crop
1. Find any crop in the marketplace
2. Click **"Order Now"** button (green button)
3. ✅ **Expected:** Order modal opens with:
   - Farmer Name, Location, Estimated Delivery
   - Mandi Price breakdown
   - Transport Fee, Platform Fee, Final Price
   - Quantity input field
   - "Place Order" button

4. Enter quantity and click **"Place Order"**
5. ✅ **Expected:** Order confirmation modal appears

---

## ✅ TEST 3: Error Handling Tests

### Test 3a: Duplicate Registration
1. Try registering a buyer with **phone 9123456789** again
2. ✅ **Expected Message:** "⚠️ You already have an account! Please login to continue."
3. Should redirect to login page after 1.5 seconds

### Test 3b: Invalid Phone Number
1. Try registering with phone number "12345" (less than 10 digits)
2. ✅ **Expected Message:** "❌ Phone number must be 10 digits"

### Test 3c: Invalid Password
1. Try registering with password "abc" (less than 4 characters)
2. ✅ **Expected Message:** "❌ Password must be at least 4 characters"

### Test 3d: Empty Fields
1. Try submitting registration form with empty fields
2. ✅ **Expected Message:** Error notification in current language

---

## ✅ TEST 4: Multilingual Support

### Test 4a: Switch to English
1. Click **"IN English"** dropdown in header
2. Select **"English"** option
3. ✅ **Expected:** All text changes to English:
   - "Farmer Login" instead of "शेतकरी लॉगिन"
   - "Buyer Login" instead of "खरेदी लॉगिन"
   - All form labels change to English

### Test 4b: Switch to Hindi
1. Click **"IN English"** dropdown
2. Select **"Hindi"** option
3. ✅ **Expected:** All text changes to Hindi (देवनागरी script)

### Test 4c: Switch to Marathi
1. Click **"IN English"** dropdown
2. Select **"Marathi"** option
3. ✅ **Expected:** All text changes to Marathi (लिपि script)

### Test 4d: Multilingual Forms
1. Change to Hindi
2. Try registering a new buyer (should show Hindi labels)
3. ✅ Registration should work in any language

---

## ✅ TEST 5: All Button Navigation

### Header Buttons
- ✅ **"होम" (Home)** → Back to landing page
- ✅ **"कसे काम करते" (How it works)** → Scrolls to features
- ✅ **"विषयी" (About)** → About section
- ✅ **Language Dropdown** → Changes language

### Auth Buttons (Logout visible)
- ✅ **"Profile"** → User profile (if available)
- ✅ **"Logout"** → Logs out and goes to landing page

### Landing Page Buttons
- ✅ **"शेतकरी लॉगिन" (Farmer Login)** → Opens farmer login
- ✅ **"खरेदी लॉगिन" (Buyer Login)** → Opens buyer login
- ✅ **"Admin"** → Opens admin login

### Dashboard Buttons
- ✅ **Sidebar Menu Items** → Navigate between sections
- ✅ **"Buy" / "Order Now"** → Opens order modal
- ✅ **Search Button** → Filters crops

---

## ✅ TEST 6: Crop Listing & Buying Experience

### Test 6a: View Farmer Crops (Farmer Role)
1. Login as farmer
2. Go to **"My Crops"** section
3. ✅ Should see list of crops (or message if empty)

### Test 6b: View Marketplace Crops (Buyer Role)
1. Login as buyer
2. Dashboard should show available crops automatically
3. ✅ Each crop card shows:
   - Crop Image (icon)
   - Crop Type
   - Farmer Name
   - Quantity Available
   - Location
   - "Fresh" Badge
   - "Order Now" Button

### Test 6c: Complete Order
1. As buyer, click "Order Now" on any crop
2. Modal opens with pricing breakdown
3. ✅ Modal shows:
   - Farmer Name
   - Location
   - Estimated Delivery
   - Mandi Price
   - Transport Fee
   - Platform Fee
   - Final Price
4. Enter quantity and click "Place Order"
5. ✅ Success confirmation should appear

---

## ✅ TEST 7: Offline/API Error Handling

### Expected Behavior When API Fails
- ✅ **Dashboard loads successfully** (loads local mock data)
- ✅ **Crop listings work** (shows default demo crops)
- ✅ **Order modal works** (calculates pricing correctly)
- ✅ **No console errors** that break functionality
- ✅ **Console shows:** "✓ Working offline - using local data" (not blocking errors)

---

## 🎯 Summary of Fixes Applied

1. **✅ Buyer Registration Flow:** Now auto-logins after registration and shows marketplace
2. **✅ Error Messages:** Improved "already exists" message to suggest login with better text
3. **✅ API Error Handling:** Gracefully falls back to local data when API unavailable
4. **✅ Multilingual Support:** Works across all languages (English, Hindi, Marathi)
5. **✅ Button Navigation:** All buttons work properly across all pages
6. **✅ Crop Buying Flow:** Smooth experience from registration → marketplace → ordering

---

## 🐛 If You Find Issues

1. Check browser console for errors (F12 → Console tab)
2. Verify:
   - Backend running on `http://localhost:5000` (port 5000)
   - Frontend running on `http://127.0.0.1:8000` (port 8000)
3. Clear browser cache if seeing old content
4. Try in a different browser or incognito mode

---

## 📞 Quick Test Data

Use these credentials for testing:

### Farmers
- Phone: 9876543210, Password: test1234

### Buyers
- Phone: 9123456789, Password: test1234

### Admin
- Email: admin@farmconnect.com, Password: admin123
