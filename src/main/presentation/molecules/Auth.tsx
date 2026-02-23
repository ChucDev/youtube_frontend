import { Button } from "primereact/button"
import { Menu } from "primereact/menu"
import { classNames } from "primereact/utils"
import { useEffect, useRef, useState } from "react"
import { MenuItem } from "primereact/menuitem"

enum EMenuSelected {
  MAIN,
  ASPECT,
}

export const Auth = () => {
  const [isMenuVisible, setIsMenuVisible] = useState<boolean>(false);
  const [menuSelected, setMenuSelected] = useState(EMenuSelected.MAIN);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuVisible(false);
        // Optional: Reset to main menu on close
        setTimeout(() => {
          setMenuSelected(EMenuSelected.MAIN);
          setMenu(mainMenuItems);
        }, 200);
      }
    };

    if (isMenuVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuVisible]);

  const [selectedTheme, setSelectedTheme] = useState<'device' | 'dark' | 'light'>('device');

  const getAspectMenuItems = (): MenuItem[] => [
    {
      label: 'Usar tema del dispositivo',
      icon: selectedTheme === 'device' ? 'pi pi-check' : 'pi pi-check invisible',
      command: () => setSelectedTheme('device')
    },
    {
      label: 'Tema oscuro',
      icon: selectedTheme === 'dark' ? 'pi pi-check' : 'pi pi-check invisible',
      command: () => setSelectedTheme('dark')
    },
    {
      label: 'Tema claro',
      icon: selectedTheme === 'light' ? 'pi pi-check' : 'pi pi-check invisible',
      command: () => setSelectedTheme('light')
    },
  ];

  useEffect(() => {
    if (menuSelected === EMenuSelected.ASPECT) {
      setMenu(getAspectMenuItems());
    }
  }, [selectedTheme]);

  const mainMenuItems: MenuItem[] = [
    {
      label: 'Aspecto: Tema del dispositivo',
      icon: 'pi pi-moon',
      command: () => {
        setMenu(getAspectMenuItems());
        setMenuSelected(EMenuSelected.ASPECT);
      }
    },
    { separator: true },
    { label: 'Configuración', icon: 'pi pi-cog' },
    { separator: true },
    { label: 'Ayuda', icon: 'pi pi-question-circle' },
    { label: 'Enviar comentarios', icon: 'pi pi-comment' },
  ];

  const [menu, setMenu] = useState<MenuItem[]>(mainMenuItems);

  const handleBackToMain = () => {
    setMenu(mainMenuItems);
    setMenuSelected(EMenuSelected.MAIN);
  };

  return (
    <div className="flex flex-row gap-3 items-center relative">
      <Button
        className="!text-white"
        icon="pi pi-ellipsis-v"
        text
        rounded
        onClick={(event) => {
          event.stopPropagation();
          setIsMenuVisible(!isMenuVisible);
        }}
      />

      <div
        ref={menuRef}
        className={classNames(
          "absolute top-12 right-0 z-50 bg-[#282828] rounded-xl shadow-lg w-[300px] overflow-hidden py-2", {
          'hidden': !isMenuVisible,
        }
        )}
      >
        {menuSelected === EMenuSelected.ASPECT && (
          <>
            <div className="flex gap-2 items-center px-2 py-1 border-b border-[rgba(255,255,255,0.1)]">
              <Button
                className="!text-white"
                text
                rounded
                icon="pi pi-arrow-left"
                onClick={handleBackToMain}
              />
              <span className="text-white text-lg">Aspecto</span>
            </div>
            <div className="p-4 text-sm text-[#aaaaaa]">
              La configuración solo se aplica a este navegador
            </div>
          </>
        )}
        <Menu
          model={menu}
          className="!bg-transparent !border-none !w-full"
          pt={{
            menuitem: { className: '!text-white hover:!bg-[rgba(255,255,255,0.1)]' },
            label: { className: '!text-white !text-sm' },
            icon: { className: '!text-white' },
            separator: { className: '!border-t !border-[rgba(255,255,255,0.1)] !my-2' }
          }}
        />
      </div>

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