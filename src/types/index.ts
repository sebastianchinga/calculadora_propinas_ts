export type MenuItem = {
    id: number
    name: string
    price: number
}

// Heredamos los campos del type MenuItem y le agrego quantity
export type OrderItem = MenuItem & {
    quantity: number
}