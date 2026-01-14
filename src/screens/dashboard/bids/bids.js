import { StyleSheet,Dimensions } from "react-native";
import { primaryColor } from "../../../utils/color";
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
    searchArea:{
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row',
        paddingTop:8,
        paddingBottom:8,
        borderBottomColor:'#BABABA',
        borderBottomWidth:0.5,
        
        
    },
    backContainer:{
        
        display:'flex',
        justifyContent:'space-around',
        flexDirection:'row',
        alignItems:'center',
        padding:0,
        gap:0
    },
    backWrapper:{
        marginLeft:11,
        display:'flex',
        alignItems:'center',
        justifyContent:'center',       
    },
    backArrow:{
        fontSize:13,
        color:primaryColor
    },
    liveCarText:{
        color:'black',
        fontSize:normalizeFontSize(15),
        fontWeight:'700',
        marginRight:20
        
    },
    
    
    // filter Buttons Style here
    filterButtonsContainer:{
        // backgroundColor:'orange',
        marginTop:8
      },
      buttons:{
        backgroundColor:'white',
        display:'flex',
        width:'94%',
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row',
        marginHorizontal:'3%',
        gap:8,
        borderRadius:18,
        borderWidth:0.5,
        borderColor:'#BABABA',
        padding:4

      },
      btn:{
        minWidth:40,
        // backgroundColor:'green',
        fontSize:10,
        textAlign:'center',
        fontWeight:'400',
        borderRadius:10,
        padding:1,
        paddingLeft:3,
        paddingRight:3,
        color:'#575757'
      },
      activeBtn:{
        backgroundColor:primaryColor,
        color:'white'
      },
      // Slider Styling here
      sliderContainer:{
        display:'flex',
        gap:20,
        marginTop:10,
        marginBottom:10,
        
      }
});
export default styles;