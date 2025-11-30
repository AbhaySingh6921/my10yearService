import React from "react";

const MsaPopup = ({ msa, onClose }) => {

  // ---- DOWNLOAD JSON FILE ----
  const downloadMsa = () => {
    const fileData = JSON.stringify(msa, null, 2);
    const blob = new Blob([fileData], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "MSA_Agreement.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-lg flex justify-center items-center z-50">
      <div className="bg-[#0d112b] border border-white/20 p-6 rounded-2xl w-[500px] max-h-[80vh] overflow-y-auto shadow-xl relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white/60 hover:text-white text-xl"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
          Master Service Agreement
        </h2>

        {/* Image (optional) */}
        {msa?.image && (
          <img
            src={msa.image}
            alt="MSA"
            className="w-full h-auto rounded-lg mb-4 border border-white/10"
          />
        )}

        {/* JSON Body */}
        <pre className="bg-black/30 p-4 rounded-lg text-sm text-white whitespace-pre-wrap border border-white/10">
{JSON.stringify(msa, null, 2)}
        </pre>
        <div className="mt-5 flex items-center justify-between gap-3">

  {/* Download JSON Button */}
  <button
    onClick={downloadMsa}
    className="flex-1 py-3 rounded-lg text-white font-semibold text-sm
    bg-gradient-to-r from-[#15BFFD] to-[#9C37FD]
    shadow-lg shadow-[#15BFFD]/30 hover:shadow-[#9C37FD]/40
    hover:opacity-95 transition-all duration-200"
  >
    📥 Download Agreement (JSON)
  </button>

  {/* PDF Link Button */}
  <a
    href="https://drive.google.com/file/d/1gpNUFUvGrug3VaiEMzelYUa9eBdqnFM5/view"
    target="_blank"
    rel="noopener noreferrer"
    className="px-4 py-3 rounded-lg text-white text-sm font-medium
    bg-gradient-to-r from-red-500 to-amber-500
    hover:opacity-90 transition-all duration-200
    shadow-md shadow-red-500/30 flex items-center gap-2 whitespace-nowrap"
  >
    📄 PDF
  </a>

</div>


      </div>
    </div>
  );
};

export default MsaPopup;
