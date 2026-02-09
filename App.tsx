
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
                items={[
                  { label: "Placa con extractor integrado", url: "https://s.cliplister.com/nKaxFLrwCI?streaming" },
                  { label: "Zona Flex induction", url: "https://www.youtube.com/watch?v=xNsr1LXxgYM&t=7s" },
                  { label: "Power Move", url: "https://www.youtube.com/watch?v=0frWMKg1Tq0&t=4s" },
                  { label: "Instalación", url: "https://s.cliplister.com/DNHIrXwKNp?streaming" },
                  { label: "Conecta Home Connect", url: "https://qr.home-connect.com/siemens?aG9tZWNvbm5lY3Q6Ly9vcGVuUGFpcmluZz92aWI9RVg4NzVMWDY3RSZwc2V1ZG9WaWI9U0VfRExT" }
                ]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.INSTALACION:
        return <SubMenuView 
                title="Instala tu aparato" 
                items={[
                  { label: "Video Instalación", url: "https://s.cliplister.com/DNHIrXwKNp?streaming" },
                  { label: "Accesorios Instalación", url: "https://media3.bsh-group.com/Documents/9001675086_E.pdf" },
                  { label: "Manual de Instalación", url: "https://media3.bsh-group.com/Documents/9001671881_N.pdf" },
                  { label: "Video Conexión Eléctrica", url: "https://s.cliplister.com/yeAkUxbIuK?streaming" }
                ]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.MANUALES:
        return <SubMenuView 
                title="Manuales y documentos" 
                items={[
                  { label: "Manuales de uso interactivo", url: "https://www.siemens-home.bsh-group.com/es/manual/9001722881?productCode=EX875LX67E" },
                  { label: "Guía Conexión Home Connect", url: "https://media3.bsh-group.com/Documents/9001511862_D.pdf" },
                  { label: "Funciones de Asistencia al Cocinado", url: "https://media3.bsh-group.com/Documents/9001112599_B.pdf" },
                  { label: "Libro de Recetas", url: "https://media3.bsh-group.com/Documents/MCDOC01745652_9001116034_SEFSCS5I_ES.pdf" },
                  { label: "Etiqueta Energética", url: "https://media3.bsh-group.com/Documents/energylabel/es-ES/EX875LX67E.pdf" }
                ]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.MANTENIMIENTO:
        return <SubMenuView 
                title="Mantenimiento" 
                items={[
                  { label: "¿Cómo limpiar la placa vitrocerámica?", url: "https://www.youtube.com/watch?v=XF3f6vQH-wg&t=35s" },
                  { label: "¿Qué recipientes son aptos para inducción?", url: "https://www.youtube.com/watch?v=J1o6XR7QwDY&t=27s" },
                  { label: "Consejo de uso, limpieza y mantenimiento", url: "https://www.siemens-home.bsh-group.com/es/servicio-oficial/limpieza-mantenimiento/videos-consejos-y-mantenimiento/placas" },
                  { label: "Servicio Técnico", url: "https://www.siemens-home.bsh-group.com/es/servicio-oficial/servicio-de-reparaciones/visita-tecnico/compromiso-48-horas" },
                  { label: "Repuestos Accesorios y Ayuda Online", url: "https://www.siemens-home.bsh-group.com/es/supportdetail/product/EX875LX67E/60#/Tabs=section-accessories/" }
                ]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      case View.SERVICIOS:
        return <SubMenuView 
                title="Servicios" 
                items={[
                  { label: "Contacta con Siemens", url: "https://www.siemens-home.bsh-group.com/es/servicio-oficial/contacto" },
                  { label: "5 años de garantía", url: "https://www.siemens-home.bsh-group.com/es/promociones/garantia-electrodomesticos" },
                  { label: "Área de Distribuidores", url: "https://www.siemens-home.bsh-group.com/es/area-distribuidores" }
                ]} 
                onBack={() => navigateTo(View.MAIN_MENU)} 
                onHome={goToHome}
               />;
      default:
        return <LandingView onProceed={() => navigateTo(View.MAIN_MENU)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#48C0B9] flex items-center justify-center p-0 md:p-4 overflow-hidden">
      <div className="w-full max-w-md h-screen md:max-h-[90vh] md:h-[844px] bg-[#48C0B9] md:rounded-[40px] md:border-[8px] md:border-black/10 overflow-hidden relative flex flex-col shadow-inner">
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black/20 rounded-b-2xl z-50"></div>
        <div className="flex-1 flex flex-col overflow-hidden pt-10 pb-6 px-6">
          {renderView()}
        </div>
        <div className="h-6 flex items-center justify-center pb-2">
            <div className="w-24 h-1 bg-black/10 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default App;
