import React from 'react'
import { useState } from 'react'
//import PdfViewer from "./PdfViewer.jsx";

export default function App() {
    const [folder, setFolder] = useState(null);
    const [pdfs, setPdfs] = useState([]);
    const [selectedPdf, setSelectedPdf]=useState(null);

    const chooseFolder = async () => {
        const chosen = await window.electronAPI.chooseFolder()
        if(chosen){
            setFolder(chosen)
            const list = await window.electronAPI.listPdfs(chosen)
            setPdfs(list || [])
        }
    }

    const refresh = async () => {
        if(!folder) return
        const list = await window.electronAPI.listPdfs(folder)
        setPdfs(list || [])
    }

    const openPdf = async(path) => {
        await window.electronAPI.openFile(path)
    }

    return(
        <div style={{ padding: 20, fontFamily: 'system-ui' }}>
        <h1>Mi visor de PDFs</h1>
        <div style={{ marginBottom: 12 }}>
            <button onClick={chooseFolder}>Seleccionar carpeta</button>
            <button onClick={refresh} disabled={!folder} style={{ marginLeft: 8 }}>Refrescar</button>
            <div style={{ marginTop: 8, color: '#555' }}>{folder || 'Ninguna carpeta seleccionada'}</div>
        </div>

        <div style={{ display: "flex", marginTop: 20 }}>
            <div style={{ width: "30%", borderRight: "1px solid #ccc", paddingRight: 10 }}></div>
                {pdfs.length === 0 ? (
                <div>No se encontraron PDFs.</div>
                ) : (
                <ul>
                    {pdfs.map(p => (
                    <li key={p} style={{ marginBottom: 6 }}>
                        <span style={{ marginRight: 12 }}>{p.split(/[\\/]/).pop()}</span>
                        <button onClick={() => openPdf(p)}>Abrir</button>
                        {/* aquí podrías añadir botones: mover, renombrar, borrar */}
                    </li>
                    ))}
                </ul>
                )}
            </div>
        </div>
    )

    /*return(
        <div className='min-h-screen max-height-full bg-zinc-950'>
            <div className='font-bold text-white'>App</div>
        </div>
    )*/

    /*
            <div style={{ width: "70%", paddingLeft: 20 }}>
                {selectedPdf ? (
                    <PdfViewer path={selectedPdf} />
                ) : (
                    <p>Selecciona un PDF para visualizarlo.</p>
                )}
            </div>
    */
}