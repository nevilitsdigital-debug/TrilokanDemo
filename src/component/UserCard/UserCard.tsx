import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./UserCard.Styles";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { toggleLiked } from "../../slice/userSlice";

const UserCard = ({ item }: any) => {

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleLike = () => {
    dispatch(toggleLiked(item.id));
  };

  return (
    <TouchableOpacity 
      activeOpacity={1} 
      onPress={() => {
        console.log("item ==>", item)
        navigation.navigate("UserDetails", { userId: item.id });
      }}
      style={styles.container}>

      <View style={styles.detailsView}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>

      <TouchableOpacity style={styles.likeView} onPress={handleLike}>
        <Text style={styles.heart}>
          {item.liked ? "❤️" : "🤍"}
        </Text>
      </TouchableOpacity>

    </TouchableOpacity>
  );
};

export default UserCard;