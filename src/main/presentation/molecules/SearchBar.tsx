import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { classNames } from "primereact/utils";
import { useState } from "react";

export const SearchBar = () => {
  const [isSearching, setIsSearching] = useState(false);
  
  return (
    <div className="min-w-[640px] max-w-[640px] w-[640px] flex flex-row">
      <IconField className="w-full" iconPosition={isSearching ? "left" : undefined}>
        <InputIcon
          className={
            classNames(
              'pi pi-search', {
                'text-white': isSearching,
                'text-transparent': !isSearching
              }
            )
          }
        />
        <InputText
          className="!h-[36px] !rounded-r-none !border-r-0 w-full !rounded-l-full"
          placeholder="Buscar"
          onFocus={() => setIsSearching(true)}
          onBlur={() => setIsSearching(false)}
        />
      </IconField>
      <Button
        className="!bg-[#222222] !text-white !w-[60px] !h-[36px] !rounded-l-none !rounded-r-full !border-[rgba(255,255,255,0.3)] !border !shadow-none hover:!bg-gray-700 transition-all duration-300"
        icon="pi pi-search"
      />
    </div>
  )
}