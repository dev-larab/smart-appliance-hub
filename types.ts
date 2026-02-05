
export enum View {
  HOME = 'HOME', // Splash screen (Image 0)
  MAIN_MENU = 'MAIN_MENU', // Conoce los detalles (Image 2)
  PRESTACIONES = 'PRESTACIONES', // Screen 1
  INSTALACION = 'INSTALACION', // Screen 2
  MANUALES = 'MANUALS', // Screen 3
  MANTENIMIENTO = 'MANTENIMIENTO', // Screen 4
  SERVICIOS = 'SERVICIOS', // Screen 5
  // Additional views to support HomeView property references
  COOKTOP = 'COOKTOP',
  FRYING_SENSOR = 'FRYING_SENSOR',
  HOME_CONNECT = 'HOME_CONNECT',
  ASSISTANT = 'ASSISTANT',
  CLEANING = 'CLEANING'
}

export interface Message {
  role: 'user' | 'assistant';
  text: string;
}
