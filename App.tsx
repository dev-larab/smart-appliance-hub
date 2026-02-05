
import React, { useState } from 'react';
import { View } from './types';
import LandingView from './views/LandingView';
import MainMenuView from './views/MainMenuView';
import SubMenuView from './views/SubMenuView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const navigateTo = (view: View) => setCurrentView(view);
  const goToHome = () => setCurrentView(View.HOME);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <LandingView onProceed={() => navigateTo(View.MAIN_MENU)} />;
      case View.MAIN_MENU:
        return <MainMenuView 
                onNavigate={navigateTo} 
                onBack={goToHome} 
                onHome={goToHome} 
               />;
      case View.PRESTACIONES:
        return <SubMenuView 
                title="Conoce los detalles" 
                items={["Placa con extractor integrado", "Zona Flex induction", "Power Move", "Instalación", "Conecta Home Connect"]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.INSTALACION:
        return <SubMenuView 
                title="Instala tu aparato" 
                items={["Video Instalación", "Accesorios Instalación", "Manual de Instalación"]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.MANUALES:
        return <SubMenuView 
                title="Manuales y documentos" 
                items={["Manual de uso interactivo", "Guía conexión Home Connect", "Funciones de asistencia al cocinado", "Libro de recetas", "Etiqueta energética"]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.MANTENIMIENTO:
        return <SubMenuView 
                title="Mantenimiento" 
                items={["¿Cómo limpiar la placa vitrocerámica?", "¿Qué recipientes son aptos para inducción?", "Consejo de uso, limpieza y mantenimiento", "Servicio Técnico", "Repuestos accesorios y ayuda online"]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.SERVICIOS:
        return <SubMenuView 
                title="Servicios" 
                items={["Contacta con Siemens", "5 años de garantía", "Área de distribuidores"]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      default:
        return <LandingView onProceed={() => navigateTo(View.MAIN_MENU)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#48C0B9] flex items-center justify-center p-0 md:p-4 overflow-hidden">
      {/* Contenedor responsivo: 100% en móvil, max-w-md en desktop */}
      <div className="w-full max-w-md h-screen md:max-h-[90vh] md:h-[844px] bg-[#48C0B9] md:rounded-[40px] md:border-[8px] md:border-black/10 overflow-hidden relative flex flex-col shadow-inner">
        
        {/* Notch solo en desktop para estilo, en móvil se adapta al área segura */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black/20 rounded-b-2xl z-50"></div>
        
        {/* Área de contenido principal */}
        <div className="flex-1 flex flex-col overflow-hidden pt-10 pb-6 px-6">
          {renderView()}
        </div>

        {/* Home Indicator (Barra inferior estética) */}
        <div className="h-6 flex items-center justify-center pb-2">
            <div className="w-24 h-1 bg-black/10 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default App;
