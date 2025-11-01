
import React, { useState, useCallback } from 'react';
import VideoPlayer from './components/VideoPlayer';

const App: React.FC = () => {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "video/mp4") {
      const url = URL.createObjectURL(file);
      setVideoFile(file);
      setVideoSrc(url);
    } else {
      alert("Please select an MP4 file.");
    }
    // Reset file input to allow selecting the same file again
    event.target.value = '';
  }, []);

  const handleClosePlayer = useCallback(() => {
    if (videoSrc) {
      URL.revokeObjectURL(videoSrc);
    }
    setVideoSrc(null);
    setVideoFile(null);
  }, [videoSrc]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-4xl text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          MP4 Player Keren
        </h1>
        <p className="text-gray-400 mt-2">A sleek, modern player for your local video files.</p>
      </header>
      
      <main className="w-full max-w-4xl">
        {videoSrc && videoFile ? (
          <VideoPlayer src={videoSrc} title={videoFile.name} onClose={handleClosePlayer} />
        ) : (
          <div className="w-full aspect-video bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center p-8 transition-all duration-300 hover:border-purple-500 hover:bg-gray-700">
            <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l10.572 10.572a4 4 0 010 5.656L28 34.8M8 38h28a4 4 0 004-4V12a4 4 0 00-4-4H8a4 4 0 00-4 4v24a4 4 0 004 4z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-white">Select an MP4 video file</h3>
                <p className="mt-1 text-sm text-gray-400">Drag & drop or click to upload</p>
                <div className="mt-6">
                    <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-purple-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-900 transition-colors">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="video/mp4" onChange={handleFileChange} />
                    </label>
                </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
