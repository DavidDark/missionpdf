import React from "react";
import { useState, useEffect } from "react";
import "../styles/PdfList.css";

export default function PdfList (folder) {
    const [pdfs, setPdfs] = useState([]);

    useEffect(() => {
        const load = async () => {
            if(!folder.folder) return;
            console.log(folder.folder);
            const list = await window.electronAPI.listPdfs(folder.folder);
            setPdfs(list || []);
        }

        load();
    }, [folder]);

    const openPdf = async(path) => {
        await window.electronAPI.openFile(path)
    }

    return(
        <div className="pdfs-main-container">
            {pdfs.length === 0 ? (
            <label className="no-pdfs-label">No se encontraron PDFs.</label>
            ) : (
            <div className="pdfs-container">
                {pdfs.map(p => (
                    <button key={p} className="pdf-card" onClick={() => openPdf(p)}>
                        <span>{p.split(/[\\/]/).pop()}</span>
                    </button>
                ))}
            </div>
            )}
        </div>
    )
}