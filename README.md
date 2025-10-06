# Mobile Zoom MVP - Document Signature

A React application demonstrating mobile-friendly document signing with pinch-to-zoom functionality. The document can be zoomed and panned while UI controls (navbar, floating buttons, and primary action button) remain fixed at their original positions.

## Features

- ✨ **Pinch-to-Zoom**: Smooth pinch and zoom gestures on mobile devices
- 📱 **Mobile-First Design**: Optimized for mobile and tablet devices
- 🎯 **Fixed UI Controls**: Floating buttons and navbar stay in place while content zooms
- 🖱️ **Multi-Input Support**: Works with touch, mouse wheel, and button controls
- 🎨 **Modern UI**: Clean, professional interface with smooth animations
- 📄 **Real PDF Rendering**: Uses react-pdf to display actual PDF documents
- ✍️ **Signature Field**: Interactive signature input that scales with the document

## Technology Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **react-zoom-pan-pinch** - Pinch and zoom functionality
- **react-pdf** - PDF rendering
- **pdfjs-dist** - PDF.js library for document parsing
- **CSS3** - Styling with flexbox and animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── DocumentViewer.jsx       # Main document content
│   ├── DocumentViewer.css
│   ├── FloatingControls.jsx     # Zoom in/out buttons
│   ├── FloatingControls.css
│   ├── Navbar.jsx               # Top navigation bar
│   └── Navbar.css
├── App.jsx                      # Main application component
├── App.css
├── index.css                    # Global styles
└── main.jsx                     # Application entry point
```

## How It Works

### Zoom Functionality

The zoom is implemented using the `react-zoom-pan-pinch` library:

- **Pinch Gestures**: Use two fingers to pinch on mobile/tablet
- **Mouse Wheel**: Scroll to zoom on desktop
- **Floating Buttons**: Click zoom in/out buttons
- **Double Click**: Double click/tap to zoom in

### Fixed UI Elements

The key to keeping UI elements fixed while content zooms is the component hierarchy:

```jsx
<div className="app-container">
  {/* Fixed Elements - Outside zoom container */}
  <Navbar />
  <FloatingControls />
  <button className="start-button">Start</button>
  
  {/* Zoomable Area */}
  <TransformWrapper>
    <TransformComponent>
      <DocumentViewer /> {/* Only this zooms */}
    </TransformComponent>
  </TransformWrapper>
</div>
```

Fixed elements use `position: fixed` in CSS and are placed outside the `TransformWrapper`, ensuring they're not affected by zoom transformations.

## Configuration

### Zoom Settings

You can adjust zoom behavior in `App.jsx`:

```javascript
<TransformWrapper
  initialScale={1}      // Starting zoom level
  minScale={0.5}        // Minimum zoom (50%)
  maxScale={4}          // Maximum zoom (400%)
  wheel={{ step: 0.1 }} // Mouse wheel sensitivity
  pinch={{ step: 5 }}   // Pinch gesture sensitivity
>
```

### Styling

All components have their own CSS files for easy customization:
- `App.css` - Main layout and fixed elements
- `DocumentViewer.css` - Document styling
- `FloatingControls.css` - Zoom button styling
- `Navbar.css` - Navigation bar styling
- `index.css` - Global styles

## Mobile Testing

### Testing on Real Devices

1. Start the dev server: `npm run dev`
2. Find your local IP address
3. Access from mobile device: `http://YOUR_IP:5173`

### Testing with Browser DevTools

1. Open Chrome/Firefox DevTools
2. Toggle device toolbar (Cmd+Shift+M or Ctrl+Shift+M)
3. Select a mobile device preset
4. Test pinch gestures with mouse or trackpad

## Customization

### Using Your Own PDF

The app currently loads `dummy-nda-two-recipients.pdf` from the public folder. To use your own PDF:

1. Place your PDF file in the `public` directory
2. Update the file path in `DocumentViewer.jsx`:

```javascript
<Document
  file="/your-document.pdf"
  onLoadSuccess={onDocumentLoadSuccess}
  className="pdf-document"
>
```

### Signature Areas

Signature zones can be added in `DocumentViewer.jsx`:

```javascript
<div className="signature-zone" style={{ top: '150px', left: '50px' }}>
  <div className="zone-marker">SIGN</div>
</div>
```

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Safari (iOS 12+)
- ✅ Firefox (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

- The document is rendered once and transformed via CSS transforms
- Fixed elements use `position: fixed` for optimal performance
- `touch-action` CSS property prevents unwanted scroll/zoom conflicts

## License

MIT

## Contributing

Feel free to open issues or submit pull requests for improvements!
