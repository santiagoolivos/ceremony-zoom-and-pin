# Mobile Testing Guide

This guide explains how to test the pinch-to-zoom functionality on mobile devices.

## Quick Start

1. **Start the dev server**:
   ```bash
   npm run dev
   ```

2. **Find your local network IP**:
   - **Mac**: System Settings → Network → Your active connection
   - **Windows**: Run `ipconfig` in terminal
   - **Linux**: Run `ip addr` or `ifconfig`

3. **Access from mobile device**:
   - Connect your phone to the same WiFi network
   - Open browser and go to: `http://YOUR_IP:5173`
   - Example: `http://192.168.1.100:5173`

## Testing Pinch-to-Zoom

### On Mobile Device

1. **Pinch Gestures**:
   - Place two fingers on the document
   - Pinch outward to zoom in
   - Pinch inward to zoom out
   - Pan with one finger after zooming

2. **Verify Fixed Elements**:
   - While zooming, confirm these stay in place:
     - Top navbar
     - Left side zoom buttons
     - Bottom "Start" button
   - Zoom indicator should update with zoom level

3. **Zoom Buttons**:
   - Tap the magnifying glass with "+" to zoom in
   - Tap the magnifying glass with "-" to zoom out
   - These should work independently of pinch gestures

### On Desktop (Simulating Mobile)

1. **Chrome DevTools**:
   - Open DevTools (F12 or Cmd+Opt+I)
   - Click device toolbar icon (Cmd+Shift+M)
   - Select a mobile device (e.g., iPhone 14)
   - Hold Shift and scroll to pinch-zoom
   - Or use zoom buttons

2. **Firefox Responsive Design Mode**:
   - Open responsive mode (Cmd+Opt+M)
   - Select a device preset
   - Use touch simulation

## Expected Behavior

### ✅ Correct Behavior

- Document zooms smoothly
- UI controls remain fixed and the same size
- Zoom buttons work correctly
- Navbar stays at the top
- Start button stays at the bottom
- Scale indicator updates in real-time

### ❌ Issues to Watch For

- UI elements should NOT zoom with content
- Buttons should NOT move when zooming
- Double-tap zoom should work on document only
- No scroll jumping or jittery behavior

## Testing Checklist

- [ ] Pinch to zoom in works smoothly
- [ ] Pinch to zoom out works smoothly
- [ ] Pan document after zooming
- [ ] Zoom in button increases zoom
- [ ] Zoom out button decreases zoom
- [ ] Double tap zooms in
- [ ] Navbar stays fixed at top
- [ ] Floating buttons stay fixed on left
- [ ] Start button stays fixed at bottom
- [ ] Scale indicator updates correctly
- [ ] No unwanted page scroll/zoom
- [ ] Works in portrait mode
- [ ] Works in landscape mode

## Troubleshooting

### Can't Access from Mobile

1. Ensure mobile and computer are on same WiFi
2. Check firewall isn't blocking port 5173
3. Try using computer's IP address instead of localhost
4. Verify the dev server is running

### Pinch Zoom Not Working

1. Check if browser supports touch events
2. Try a different mobile browser (Safari/Chrome)
3. Clear browser cache
4. Ensure touch-action CSS is not blocking

### UI Elements Moving with Zoom

1. Verify elements are outside `TransformWrapper`
2. Check CSS has `position: fixed`
3. Verify `z-index` is high enough (1000+)
4. Check for conflicting CSS transforms

## Browser Compatibility

### Mobile
- ✅ Safari (iOS 12+)
- ✅ Chrome Mobile
- ✅ Samsung Internet
- ✅ Firefox Mobile

### Desktop
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (macOS)
- ✅ Edge (latest)

## Performance Testing

### Smooth Zoom Test
1. Rapidly pinch zoom in and out
2. Verify no lag or stuttering
3. Check CPU usage stays reasonable

### Memory Test
1. Zoom in to maximum (400%)
2. Zoom out to minimum (50%)
3. Repeat multiple times
4. Monitor for memory leaks

## Advanced Testing

### Network Throttling
Test on slow connections:
1. Open DevTools → Network tab
2. Set throttling to "Slow 3G"
3. Verify app still loads and works

### Touch Simulation
Using Chrome DevTools:
1. Open DevTools → Sensors
2. Change "Touch" to "Force enabled"
3. Test with mouse as touch input

## Next Steps

After verifying basic functionality:
1. Test with real PDF documents
2. Add signature capture functionality
3. Test signature placement accuracy
4. Verify signatures stay in correct position after zoom
5. Test multi-page document scrolling

## Report Issues

When reporting issues, include:
- Device model and OS version
- Browser name and version
- Steps to reproduce
- Screenshot or screen recording
- Console errors (if any)

