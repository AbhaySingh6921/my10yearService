import React from "react";

const MsaPopup = ({ msa, onClose }) => {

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
      <div className="bg-[#0d112b] border border-white/20 p-6 rounded-2xl w-[500px] max-h-[80vh] shadow-xl relative flex flex-col">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white/60 hover:text-white text-xl"
        >
          ✕
        </button>

        {/* HEADER START */}
        <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
          Master Service Agreement
        </h2>

        <div className="flex-shrink-0 flex items-center justify-between gap-4 mb-4">

          {/* Small Image */}
          {msa?.image && (
            <img
              src={msa.image}
              alt="MSA"
              className="w-[130px] h-[140px] object-contain rounded-lg border border-white/10"
            />
          )}

          {/* BUTTONS RIGHT SIDE */}
          <div className="flex flex-col gap-3 flex-1">

            <button
              onClick={downloadMsa}
              className="w-full py-2 rounded-lg text-white font-semibold text-sm
              bg-gradient-to-r from-[#15BFFD] to-[#9C37FD]
              shadow-lg shadow-[#15BFFD]/30 hover:shadow-[#9C37FD]/40
              hover:opacity-95 transition-all duration-200"
            >
              📥 Download JSON
            </button>

            <a
              href="https://drive.google.com/file/d/1gpNUFUvGrug3VaiEMzelYUa9eBdqnFM5/view"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 rounded-lg text-white text-sm font-medium
              bg-gradient-to-r from-[#15BFFD] to-[#9C37FD]
              hover:opacity-90 transition-all duration-200
              shadow-md shadow-[#15BFFD]/30 flex items-center justify-center gap-2 whitespace-nowrap"
            >
              📄 PDF
            </a>

          </div>
        </div>
        {/* HEADER END */}

        {/* BIG JSON SCROLL SECTION */}
        <div
          className="flex-grow overflow-y-auto bg-black/30 border border-white/10 rounded-lg p-4 mb-4"
        >
          <pre className="text-sm text-white whitespace-pre-wrap">
            {JSON.stringify(msa, null, 2)}
          </pre>
        </div>

        {/* FOOTER (fixed) */}
        

      </div>
    </div>
  );
};

export default MsaPopup;
