import { Document, Page } from 'react-pdf';
import React,{ useEffect, useMemo, useState } from 'react';
import VirtualPage from './VirtualPage.jsx';
import '../styles/PdfViewer.css';

export default function PdfViewer({ file }) {
  const [rawData, setRawData] = useState(null);
  const [numPages, setNumPages] = useState(null);
  

  useEffect(() => {
    if (!file) return;

    let cancelled = false;

    const loadPdf = async () => {
      const buffer = await window.electronAPI.readPdf(file);

      if(cancelled) return;

      const cloned = new Uint8Array(buffer).slice();

      setRawData(cloned);
      setNumPages(null);
    };

    loadPdf();

    return () => (cancelled = true);

  }, [file]);

  const memoizedFile = useMemo(() => {
    if (!rawData) return null;
    return { data: rawData };
  }, [rawData]);

  const exitPdf = () => {
    window.location.reload();
  }

  if (!file) return;

  return (
    <div className="pdf-viewer">
      {memoizedFile && (
        <>
        <div className='pdf-menu'>
          <p>{file}</p>
          <button className='pdf-exit-btn' onClick={exitPdf}>X</button>
        </div>
        <Document
          file={ memoizedFile }
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        >
          <div className='pdf-scroll-container'>
            {numPages &&
              Array.from({ length: numPages }, (_, i) => (
                <VirtualPage
                  key={i}
                  pageNumber={i + 1}
                  scale={1.2}
                />
              ))}
          </div>
        </Document>
        </>
      )}
    </div>
  );
}
