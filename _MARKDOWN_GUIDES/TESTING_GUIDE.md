# 🧪 Complete Testing Guide - FarmConnect Platform

## 🚀 Quick Start (5 Minutes)

### Step 1: Start Backend
```bash
cd C:\Users\tanvi\Farm
node server/index.js
```

**Expected Output:**
```
====================================
🚀 Server Started Successfully!
📡 Running on Port: 5000
🌍 Environment: development
✅ MongoDB Connected Successfully!
🔗 Host: cluster0.r0avmvq.mongodb.net
📊 Database: test
====================================
```

### Step 2: Start Frontend
Open new terminal:
```bash
cd C:\Users\tanvi\Farm
npx http-server -p 8000
```

**Access:** `http://127.0.0.1:8000`

---

## 📋 Test Scenario 1: Farmer Journey

### 1.1 Register as Farmer
1. Open `http://127.0.0.1:8000`
2. Click **"Get Started"**
3. Click **"Register as Farmer"**
4. Fill form:
   - Name: `Ramesh Patil`
   - Mobile: `9876543210`
   - Village: `Baramati`
   - Farm Type: `Medium (2-5 acres)`
   - Aadhaar: `123456789012`
   - Click **"Get Current Location"** (allow GPS)
   - Password: `farmer123`
5. Click **"Register & Verify"**

**Expected Result:**
- ✅ Voice says "Registration successful"
- ✅ Redirects to Farmer Dashboard
- ✅ Shows stats (0 listings, ₹0 earnings)

### 1.2 List a Crop
1. Click **"+ List New Crop"**
2. Select crop: Click **"Wheat"** button
3. Enter quantity: `500`
4. Select date: Tomorrow's date
5. See price breakdown:
   - Mandi Price: ₹20/kg
   - Transport: ₹1.5/kg
   - Platform Fee: ₹0.6/kg
   - Net Price: ₹17.9/kg
6. Click **"🔊 Listen to Price"** (voice reads prices)
7. Click **"List Crop"**

**Expected Result:**
- ✅ Voice says "Crop listed successfully"
- ✅ Returns to dashboard
- ✅ Shows 1 active listing
- ✅ Wheat card appears with details

### 1.3 Test Voice Input
1. Click **"+ List New Crop"**
2. In quantity field, click **🎤** button
3. Say: "Five hundred"
4. Quantity field fills automatically

---

## 📋 Test Scenario 2: Buyer Journey

### 2.1 Register as Buyer
1. Open new incognito window: `http://127.0.0.1:8000`
2. Click **"Get Started"**
3. Click **"Register as Buyer"**
4. Fill form:
   - Business Name: `Fresh Mart Kirana`
   - Buyer Type: `Kirana Shop`
   - Mobile: `9876543211`
   - Address: `Shop 5, MG Road, Pune`
   - Password: `buyer123`
5. Click **"Register as Buyer"**

**Expected Result:**
- ✅ Voice says "Buyer registration successful"
- ✅ Redirects to Buyer Dashboard
- ✅ Shows market overview with prices

### 2.2 Search for Crops
1. In search bar, type: `wheat`
2. Press **Enter** or click **"Search"**

**Expected Result:**
- ✅ Shows wheat listing from Ramesh Patil
- ✅ Displays:
  - Quantity: 500 kg
  - Location: Baramati
  - Farmer: Ramesh Patil
  - Mandi Price: ₹20/kg
  - Final Price: ₹23.5/kg

### 2.3 View Crop Details
1. Click **"View Details"** on wheat card

**Expected Result:**
- ✅ Modal opens
- ✅ Shows complete information:
  - Crop: Wheat, 500 kg
  - Farmer: Ramesh Patil, Baramati
  - Price Breakdown:
    - Mandi: ₹20/kg
    - Transport: ₹2/kg
    - Storage: ₹0.5/kg
    - Platform Fee: ₹0.6/kg
    - Final: ₹23.1/kg

### 2.4 Place Order
1. Click **"Place Order"**
2. Enter quantity: `100`
3. Click OK

**Expected Result:**
- ✅ Shows "Order placed successfully!"
- ✅ Voice says "Order placed successfully"
- ✅ Order appears in "My Orders" section

### 2.5 Test Voice Search
1. Click **"🎤 Voice Search"**
2. Say: "tomato"
3. Search executes automatically

**Expected Result:**
- ✅ Searches for tomato
- ✅ Shows results or "No crops found"

### 2.6 Test Filters
1. Enter in filters:
   - Min Quantity: `200`
   - Max Price: `25`
   - Location: `Baramati`
2. Click **"Apply Filters"**

**Expected Result:**
- ✅ Shows only crops matching filters
- ✅ Wheat (500kg) should appear

---

## 📋 Test Scenario 3: Multilingual Support

### 3.1 Switch to Hindi
1. Click **"हिंदी"** button at top

**Expected Result:**
- ✅ All text changes to Hindi
- ✅ Voice says "भाषा हिंदी में बदल गई"
- ✅ Buttons show Hindi text
- ✅ Form labels in Hindi

### 3.2 Switch to Marathi
1. Click **"मराठी"** button

**Expected Result:**
- ✅ All text changes to Marathi
- ✅ Voice says "भाषा मराठीमध्ये बदलली"

