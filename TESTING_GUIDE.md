# Test Script for Anime Store E-commerce

## Comprehensive Functionality Test

### 1. Navigation Test
- ✅ Go to http://localhost:5178/
- ✅ Test header navigation links
- ✅ Test user account dropdown (Profile, Orders, Settings)
- ✅ Verify no redirects to footer

### 2. User Account Functionality
- ✅ Navigate to `/account` - Should show account page, not redirect to footer
- ✅ Navigate to `/orders` - Should show orders page with mock data
- ✅ Navigate to `/settings` - Should show settings page with preferences

### 3. Shopping Flow Test
- ✅ Browse products on home page
- ✅ Add products to cart
- ✅ Add products to wishlist (test `/wishlist` route)
- ✅ Go to checkout page

### 4. Payment Integration Test (Razorpay)
- ✅ Fill customer information in checkout
- ✅ Click "Pay Securely" button
- ✅ Razorpay test checkout should open
- ✅ Use test payment credentials:
  - Card: 4111 1111 1111 1111
  - Expiry: Any future date
  - CVV: 123
- ✅ Verify payment success handling

### 5. Error Handling Test
- ✅ Test payment cancellation
- ✅ Test invalid payment details
- ✅ Verify error messages are displayed

### 6. Responsive Design Test
- ✅ Test on mobile/tablet screen sizes
- ✅ Verify navigation menu works on mobile
- ✅ Test checkout form on different screen sizes

### 7. Dark Mode Test
- ✅ Toggle dark mode in settings
- ✅ Verify all pages respect dark mode
- ✅ Test theme persistence

## Test Payment Cards for Razorpay Test Mode

### Success Cards:
- **Visa**: 4111 1111 1111 1111
- **Mastercard**: 5555 5555 5555 4444
- **Amex**: 3782 8224 6310 005

### Failure Cards:
- **Insufficient Funds**: 4000 0000 0000 0002
- **Declined**: 4000 0000 0000 0127

### Test UPI ID:
- **Success**: success@razorpay
- **Failure**: failure@razorpay

## Expected Results:
1. ✅ All navigation links work correctly
2. ✅ No redirects to footer for account pages
3. ✅ Razorpay checkout opens successfully
4. ✅ Payment success/failure handled properly
5. ✅ Cart cleared on successful payment
6. ✅ User redirected to orders page after payment

## Console Commands for Testing:

### Test Razorpay Integration:
```javascript
// Run in browser console
import('./src/services/razorpay.js').then(module => {
  module.razorpayService.testIntegration();
});
```

### Check Environment Variables:
```javascript
// Run in browser console
console.log('Razorpay Key:', import.meta.env.VITE_RAZORPAY_KEY_ID);
console.log('App Name:', import.meta.env.VITE_APP_NAME);
```

### Manual Payment Test:
```javascript
// Run in browser console after adding items to cart
window.dispatchEvent(new CustomEvent('testPayment'));
```
