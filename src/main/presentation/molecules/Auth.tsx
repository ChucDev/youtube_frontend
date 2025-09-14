import { Button } from "primereact/button"
import { classNames } from "primereact/utils"

export const Auth = () => {
  return (
    <div className="flex flex-row gap-3 items-center">
      <Button
        className="!text-white"
        icon="pi pi-ellipsis-v"
        text
        rounded
      />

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