### 3.3 Voice Search in Hindi
1. Ensure Hindi is selected
2. Click **"🎤 Voice Search"**
3. Say: "गेहूं" (wheat in Hindi)

**Expected Result:**
- ✅ Recognizes Hindi speech
- ✅ Searches for wheat

---

## 📋 Test Scenario 4: Login & Logout

### 4.1 Logout
1. Click **"🚪 Logout"**

**Expected Result:**
- ✅ Returns to landing page
- ✅ Voice says "Logged out successfully"
- ✅ localStorage cleared

### 4.2 Login as Farmer
1. Click **"Login"**
2. Enter:
   - Mobile: `9876543210`
   - Password: `farmer123`
3. Click **"Login"**

**Expected Result:**
- ✅ Voice says "Login successful"
- ✅ Redirects to Farmer Dashboard
- ✅ Shows previous crop listings

### 4.3 Login as Buyer
1. Logout
2. Login with:
   - Mobile: `9876543211`
   - Password: `buyer123`

**Expected Result:**
- ✅ Redirects to Buyer Dashboard
- ✅ Shows previous orders

---

## 📋 Test Scenario 5: Mobile Responsiveness

### 5.1 Test on Mobile View
1. Press **F12** (Developer Tools)
2. Click **Toggle Device Toolbar** (Ctrl+Shift+M)
3. Select **iPhone 12 Pro**

**Expected Result:**
- ✅ Layout adjusts to mobile
- ✅ Search bar stacks vertically
- ✅ Filters stack vertically
- ✅ Crop cards stack
- ✅ All buttons accessible

---

## 🔍 Verify Database (MongoDB)

### Check Data in MongoDB Atlas
1. Go to MongoDB Atlas dashboard
2. Click **"Browse Collections"**
3. Check collections:
   - **users**: Should have 2 users (farmer + buyer)
   - **farmers**: Should have Ramesh Patil
   - **buyers**: Should have Fresh Mart Kirana
   - **crops**: Should have wheat listing
   - **orders**: Should have buyer's order

---

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot connect to backend"
**Solution:**
```bash
# Check if backend is running
netstat -ano | findstr :5000

# If not running, start it
node server/index.js
```

### Issue 2: "MongoDB connection failed"
**Solution:**
- Check `.env` file has correct `MONGODB_URI`
- Verify MongoDB Atlas allows your IP
- Check internet connection

### Issue 3: "Login not working"
**Solution:**
```javascript
// Open browser console (F12)
// Clear localStorage
localStorage.clear()
// Refresh page
location.reload()
```

### Issue 4: "Voice not working"
**Solution:**
- Use Chrome or Edge browser
- Allow microphone permission
- Check if HTTPS (voice requires secure context)

### Issue 5: "Crops not showing"
**Solution:**
- Ensure farmer listed crops first
- Check browser console for errors
- Verify backend is running
- Check MongoDB has data

---

## ✅ Complete Testing Checklist

### Authentication
- [ ] Farmer registration works
- [ ] Buyer registration works
- [ ] Truck registration works
- [ ] Login works for all roles
- [ ] Logout works
- [ ] Auto-login on refresh works

### Farmer Features
- [ ] Dashboard loads with stats
- [ ] List crop form works
- [ ] Crop saves to MongoDB
- [ ] Crops display on dashboard
- [ ] GPS location capture works
- [ ] Voice input works

### Buyer Features
- [ ] Dashboard loads
- [ ] Market overview shows
- [ ] Search by crop name works
- [ ] Voice search works
- [ ] Filters work
- [ ] View details modal works
- [ ] Price breakdown displays
- [ ] Place order works
- [ ] Orders display

### Multilingual
- [ ] English works
- [ ] Hindi works
- [ ] Marathi works
- [ ] Voice announcements work
- [ ] All pages translate

### Mobile
- [ ] Responsive on mobile
- [ ] Touch works
- [ ] Forms usable
- [ ] Search works

---

## 📊 Performance Checks

### Backend Response Times
- Registration: < 500ms
- Login: < 300ms
- List crop: < 400ms
- Search crops: < 500ms
- Get dashboard: < 600ms

### Frontend Load Times
- Initial page load: < 2s
- Dashboard load: < 1s
- Search results: < 1s

---

## 🎯 Success Criteria

✅ **All tests pass** = Platform is fully functional!

### What Should Work:
1. ✅ Users can register (farmer/buyer/truck)
2. ✅ Users can login
3. ✅ Farmers can list crops
4. ✅ Crops save to MongoDB
5. ✅ Buyers can search crops
6. ✅ Buyers can view details
7. ✅ Buyers can place orders
8. ✅ Orders save to MongoDB
9. ✅ Multilingual works (EN/HI/MR)
10. ✅ Voice features work
11. ✅ Mobile responsive
12. ✅ Price transparency shown

---

## 📞 Support

If any test fails:
1. Check browser console (F12)
2. Check backend terminal for errors
3. Verify MongoDB connection
4. Clear localStorage and retry
5. Restart backend server

---

## 🎉 Congratulations!

If all tests pass, you have a fully working FarmConnect platform with:
- ✅ Complete user authentication
- ✅ Farmer crop listing
- ✅ Buyer search & ordering
- ✅ MongoDB integration
- ✅ Multilingual support
- ✅ Voice features
- ✅ Price transparency
- ✅ Mobile responsive

**Ready for demo! 🚀**
