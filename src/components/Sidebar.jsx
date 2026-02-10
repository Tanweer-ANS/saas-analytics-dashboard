import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
      <div className="p-6 font-bold text-xl">SaaS Admin</div>

      <nav className="flex flex-col gap-2 p-4">
        <NavLink to="/" className="hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded">
          Dashboard
        </NavLink>
        <NavLink to="/users" className="hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded">
          Users
        </NavLink>
        <NavLink to="/revenue" className="hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded">
          Revenue
        </NavLink>
        <NavLink to="/subscriptions" className="hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded">
          Subscriptions
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
