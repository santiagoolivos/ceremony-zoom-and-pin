# PDF Implementation Guide

## Overview

This document explains how the PDF rendering and zoom functionality work together in the mobile-zoom-mvp application.

## Key Components

### 1. PDF Rendering (react-pdf)

The application uses `react-pdf` to render actual PDF documents. The library is configured in `DocumentViewer.jsx`:

```javascript
import { Document, Page, pdfjs } from 'react-pdf';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
```

#### Why the Worker?

PDF.js uses a web worker to parse PDF files in a separate thread, preventing UI blocking. The worker is loaded from a CDN for simplicity.

### 2. Zoom Integration

The zoom functionality is handled by `react-zoom-pan-pinch` in the parent `App.jsx` component:

```javascript
<TransformWrapper>
  <TransformComponent>
    <DocumentViewer /> {/* PDF renders here */}
  </TransformComponent>
</TransformWrapper>
```

#### How It Works

1. **TransformWrapper** captures all pinch/zoom/pan gestures
2. **TransformComponent** applies CSS transforms to the PDF
3. The PDF scales smoothly because it's using CSS transforms, not re-rendering

### 3. Signature Field Overlay

The signature field is positioned absolutely over the PDF:

```css
.input-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  pointer-events: none; /* Allows zoom gestures to pass through */
}

.signature-field {
  pointer-events: auto; /* But makes the field itself interactive */
}
```

#### Scaling Behavior

- The signature field is **inside** the TransformComponent
- When the PDF zooms, the signature field zooms with it
- This maintains the correct position relative to the document

## Responsive Design

### Desktop (> 768px)
- PDF width: 700px
- Full controls visible
- Mouse wheel zoom enabled

### Mobile (< 768px)
- PDF width: `Math.min(viewport - 40px, 600px)`
- Optimized touch targets
- Pinch gesture priority

### Implementation

```javascript
useEffect(() => {
  const updateWidth = () => {
    const width = window.innerWidth;
    if (width < 768) {
      setPageWidth(Math.min(width - 40, 600));
    } else {
      setPageWidth(700);
    }
  };

  updateWidth();
  window.addEventListener('resize', updateWidth);
  return () => window.removeEventListener('resize', updateWidth);
}, []);
```

## Performance Considerations

### 1. PDF Rendering

- **Text Layer**: Enabled for text selection and accessibility
- **Annotation Layer**: Enabled for interactive PDF elements
- **Lazy Loading**: Pages render as needed (not all at once)

### 2. Zoom Performance

- Uses CSS transforms (GPU accelerated)
- No re-rendering during zoom
- Fixed UI elements on separate layer

### 3. Touch Handling

```css
touch-action: manipulation; /* Prevents browser zoom */
```

Applied to buttons and inputs to avoid conflicts with pinch zoom.

## Common Issues and Solutions

### Issue: PDF Not Loading

**Solution**: Check that:
1. PDF is in the `public` directory
2. File path starts with `/` (e.g., `/document.pdf`)
3. PDF is not corrupted

### Issue: Zoom Conflicts with Input Focus

**Solution**: The signature field uses:
```css
pointer-events: none; /* on overlay */
pointer-events: auto;  /* on input */
```

This allows gestures to pass through except on the input itself.

### Issue: Signature Field Not Scaling

**Solution**: Ensure the signature overlay is inside `TransformComponent`, not outside it.

### Issue: Mobile Performance

**Solution**: 
1. Reduce PDF page width on mobile
2. Disable text layer if not needed: `renderTextLayer={false}`
3. Limit maximum zoom: `maxScale={3}`

## Customization Examples

### Change Signature Position

```javascript
.input-overlay {
  top: 30%; /* Move to upper third */
  left: 50%;
}
```

### Add Multiple Signature Fields

```javascript
{index === 0 && (
  <>
    <div className="input-overlay" style={{ top: '30%' }}>
      {/* First signature */}
    </div>
    <div className="input-overlay" style={{ top: '70%' }}>
      {/* Second signature */}
    </div>
  </>
)}
```

### Change PDF Quality

```javascript
<Page
  pageNumber={1}
  width={700}
  scale={2.0} // Higher quality, larger file
/>
```

## Testing Checklist

- [ ] PDF loads correctly
- [ ] All pages render
- [ ] Pinch zoom works smoothly
- [ ] Signature field scales with document
- [ ] Fixed UI remains fixed during zoom
- [ ] Input focus works on mobile
- [ ] Responsive design adapts to screen size
- [ ] Performance is acceptable (< 100ms frame time)

## Architecture Diagram

```
App Container (fixed viewport)
├── Navbar (position: fixed, z-index: 1001)
├── FloatingControls (position: fixed, z-index: 1000)
├── Start Button (position: fixed, z-index: 1000)
└── TransformWrapper (zoom handler)
    └── TransformComponent (applies transforms)
        └── DocumentViewer (scales with zoom)
            ├── PDF Document
            │   ├── Page 1
            │   ├── Page 2
            │   └── ...
            └── Signature Overlay (scales with PDF)
                ├── SIGN button
                └── Input field
```

## Browser Support

| Browser | Version | Notes |
|---------|---------|-------|
| Chrome | 90+ | Full support |
| Safari iOS | 12+ | Full support |
| Firefox | 88+ | Full support |
| Samsung Internet | 14+ | Full support |
| Edge | 90+ | Full support |

## Future Enhancements

1. **Canvas-based Signature**: Draw signature instead of typing
2. **Multiple Pages**: Add signature fields to any page
3. **Field Validation**: Require signature before submitting
4. **Save State**: Store signature in localStorage
5. **Export PDF**: Generate signed PDF with signature burned in
6. **Undo/Redo**: Signature editing history

## Resources

- [react-pdf Documentation](https://github.com/wojtekmaj/react-pdf)
- [react-zoom-pan-pinch Documentation](https://github.com/prc5/react-zoom-pan-pinch)
- [PDF.js Documentation](https://mozilla.github.io/pdf.js/)

