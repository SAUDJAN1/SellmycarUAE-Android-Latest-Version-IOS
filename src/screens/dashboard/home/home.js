import {StyleSheet,Dimensions} from 'react-native';
import { notificationColor, primaryColor } from '../../../utils/color';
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
  
  container: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems:'center',
    width: '90%',
    marginLeft: '5%',
   
  },
  cardDiv: {
    width: '48%', // Ensure each cardDiv takes a bit less than half the width
    marginBottom: '2%', // Add vertical margin for row gap
    marginHorizontal: '1%',
   
  },
  dashboard_box: {
  
    backgroundColor: '#fff',
    borderColor: '#fff',
    borderWidth: 0.5,
    borderRadius: 10,
    padding:10,
    // iOS Shadow Props
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    

    // Android Shadow Props
    elevation: 5,
  },
  inner_dashboard_box:{
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'column',
    
    
    
  },
  inner_dashboard_box_content_left:{
 
    alignItems:'flex-end',
    marginRight:20,
    marginTop:12
    
    
  },
  inner_dashboard_box_content_right:{
    
    alignItems:'flex-start',
    marginLeft:8,
    marginBottom:10,
    paddingLeft:5,
    gap:5
  },
  dashboard_box_img:{

  },
  textBrown:{
    fontSize:normalizeFontSize(12),
    color:primaryColor
  },
  tagLine:{
    fontSize:normalizeFontSize(8),
    fontWeight:'400'
  },
  textBlack:{
    color:'black'
  },
  countSize:{
    fontSize:normalizeFontSize(32),
    fontWeight:'700'
  },

  // Support Section Style
  supportWrapper:{
    marginTop:normalizeFontSize(40)
  },
  supportContainer:{
    backgroundColor:'#fff',
    width:'92%',
    marginLeft:'4%',
    minHeight:normalizeChartSize(50),
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
    alignItems:'center',
    borderColor:'#f1f1f1',
    borderWidth:0.5,
    marginTop:normalizeFontSize(8),
    borderRadius:15,
    elevation:2,
    gap:normalizeFontSize(8)
    
  },
  supportLeft:{
    display:'flex',
    backgroundColor:'#fff',
    flexDirection:'row',
    gap:10,
    marginLeft:10

  },
  supportRight:{
    marginRight:24,
    marginLeft:15,
  
  },
  textGray:{
    color:'#575757',
    fontSize:10

  },
  supportTitle:{
    fontSize:10,
    fontWeight:'600'
  },

  // Logout Button
  logoutContainer:{
    backgroundColor:'#fff',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    marginTop:105,
    marginBottom:25
  },
  logoutBtn:{
    width:152,
    minHeight:33,
    backgroundColor:primaryColor,
    borderRadius:6,
    display:'flex',
    justifyContent:'center',
    flexDirection:'row',
    alignItems:'center',
    gap:10
  },
  textWhite:{
    color:'white'
  },
  touchHover:{
    backgroundColor:'orange'
  },
  // change: {
  //   fontSize: normalizeFontSize(10),
  //   backgroundColor: primaryColor,
  //   color: '#fff',
  //   padding: 0,
  //   borderRadius: 5,
  //   paddingTop: normalizeFontSize(5),
  //   paddingLeft: normalizeFontSize(12),
  //   paddingBottom:normalizeFontSize(3),
  //   paddingRight: normalizeFontSize(12),
  //   fontFamily: 'Poppins-Medium',
  //   elevation:5,
  //   width:'100%'
  // },
  // selectedButton:{

  //   // backgroundColor:notificationColor,
  //   borderColor: notificationColor,
  //   borderWidth: 1,
  //   color:'#fff',
    
  // },
  change: {
    fontSize: normalizeFontSize(10),
    backgroundColor: "white",         // background for NON-active
    color: 'black',                          // white text for NON-active
    padding: 0,
    borderRadius: 5,
    paddingTop: normalizeFontSize(5),
    paddingLeft: normalizeFontSize(12),
    paddingBottom: normalizeFontSize(3),
    paddingRight: normalizeFontSize(12),
    fontFamily: 'Poppins-Medium',
    borderColor: primaryColor,             // border for active
    borderWidth: 1,
    elevation: 5,
    width: '100%',
  },
  
  selectedButton: {
    backgroundColor: primaryColor,            // active button has white background
    borderColor: primaryColor,             // border for active
    borderWidth: 1,
    color: 'white',                        // black text for active
  },
  title: {
    fontSize: normalizeFontSize(12),
    fontWeight: 'bold',
    color: '#575757',
    fontFamily: 'Poppins-Medium',
  },
  
});
export default styles;
