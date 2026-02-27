# 🛡️ Error Handling & Troubleshooting Guide

## ✅ Improvements Made

### 1. Backend Connection Detection
- **Auto-check on page load**: Detects if backend is running
- **Subtle warning banner**: Shows at top if backend is offline
- **Retry button**: Easy reconnection without page refresh
- **Health check endpoint**: `/health` for status monitoring

### 2. Better Error Messages
- **"Failed to fetch"** → **"Backend server is not running"** with instructions
- **Network errors** → Clear modal with step-by-step fix
- **Timeout errors** → "Request timeout. Please try again."
- **Validation errors** → Specific field-level messages

### 3. Form Validation
- **Phone number**: Must be exactly 10 digits
- **Password**: Minimum 4 characters
- **Business name**: Minimum 2 characters
- **Address**: Minimum 10 characters
- **Buyer type**: Must be selected

### 4. Loading States
- **Button disabled** during submission
- **Text changes**: "Register" → "Registering..."
- **Visual feedback**: Loading spinner on buttons
- **Prevents double-submission**

### 5. User Feedback
- **Success notifications**: Green with ✅
- **Error notifications**: Red with clear message
- **Info notifications**: Blue for status updates
- **Voice announcements**: Speaks errors and success

---

## 🔍 Common Errors & Solutions

### Error 1: "Failed to fetch" / "Backend server is not running"

**Cause:** Backend server is not started or crashed

**Solution:**
```bash
# Terminal 1 - Start Backend
cd C:\Users\tanvi\Farm
node server/index.js

# Wait for this message:
# ✅ MongoDB Connected Successfully!
# 🚀 Server Started Successfully!
```

**What you'll see now:**
- ❌ Old: Red "Failed to fetch" error
- ✅ New: Modal with instructions + Retry button

---

### Error 2: "Cannot connect to server"

**Cause:** Wrong API URL or port

**Check:**
1. Backend running on port 5000? → `http://localhost:5000`
2. Frontend accessing correct URL? → Check `script.js` line 373

**Fix:**
```javascript
// In script.js
const API_BASE_URL = 'http://localhost:5000/api'; // Correct
```

---

### Error 3: "Request timeout"

**Cause:** Backend is slow or MongoDB connection issue

**Solution:**
1. Check MongoDB Atlas connection
2. Verify `.env` has correct `MONGODB_URI`
3. Check internet connection
4. Restart backend server

---

### Error 4: "Please enter a valid 10-digit mobile number"

**Cause:** Phone number validation

**Solution:**
- Enter exactly 10 digits
- No spaces, dashes, or +91
- Example: `9876543210` ✅
- Wrong: `+91 9876543210` ❌

---

### Error 5: "User already exists"

**Cause:** Phone number already registered

**Solution:**
1. Use different phone number, OR
2. Login with existing credentials, OR
3. Clear database and re-register

**Clear database:**
```javascript
// MongoDB Atlas → Browse Collections → Delete user
```

---

### Error 6: "Invalid credentials"

**Cause:** Wrong phone or password

**Solution:**
- Check phone number (10 digits)
- Check password (case-sensitive)
- Ensure you registered first
- Try "Forgot Password" (if implemented)

---

### Error 7: CORS Error in Console

**Cause:** Backend CORS not configured

**Solution:** Already fixed! Backend now allows all origins:
```javascript
// server/index.js
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));
```

---

### Error 8: "MongoDB connection failed"

**Cause:** Wrong connection string or network issue

**Solution:**
1. Check `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
```

2. Verify MongoDB Atlas:
   - IP whitelist includes your IP
   - Username/password correct
   - Cluster is running

3. Test connection:
```bash
node server/index.js
# Should see: ✅ MongoDB Connected Successfully!
```

---

## 🎯 Testing Error Handling

### Test 1: Backend Offline
1. **Don't start backend**
2. Open `http://127.0.0.1:8000`
3. **Expected:** Orange warning banner at top
4. Try to register
5. **Expected:** Modal with instructions + Retry button

### Test 2: Invalid Phone Number
1. Register as buyer
2. Enter phone: `123` (too short)
3. Click "Register as Buyer"
4. **Expected:** "Please enter a valid 10-digit mobile number"

### Test 3: Empty Fields
1. Register form
2. Leave business name empty
3. Click submit
4. **Expected:** "Please enter a valid business name"

### Test 4: Successful Registration
1. Start backend
2. Fill all fields correctly
3. Click "Register as Buyer"
4. **Expected:** 
   - Button shows "Registering..."
   - Green notification "✅ Registration successful!"
   - Redirects to buyer dashboard

