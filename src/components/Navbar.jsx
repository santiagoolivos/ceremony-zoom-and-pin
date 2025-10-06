function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[60px] bg-white border-b border-gray-200 z-[1001] shadow-[0_2px_8px_rgba(0,0,0,0.05)] touch-manipulation transform-gpu">
      <div className="h-full flex items-center justify-between px-5 max-w-[1200px] mx-auto">
        <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-800 touch-manipulation" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1 className="text-[18px] font-semibold text-gray-800 flex-1 text-center m-0">Document Signature</h1>
        {/* Zoom controls visible on desktop/tablet only */}
        <div className="hidden md:flex items-center gap-2" role="group" aria-label="Zoom controls">
          <button
            className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-800 hover:bg-gray-100"
            onClick={() => window.dispatchEvent(new CustomEvent('zoom-out'))}
            aria-label="Zoom out"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
          <button
            className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-800 hover:bg-gray-100"
            onClick={() => window.dispatchEvent(new CustomEvent('zoom-in'))}
            aria-label="Zoom in"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
        </div>
        {/* Primary action on desktop/tablet */}
        <button
          className="hidden md:inline-flex ml-3 bg-blue-600 text-white rounded-full px-4 py-2 font-semibold shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:bg-blue-700"
          onClick={() => window.dispatchEvent(new CustomEvent('start'))}
        >
          Start
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

