import {StyleSheet} from 'react-native';
import {primaryColor,bgColor} from '../utils/color.js'
import {Dimensions} from 'react-native';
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
  
  registerWrapper: {
    flex:1,

  
  
  },
  formWrapper: {
   
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,

    
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 2,
    borderRadius: 17,
    width: '80%',
    marginTop: 0,
    padding: 10,
    overflow: 'visible', 
  },
  
  bgImage: {
    flex:1,
    
  },
  textCenter: {
    textAlign: 'center',
  },
  signupTitle: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: primaryColor,
    fontFamily:'Poppins'
  },
  signupText: {
    color: 'black',
    letterSpacing: 0.2,
    fontWeight: '600',
    fontSize: normalizeFontSize(12),
    marginVertical: 8,
  },
  countryCodeStyle: {
    marginRight: 10,
    color: '#575757',
    fontSize: 8,
    width: 22,
    fontWeight: '700',
  },
  appBtn: {
    backgroundColor: primaryColor,
    width: normalizeChartSize(132),
    padding: normalizeChartSize(8),
    borderRadius: 43,
    // marginTop:10
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: normalizeFontSize(12),
    fontWeight: '700',
  },
  appBtnContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  signUpDetails: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  signUpDetailsText: {
    fontSize: normalizeFontSize(10),
    color: 'black',
  },
  alreadyLogin: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop:8
  },
  textBlack: {
    color: 'black',
  },
  rememberMe: {
    fontSize: 12,
    margin: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    // backgroundColor:'orange'
  },
  footer: {
    backgroundColor: '#EDF4FF',
    width: '100%',
    height: 40,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopColor: '#BEBEBE',
    borderTopWidth: 0.5,
    // display: 'flex',
    flexDirection: 'row',
    paddingLeft:10,
    paddingRight:10,
   
    
    
  },
  checkbox: {
    width: normalizeChartSize(18),
    height: normalizeChartSize(18),
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 3,
  },
  errorMsg:{
    color:'red',
    fontSize:normalizeFontSize(10),
    marginLeft:10,
    paddingBottom:8

  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor:'#cecece',
    borderRadius: 54,
    paddingHorizontal: normalizeChartSize(8),
    marginBottom: normalizeChartSize(8),
    height: normalizeChartSize(40),
    // height:40
    
  },
  input: {
    flex: 1,
    height: normalizeChartSize(40),
    marginLeft: 10,
    color: 'black',
    fontSize: normalizeFontSize(10),
  },
  icon: {
    marginRight: 10,
    color: '#575757',
    fontSize: normalizeFontSize(15),
    width: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    minWidth: 200,
  },
  option: {
    paddingVertical: 8,
  },


  // Forgot password

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    position: 'relative',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color:'#000'
  },
  modalButtonContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  forgotPasswordText: {
    color: '#0066cc',
    textDecorationLine: 'underline',
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 10,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#000',
  },
  

  // End of Forgot password


 
});

export default styles;
