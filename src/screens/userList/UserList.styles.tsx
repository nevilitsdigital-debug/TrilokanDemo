import { StyleSheet } from 'react-native';
import Colors from '../../utils/colors';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  searchInput: {
    width: "95%",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginVertical: moderateScale(10),
    height: verticalScale(40)
  },
  cardView: {
    marginVertical: horizontalScale(10)
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(100)  
  },

  emptyIcon: {
    fontSize: moderateScale(40),
    marginBottom: verticalScale(10),
  },

  emptyTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#333",
  },

  emptyText: {
    fontSize: moderateScale(14),
    color: "gray",
    marginTop: verticalScale(5),
  }
})

export default styles;