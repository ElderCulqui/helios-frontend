import { useContext } from "react";
import { TableContext } from "../context/TableContext";

export const useTable = () => {
    const context = useContext(TableContext)
    if (!context) {
        throw new Error('El hook useTable deber utilizado en un TableProvider')
    }

    return context
}