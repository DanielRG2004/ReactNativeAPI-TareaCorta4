import React from "react";
import { TextInput } from "react-native";

import styles from "@/styles/SearchBarStyles";


interface Props{

    value:string;

    onChangeText:(text:string)=>void;

}



export default function SearchBar({
    value,
    onChangeText
}:Props){


return(

<TextInput

style={styles.input}

placeholder="Buscar..."

value={value}

onChangeText={onChangeText}

/>

);


}