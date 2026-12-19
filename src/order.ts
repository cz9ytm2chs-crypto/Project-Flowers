import { createContext, useContext } from 'react'

/** Lets any button on the page open the order form, optionally with a bouquet chosen. */
export const OrderContext = createContext<(bouquetId?: string) => void>(() => {})
export const useOrder = () => useContext(OrderContext)
