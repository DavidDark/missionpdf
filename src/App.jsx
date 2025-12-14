import React from 'react'
import { useState } from 'react'
import PdfList from './components/PdfList.jsx';
import PdfViewer from './components/PdfViewer.jsx';
import './styles/App.css';
import AppBackgroundMusic from './components/BackgroundMusic.jsx';
import videoBg from './assets/amongusbackground_lilac.mp4'
import './pdfWorker.js';

export default function App() {
    const [folder, setFolder] = useState(null);
    const [selectedPdf, setSelectedPdf] = useState(null);

    const chooseFolder = async () => {
        const chosen = await window.electronAPI.chooseFolder();
        setFolder(chosen);
        setSelectedPdf(null);
    }

    return(
        <div className='main-container'>
            <div className='overlay'></div>
            <video src={videoBg} autoPlay loop muted/>
            <div className='main-content'>
                <div className='menu-container'>
                    <button className='select-folder-btn' onClick={chooseFolder}>Seleccionar carpeta</button>
                    <label className='select-folder-label'>{folder || 'Ninguna carpeta seleccionada'}</label>
                </div>
                
                <PdfList folder={folder} onSelect={setSelectedPdf}/>
                <PdfViewer file={selectedPdf}/>
                
                <AppBackgroundMusic/>
            </div>
        </div>
    )
}