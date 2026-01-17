// Importamos el type
import type { OrderActions } from '../reducers/order-reducer'
import type { MenuItem } from '../types'

// Creamos un type prop
type MenuItemProp = {
    // Usamos el type importado
    item: MenuItem
    // Puede ser addItem? para hacerlo opcional
    dispatch: React.ActionDispatch<[action: OrderActions]>
}

// Usamos el type prop creado
export default function MenuItem({ item, dispatch }: MenuItemProp) {
    return (
        <button
            onClick={() => dispatch({ type: 'add-item', payload: { item } })}
            className="border-2 hover:bg-teal-200 border-teal-400 w-full p-3 flex justify-between"
        >
            <p>{item.name}</p>
            <p>{item.price}</p>
        </button>
    )
}