import React, { useState, useRef } from 'react';
import { AppData, View, ArchitectureTopic, BookData } from './types';
import { MOCK_APPS, MOCK_BOOKS, ARCHITECTURE_TOPICS, Icons } from './constants';
import { generateAppMetadata, getExpertAdvice } from './services/geminiService';
import { uploadFileToCloud, formatFileSize } from './services/storageService';

// --- Components ---

const Navbar: React.FC<{ 
  setView: (v: View) => void, 
  view: View,
  searchTerm: string,
  setSearchTerm: (s: string) => void,
  toggleSocials: () => void
}> = ({ setView, view, searchTerm, setSearchTerm, toggleSocials }) => (
  <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex items-center cursor-pointer" onClick={() => setView(View.HOME)}>
          <div className="flex-shrink-0 flex items-center bg-blue-600 rounded-lg p-1.5 mr-2">
            <Icons.Download />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">AppStream</span>
        </div>
        
        <div className="flex-1 flex items-center justify-center px-4 md:px-8 hidden sm:flex">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Icons.Search />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          
          {/* Black Button: Books Library */}
          <button 
            onClick={() => setView(View.BOOKS)}
            className="flex items-center px-3 py-2 border border-transparent text-sm font-bold rounded-md shadow-sm text-white bg-black hover:bg-gray-800 transition-colors"
          >
            <span className="mr-1 hidden md:inline"><Icons.Book /></span>
            <span>Books</span>
          </button>

          {/* Red Button: Socials */}
          <button 
            onClick={toggleSocials}
            className="flex items-center px-3 py-2 border border-transparent text-sm font-bold rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
             <span className="mr-1 hidden md:inline"><Icons.Globe /></span>
             <span>Socials</span>
          </button>

           <button 
            onClick={() => setView(View.ARCHITECTURE)}
            className={`hidden md:flex items-center px-3 py-2 rounded-md text-sm font-medium ${view === View.ARCHITECTURE ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
          >
            <span className="mr-2"><Icons.Code /></span>
            <span>Dev Roadmap</span>
          </button>
          
          <button 
            onClick={() => setView(View.UPLOAD)}
            className="hidden md:flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <Icons.Upload />
            <span className="ml-2">Upload</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-200 mt-auto">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Content</h3>
          <ul className="mt-4 space-y-4">
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">New Apps</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Top Downloads</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Categories</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
          <ul className="mt-4 space-y-4">
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Developer Hub</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">API Documentation</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
          <ul className="mt-4 space-y-4">
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Privacy Policy</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Terms of Service</a></li>
            <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Cookie Policy</a></li>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center text-blue-600 mb-4">
            <Icons.Download />
            <span className="ml-2 font-bold text-lg text-gray-900">AppStream</span>
          </div>
          <p className="text-sm text-gray-500">
            The safest place to download software. Powered by community trust and advanced security scanning.
          </p>
        </div>
      </div>
      <div className="mt-12 border-t border-gray-200 pt-8">
        <p className="text-base text-gray-400 text-center">
          &copy; 2024 AppStream Inc. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

const AppCard: React.FC<{ app: AppData, onClick: () => void, onDownload: (app: AppData) => void }> = ({ app, onClick, onDownload }) => (
  <div 
    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 flex flex-col h-full group relative"
  >
    <div className="p-5 flex-1 cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between">
        <img 
            src={app.iconUrl} 
            alt={app.name} 
            className="w-16 h-16 rounded-2xl object-contain shadow-sm bg-white p-1 group-hover:scale-105 transition-transform duration-200" 
            onError={(e) => {
                // Fallback if Clearbit/Logo API fails
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${app.name}&background=random`;
            }}
        />
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {app.platform}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-gray-900 line-clamp-1">{app.name}</h3>
      <p className="mt-1 text-sm text-gray-500">{app.developer}</p>
      <div className="mt-2 flex items-center">
        <Icons.Star />
        <span className="ml-1 text-sm font-medium text-gray-700">{app.rating}</span>
        <span className="mx-2 text-gray-300">|</span>
        <span className="text-xs text-gray-500">{app.downloads} downloads</span>
      </div>
      <p className="mt-3 text-sm text-gray-600 line-clamp-2">{app.shortDescription}</p>
    </div>
    
    {/* Direct Action Area */}
    <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between">
      <div onClick={onClick} className="text-blue-600 font-medium text-sm hover:underline cursor-pointer">
        Details
      </div>
      <button 
        onClick={(e) => {
            e.stopPropagation();
            onDownload(app);
        }}
        className="flex items-center px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-full transition-colors"
      >
        <span className="mr-1"><Icons.Download /></span>
        GET
      </button>
    </div>
  </div>
);

