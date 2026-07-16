import React, { useEffect, useState } from "react";

import {
    FlatList,
    View
} from "react-native";


import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";

import { getUsers } from "../services/api";



const UsersScreen = ()=>{


const [users,setUsers]=useState<any[]>([]);

const [search,setSearch]=useState("");

const [loading,setLoading]=useState(true);



useEffect(()=>{

loadUsers();

},[]);



const loadUsers = async()=>{

try{

const data = await getUsers();

setUsers(data);


}
catch(error){

console.log(error);

}
finally{

setLoading(false);

}

};



const filteredUsers = users.filter(user=>

user.name
.toLowerCase()
.includes(search.toLowerCase())

);



if(loading){

return <Loading/>

}



return(

<View>


<SearchBar

value={search}

onChangeText={setSearch}

/>


<FlatList

data={filteredUsers}

keyExtractor={(item)=>item.id.toString()}

renderItem={({item})=>(

<UserCard user={item}/>

)}

/>


</View>


);


};


export default UsersScreen;