import {StyleSheet,Dimensions} from 'react-native';
import {primaryColor} from '../../../utils/color';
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
    minHeight: 50,
    backgroundColor: '#fff',
  },
  backContainer: {
    backgroundColor:'white',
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
    backgroundColor:'white'
  },
  backArrow: {
    fontSize: 13,
    color: primaryColor,
  },
  liveCarText: {
    color: 'black',
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    fontFamily:''
  },

  filter: {
    marginRight: 11,
  },
  filterData: {
    minWidth: 50,
    minHeight: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: primaryColor,
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 3,
    paddingBottom: 3,
    gap: 5,
    padding: 2,
  },
  filterText: {
    fontSize: 8,
    color: primaryColor,
  },
  // Slider Styling here
  cardContainer: {
    display: 'flex',
    gap: 10,
    marginTop: 8,
    marginBottom: 5,
   
  },
  carDetailsArea: {
    marginRight:50
  },
  notificationTop:{
    display:'flex',
    width:'90%',
    flexDirection:'row',
    alignItems:'center',
    marginLeft:'5%',
    marginTop:8,
    justifyContent:'space-between',
    gap:5
  },
  savebtn:{
    // width:'50%',
    backgroundColor:primaryColor,
    padding:8,
    // marginTop:10,
    borderRadius:5

  },
  faqForm:{
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    height: 'auto',
    borderRadius: 5,
    backgroundColor:'white',
  },
  faqFormTitle:{
    color:primaryColor,
    fontSize:12,
    fontWeight:'700',
    padding:8,
  },
  faqFormTagLine:{
    color:'#575757',
    fontSize:10,
    fontWeight:'400',
    paddingLeft:8,
    
  },

  // MODAL

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    width:'100%'
  },
  triggerText: {
    color: primaryColor,
    textDecorationLine: 'underline',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    width:'100%'
  },
  modalView: {
    margin: normalizeFontSize(20),
    backgroundColor: '#fff',
    width:'90%',
    borderRadius: 20,
    padding: normalizeFontSize(35),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    
  },
  openButton: {
    
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    
    
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  faqFormTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  faqFormTagLine: {
    fontSize: 14,
    marginVertical: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: primaryColor,
    borderRadius: normalizeFontSize(15),
    width: normalizeChartSize(30),
    height: normalizeChartSize(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: normalizeFontSize(12),
  },

  // END OF MODAL 



  // User Card


  notificationCard: {
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    elevation: 1,
    height: 'auto',
    borderRadius: 5,
    backgroundColor:'white',
    
  },
  notificationInner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems:'center',
    padding: 5,
    paddingLeft: 10,
    paddingRight: 10,
  
  },
  title:{
    padding:5
  },
  helpLeft:{
    width:'25%',
    
  },
  helpRight:{
    width:'25%',
    

  },
  notificationData: {
    display: 'flex',
    paddingLeft: 5,
    paddingRight: 5,
    marginBottom:10
    
  },
  textBlack: {
    color: 'black',
  },
  textGray: {
    color: '#575757',
    
  },

  // End of User Card


    // Profile img

    container1: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 0,
      marginBottom:10
    },
    profileImage: {
      
      width: 60,
      height: 60,
      borderRadius: 75,
      borderColor:'#f2f2f2',
      borderWidth:1
    },
    cameraIconContainer: {
      position: 'absolute',
      top: '70%',
      left: '55%',
      backgroundColor: '#fff',
      borderRadius: 20,
      padding: 5,
      borderWidth:1,
      borderColor:'#e3e3e3'
    },
  
    // end of profile img

  // Designation Style

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',
    borderWidth: 1,
    borderColor:'#e2e2e2',
    borderRadius: 5,
    paddingHorizontal: 8,
    marginBottom: 8,
    height: normalizeChartSize(40),
    
    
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
    // fontSize: 15,
    // width: 22,
  },
  errorMsg:{
    color:'red',
    fontSize:10,
    marginLeft:10,
    paddingBottom:8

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
    padding: normalizeFontSize(16),
    minWidth: normalizeChartSize(200),
  },
  option: {
    paddingVertical: normalizeFontSize(8),
  },

  // End of Designation

});

export default styles;
