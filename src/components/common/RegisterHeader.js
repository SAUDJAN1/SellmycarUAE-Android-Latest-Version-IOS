import {StyleSheet,Dimensions} from 'react-native';
import { bgColor, primaryColor } from '../../utils/color.js';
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
  top: {
    height: 'auto',
    // backgroundColor:bgColor
    
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    height: 'auto',
   
  },
  headerLeft: {
    display: 'flex',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  logoImage: {
  
    marginTop: 12,
  },
  headerRight: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 15,
    gap: 8,
  },
  phoneIcon: {
    fontSize: normalizeFontSize(12),
  },
  textBlack: {
    color: 'black',
  },
  textWhite: {
    color: 'white',
  },
  textBrown: {
    color:primaryColor,
    
    
  },
  serviceLine: {
    fontSize: normalizeFontSize(10),
    fontFamily: 'Poppins-Regular',
    
  },
  contactLine: {
    fontSize: normalizeFontSize(10),
    fontWeight: '700',
    fontFamily: 'Poppins-Regular',
    textAlign:'center'
  },
  loginBtn: {
    color: primaryColor,
    fontWeight: '700',
    fontFamily: 'Poppins-Regular',
    paddingLeft: normalizeChartSize(5),
    paddingRight: normalizeChartSize(5),
  },
  loginBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderColor: primaryColor,
    borderWidth: 2,
    padding: 5,
  },
  loginIcon: {
    fontWeight: 'bold',
    marginLeft:2
  },
  dropDownSelector: {
    // width:'100%',
    height: 22,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: '#f3f3f3',
    alignSelf: 'center',
    backgroundColor: '#DAD8D8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
    marginTop: 5,
  },
  dropdownText: {
    fontSize: 10,
    fontWeight: '500',
    color:'black'
  },
  dropDownIcon: {
    fontSize: 16,
    color:'black'
  },
  modalView: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 5,
    alignItems: 'center',
  },
  searchInput: {
    width: '90%',
    height: 40,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#f3f3f3',
    marginTop: 10,
    paddingLeft: 10,
    alignSelf: 'center',
    fontSize: 12,
  },
  primaryMethodArea: {
    paddingLeft: 10,
    paddingRight: 10,
  },
  primaryMethodAreaText: {
    width: '80%',
    marginTop: 5,
  },
  sellCar: {
    color: primaryColor,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
    marginTop: -10,
    fontSize:10
  },
  registerNowText: {
    fontSize: normalizeFontSize(12),
    color: primaryColor,
    fontWeight: '700',
  },
});

export default styles;
