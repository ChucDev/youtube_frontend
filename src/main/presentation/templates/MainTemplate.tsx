'use client';

import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { Sidebar } from 'primereact/sidebar';
import { Auth } from '../molecules/Auth';
import { useState } from 'react';
import { SearchBar } from '../molecules/SearchBar';

export const MainTemplate = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Toolbar
        className="!bg-[#0f0f0f] !border-none !rounded-none"
        start={
          <>
            <Sidebar
              visible={visible}
              onHide={() => setVisible(false)}
            />
            <Button
              icon="pi pi-bars"
              className="!bg-transparent !text-white !w-[36px] !h-[36px] !rounded-full hover:!bg-gray-700 transition-all duration-300"
              onClick={() => setVisible(true)}
            />
          </>
        }

        center={
          <SearchBar/>
        }

        end={<Auth />}
      />
    </>
  )
}