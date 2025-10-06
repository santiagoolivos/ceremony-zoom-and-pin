function FloatingControls({ keyboardHeight = 0 }) {
  const handleZoomIn = () => {
    // We'll trigger the zoom through custom events
    window.dispatchEvent(new CustomEvent('zoom-in'));
  };

  const handleZoomOut = () => {
    window.dispatchEvent(new CustomEvent('zoom-out'));
  };

  return (
    <div 
      className="fixed left-4 bottom-[120px] z-[1000] flex flex-col gap-3 touch-manipulation transform-gpu transition-bottom duration-300 md:hidden"
      style={{ bottom: keyboardHeight > 0 ? `${120 + keyboardHeight}px` : undefined }}
    >
      <button 
        className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 text-gray-800 shadow-md flex items-center justify-center touch-manipulation active:scale-95"
        onClick={handleZoomIn}
        aria-label="Zoom in"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </button>
      
      <button 
        className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 text-gray-800 shadow-md flex items-center justify-center touch-manipulation active:scale-95"
        onClick={handleZoomOut}
        aria-label="Zoom out"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </button>
    </div>
  );
}

export default FloatingControls;

