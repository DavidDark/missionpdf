import { Page } from 'react-pdf';
import React, { useEffect, useRef, useState } from 'react';

export default function VirtualPage({ pageNumber, scale }){
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting) {
                    setVisible(true);
                }
            },
            {
                rootMargin: '1500px',
            }
        );

        if(ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    return(
        <div ref={ref} style={{ minHeight: 800 * scale }}>
            {visible && (
                <Page
                    pageNumber={pageNumber}
                    scale={scale}
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                />
            )}
        </div>
    );
}