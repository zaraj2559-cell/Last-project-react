import { Link } from "react-router-dom";

function Header() {
  return (
    <header className=" flex items-center justify-between bg-blue-400 gap-10 px-6 py-4 ">
      
      <div>
          <h1 className="text-3xl font-serif font-bold text-yellow-500">
             Etihad
          </h1>
          <p className="text-xs tracking-[5px] text-white">
             AIRWAYS
          </p>
       </div>

       <ul className="flex gap-8 text-white">
          <li> <Link className="hover:text-[#C6A664]" to="/">Home</Link> </li>
          <li><Link className="hover:text-[#C6A664]" to="/booking">Booking</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/manage">Manage</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/destination">Destination</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/checkin">Check In</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/flightstatus">Flight Status</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/explore">Explore</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/help">Help</Link> </li>
           <li> <Link className="hover:text-[#C6A664]" to="/Contact">Contact</Link> </li>
      </ul>
    </header>
  );
}

export default Header;