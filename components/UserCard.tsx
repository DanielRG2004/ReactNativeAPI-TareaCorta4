import React from "react";
import { Text, View } from "react-native";
import styles from "../styles/UserCardStyles";


interface User {
    name: string;
    email: string;
    username: string;
}


interface Props {
    user: User;
}


const UserCard = ({user}: Props) => {

    return (
        <View style={styles.card}>

            <Text style={styles.name}>
                {user.name}
            </Text>

            <Text>
                Usuario: {user.username}
            </Text>

            <Text>
                Email: {user.email}
            </Text>

        </View>
    );
};


export default UserCard;