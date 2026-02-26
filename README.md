# FarmConnect - Farm-to-Market Digital Marketplace

A multilingual, low-literacy-friendly digital marketplace connecting farmers directly to buyers with transparent pricing, cluster truck logistics, and automated payments.

## Features Implemented

### Core Features
- **Multilingual Support**: English, Hindi, and Marathi with voice navigation
- **Role-Based Access**: Separate interfaces for Farmers, Buyers, and Truck Organizations
- **Voice Assistance**: Audio instructions and voice input for low-literacy users
- **Real-Time Pricing**: Transparent price breakdown showing mandi prices, transport costs, and net farmer income
- **GPS Integration**: Geo-tagging for farm locations
- **Responsive Design**: Works on smartphones, tablets, and desktops

### Farmer Features
- Registration with Aadhaar verification
- Crop listing with photo upload
- Visual crop selection with large icons
- Price transparency with voice narration
- Dashboard showing active listings, earnings, ratings
- Notification system for pickups, deliveries, and payments

### Buyer Features
- Registration for different buyer types (Kirana, Hotel, Catering, Institutional)
- Search and order crops
- Price comparison with mandi rates
- Delivery tracking

### Truck Organization Features
- Fleet registration
- Route and capacity management
- Cost per km configuration

### Accessibility Features
- Large buttons (>24pt font)
- High-contrast colors
- Minimal text with icons
- Voice instructions at every step
- Offline support for low connectivity

## Technology Stack
- HTML5
- CSS3 (Custom styling, no frameworks)
- Vanilla JavaScript
- Web Speech API for voice features
- Geolocation API for GPS

## Getting Started

1. Open `index.html` in a modern web browser
2. Select your preferred language (English/Hindi/Marathi)
3. Click "Get Started" to choose your role
4. Register as Farmer, Buyer, or Truck Organization

## File Structure
```
├── index.html          # Main HTML file with all pages
├── styles.css          # Complete styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Key User Flows

### Farmer Flow
1. Register → Verify with Aadhaar → GPS location
2. List crop → Select type → Enter quantity → Upload photos
3. View price breakdown (Mandi price - Transport - Platform fee = Net price)
4. Accept buyer orders
5. Deliver to hub → Truck pickup
6. Receive payment automatically

### Buyer Flow
1. Register → Select buyer type
2. Search crops → View prices
3. Place order
4. Track delivery
5. Confirm receipt → Rate farmer

### Logistics Flow
1. Register trucks and routes
2. System assigns cluster pickups
3. Collect from multiple farmers
4. Deliver to buyers
5. Receive payment

## Design Principles
- **Simplicity**: Minimal clicks, large touch targets
- **Visual**: Icons and images over text
- **Voice-First**: Audio guidance throughout
- **Transparent**: All costs visible upfront
- **Trust**: Verified badges, ratings, GPS tracking

## Future Enhancements
- Integration with government mandi price APIs (eNAM)
- Real-time truck GPS tracking
- WhatsApp integration for notifications
- AR crop preview
- Advanced analytics and forecasting
- Cold storage management
- Escrow payment system
- Multi-language expansion

## Browser Compatibility
- Chrome/Edge (recommended for voice features)
- Firefox
- Safari
- Mobile browsers

## Notes
- Voice features require microphone permissions
- GPS features require location permissions
- Best experienced on devices with touch screens
- Offline mode available for basic features

## License
This is a prototype implementation for educational purposes.
