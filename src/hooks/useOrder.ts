// Importaciones
import { useState } from "react"
import type { MenuItem, OrderItem } from "../types";

export default function useOrder() {

    // Usando generic
    const [order, setOrder] = useState<OrderItem[]>([]);
    const [tip, setTip] = useState(0)

    const addItem = (item: MenuItem) => {

        // Encuentra si el item ya existe en el array order
        const itemExist = order.find(orderItem => orderItem.id === item.id);

        if (itemExist) {
            // Actualizamos la cantidad
            const updatedOrder = order.map(orderItem => orderItem.id === item.id ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem)
            setOrder(updatedOrder);
        } else {
            // Nueva instancia para agregar el quantity
            const newItem = { ...item, quantity: 1 };
            // Agregamos una copia y el newItem
            setOrder([...order, newItem]);
        }



    }

    const removeItem = (id: MenuItem['id']) => {
        setOrder(order.filter(item => item.id !== id));
    }

    const placeOrder = () => {
        setOrder([]);
        setTip(0)
    }

    return {
        order,
        tip,
        setTip,
        addItem,
        removeItem,
        placeOrder
    }
}