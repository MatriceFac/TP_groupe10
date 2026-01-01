import { LockKeyholeOpen } from "lucide-react";

const LoginModal = ({ isChecked, actionClick }) => {
  return (
    <li>
      {/* Bouton d’ouverture */}
      <a>
        <button
          className="btn btn-primary gap-2"
          onClick={() =>
            document.getElementById("my_modal_5").showModal()
          }
        >
            {}
          <LockKeyholeOpen size={20} />
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => actionClick(!isChecked)}
          />
        </button>
      </a>

      {/* Popup */}
      <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-center text-primary">
            🔐 Connexion
          </h3>
          <p className="py-2 text-center text-gray-500">
            Veuillez entrer vos identifiants
          </p>

          {/* Formulaire */}
          <form method="dialog" className="space-y-4 mt-4">
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                placeholder="exemple@email.com"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Mot de passe</label>
              <input
                type="password"
                placeholder="********"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="checkbox checkbox-primary" />
                <span className="text-sm">Se souvenir de moi</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Boutons */}
            <div className="modal-action flex justify-between">
              <button type="submit" className="btn btn-primary w-full">
                Se connecter
              </button>
            </div>
          </form>

          {/* Bouton de fermeture */}
          <div className="text-center mt-3">
            <form method="dialog">
              <button className="btn btn-ghost text-red-600 border-2 border-gray-300">Annuler</button>
            </form>
          </div>
        </div>
      </dialog>
    </li>
  );
};

export default LoginModal;
