import { createContext, useContext, type JSX } from "react"


const FormControlContext = createContext<boolean>(false)

const FormControl = (p: { children: JSX.Element[] | JSX.Element, error: boolean }) => {
    return (
        <FormControlContext.Provider value={p.error}>
            {p.children}
        </FormControlContext.Provider>
    )
}

export const FormErrorMessage = (p: { message: string }) => {
    const error = useContext(FormControlContext)
    return error ? <p className="text-red-500">{p.message}</p> : <></>
}


export default FormControl