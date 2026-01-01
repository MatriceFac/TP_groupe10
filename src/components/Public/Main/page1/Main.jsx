import {
  ArrowBigRightDashIcon,
  CircleDollarSign,
  Gift,
  PhoneIncoming,
  SendHorizonalIcon,
  Tag,
} from "lucide-react";
import TitreTransaction from "../../TitreTransaction";
import Aside from "./Aside";
import { Link } from "react-router-dom";
import Menu from "../Menu";

const Main = () => {
  return (
    <>
      <Menu/>
      <div className="grid grid-cols-2 w-[80%] m-auto px-4 rounded-2xl mt-2 mb-2">
        <Link to="#" className="text-blue-500 font-bold">
          <Aside
            labelMessage="Transferer du  crédit"
            logo={<SendHorizonalIcon />}
          />
        </Link>
        <Link to="#" className="text-blue-500 font-bold">
          <Aside
            labelMessage="Transferer des fonds"
            logo={<CircleDollarSign />}
          />
        </Link>
      </div>
      <TitreTransaction titre="Action Rapide " />
      <div className="grid grid-cols-2 w-[80%] m-auto px-4 rounded-2xl mt-2 mb-2">
        <Link to="#" className="text-blue-500 font-bold">
          <Aside labelMessage="Acheter un forfait" logo={<Gift />} />
        </Link>
        <Link to="#" className="text-blue-500 font-bold">
          <Aside
            labelMessage="Convertir du crédit en forfait"
            logo={<ArrowBigRightDashIcon />}
          />
        </Link>
      </div>
      <div className="grid grid-cols-2 w-[80%] m-auto px-4 rounded-2xl mt-2 mb-2">
        <Link to="#" className="text-blue-500 font-bold">
          <Aside labelMessage="Good Deal" logo={<Tag />} />
        </Link>
        <Link to="#" className="text-blue-500 font-bold">
          <Aside
            labelMessage="Obtenir une assistance"
            logo={<PhoneIncoming />}
          />
        </Link>
      </div>
    </>
  );
};

export default Main;
