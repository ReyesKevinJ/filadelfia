import React from 'react';
import {
  ShoppingCartIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  CogIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, isMobile }) => {
  const [expandedMenus, setExpandedMenus] = React.useState({
    precios: true,
    cotizador: false
  });

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

    const pathname = window.location.pathname;
  const menuItems = [
    {
      id: 'precios',
      title: 'Lista de Precios',
      icon: ClipboardDocumentListIcon,
      items: [
        { name: 'Comestibles', active: pathname === '/productos', href: '/productos' },
        { name: 'Artículos Limpieza', active: pathname === '/productos/limpieza', href: '/productos/limpieza' },
        { name: 'Convenio Marco', active: pathname === '/productos/convenio', href: '/productos/convenio' },
        { name: 'Aceites Lubricantes', active: pathname === '/productos/aceites', href: '/productos/aceites' }
      ]
    },
    {
      id: 'cotizador',
      title: 'Cotizador',
      icon: ShoppingCartIcon,
      items: [
          { name: 'Pedido Comestibles', active: pathname === '/pedidos', href: '/pedidos' },
          { name: 'Pedido Art Limpieza', active: pathname === '/pedidos/limpieza', href: '/pedidos/limpieza' },
          { name: 'Pedido Convenio', active: pathname === '/pedidos/convenio', href: '/pedidos/convenio' },
          { name: 'Pedido Aceites', active: pathname === '/pedidos/aceites', href: '/pedidos/aceites' }
      ]
    }
  ];

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-gray-200 bg-gradient-to-r 0">
                  <h1 className='hidden'>FILADELFIA</h1>
                  <div className='bg-white'>
                     <img src="/img/logo.png" alt="logo" className="w-auto h-16 object-contain" />
                  </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 px-4">
          {menuItems.map((menu) => (
            <div key={menu.id} className="mb-6">
              <button
                onClick={() => toggleMenu(menu.id)}
                className="w-full flex items-center justify-between p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200 group"
              >
                <div className="flex items-center">
                        <menu.icon className="w-5 h-5 mr-3 text-gray-500 group-hover:text-blue-600" />
                        <span className="font-medium group-hover:text-blue-600">{menu.title}</span>
                </div>
                <ChevronDownIcon className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                  expandedMenus[menu.id] ? 'rotate-180' : ''
                }`} />
              </button>

              {expandedMenus[menu.id] && (
                <div className="mt-2 ml-8 space-y-1">
                    {menu.items.map((item, index) => (
                    <a href={item.href} key={index}>
                        <button
                        className={`w-full text-left p-2 rounded-md text-sm transition-colors duration-200 ${
                            item.active
                            ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                        >
                        {item.name}
                        </button>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