const BooksPage: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900">10,000 Books Archive</h1>
                <p className="mt-4 text-xl text-gray-500">Uzbek to English Learning Collection</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {MOCK_BOOKS.map(book => (
                    <div key={book.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
                        <div className="aspect-w-2 aspect-h-3 bg-gray-800 relative">
                            <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                            {/* Overlay title since cover is generic */}
                            <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                                <span className="text-white font-serif font-bold text-lg drop-shadow-md">{book.title.replace('Vol','\nVol')}</span>
                            </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                            <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
                            <p className="text-xs text-gray-500 mb-2">{book.author}</p>
                            <span className="mt-auto inline-block text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md text-center">
                                {book.language}
                            </span>
                             <button className="mt-3 w-full py-1 bg-gray-900 text-white text-xs rounded hover:bg-gray-700">
                                Download PDF
                            </button>
                        </div>
                    </div>
                ))}
            </div>
             <div className="mt-12 flex justify-center">
              <button className="px-8 py-3 border border-gray-300 shadow-sm text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                Load More Books...
              </button>
            </div>
        </div>
    );
};

const SocialModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity backdrop-blur-sm" onClick={onClose}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-2xl px-4 pt-5 pb-4 text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-sm sm:w-full sm:p-6 border-4 border-red-500">
              <div>
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 text-red-600">
                  <Icons.Globe />
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-2xl leading-6 font-bold text-gray-900" id="modal-title">
                    Follow Us
                  </h3>
                  <div className="mt-6 space-y-3">
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full px-4 py-3 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-200">
                        1. First YouTube
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full px-4 py-3 bg-pink-600 text-white rounded-lg font-bold text-lg hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200">
                        2. Second Instagram
                    </a>
                    <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full px-4 py-3 bg-black text-white rounded-lg font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg shadow-gray-400">
                        3. Third X
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-6 sm:mt-8">
                <button
                  type="button"
                  className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:text-sm"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
    );
}

