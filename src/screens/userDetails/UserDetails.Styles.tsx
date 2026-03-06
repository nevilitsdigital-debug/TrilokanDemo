import { StyleSheet } from "react-native";
import Colors from "../../utils/colors";
import { moderateScale, verticalScale } from "../../utils/responsiveSize";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    // backgroundColor: Colors.white,
    // backgroundColor: "red",
    padding: moderateScale(15)
  },

  profileCard: {
    alignItems: "center",
    backgroundColor: "white",
    padding: moderateScale(20),
    borderRadius: verticalScale(12),
    marginBottom: verticalScale(15),
    elevation: 3
  },

  avatar: {
    fontSize: moderateScale(32),
    backgroundColor: "#4A90E2",
    color: "white",
    width: verticalScale(60),
    height: verticalScale(60),
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: verticalScale(30),
    marginBottom: verticalScale(10)
  },

  name: {
    fontSize: moderateScale(20),
    fontWeight: "bold"
  },

  username: {
    color: "gray",
    marginTop: 4
  },

  card: {
    backgroundColor: Colors.white,
    padding: moderateScale(15),
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(15),
    elevation: 2
  },

  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "bold",
    marginBottom: verticalScale(10)
  },

  label: {
    color: "gray",
    marginTop: 8
  },

  value: {
    fontSize: moderateScale(14),
    marginTop: 2
  }

});

export default styles;