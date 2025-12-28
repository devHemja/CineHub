import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="bg-sky-950 text-white p-4 text-2xl  font-bold shadow-md">
      <div className="flex justify-between items-center">
        
        <h1 className="">
          CineHub
        </h1>

        <div className="flex gap-6 ">
          <NavLink
            to="/"
            className="hover:text-yellow-200 transition"
          >
            Home
          </NavLink>

          <NavLink
            to="/watchlist"
            className="hover:text-yellow-200 transition"
          >
            Watchlist
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default NavBar;