const HomePage: React.FC<{ apps: AppData[], searchTerm: string, onAppClick: (app: AppData) => void, onDownload: (app: AppData) => void }> = ({ apps, searchTerm, onAppClick, onDownload }) => {
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [visibleCount, setVisibleCount] = useState(20);
  const platforms = ['All', 'Windows', 'Android', 'macOS', 'iOS'];

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPlatform = selectedPlatform === 'All' || app.platform === selectedPlatform;
    return matchesSearch && matchesPlatform;
  });

  const displayedApps = filteredApps.slice(0, visibleCount);
  
  const handlePlatformChange = (p: string) => {
    setSelectedPlatform(p);
    setVisibleCount(20); // Reset pagination on filter change
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 20);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Categories / Platforms */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Browse by Platform</h2>
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {platforms.map(p => (
            <button 
              key={p}
              onClick={() => handlePlatformChange(p)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedPlatform === p 
                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-600 ring-offset-2' 
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {selectedPlatform === 'All' ? 'Top Downloads' : `Top ${selectedPlatform} Apps`}
        </h1>
        <p className="mt-1 text-gray-500">
          Showing {displayedApps.length} of {filteredApps.length} results
        </p>
      </div>
      
      {displayedApps.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedApps.map(app => (
              <AppCard 
                key={app.id} 
                app={app} 
                onClick={() => onAppClick(app)} 
                onDownload={onDownload}
              />
            ))}
          </div>
          
          {visibleCount < filteredApps.length && (
            <div className="mt-12 flex justify-center">
              <button 
                onClick={loadMore}
                className="px-8 py-3 border border-gray-300 shadow-sm text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Load More Apps
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
           <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100">
             <Icons.Search />
           </div>
           <h3 className="mt-2 text-sm font-medium text-gray-900">No apps found</h3>
           <p className="mt-1 text-sm text-gray-500">Try adjusting your search or category filter.</p>
        </div>
      )}
    </div>
  );
};

const DetailsPage: React.FC<{ app: AppData, onBack: () => void, onDownload: () => void }> = ({ app, onBack, onDownload }) => {
  return (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
    <button onClick={onBack} className="mb-6 flex items-center text-gray-500 hover:text-gray-900 transition-colors">
      <span className="transform rotate-180 mr-1"><Icons.ArrowRight /></span> Back to Home
    </button>
    
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-8 md:flex md:items-start md:justify-between bg-gradient-to-r from-white to-blue-50/50">
        <div className="flex items-center">
          <img 
            src={app.iconUrl} 
            alt={app.name} 
            className="w-24 h-24 rounded-3xl shadow-md bg-white object-contain p-2" 
            onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${app.name}&background=random`;
            }}
          />
          <div className="ml-6">
            <h1 className="text-3xl font-bold text-gray-900">{app.name}</h1>
            <div className="mt-2 flex items-center space-x-4">
              <span className="text-blue-600 font-medium">{app.developer}</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500 text-sm">v{app.version}</span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                <span className="mr-1"><Icons.Shield /></span> Verified Safe
              </span>
            </div>
            <div className="mt-3 flex items-center space-x-2">
               {app.tags.map(tag => (
                 <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                   {tag}
                 </span>
               ))}
            </div>
          </div>
        </div>
        <div className="mt-6 md:mt-0 flex flex-col space-y-3">
          <button 
            className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200 transition-all transform hover:-translate-y-0.5"
            onClick={onDownload}
          >
            <span className="mr-2"><Icons.Download /></span>
            Download ({app.size})
          </button>
          <div className="text-center text-xs text-gray-500">
            Scanned with VirusTotal
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{app.description}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Screenshots</h2>
            <div className="flex space-x-4 overflow-x-auto pb-4 snap-x">
              {app.screenshots.map((src, idx) => (
                <img key={idx} src={src} className="h-48 rounded-lg shadow-sm border border-gray-100 snap-center" alt="Screenshot" />
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Technical</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">License</span>
                <span className="font-medium text-gray-900">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Platform</span>
                <span className="font-medium text-gray-900">{app.platform}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Last Updated</span>
                <span className="font-medium text-gray-900">{app.lastUpdated}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SHA-256</span>
                <span className="font-mono text-xs text-gray-600">e3b0c442...</span>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Old Versions</h3>
            <ul className="space-y-2">
              <li className="flex justify-between text-sm text-blue-800 cursor-pointer hover:underline">
                <span>v{parseInt(app.version) - 1}.0.0</span>
                <span>Nov 2023</span>
              </li>
              <li className="flex justify-between text-sm text-blue-800 cursor-pointer hover:underline">
                <span>v{parseInt(app.version) - 2}.5.1</span>
                <span>Aug 2023</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
)};

// ... (UploadPage and RoadmapPage remain unchanged but included in scope due to full file structure)

const UploadPage: React.FC<{ onUpload: (app: AppData) => void }> = ({ onUpload }) => {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('Windows');
  const [loading, setLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState<Partial<AppData> | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    const data = await generateAppMetadata(name, platform);
    setGeneratedData(data);
    setLoading(false);
  };

  const handlePublish = async () => {
    if (!name || !generatedData || !selectedFile) {
        alert("Please provide a name, generate metadata, and select a file.");
        return;
    }
    
    setIsUploading(true);

    try {
        // Upload to Cloud (Simulated)
        const uploadResult = await uploadFileToCloud(selectedFile, (progress) => {
            setUploadProgress(progress);
        });

        const newApp: AppData = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          platform: platform as any,
          developer: 'Indie Dev',
          version: '1.0.0',
          iconUrl: `https://ui-avatars.com/api/?name=${name}&background=random`,
          rating: generatedData.rating || 0,
          downloads: '0',
          description: generatedData.description || '',
          shortDescription: generatedData.shortDescription || '',
          tags: generatedData.tags || [],
          lastUpdated: 'Just now',
          screenshots: [`https://picsum.photos/seed/${name}1/800/450`, `https://picsum.photos/seed/${name}2/800/450`],
          size: uploadResult.size // Use Real File Size
        };
        
        onUpload(newApp);
    } catch (error) {
        console.error("Upload failed", error);
        alert("Failed to upload file to cloud.");
    } finally {
        setIsUploading(false);
        setUploadProgress(0);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        <div className="px-8 py-6 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Submit Software</h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wide">
            Admin Mode
          </span>
        </div>
        
        <div className="p-8">
          <div className="space-y-6">
            
            {/* File Upload Section */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition-colors bg-gray-50">
              <input 
                 type="file" 
                 className="hidden" 
                 ref={fileInputRef}
                 onChange={(e) => {
                     if (e.target.files?.[0]) {
                         setSelectedFile(e.target.files[0]);
                         // Auto-fill name if empty
                         if (!name) setName(e.target.files[0].name.split('.')[0]);
                     }
                 }}
              />
              
              {!selectedFile ? (
                  <div className="cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="mx-auto h-12 w-12 text-gray-400">
                       <Icons.Upload />
                    </div>
                    <p className="mt-2 text-sm text-gray-600">Click to upload APK or Installer</p>
                    <p className="text-xs text-gray-400">.APK, .EXE, .DMG up to 2GB</p>
                  </div>
              ) : (
                  <div className="flex items-center justify-between">
                      <div className="flex items-center">
                          <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                              <Icons.Server />
                          </div>
                          <div className="ml-3 text-left">
                              <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                              <p className="text-xs text-gray-500">{formatFileSize(selectedFile.size)}</p>
                          </div>
                      </div>
                      <button 
                        onClick={() => setSelectedFile(null)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                          Remove
                      </button>
                  </div>
              )}
            </div>

            {isUploading && (
                <div>
                    <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-blue-700">Uploading to Cloud...</span>
                        <span className="text-sm font-medium text-blue-700">{Math.round(uploadProgress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">Application Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-lg p-2 border"
                placeholder="e.g. SuperText Editor"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Platform</label>
              <select 
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
              >
                <option>Windows</option>
                <option>macOS</option>
                <option>Android</option>
                <option>iOS</option>
              </select>
            </div>

            {!generatedData ? (
              <button 
                onClick={handleGenerate}
                disabled={loading || !name}
                className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                   <>
                     <span className="animate-spin mr-2"><Icons.Sparkles /></span> Generating Metadata with AI...
                   </>
                ) : (
                  <>
                    <span className="mr-2"><Icons.Sparkles /></span> Auto-Fill with Gemini AI
                  </>
                )}
              </button>
            ) : (
              <div className="animate-fade-in space-y-6">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h3 className="text-green-800 font-medium mb-2 flex items-center">
                    <Icons.Check /> <span className="ml-2">AI Generated Metadata</span>
                  </h3>
                  <div className="space-y-2 text-sm text-green-700">
                    <p><strong>Short:</strong> {generatedData.shortDescription}</p>
                    <p><strong>Tags:</strong> {generatedData.tags?.join(', ')}</p>
                    <p><strong>Est. Rating:</strong> {generatedData.rating}/5</p>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700">Description</label>
                   <textarea 
                      rows={4}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border bg-gray-50"
                      value={generatedData.description}
                      readOnly
                   />
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setGeneratedData(null)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Reset
                  </button>
                  <button 
                    onClick={handlePublish}
                    disabled={isUploading || !selectedFile}
                    className={`flex-1 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${isUploading || !selectedFile ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                  >
                    {isUploading ? 'Uploading...' : 'Publish App'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const RoadmapPage: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleAskExpert = async (topic: ArchitectureTopic) => {
    setActiveTopic(topic.id);
    setLoading(true);
    setAiAdvice('');
    const advice = await getExpertAdvice(topic.title, `What are the best practices for ${topic.title.toLowerCase()} when building a scalable file download site?`);
    setAiAdvice(advice);
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Building a Download Portal
        </h1>
        <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
          A comprehensive architectural guide for developers looking to build a scalable, secure software repository similar to Uptodown.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ARCHITECTURE_TOPICS.map((topic) => (
          <div key={topic.id} className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div>
              <span className="rounded-xl inline-flex p-3 bg-blue-50 text-blue-600 ring-4 ring-white">
                {topic.icon}
              </span>
            </div>
            <div className="mt-8">
              <h3 className="text-lg font-medium">
                <span className="absolute inset-0" aria-hidden="true" />
                {topic.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500 font-semibold uppercase tracking-wide">
                {topic.summary}
              </p>
              <p className="mt-4 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                {topic.details}
              </p>
            </div>
            <div className="mt-6 border-t border-gray-100 pt-4 relative z-10">
               <button 
                onClick={(e) => {
                    e.stopPropagation();
                    handleAskExpert(topic);
                }}
                className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
              >
                 <Icons.Sparkles /> 
                 <span className="ml-2">Ask AI Architect</span>
               </button>
            </div>
          </div>
        ))}
      </div>

      {/* AI Modal/Overlay for Deep Dive */}
      {activeTopic && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setActiveTopic(null)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
                  <Icons.Sparkles />
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Expert Advice: {ARCHITECTURE_TOPICS.find(t => t.id === activeTopic)?.title}
                  </h3>
                  <div className="mt-4">
                    {loading ? (
                        <div className="flex justify-center py-4">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-600 text-left bg-gray-50 p-4 rounded-md border border-gray-200">
                           {aiAdvice}
                        </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-6">
                <button
                  type="button"
                  className="inline-flex justify-center w-full rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:text-sm"
                  onClick={() => setActiveTopic(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// --- Main App ---

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.HOME);
  const [selectedApp, setSelectedApp] = useState<AppData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [apps, setApps] = useState<AppData[]>(MOCK_APPS);
  const [showSocials, setShowSocials] = useState(false);

  const handleAppClick = (app: AppData) => {
    setSelectedApp(app);
    setView(View.DETAILS);
  };

  const handleUpload = (newApp: AppData) => {
    setApps([newApp, ...apps]);
    setView(View.HOME);
  };

  const handleDownload = (app: AppData) => {
     // Check if the link looks like a real URL
    const isRealUrl = app.id.length > 30; // Heuristic: generated IDs are long strings now
    
    if (isRealUrl) {
       alert(`Starting download for ${app.name}...\nSource: Official APK Cloud Storage`);
    } else {
       // Open a new tab to simulate download or go to official site
       // We can actually use window.open to the real domain if we have it in the data, 
       // but for now, we just simulate the "Download Started" event.
       
       // Try to find domain in ID if encoded, or just alert.
       alert(`Starting instant download for ${app.name} (v${app.version})\nSize: ${app.size}`);
    }
  }

  const renderContent = () => {
    switch (view) {
      case View.HOME:
        return <HomePage apps={apps} searchTerm={searchTerm} onAppClick={handleAppClick} onDownload={handleDownload} />;
      case View.DETAILS:
        return selectedApp ? <DetailsPage app={selectedApp} onBack={() => setView(View.HOME)} onDownload={() => handleDownload(selectedApp)} /> : null;
      case View.UPLOAD:
        return <UploadPage onUpload={handleUpload} />;
      case View.ARCHITECTURE:
        return <RoadmapPage />;
      case View.BOOKS:
        return <BooksPage />;
      default:
        return <HomePage apps={apps} searchTerm={searchTerm} onAppClick={handleAppClick} onDownload={handleDownload} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      <Navbar 
         setView={setView} 
         view={view} 
         searchTerm={searchTerm} 
         setSearchTerm={setSearchTerm} 
         toggleSocials={() => setShowSocials(true)}
      />
      
      {showSocials && <SocialModal onClose={() => setShowSocials(false)} />}
      
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;