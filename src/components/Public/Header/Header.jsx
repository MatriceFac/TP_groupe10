import {  LockKeyholeOpenIcon, Nfc, Power, UserRoundPen } from "lucide-react";
import LoginModal from "../Footer/LoginModal";
import { useState } from "react";

const Header = () => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <>
      <ul className="flex bg-blue-500  mx-auto w-full items-center p-4 pr-6 pl-6 justify-between menu menu-horizontal text-white mb-2 rounded-box">

        
        <LoginModal isChecked={isChecked} actionClick={setIsChecked}/>
        

        <li>
          <a>
            <Nfc />
          </a>
        </li>
        <li>
          <a>
            <UserRoundPen />
          </a>
        </li>
                <li>
          <a>
            <Power />
          </a>
        </li>
      </ul>
    </>
  );
};

export default Header;
