import { use, useState } from "react";
// custom hook to manage kitchen state
export const useKitchen = () => {
    const [isOpen,setIsOpen]=useState(true);
    const toggleKitchen=()=>{
        setIsOpen(!isOpen);
    };
    return {isOpen,toggleKitchen};
};