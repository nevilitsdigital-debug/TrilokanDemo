import React, { useEffect, useState } from "react";
import StatusbarContainer from "../../component/statusbar/StatusbarContainer";
import styles from "./UserList.styles";
import { View, TextInput, FlatList, RefreshControl, Text } from "react-native";
import Header from "../../component/Header/Header";
import { useDispatch, useSelector } from "react-redux";
import { makeAuthenticatedGetRequest } from "../../config/axios";
import Loader from "../../component/loader/Loader";
import { setUserList } from "../../slice/userSlice";
import UserCard from "../../component/UserCard/UserCard";

const UserList = () => {

    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const {userList} = useSelector((state) => state.user);
    const [refreshing, setrefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [filteredUsers, setFilteredUsers] = useState([]);
    console.log("Data fetch from redux", userList)

    const fetchUser = async() => {
        try {
            setLoading(true)
            const response = await dispatch(makeAuthenticatedGetRequest("users") as any);
            console.log("response", response)
            if(response?.data) {
                dispatch(setUserList(response?.data))
            }
            else {
                dispatch(setUserList([]))
            }
        }
        catch(error){
            setLoading(false)
            console.log("Error of api ===>", error)
            dispatch(setUserList([]))
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUser();
    }, []);

    const renderItem = ({item}: any) => {
        return (
            <View style={styles.cardView}>
                <UserCard item={item} />
            </View>
        )
    }

    const handleRefresh = async () => {
        try {
            setrefreshing(true);
            const response = await dispatch(makeAuthenticatedGetRequest("users") as any);

            if (response?.data) {
                const currentLiked = userList?.reduce((acc: any, user: any) => {
                    acc[user?.id] = user?.liked;
                    return acc;
                }, {});
                const updatedList = response?.data?.map((user: any) => ({ ...user, liked: currentLiked[user?.id] || false }));
                dispatch(setUserList(updatedList));
            } else {
                dispatch(setUserList([]));
            }
        } catch (error) {
            console.log("Refresh API error ===>", error);
            dispatch(setUserList([]));
        } finally {
            setrefreshing(false);
        }
    };

    useEffect(() => {
        const sortedUsers = [...userList].sort((a: any, b: any) => (b.liked ? 1 : 0) - (a.liked ? 1 : 0) || a.id - b.id);
        if (search?.trim() === "") {
            setFilteredUsers(sortedUsers);
        } else {
            const filtered = sortedUsers?.filter((item: any) =>
                item?.name?.toLowerCase().includes(search?.toLowerCase()) ||
                item?.email?.toLowerCase().includes(search?.toLowerCase())
            );
            setFilteredUsers(filtered);
        }
    }, [search, userList]);

    return (
        <StatusbarContainer>
            <View style= {styles.container}>
                <Header title="User List" />
                {
                    loading ? <Loader fullScreen={false} />
                    :
                    <View>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search by name or email"
                            value={search}
                            onChangeText={setSearch}
                        />
                        <FlatList 
                            data={filteredUsers}
                            keyExtractor={item => item.id}
                            renderItem={renderItem}
                            refreshControl={
                                <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                            }
                             ListEmptyComponent={
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyIcon}>🔍</Text>
                                    <Text style={styles.emptyTitle}>No Users Found</Text>
                                    <Text style={styles.emptyText}>
                                        Try searching with different name or email
                                    </Text>
                                </View>
                            }

                        />
                    </View>
                }
            </View>
        </StatusbarContainer>
    )
}

export default UserList;