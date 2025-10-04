// Importamos el type
import type { MenuItem } from '../types'

// Creamos un type prop
type MenuItemProp = {
    // Usamos el type importado
    item: MenuItem
    // Puede ser addItem? para hacerlo opcional
    addItem: (item: MenuItem) => void
}

// Usamos el type prop creado
export default function MenuItem({ item, addItem }: MenuItemProp) {
    return (
        <button
            onClick={() => addItem(item)}
            className="border-2 hover:bg-teal-200 border-teal-400 w-full p-3 flex justify-between"
        >
            <p>{item.name}</p>
            <p>{item.price}</p>
        </button>
    )
}