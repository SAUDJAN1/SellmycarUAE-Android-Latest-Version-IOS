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
    backgroundColor:'#f2f2f2',
    minHeight:300,
    width:'94%',
    marginLeft:'3%',
    // for IOS
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // for Android
    elevation:5,
    borderRadius:3,

    marginTop:10,
    marginBottom:10
    
    
  },
  slider: {
    width: '94%',
    marginLeft: '3%',
    height: normalizeChartSize(190),
    marginTop:8,
    backgroundColor:'#fff',
    borderRadius: 8,
   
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
   
  },
  carTitleWrapper: {
    
    width:'94%',
    marginLeft:'3%',
    padding:2,
    marginTop:8
  },
  carTitle: {
    fontSize: normalizeFontSize(10),
    color: 'black',
    fontWeight:'700'
  },
  textBlack: {
    color: 'black',
  },
  textBrown:{
    color:primaryColor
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
    marginBottom:8,

    
  
  },
  timeWrapper: {
    backgroundColor: '#D9D9D9',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: 57,
    height: normalizeChartSize(13),
    borderRadius: 2,
    marginTop:3,
    paddingLeft:5,
    paddingRight:5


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
    resizeMode:'cover',
    backgroundColor:'#fff',
    borderRadius:8,
    // objectFit:'fill'
    // objectFit:'contain'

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
    paddingLeft:normalizeChartSize(10),
    paddingRight:normalizeChartSize(10),
    borderBottomRightRadius:12,
    fontSize:normalizeFontSize(12),
    color:'white',
    backgroundColor:primaryColor
  }
});

export default styles;
