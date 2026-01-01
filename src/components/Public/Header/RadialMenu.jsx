import { useState } from "react";
import { Home, Mail, Flower2, X, Wallet } from "lucide-react";

const RadialMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="relative">
        {/* Bouton central */}
        <button
          className="btn rounded-full bg-purple-600 text-white shadow-lg w-16 h-16 text-2xl relative z-10"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Wallet size={28} />}
        </button>

        {/* Icônes autour */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Email (gauche) */}
          <button
            className={`btn rounded-full bg-green-500 text-white shadow-lg absolute transition-all duration-500 w-16 h-16 text-2xl ${
              open ? "-translate-x-28 opacity-100" : "translate-x-0 opacity-0"
            }`}
          >
            <Mail size={26} />
          </button>

          {/* Maison (droite) */}
          <button
            className={`btn rounded-full bg-purple-500 text-white shadow-lg absolute transition-all duration-500 w-16 h-16 text-2xl ${
              open ? "translate-x-28 opacity-100" : "translate-x-0 opacity-0"
            }`}
          >
            <Home size={26} />
          </button>

          {/* Fleur (bas) */}
          <button
            className={`btn rounded-full bg-blue-500 text-white shadow-lg absolute transition-all duration-500 w-16 h-16 text-2xl ${
              open ? "translate-y-28 opacity-100" : "translate-y-0 opacity-0"
            }`}
          >
            <Flower2 size={26} />
          </button>

          {/* Profil (haut) */}
          <button
            className={`btn rounded-full bg-yellow-500 text-white shadow-lg absolute transition-all duration-500 w-16 h-16 text-2xl ${
              open ? "-translate-y-28 opacity-100" : "translate-y-0 opacity-0"
            }`}
          >
            <Wallet size={26} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RadialMenu;
