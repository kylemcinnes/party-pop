# Party Pop GTA - Kids Party Rental Landing Page

A fully responsive, modern landing page for a kids' party rental business serving the Greater Toronto Area (GTA).

## 🎉 Features

### Design & Layout
- **Fully Responsive**: Mobile-first design that works on all devices
- **Modern UI**: Clean, colorful, family-friendly aesthetic
- **Google Fonts**: Uses Poppins font family for modern typography
- **CSS Grid & Flexbox**: Modern layout techniques for optimal responsiveness
- **Smooth Animations**: Hover effects, transitions, and scroll animations

### Sections
1. **Hero Section**: Eye-catching banner with call-to-action
2. **Products Showcase**: Ball pits, bouncy castles, and water slides
3. **Booking Form**: Comprehensive rental request form
4. **Rental Policies**: Clear policy information
5. **Footer**: Contact info and social media links

### Interactive Features
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Form Validation**: Client-side validation with error messages
- **Success Modal**: Confirmation popup after form submission
- **Smooth Scrolling**: Navigation between sections
- **Booking Storage**: Local storage of booking requests (simulated backend)

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- No additional dependencies required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. The page will load with all functionality ready to use

### File Structure
```
party-pop/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
├── images/             # Image assets
│   ├── ballpit.jpg     # Ball pit image (placeholder)
│   ├── bouncycastle.jpg # Bouncy castle image (placeholder)
│   └── waterslide.jpg  # Water slide image (placeholder)
└── README.md           # This file
```

## 📱 Responsive Design

The landing page is optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Mobile Features
- Collapsible navigation menu
- Stacked form fields
- Optimized touch targets
- Reduced font sizes for readability

## 🎨 Design System

### Colors
- **Primary**: #ff6b6b (Coral Red)
- **Secondary**: #4ecdc4 (Turquoise)
- **Gradient**: #667eea to #764ba2 (Purple gradient)
- **Text**: #333 (Dark Gray)
- **Background**: #f8f9fa (Light Gray)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Sizes**: Responsive scaling from 1rem to 3.5rem

### Components
- **Buttons**: Rounded corners, hover effects, gradients
- **Cards**: Soft shadows, hover animations
- **Forms**: Clean inputs with focus states
- **Modal**: Backdrop blur, smooth animations

## 🔧 JavaScript Features

### Form Handling
- **Validation**: Required fields, email format, phone format, date validation
- **Data Storage**: Local array storage (simulates backend)
- **Error Display**: Animated error banners
- **Success Feedback**: Modal confirmation

### User Experience
- **Smooth Scrolling**: Navigation between sections
- **Mobile Menu**: Touch-friendly hamburger menu
- **Loading States**: Image loading animations
- **Scroll Effects**: Navbar transparency changes

### Development Tools
- **Console Logging**: Booking data logged for debugging
- **Global Functions**: `getBookingRequests()` and `clearBookingRequests()`

## 📋 Booking Form Fields

### Required Fields
- Equipment selection (dropdown)
- Event date (date picker)
- Event time (dropdown)
- Full name (text)
- Email address (email)
- Phone number (tel)
- Delivery address (textarea)

### Optional Fields
- Number of guests (number)
- Special requests (textarea)

### Validation Rules
- Email must be valid format
- Phone must be valid format
- Date must be in the future
- Guests limited to 1-50

## 🎯 Product Offerings

### Ball Pit
- **Price**: $150/day
- **Age Range**: 2-8 years
- **Size**: 8ft x 8ft
- **Features**: 500+ soft balls, easy setup

### Bouncy Castle
- **Price**: $250/day
- **Age Range**: 3-12 years
- **Size**: 12ft x 15ft
- **Features**: Safety netting, commercial-grade materials

### Water Slide
- **Price**: $300/day
- **Age Range**: 4-12 years
- **Size**: 15ft x 8ft
- **Features**: Water pump included

### Party Package
- **Price**: $600/day
- **Includes**: All three items
- **Best Value**: Save $100 vs. individual rentals

## 📍 Service Areas

- Mississauga
- Brampton
- Oakville
- Toronto
- Etobicoke

## 🔒 Rental Policies

1. **Payment**: Full payment required at booking
2. **Weather**: Rain date rescheduling available (24h notice)
3. **Delivery**: Included within Mississauga & GTA
4. **Deposit**: Damage deposit required (refundable)
5. **Setup**: Begins 1 hour before event
6. **Supervision**: Adult supervision required

## 🛠️ Customization

### Adding Real Images
Replace the placeholder files in the `images/` folder:
- `ballpit.jpg` - Ball pit photo
- `bouncycastle.jpg` - Bouncy castle photo
- `waterslide.jpg` - Water slide photo

### Modifying Content
- Update text content in `index.html`
- Adjust colors in `style.css`
- Modify form fields in both HTML and JavaScript

### Backend Integration
Replace the simulated booking storage in `script.js` with actual API calls:
```javascript
// Replace simulateServerSubmission function
fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData)
});
```

## 🌟 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify for your own party rental business.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Contact

For questions about this landing page template:
- Email: info@partypopgta.ca
- Phone: (416) 555-POP1

---

**Made with ❤️ for happy kids and memorable parties!** 