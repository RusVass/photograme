import * as React from "react";
import homeIcon from "@/assets/icons/home.svg";
import addIcon from "@/assets/icons/add.svg";
import directIcon from "@/assets/icons/direct.svg";
import logoutIcon from "@/assets/icons/logout.svg";
import myphotoIcon from "@/assets/icons/myphotos.svg";
import settingsIcon from "@/assets/icons/settings.svg";
import notificationIcon from "@/assets/icons/notification.svg";
import profileIcon from "@/assets/icons/profile.svg";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useUserAuth } from "@/context/userAuthContext";
import { Icons } from "../ui/icons";

interface ISidebarProps {}

const navItems = [
  {
    name: "Home",
    link: "/",
    icon: homeIcon,
  },
  {
    name: "Add Photos",
    link: "/post",
    icon: addIcon,
  },
  {
    name: "My Photos",
    link: "/myphotos",
    icon: myphotoIcon,
  },
  {
    name: "Profile",
    link: "/profile",
    icon: profileIcon,
  },
  {
    name: "Notifications",
    link: "/notifications",
    icon: notificationIcon,
  },
  {
    name: "Direct",
    link: "/direct",
    icon: directIcon,
  },
  {
    name: "Settings",
    link: "/settings",
    icon: settingsIcon,
  },
];



const Sidebar: React.FunctionComponent<ISidebarProps> = () => {
  const { pathname } = useLocation();
  const { logOut } = useUserAuth();


  return (
    <nav className="flex flex-col relative h-screen max-w-sm w-full">

      <div className="flex justify-center items-center m-5">
        <div className="flex items-center gap-2">
          <Icons.logo className="w-6 h-6 text-white" />
          <div className="text-white text-lg font-semibold">Snapgram</div>
        </div>
      </div>

      {navItems.map((item) => {
        const isActive = pathname === item.link;
        return (
          <div
            className={cn(
              "relative transition-all duration-200",
              isActive
                ? "bg-white text-gray-900 rounded-r-lg shadow-md border-l-4 border-blue-500"
                : "hover:bg-slate-700 bg-transparent text-white",
              "mx-2 my-1 rounded-lg"
            )}
            key={item.name}
          >
            <Link
              to={item.link}
              className={cn(
                "flex items-center px-4 py-3 w-full",
                isActive ? "font-semibold" : "font-normal"
              )}
            >
              <span className={cn(
                "mr-3 flex items-center justify-center",
                isActive 
                  ? "bg-gray-100 rounded-lg p-1.5" 
                  : "bg-transparent"
              )}>
                <img
                  src={item.icon}
                  className="w-5 h-5"
                  alt={item.name}
                  style={{
                    filter: isActive ? "invert(0)" : "invert(1)",
                  }}
                />
              </span>
              <span>{item.name}</span>
            </Link>
          </div>
        );
      })}

      <div
        className={cn(
          "relative transition-all duration-200 mt-auto mb-4",
          pathname === "/login"
            ? "bg-white text-gray-900 rounded-r-lg shadow-md border-l-4 border-blue-500"
            : "hover:bg-slate-700 bg-transparent text-white",
          "mx-2 rounded-lg"
        )}
      >
        <Link
          to="/login"
          className={cn(
            "flex items-center px-4 py-3 w-full",
            pathname === "/login" ? "font-semibold" : "font-normal"
          )}
          onClick={logOut}
        >
          <span className={cn(
            "mr-3 flex items-center justify-center",
            pathname === "/login"
              ? "bg-gray-100 rounded-lg p-1.5"
              : "bg-transparent"
          )}>
            <img
              src={logoutIcon}
              className="w-5 h-5"
              alt="Logout"
              style={{
                filter: pathname === "/login" ? "invert(0)" : "invert(1)",
              }}
            />
          </span>
          <span>Logout</span>
        </Link>
      </div>
    </nav>
  );
};

export default Sidebar;

