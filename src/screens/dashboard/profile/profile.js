import {StyleSheet,Dimensions} from 'react-native';
import {primaryColor} from '../../../utils/color';
// Utility function to calculate font size based on device width
const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = size => {
  if (deviceWidth >= 768) {
    // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};

// Utility function to calculate chart size based on device dimensions
const normalizeChartSize = size => {
  if(deviceWidth >= 768){
  return Math.round(size * scale * 1);
  }else{
    return Math.round(size * scale);
  }
};
const styles = StyleSheet.create({
  searchArea: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 8,
    paddingBottom: 8,
    borderBottomColor: '#BABABA',
    borderBottomWidth: 0.5,
    backgroundColor: '#fff',
  },
  backContainer: {
    // backgroundColor:'orange',
    display: 'flex',
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
    gap: 0,
  },
  backWrapper: {
    marginLeft: 11,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 13,
    color: primaryColor,
  },
  liveCarText: {
    color: 'black',
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    marginRight:50
  },

  // Slider Styling here
  cardContainer: {
    display: 'flex',
    // gap: 20,
    marginTop: 10,
    marginBottom: 10,
    
  },
  notificationBox: {
    width: 30,
    height: 30,
    backgroundColor: '#fff',
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#e1e1e1',
    marginRight: 11,
  },

  // Search Input
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 8,
    height: normalizeChartSize(45),
    marginLeft: '3%',
    width: '94%',
    borderWidth: 0.5,
    borderColor: '#BABABA',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    height: normalizeChartSize(40),
    color: 'black',
    fontSize: normalizeFontSize(10),
  },
  icon: {
    fontSize: 12,
    width: 22,
    height: 22,
    // backgroundColor: primaryColor,
    borderRadius: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Buttons: {
    marginLeft:'3%',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    gap:normalizeFontSize(50)

  },
  savebtn:{
    width:'30%',
    backgroundColor:primaryColor,
    padding:normalizeFontSize(5),
    marginTop:10,
    borderRadius:5

  },
  logoutbtn:{
    width:'30%',
    borderWidth:2,
    borderColor:primaryColor,
    padding:5,
    marginTop:10,
    borderRadius:5
  },
  // End of Search Input
  // Notification Seen
  notificationCount: {
    position: 'absolute',
    top: -5,
    right: 0,
    zIndex: 1,
    backgroundColor: primaryColor,
    minWidth: 14,
    height: 14,
    textAlign: 'center',
    borderRadius: 10,
    color: 'white',
    fontWeight: '400',
    fontSize: 9,
  },
  // End of Notification Seen


  // Profile img

  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    // backgroundColor:'orange'
  },
  profileImage: {
    
    width: 100,
    height: 100,
    borderRadius: 75,
    // borderColor:'green',
    borderWidth:1
  },
  cameraIconContainer: {
    position: 'absolute',
    top: '60%',
    left: '55%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 5,
    borderWidth:1,
    borderColor:'#e3e3e3'
  },

  // end of profile img


  // Disabled Input
  disabledInput:{
    backgroundColor:'#f0f0f0'
  }


  // End of Disabled Input
});

export default styles;
