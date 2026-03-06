import { StyleSheet } from "react-native";
import Colors from "../../utils/colors";
import {
  verticalScale,
  moderateScale,
} from "../../utils/responsiveSize";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.white,
    // borderRadius: moderateScale(12),
    elevation: 4,
    width: "95%",
    alignSelf: "center",
    padding: verticalScale(15),
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
  },

  detailsView: {
    width: "85%",
  },

  name: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#222",
  },

  email: {
    fontSize: moderateScale(13),
    color: "gray",
    marginTop: verticalScale(3),
  },

  likeView: {
    width: "15%",
    alignItems: "center",
    justifyContent: "center",
  },

  heart: {
    fontSize: moderateScale(22),
  },
});

export default styles;