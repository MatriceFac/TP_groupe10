import { Eye, RotateCw } from "lucide-react"
import { Link } from "react-router-dom"

const Menu = () => {
  return (
    <>
        <nav className="menu flex bg-blue-500 flex-col border w-[80%] rounded-2xl m-auto gap-2">
            <ul className="flex w-full items-center pr-6 pl-6 justify-between menu menu-horizontal bg-blue-500 text-white text-2xl rounded-box">
                {/* <li><a href="#">solde</a></li> */}
                <li><Link to="/">solde</Link></li>
                <li><Link to="#" className="text-xl ">676405640</Link></li>
            </ul>
            <ul className="flex w-full items-center p-1 pr-6 pl-6 justify-between menu menu-horizontal bg-blue-500 text-white rounded-box">
                <li><Link to="#" className="text-xl">0 XAF <Eye/></Link></li>
                <li><Link to="#"><RotateCw/></Link></li>
            </ul>
        </nav>
    </>
  )
}

export default Menu