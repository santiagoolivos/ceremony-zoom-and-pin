import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
// Tailwind utilities inline

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function DocumentViewer() {
  const [numPages, setNumPages] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [pageWidth, setPageWidth] = useState(700);

  useEffect(() => {
    // Set responsive width based on viewport
    const updateWidth = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Mobile: use almost full width with minimal margins
        setPageWidth(Math.min(width - 10, 600));
      } else {
        // Desktop/Tablet: fixed width
        setPageWidth(700);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const handleSignClick = () => {
    // Focus the input when clicking the SIGN button
    document.getElementById('input')?.focus();
  };

  return (
    <div className="flex flex-col items-center w-full">
      <Document
        file="/dummy-nda-two-recipients.pdf"
        onLoadSuccess={onDocumentLoadSuccess}
        className="flex flex-col items-center w-full max-w-full"
        loading={
          <div className="flex flex-col items-center justify-center py-16 text-gray-500">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p>Loading PDF...</p>
          </div>
        }
      >
        {Array.from(new Array(numPages), (el, index) => (
          <div 
            key={`page_${index + 1}`} 
            className="relative bg-white shadow-md flex justify-center"
            style={{ marginBottom: index < numPages - 1 ? '8px' : '0' }}
          >
            <Page
              pageNumber={index + 1}
              width={pageWidth}
              renderTextLayer={true}
              renderAnnotationLayer={true}
              className="block"
            />
            
            {/* Add input on first page */}
            {index === 0 && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
                <input
                  id="input"
                  type="text"
                  className="w-[300px] max-w-full p-3 border-2 border-blue-600 rounded-lg text-[16px] bg-white text-gray-800 outline-none transition pointer-events-auto touch-manipulation focus:border-blue-700 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] md:w-[300px] sm:w-[250px]"
                  placeholder="Input"
                  value={inputValue}
                  onClick={handleSignClick}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>
            )}
          </div>
        ))}
      </Document>
    </div>
  );
}

export default DocumentViewer;

