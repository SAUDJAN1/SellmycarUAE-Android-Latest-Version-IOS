import {StyleSheet,Dimensions} from 'react-native';
import {primaryColor} from '../../utils/color';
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
  sliderCard: {
    backgroundColor:'#fff',
    minHeight:288,
    width:'100%',
    // marginLeft:'3%',
    // for IOS
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // for Android
    elevation:5,
    borderRadius:3,
    
    
  },
  slider: {
    width: '100%',
    marginLeft: '0%',
    height: normalizeChartSize(242),
    // marginTop:8,
    backgroundColor:'#fff',
    // borderRadius: 8,
   
  },
  flagArea: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    width:'94%',
    marginLeft:'3%',
    marginTop:12
  },
  flagAreaLeft: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#EEE8E8',
    gap:2,
    padding:3,
    alignItems:'center',
    borderRadius:3
   
  },
  carTitleWrapper: {
    
    width:'94%',
    marginLeft:'3%',
    padding:2,
    marginTop:8
  },
  carTitleWrapper1: {
    
    width:'94%',
    marginLeft:'3%',
    padding:2,
    marginTop:2
  },
  carTitle: {
    fontSize: normalizeFontSize(10),
    color: 'black',
    fontWeight:'600'
  },
  textBlack: {
    color: 'black',
  },
  textWhite: {
    color: 'white',
  },
  textGray: {
    color: '#575757',
  },
  mileageArea: {
   
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    gap: 30,
    width:'94%',
    marginLeft:'3%',
    padding:2,
    marginTop:8
  },
  remainingArea: {
  
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width:'94%',
    marginLeft:'3%',
    marginTop:10,
    marginBottom:8
    
  
  },
  timeWrapper: {
    backgroundColor: '#D9D9D9',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: 57,
    height: 13,
    borderRadius: 2,
    marginTop:3
  },
  highestOffer: {
    marginTop:3
  },

  timeShow: {
    fontSize: 7,
    fontWeight:'700',
    
  },
  container: {
    
    width: '100%',
    height: '100%',
  },
  wrapper: {
    height: '100%',
  },
  slide: {
  
    height: '100%',
    width:'100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    overflow:'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    backgroundColor:'#fff',
    // objectFit:'fill'

  },
  horizontalLine:{
    width:'100%',
    height:1,
    marginTop:10,
    borderTopColor:'#BABABA',
    borderTopWidth:0.5,

  },
  newMessage:{
    position:'absolute',
    top:0,
    left:0,
    padding:2,
    paddingLeft:10,
    paddingRight:10,
    borderBottomRightRadius:12,
    fontSize:normalizeFontSize(10),
    color:'white',
    backgroundColor:primaryColor
  },
  newMessage1:{
    position:'absolute',
    top:5,
    right:5,
    fontSize:normalizeFontSize(10),
    color:'white',
    fontWeight:'700',
    textShadowColor: 'rgba(0, 0, 0, 0.7)', // Black color with 75% opacity
    textShadowOffset: { width: 0, height: 0 }, // Horizontal and vertical offset
    textShadowRadius: 3.5, // Blur radius,
    backgroundColor:'#57575799',
    padding:normalizeFontSize(5),
    width:normalizeChartSize(45),
    textAlign:'center',
    borderRadius:3
  },
  specificationArea: {
  
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width:'94%',
    marginLeft:'3%',
    marginTop:2,
    marginBottom:2,
   
    
    
  
  },
  specificationLeft:{
    width:'50%',
    padding:2
  },
  specificationRight:{
    width:'50%',
    padding:2
  },
  textBlack:{
    color:'black',
    fontSize:normalizeFontSize(9),
    paddingTop:2
  },
  textGray:{
    color:'#575757',
    fontSize:normalizeFontSize(9)
  },
  history:{
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
  
  },
  historyImages:{
    display:'flex',
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between',
    alignItems:'center',
    gap:20,
    marginTop:10
  },
  
 
});

export default styles;
