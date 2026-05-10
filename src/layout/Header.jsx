import {

  FaBars,
  FaUserCircle,
  FaSignOutAlt,

} from "react-icons/fa";

import { useDispatch, useSelector }
from "react-redux";

import { toggleSidebar }
from "../redux/menuSlice";

import { logout }
from "../modules/auth/authSlice";

import { useNavigate }
from "react-router-dom";

function Header() {

  const dispatch =
    useDispatch();

  const navigate =
    useNavigate();

  const user =
    useSelector(
      state => state.auth.user
    );

  const logoutHandler = () => {

    dispatch(logout());

    navigate("/login");
  };

  return (

    <header className="header">

      <button
        className="menu-btn"
        onClick={() =>
          dispatch(
            toggleSidebar()
          )
        }
      >
        <FaBars />
      </button>

      <div className="profile-section">

        <FaUserCircle size={35} />

        <div>

          <h4>
            {user?.name || "Admin"}
          </h4>

          <button
            className="logout-btn"
            onClick={logoutHandler}
          >
            <FaSignOutAlt />

            Logout
          </button>

        </div>

      </div>

    </header>
  );
}

export default Header;