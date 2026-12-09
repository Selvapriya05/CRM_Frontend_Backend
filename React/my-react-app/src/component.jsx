import React from "react";

function component() {
    const inputRef = UseRef(null)
    const handleFocus = () =>{
        inputRef.current.focus();
    }
}