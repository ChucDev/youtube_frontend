import { Button } from "primereact/button"
import { classNames } from "primereact/utils"
import { Menu } from 'primereact/menu';
import { useRef, useState } from "react" 
import { InputSwitch } from 'primereact/inputswitch'; 
import { sep } from "path";

export const Auth = () => {

  const menuRef = useRef<Menu>(null);
  // State to manage which set of menu items to show
  const [currentMenu, setCurrentMenu] = useState<'main' | 'theme' | 'language' | 'location' | 'restricted'>('main');
  
  const [restrictedMode, setRestrictedMode] = useState(false);

  // Función para manejar el toggle del menú.
  const handleMenuToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    menuRef.current?.toggle(e);
  };

  // Función para crear un comando de switch sin cerrar el menú
  const createSwitchCommand = (target: 'theme' | 'language' | 'location' | 'restricted') => (event: any) => {
    // Esta es la línea clave: previene que el menú se cierre al cambiar el contenido
    event.originalEvent.stopPropagation();
    setCurrentMenu(target);
  };
  
  // Función para regresar al menú principal
  const handleGoBack = () => {
    setCurrentMenu('main');
  }

  // --- Theme Menu Items ---
  const themeItems = [
    {
      label: 'Aspecto: Tema del dispositivo', 
      icon: 'pi pi-arrow-left', 
      command: handleGoBack 
    },
    {label: '', separator: true},
    {label: 'Tema Oscuro', icon: 'pi pi-sun', command: () => console.log('Establecer Tema Oscuro')},
    {label: 'Tema Claro', icon: 'pi pi-moon', command: () => console.log('Establecer Tema Claro')},
  ];

  // --- Language Menu Items ---
  const languageItems = [
    {
      label: 'Idioma: Español Latinoamericano', 
      icon: 'pi pi-arrow-left', 
      command: handleGoBack 
    },
    {label: '', separator: true},
    {label: 'Español (Latinoamericano)', command: () => console.log('Set ES-LA')},
    {label: 'English (US)', command: () => console.log('Set EN-US')},
    {label: 'Português (Brasil)', command: () => console.log('Set PT-BR')},
    {label: 'Français', command: () => console.log('Set FR')},
    {label: 'Deutsch', command: () => console.log('Set DE')},
    {label: 'Italiano', command: () => console.log('Set IT')},
    {label: '日本語 (Japanese)', command: () => console.log('Set JA')},
    {label: '한국어 (Korean)', command: () => console.log('Set KO')},
    {label: 'Русский (Russian)', command: () => console.log('Set RU')},
    {label: 'العربية (Arabic)', command: () => console.log('Set AR')},
    {label: '中文 (Chinese)', command: () => console.log('Set ZH')}, 
  ];

  // --- Location Menu Items ---
  const locationItems = [
    {
      label: 'Ubicacion: Mexico', 
      icon: 'pi pi-arrow-left', 
      command: handleGoBack 
    },
    {label: '', separator: true},
    {label: 'México', command: () => console.log('Set Location Mexico')},
    {label: 'Argentina', command: () => console.log('Set Location Argentina')},
    {label: 'Chile', command: () => console.log('Set Location Chile')},
    {label: 'Colombia', command: () => console.log('Set Location Colombia')},
    {label: 'España', command: () => console.log('Set Location España')},
    {label: 'Estados Unidos', command: () => console.log('Set Location USA')},
    {label: 'Canadá', command: () => console.log('Set Location Canada')},
    {label: 'Reino Unido', command: () => console.log('Set Location UK')},
    {label: 'Francia', command: () => console.log('Set Location France')},
    {label: 'Japón', command: () => console.log('Set Location Japan')},
    {label: 'India', command: () => console.log('Set Location India')},
  ];

  const restrictedItems = [
    {
      label: 'Modo restringido', 
      icon: 'pi pi-arrow-left', 
      command: handleGoBack 
    },
    {label: '', separator: true},
    {
      template: (item: any, options: any) => (
        <div className={classNames(options.className, 'p-2 flex flex-col gap-2')}>
          <p className="text-sm">
            Permite ocultar los videos que posiblemente sean para adultos. Ningún filtro es completamente preciso.
            La configuración solo se aplica a este navegador.
          </p>
          {/* Switch */}
          <div className="flex justify-between items-center mt-2">
            <span className="font-semibold">Activar Modo Restringido</span>
            <InputSwitch 
              checked={restrictedMode} 
              onChange={(e) => {
                setRestrictedMode(e.value as boolean);
                e.originalEvent?.stopPropagation();
              }} 
            />
          </div>
        </div>
      )
    },
  ];

  // --- Original Menu Items ---
  // El label para Modo restringido ahora es dinámico
  const restrictedLabel = restrictedMode ? 'Modo restringido: activado' : 'Modo restringido: desactivado';

  const mainItems = [
    {label: 'Tus datos en Youtube',icon: 'pi pi-user', command: () => console.log('Editar')},
    {
      label: 'Aspecto: Tema del dispositivo', 
      icon: 'pi pi-moon', 
      key: 'aspecto', 
      command: createSwitchCommand('theme') 
    },
    {
      label: 'Idioma: Español Latinoamericano', 
      icon: 'pi pi-language', 
      key: 'idioma', 
      command: createSwitchCommand('language') 
    },
    {
      label: restrictedLabel, 
      icon: 'pi pi-shield', 
      key: 'restricted', 
      command: createSwitchCommand('restricted') 
    },
    {
      label: 'Ubicacion: Mexico', 
      icon: 'pi pi-globe', 
      key: 'ubicacion', 
      command: createSwitchCommand('location') 
    },
    {label: 'Combinaciones de teclas', icon: 'pi pi-keyboard', command: () => console.log('Combinaciones')},
    {label: '', separator: true},
    {label: 'configuracion', icon: 'pi pi-cog', command: () => console.log('Configuracion')},
    {label: '', separator: true},
    {label: 'Ayuda', icon: 'pi pi-question-circle', command: () => console.log('Ayuda')},
    {label: 'Enviar comentarios', icon: 'pi pi-comment', command: () => console.log('Comentarios')},
  ];

  // Determinar qué elementos mostrar
  const getCurrentItems = () => {
    switch (currentMenu) {
      case 'theme':
        return themeItems;
      case 'language':
        return languageItems;
      case 'location':
        return locationItems;
      case 'restricted': // Nuevo caso
        return restrictedItems;
      case 'main':
      default:
        return mainItems;
    }
  }

  // Clases CSS condicionales para el scrollbar (aplicar a 'language' y 'location')
  const menuContainerClasses = currentMenu === 'language' || currentMenu === 'location'
    ? '!max-h-72 !overflow-y-scroll' // Limita la altura y fuerza el scroll
    : '';
  
  // Incluye 'restricted' en la lista de keys que detienen la propagación.
  const switchKeys = ['aspecto', 'idioma', 'ubicacion', 'restricted'];

  return (
    <div className="flex flex-row gap-3 items-center">
      <Menu 
      model={getCurrentItems()} 
      popup 
      ref={menuRef}
      pt={{
          // Lógica para prevenir el cierre al hacer click en los elementos de switch
          menuitem: ({context}) => ({
            onClick: switchKeys.includes(context.item.key as string) && currentMenu === 'main'
              ? (e) => {
                  e.stopPropagation(); 
                }
              : undefined,
            className: "font-size: 4px !important"
          }),
          menu: {
              className: menuContainerClasses
          }
      }}
      />
      {/* Button to open the menu */}
      <Button
        className="!text-white"
        icon="pi pi-ellipsis-v"
        text
        rounded
        onClick={handleMenuToggle} 
      />

      {/* Access Button */}
      <Button
        className="flex flex-row gap-2 !text-white !h-[36px]"
        text
        outlined
        rounded
        size="small"
        pt={
          {
            root: {
              className: '!border !border-white !shadow-none hover:!bg-gray-700 hover:!text-primary transition-all duration-300'
            }
          }
        }
      >
        <i className="pi pi-user text-white rounded-full border border-white p-1 !h-[25px] !w-[25px]" />
        <span>Acceder</span>
      </Button>
    </div>
  )
}