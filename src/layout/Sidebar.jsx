import {

  FaHome,
  FaUsers,
  FaBox,
  FaRobot,
  FaCog,

} from "react-icons/fa";

import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

function Sidebar() {

  const sidebarOpen =
    useSelector(
      state => state.menu.sidebarOpen
    );

  const menus = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },

    {
      name: "Users",
      path: "/users",
      icon: <FaUsers />,
    },

    {
      name: "Products",
      path: "/products",
      icon: <FaBox />,
    },

    {
      name: "AI Agent",
      path: "/agent",
      icon: <FaRobot />,
    },

    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  return (

    <aside
      className={`sidebar ${
        sidebarOpen
          ? "open"
          : "closed"
      }`}
    >

      <div className="logo">

        {
          sidebarOpen
            ? "Digital Agent"
            : "DA"
        }

      </div>

      <ul className="menu-list">

        {
          menus.map((menu, index) => (

            <li key={index}>

              <Link to={menu.path}>

                <span className="menu-icon">
                  {menu.icon}
                </span>

                {
                  sidebarOpen && (

                    <span>
                      {menu.name}
                    </span>
                  )
                }

              </Link>

            </li>
          ))
        }

      </ul>

    </aside>
  );
}

export default Sidebar;