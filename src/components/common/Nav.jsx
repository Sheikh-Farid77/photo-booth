import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo-2.svg";
import HomeIcon from "../svg/HomeIcon";
import NotificationIcon from "../svg/NotificationIcon";
import PlusIcon from "../svg/PlusIcon";
import ProfileIcon from "../svg/ProfileIcon";
import AvatarIcon from "../svg/AvatarIcon";
import useAuth from "../../hooks/useAuth";

export default function Nav() {
  const {auth} = useAuth();
  return (
    <aside className="hidden floating-navbar bg-white border px-6 py-2 md:flex flex-col">
      <Link
        to="/"
        href="./index.html"
        className="flex gap-2 items-center font-medium py-4 mb-8"
      >
        <img src={Logo} alt="PhotoBooth" className="h-6 object-contain" />
        <h2 className="text-lg">Photo Booth</h2>
      </Link>

      <ul className="space-y-8 flex-1">
        <li>
          <NavLink to="/" className="flex flex-row items-center gap-2">
            <HomeIcon />
            <span className="text-sm">Home</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/notification"
            className="flex flex-row items-center gap-2"
          >
            <NotificationIcon />
            <span className="text-xs">Notifications</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/newPost" className="flex flex-row items-center gap-2">
            <PlusIcon />
            <span className="text-xs">Create</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile" className="flex flex-row items-center gap-2">
            <ProfileIcon />
            <span className="text-xs">Profile</span>
          </NavLink>
        </li>
      </ul>

      <div className="flex  justify-between">
        <a href="./profile.html">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-300">
              <img
                src={auth?.user?.avatar}
                alt="User avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="ml-2">
              <span className="font-semibold text-sm">{auth?.user?.name}</span>
              <p className="text-xs text-gray-500  leading-0">{auth?.user?.email}</p>
            </div>
          </div>
        </a>

        <button title="logout" className="">
         <AvatarIcon />
        </button>
      </div>
    </aside>
  );
}
