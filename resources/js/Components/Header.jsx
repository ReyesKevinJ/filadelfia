import React, { useRef, useState } from 'react';
import {
  Bars3Icon,
  BellIcon,
  UserCircleIcon,
  ChevronDownIcon,
  CogIcon,
} from '@heroicons/react/24/outline';
import { useForm, usePage } from '@inertiajs/react';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/20/solid';

const Header = ({ onToggleSidebar }) => {
      const [dropdownOpen, setDropdownOpen] = useState(false);
    const auth = usePage().props.auth;
    const { post } = useForm();
    const user = auth.user;
  const handleLogout = (e) => {
    e.preventDefault();
    post(route('logout')); // ← Asegurate que la ruta 'logout' exista en web.php
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 h-16">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200">
            <BellIcon className="w-5 h-5" />
          </button>

          {/* Settings */}
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200">
            <CogIcon className="w-5 h-5" />
          </button>

          {/* User menu */}
          <div className="relative">
            <button  onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-2 p-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200">
              <UserCircleIcon className="w-6 h-6" />
              <span className="hidden sm:block text-sm font-medium">
                {user?.name || 'Usuario'} {/* Aquí muestra el nombre del usuario */}
              </span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50">
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
