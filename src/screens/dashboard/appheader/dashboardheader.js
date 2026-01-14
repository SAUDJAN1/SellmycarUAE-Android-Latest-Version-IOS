import {StyleSheet,Dimensions} from 'react-native';
import {bgColor, notificationColor, primaryColor} from '../../../utils/color';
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
  container: {
    minHeight: 75,
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    width:'90%',
    marginLeft:'5%'
  },
  logoImage: {
    marginTop: 15,
  },
  profileArea: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 10,
    
  },
  notificationCount: {
    position: 'absolute',
    top: -5,
    right: 5,
    zIndex: 1,
    backgroundColor: notificationColor,
    minWidth:normalizeChartSize(20),
    height:normalizeChartSize(18),
    textAlign:'center',
    borderRadius:normalizeChartSize(10),
    color:'#fff',
    fontWeight:'400',
    fontSize:10,
    lineHeight:normalizeChartSize(18),
    
    
  },
  notificationCount1: {
    position: 'absolute',
    top: normalizeChartSize(-5),
    right: normalizeChartSize(5),
    zIndex: 1,
    backgroundColor: notificationColor,
    minWidth: normalizeChartSize(25),
    height: normalizeChartSize(15),
    textAlign: 'center',
    borderRadius: normalizeFontSize(10),
    color: 'white',
    fontWeight: '400',
    fontSize: normalizeFontSize(10),
    lineHeight: normalizeFontSize(15),
    
  },
  notificationBox: {
    width: 45,
    height: 45,
    backgroundColor: '#fff',
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  textBlack: {
    color: 'black',
  },
  textBrown: {
    color: primaryColor,
  },

  profileImg: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
    borderColor: '#575757',
    borderWidth: 1,
  },
  

  welcomeMsg: {
    // marginLeft: 18,
    marginTop: 20,
    width: '90%',
    marginLeft:'5%',
    minHeight: 28,
    // backgroundColor: '#fff',
    // elevation: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start', 
  },
  welcomeText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 2,
    backgroundColor:'#fff',
    padding:7,
    paddingBottom:3,
    borderRadius: 10,
    elevation:5,
    paddingLeft:10,
    paddingRight:10
  },
  // Modal
  modalView: {
    
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 0,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    justifyContent:'center',
  
    // flex:1
  },
  settingsHeader:{
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
    width:'100%',
    padding:12
  },
  modalText: {
    // marginBottom: 15,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    color:'black'
  },
  supportWrapper: {
    marginBottom: normalizeFontSize(12),
  },
});

export default styles;
