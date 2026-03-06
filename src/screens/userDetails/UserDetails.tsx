import React, { useEffect, useState } from "react";
import { View, ScrollView, Text } from "react-native";
import StatusbarContainer from "../../component/statusbar/StatusbarContainer";
import Header from "../../component/Header/Header";
import styles from "./UserDetails.Styles";
import { useDispatch } from "react-redux";
import { makeAuthenticatedGetRequest } from "../../config/axios";
import { useRoute } from "@react-navigation/native";
import Loader from "../../component/loader/Loader";

const UserDetails = () => {
    const dispatch = useDispatch();
    const [user, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const route = useRoute();
    const { userId } = route.params as { userId: number };

    const fetchUserDetails = async(id) => {
        try {
            setLoading(true)
            const response = await dispatch(makeAuthenticatedGetRequest(`users/${id}`) as any);
            if(response?.data) {
                setUserData(response?.data)
            }
            else {
                setUserData(null)
            }
        }
        catch(error){
            setLoading(false)
            console.log("Error of api ===>", error)
            setUserData(null)
        }
        finally {
            setLoading(false)
        }
    }
  
    useEffect(() => {
        if (userId) {
            fetchUserDetails(userId);
        }
    }, [userId]);

    return (
        <StatusbarContainer>
            <Header title="User Details" showBackButton={true} />

            {
                loading ? <Loader fullScreen={false} /> : 
                <ScrollView style={styles.container}>
                    {/* Profile Card */}
                    <View style={styles.profileCard}>
                    <Text style={styles.name}>{user?.name || "-"}</Text>
                    <Text style={styles.username}>@{user?.username || "-"}</Text>
                    </View>

                    {/* Contact */}
                    <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Contact</Text>

                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.value}>{user?.email || "-"}</Text>

                    <Text style={styles.label}>Phone</Text>
                    <Text style={styles.value}>{user?.phone || "-"}</Text>

                    <Text style={styles.label}>Website</Text>
                    <Text style={styles.value}>{user?.website || "-"    }</Text>
                    </View>

                    {/* Address */}
                    <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Address</Text>

                    <Text style={styles.value}>{user?.address?.street || "-"}</Text>
                    <Text style={styles.value}>{user?.address?.suite || "-"}</Text>
                    <Text style={styles.value}>
                        {user?.address?.city || "-"} - {user?.address?.zipcode || "-"}
                    </Text>

                    <Text style={styles.label}>Geo Location</Text>
                    <Text style={styles.value}>
                        {user?.address?.geo?.lat || "-"} , {user?.address?.geo?.lng || "-"}
                    </Text>
                    </View>

                    {/* Company */}
                    <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Company</Text>

                    <Text style={styles.value}>{user?.company?.name || "-"}</Text>
                    <Text style={styles.value}>{user?.company?.catchPhrase || "-"}</Text>
                    <Text style={styles.value}>{user?.company?.bs || "-"}</Text>
                    </View>

                </ScrollView>
            }
        </StatusbarContainer>
    );
};

export default UserDetails;