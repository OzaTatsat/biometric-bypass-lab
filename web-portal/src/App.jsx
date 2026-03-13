import React, { useState } from 'react';
import { UploadCloud, Shield, Lock } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus('Please select an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setStatus('Uploading and analyzing...');
    try {
      
      const res = await fetch('http://localhost:5000/api/v1/biometrics/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.status === 'success') {
        setStatus('Analysis Complete: Biometric profile updated successfully.');
      } else {
        setStatus('Error: ' + data.error);
      }
    } catch (err) {
      setStatus('Error connecting to the processing gateway.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl max-w-md w-full border border-slate-700">
        <div className="flex justify-center mb-6">
          <Shield className="w-16 h-16 text-emerald-500" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-2 tracking-wide">SHADOWCORP</h1>
        <p className="text-slate-400 text-center mb-8 text-sm flex items-center justify-center gap-2">
          <Lock className="w-4 h-4" /> Internal Biometric Portal
        </p>

        <form onSubmit={handleUpload} className="space-y-6">
          <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-emerald-500 transition-colors cursor-pointer relative">
            <input 
              type="file" 
              onChange={(e) => setFile(e.target.files[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <UploadCloud className="w-12 h-12 mx-auto mb-4 text-slate-400" />
            <p className="text-sm font-medium">
              {file ? file.name : 'Click or drag image to upload'}
            </p>
            <p className="text-xs text-slate-500 mt-2">Supports JPG, PNG (Max 5MB)</p>
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded transition-colors"
          >
            Process Biometrics
          </button>
        </form>

        {status && (
          <div className="mt-6 p-4 rounded bg-slate-900 border border-slate-700 text-sm font-mono text-emerald-400">
             {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;