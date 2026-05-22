import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

export default function ViewPdfPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const pdfUrl = searchParams.get("url");
  const title = searchParams.get("title") || "Warranty PDF";

  if (!pdfUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <p className="text-gray-600">No PDF specified.</p>
        <button onClick={() => navigate(-1)} className="mt-4 px-4 py-2 bg-[#003300] text-[#FFD700] rounded">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gray-100">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 bg-white shadow-md z-10 shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors flex shrink-0"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        
        <h1 className="text-lg md:text-xl font-bold text-center flex-1 mx-4 truncate" style={{ color: "#003300" }}>
          {title}
        </h1>
        
        <a
          href={pdfUrl}
          download
          className="flex shrink-0 items-center gap-2 px-4 py-2 rounded font-bold text-sm transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#003300", color: "#FFD700" }}
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download</span>
        </a>
      </div>

      {/* PDF Viewer Body */}
      <div className="flex-1 overflow-hidden relative">
        <object
          data={pdfUrl}
          type="application/pdf"
          className="w-full h-full absolute inset-0 border-0"
        >
          <div className="flex flex-col items-center justify-center h-full p-4 text-center space-y-4">
            <p className="text-gray-600 font-medium">Your browser does not support inline PDF viewing.</p>
            <a 
              href={pdfUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2.5 rounded font-bold text-sm uppercase tracking-wide"
              style={{ backgroundColor: "#003300", color: "#FFD700" }}
            >
              Download PDF
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
