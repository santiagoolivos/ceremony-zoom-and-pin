import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
// Using Tailwind utilities inline; no external CSS
import DocumentViewer from './components/DocumentViewer';
import FloatingControls from './components/FloatingControls';
import Navbar from './components/Navbar';

function App() {
  const [scale, setScale] = useState(1);
  const wrapperRef = useRef(null);
  const zoomApiRef = useRef(null);
  const [isMobile, setIsMobile] = useState(true);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // Detect mobile (coarse pointer) and update on resize
  useEffect(() => {
    const detect = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const maxWidth = window.matchMedia('(max-width: 768px)').matches;
      setIsMobile(coarse || maxWidth);
    };
    detect();
    window.addEventListener('resize', detect);
    return () => window.removeEventListener('resize', detect);
  }, []);

  // Detect keyboard opening and adjust floating controls position
  useEffect(() => {
    if (!isMobile || !window.visualViewport) return;

    const handleViewportResize = () => {
      const viewport = window.visualViewport;
      const windowHeight = window.innerHeight;
      const viewportHeight = viewport.height;
      
      // If viewport height is significantly smaller, keyboard is open
      const kbHeight = windowHeight - viewportHeight;
      setKeyboardHeight(kbHeight > 100 ? kbHeight : 0);
    };

    window.visualViewport.addEventListener('resize', handleViewportResize);
    return () => {
      window.visualViewport?.removeEventListener('resize', handleViewportResize);
    };
  }, [isMobile]);

  // Listen for custom zoom events from floating controls
  useEffect(() => {
    const handleZoomIn = () => zoomApiRef.current?.zoomIn(0.3);
    const handleZoomOut = () => zoomApiRef.current?.zoomOut(0.3);

    window.addEventListener('zoom-in', handleZoomIn);
    window.addEventListener('zoom-out', handleZoomOut);

    return () => {
      window.removeEventListener('zoom-in', handleZoomIn);
      window.removeEventListener('zoom-out', handleZoomOut);
    };
  }, []);

  const handleStartClick = () => {
    alert('Starting signature ceremony!');
    // Here you would typically navigate to the signature flow
  };

  // Listen for navbar start on desktop/tablet
  useEffect(() => {
    const handleStart = () => handleStartClick();
    window.addEventListener('start', handleStart);
    return () => window.removeEventListener('start', handleStart);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-gray-100 select-none [webkitTapHighlightColor:transparent]">
      {/* Fixed Navbar - Not affected by zoom */}
      {!isMobile   && (
      <Navbar />
      )}
      {/* Zoom Controls - Fixed position, not affected by zoom */}
      <FloatingControls keyboardHeight={keyboardHeight} />

      {/* Primary Action Button - Fixed position, not affected by zoom */}
      <button 
        className="fixed bottom-[30px] left-1/2 -translate-x-1/2 z-[1000] rounded-full bg-blue-600 text-white font-semibold shadow-[0_4px_20px_rgba(37,99,235,0.4)] transition-all duration-300 px-16 py-4 text-lg hover:bg-blue-700 active:translate-y-0 md:hidden" 
        onClick={handleStartClick}
        style={{ 
          bottom: keyboardHeight > 0 
            ? `${30 + keyboardHeight}px` 
            : undefined 
        }}
      >
        Start
      </button>

      {/* Zoomable Document Area (pinch/zoom only on mobile) */}
      <div 
        className={`absolute inset-x-0 ${!isMobile ? 'top-[60px] bottom-0' : 'top-0 bottom-0'} ${!isMobile ? 'overflow-y-auto overflow-x-hidden' : 'overflow-hidden'} flex justify-center bg-gray-100`}
        style={!isMobile ? { 
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain'
        } : {}}
      >
        <TransformWrapper
          ref={wrapperRef}
          initialScale={1}
          minScale={0.5}
          maxScale={4}
          disabled={!isMobile}
          wheel={{ step: 0.1, disabled: !isMobile }}
          pinch={{ step: 5, disabled: !isMobile }}
          panning={{ disabled: !isMobile }}
          doubleClick={{ disabled: !isMobile }}
          velocityAnimation={{ disabled: true }}
          limitToBounds={true}
          centerZoomedOut={false}
          alignmentAnimation={{ disabled: false }}
          onTransformed={(ref, state) => {
            setScale(state.scale);
          }}
        >
          {({ zoomIn, zoomOut, resetTransform, ...rest }) => {
            // Expose zoom API without touching wrapper ref
            zoomApiRef.current = { zoomIn, zoomOut, resetTransform, ...rest };
            
            return (
              <TransformComponent 
                wrapperClass="!w-full !h-full"
                contentClass="flex flex-col justify-start items-center w-full"
                contentStyle={{ paddingBottom: isMobile ? '150px' : '20px', paddingTop: '8px', paddingLeft: '8px', paddingRight: '8px' }}
              >
                <DocumentViewer />
              </TransformComponent>
            );
          }}
        </TransformWrapper>
      </div>

      {/* Scale indicator for debugging */}
      <div 
        className="fixed right-5 top-[70px] bg-black/70 text-white text-xs rounded-md px-3 py-2 z-[999] pointer-events-none"
        style={{ 
          top: keyboardHeight > 0 
            ? `${70 + keyboardHeight}px` 
            : undefined 
        }}
      >
        Zoom: {Math.round(scale * 100)}%
      </div>
    </div>
  );
}

export default App;
