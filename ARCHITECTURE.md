# Architecture Overview

## Core Concept

The key to this implementation is **separation of concerns**: zoomable content vs. fixed UI controls.

```
┌─────────────────────────────────────────────┐
│           App Container (viewport)           │
│  ┌──────────────────────────────────────┐  │
│  │  Navbar (position: fixed, top)       │  │
│  └──────────────────────────────────────┘  │
│                                              │
│  ┌──┐         ┌──────────────────────┐     │
│  │Z │         │                      │     │
│  │o │         │   Zoomable Area      │     │
│  │o │         │  (TransformWrapper)  │     │
│  │m │         │                      │     │
│  │  │         │  ┌────────────────┐  │     │
│  │B │         │  │   Document     │  │     │
│  │t │         │  │   (scales)     │  │     │
│  │n │         │  └────────────────┘  │     │
│  │s │         │                      │     │
│  └──┘         └──────────────────────┘     │
│  (fixed)                                    │
│                                              │
│         ┌────────────────┐                  │
│         │  Start Button  │                  │
│         │ (fixed bottom) │                  │
│         └────────────────┘                  │
└─────────────────────────────────────────────┘
```

## Component Hierarchy

```
App (Orchestrator)
├── Navbar (Fixed UI)
├── FloatingControls (Fixed UI)
├── Start Button (Fixed UI)
└── Document Container
    └── TransformWrapper (react-zoom-pan-pinch)
        └── TransformComponent
            └── DocumentViewer (Zoomable Content)
```

## Layer System

### Layer 1: Base Layer (z-index: 0)
- Document container background
- Zoomable content area

### Layer 2: Content Layer (z-index: 1)
- Document viewer
- Transformable content

### Layer 3: UI Layer (z-index: 1000+)
- Navbar (z-index: 1001)
- Floating controls (z-index: 1000)
- Start button (z-index: 1000)
- Scale indicator (z-index: 999)

## Data Flow

### Zoom Event Flow

```
User Input (Pinch/Button) 
    ↓
TransformWrapper (react-zoom-pan-pinch)
    ↓
onTransformed callback
    ↓
Update scale state
    ↓
Re-render scale indicator
```

### Button Control Flow

```
Floating Button Click
    ↓
Dispatch Custom Event (zoom-in/zoom-out)
    ↓
Event Listener in App.jsx
    ↓
Call zoomIn()/zoomOut() via ref
    ↓
TransformWrapper applies zoom
```

## CSS Strategy

### Fixed Elements
```css
.fixed-element {
  position: fixed;      /* Stay in viewport */
  z-index: 1000;        /* Above content */
  touch-action: manipulation;  /* Prevent zoom */
}
```

### Zoomable Content
```css
.document-container {
  position: absolute;   /* Fill available space */
  overflow: hidden;     /* Contain zoomed content */
}

.transform-wrapper {
  width: 100%;
  height: 100%;         /* Fill container */
}
```

## Touch Event Handling

### Preventing Conflicts
```css
/* Global: Allow pan but prevent native zoom */
body {
  touch-action: pan-x pan-y;
}

/* Buttons: Prevent all gestures except tap */
button {
  touch-action: manipulation;
}
```

### Event Delegation
- TransformWrapper handles all pan/zoom events
- Fixed buttons use separate event stack
- Custom events bridge button → zoom functionality

## State Management

### Component State
- `scale`: Current zoom level (1 = 100%)
- `transformRef`: Reference to zoom functions

### No Global State Needed
- Simple enough for component state
- Custom events for cross-component communication

## Performance Optimizations

### CSS Transforms
- All zoom uses CSS `transform: scale()`
- Hardware accelerated
- No DOM manipulation during zoom

### Fixed Elements
- `position: fixed` uses separate paint layer
- Not affected by transform matrix
- No reflow during zoom

### Event Optimization
- `touch-action` prevents browser zoom conflicts
- Passive event listeners where possible
- `will-change: transform` for smooth animations

## Extensibility Points

### Adding PDF Support
Replace `DocumentViewer` with PDF renderer:
```jsx
import { Document, Page } from 'react-pdf';

<TransformComponent>
  <Document file="your-file.pdf">
    <Page pageNumber={1} />
  </Document>
</TransformComponent>
```

### Adding Signature Areas
Add signature zones in `DocumentViewer`:
```jsx
<div 
  className="signature-zone" 
  style={{ top: '150px', left: '50px' }}
  onClick={handleSignatureClick}
>
  SIGN HERE
</div>
```

### Multi-Page Support
Wrap pages in vertical container:
```jsx
<TransformComponent>
  <div className="page-container">
    {pages.map(page => (
      <DocumentPage key={page.id} {...page} />
    ))}
  </div>
</TransformComponent>
```

## Key Design Decisions

### Why Fixed Position?
- **Pro**: Elements truly fixed in viewport
- **Pro**: Not affected by parent transforms
- **Pro**: Consistent across all browsers
- **Con**: Removed from document flow
- **Decision**: Correct choice for this use case

### Why Custom Events?
- **Pro**: Decoupled component communication
- **Pro**: No prop drilling needed
- **Pro**: Easy to debug with event listeners
- **Con**: Less type-safe than props
- **Decision**: Good for simple cases like this

### Why TransformWrapper?
- **Pro**: Handles complex touch gestures
- **Pro**: Cross-browser compatibility
- **Pro**: Configurable zoom limits
- **Pro**: Smooth animations built-in
- **Con**: External dependency
- **Decision**: Better than reinventing the wheel

## Browser Compatibility

### Modern Features Used
- CSS transforms (95%+ support)
- Touch events (mobile browsers)
- Custom events (96%+ support)
- CSS `touch-action` (95%+ support)

### Fallbacks
- Mouse wheel zoom for desktop
- Button controls work everywhere
- No critical modern-only features

## Security Considerations

- No user input sanitization needed (no forms)
- PDF rendering should use trusted sources
- CSP headers recommended for production
- HTTPS required for mobile camera (future signature capture)

## Testing Strategy

### Unit Tests
- Component rendering
- Event handlers
- State updates

### Integration Tests
- Zoom functionality
- Button interactions
- Fixed element positioning

### E2E Tests
- Full user flow
- Mobile device testing
- Cross-browser testing

## Deployment Considerations

### Build Optimization
```bash
npm run build
```
- Vite creates optimized bundle
- Code splitting automatic
- Tree shaking removes unused code

### Mobile Performance
- Images should be optimized
- Consider lazy loading for multi-page docs
- Monitor bundle size (<500KB ideal)

### CDN Deployment
- Static files to CDN
- Fast global distribution
- Caching for repeated visits

