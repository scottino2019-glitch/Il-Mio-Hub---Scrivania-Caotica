import React from "react";

// ============================================================
// TELEFONO VINTAGE — Le mie applicazioni
// Per cambiare la pagina mostrata nel telefonino,
// modifica SOLO il link qui sotto:
// ============================================================
const LINK_TELEFONO_VINTAGE = "le-mie-applicazioni.html";
const TITOLO_TELEFONO_VINTAGE = "📱 Le mie applicazioni";
// ============================================================

export const VintagePhoneCard: React.FC = () => {
  return (
    <div className="desk-card hover-rot-1" style={{ "--hover-rot": "-1deg" } as any}>
      {/* Corpo del telefonino vintage */}
      <div className="w-full max-w-[330px] mx-auto rounded-[2.6rem] border-4 border-stone-700 bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 shadow-2xl px-3 pt-3 pb-4">
        {/* Altoparlante e lucina */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)]"></div>
          <div className="w-16 h-1.5 rounded-full bg-stone-500/70"></div>
          <div className="w-2 h-2 rounded-full bg-stone-500/60"></div>
        </div>

        <div className="text-center text-[11px] font-bold tracking-widest text-stone-700 uppercase mb-2">
          {TITOLO_TELEFONO_VINTAGE}
        </div>

        {/* Schermo con la pagina */}
        <div className="rounded-[1.4rem] border-4 border-stone-800 bg-black overflow-hidden shadow-inner">
          <iframe
            src={LINK_TELEFONO_VINTAGE}
            className="w-full h-[460px] border-none block bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
            title="Le mie applicazioni"
          />
        </div>

        {/* Tastierino vintage */}
        <div className="grid grid-cols-3 gap-1.5 mt-3 px-4 select-none" aria-hidden="true">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((tasto) => (
            <div
              key={tasto}
              className="text-center text-[11px] font-bold text-stone-700 bg-amber-50/80 border border-stone-400/50 rounded-full py-1 shadow-sm"
            >
              {tasto}
            </div>
          ))}
        </div>

        <a
          href={LINK_TELEFONO_VINTAGE}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-[10px] font-mono tracking-widest text-stone-600 hover:text-stone-900 uppercase mt-3"
        >
          Apri a tutto schermo ↗
        </a>
      </div>
    </div>
  );
};

export default VintagePhoneCard;