### Test 5: Network Timeout
1. Start backend
2. Disconnect internet
3. Try to register
4. **Expected:** "Request timeout. Please try again."

---

## 🔧 Debug Tools

### Check Backend Status
```bash
# Windows
netstat -ano | findstr :5000

# If running, you'll see:
# TCP    0.0.0.0:5000    LISTENING    12345
```

### Check Frontend Console
1. Press **F12** in browser
2. Go to **Console** tab
3. Look for errors:
   - ✅ "✅ Backend connected successfully"
   - ❌ "⚠️ Backend server is not responding"

### Test API Directly
```bash
# Test health endpoint
curl http://localhost:5000/health

# Expected response:
# {"status":"ok","timestamp":"...","uptime":123,"mongodb":"connected"}
```

### Check MongoDB Connection
```bash
# In backend terminal, look for:
✅ MongoDB Connected Successfully!
🔗 Host: cluster0.r0avmvq.mongodb.net
📊 Database: test
```

---

## 📊 Error Flow Diagram

```
User Action (Register/Login)
    ↓
Frontend Validation
    ↓ (Pass)
Check Backend Health
    ↓ (Online)
Send API Request
    ↓
Backend Processing
    ↓
MongoDB Operation
    ↓
Response to Frontend
    ↓
Success/Error Notification
```

**Error can occur at any step:**
- Validation → Show field error
- Backend offline → Show modal with instructions
- API error → Show notification with message
- MongoDB error → Backend logs error, returns message

---

## 🎨 Visual Error Indicators

### Before (Old):
```
❌ "Failed to fetch" (confusing)
❌ No loading state
❌ Can click button multiple times
❌ No validation feedback
```

### After (New):
```
✅ "Backend server is not running" (clear)
✅ Button shows "Registering..." (loading)
✅ Button disabled during request
✅ Field-level validation messages
✅ Modal with step-by-step instructions
✅ Retry button for easy reconnection
✅ Warning banner on page load
```

---

## 🚀 Quick Fix Checklist

When something doesn't work:

- [ ] Is backend running? (`node server/index.js`)
- [ ] Is MongoDB connected? (Check terminal output)
- [ ] Is frontend running? (`npx http-server -p 8000`)
- [ ] Are all fields filled correctly?
- [ ] Is phone number exactly 10 digits?
- [ ] Is password at least 4 characters?
- [ ] Check browser console (F12) for errors
- [ ] Try clearing localStorage: `localStorage.clear()`
- [ ] Try different browser or incognito mode
- [ ] Restart both backend and frontend

---

## 📞 Error Messages Reference

### Success Messages:
- ✅ "Registration successful!"
- ✅ "Login successful!"
- ✅ "Crop listed successfully!"
- ✅ "Order placed successfully!"
- ✅ "Connected to backend successfully!"

### Error Messages:
- ❌ "Backend server is not running"
- ❌ "Cannot connect to server"
- ❌ "Request timeout. Please try again."
- ❌ "Please enter a valid 10-digit mobile number"
- ❌ "Password must be at least 4 characters"
- ❌ "Please enter a valid business name"
- ❌ "Please select buyer type"
- ❌ "User already exists"
- ❌ "Invalid credentials"

### Info Messages:
- ℹ️ "Checking connection..."
- ℹ️ "Logging in..."
- ℹ️ "Registering..."
- ℹ️ "Loading dashboard..."

---

## 🎯 Summary of Improvements

### Error Handling:
1. ✅ Backend connection check on page load
2. ✅ Clear error messages with solutions
3. ✅ Modal with step-by-step instructions
4. ✅ Retry button for easy reconnection
5. ✅ Warning banner for offline backend

### Form Validation:
1. ✅ Phone number (10 digits)
2. ✅ Password (min 4 chars)
3. ✅ Business name (min 2 chars)
4. ✅ Address (min 10 chars)
5. ✅ Buyer type (required)

### User Experience:
1. ✅ Loading states on buttons
2. ✅ Disabled buttons during submission
3. ✅ Success/error notifications
4. ✅ Voice announcements
5. ✅ Better error messages

### Developer Experience:
1. ✅ Console logs for debugging
2. ✅ Health check endpoint
3. ✅ CORS properly configured
4. ✅ Error stack traces in development
5. ✅ Timeout handling

---

**All error scenarios are now handled gracefully with clear user feedback! 🎉**
