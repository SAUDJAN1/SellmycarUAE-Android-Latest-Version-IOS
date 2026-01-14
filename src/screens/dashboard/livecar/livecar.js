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
        borderBottomWidth:0.5
        
    },
    backContainer:{
        // backgroundColor:'orange',
        display:'flex',
        justifyContent:'space-evenly',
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
    },
    
      filter:{
        marginRight:11,

        
      },
      filterData:{
        width:50,
        minHeight:16,
        borderRadius:5,
        // borderWidth:1,
        borderColor:primaryColor,
        display:'flex',
        justifyContent:'space-around',
        flexDirection:'row',
        alignItems:'center',
        paddingTop:3,
        paddingBottom:3
        
      },
      filterText:{
        fontSize:8,
        color:primaryColor
      },
      // Slider Styling here
      sliderContainer:{
        display:'flex',
        gap:20,
        marginTop:10,
        marginBottom:10,

        borderColor:'red',
        borderWidth:1,
        // backgroundColor:'orange',
        
       
        
      },
      // Bottom Sheet
      
      modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        
      },
      modalView: {
        backgroundColor: '#e3e3e3',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        minHeight: 200, // Set this to your desired "peek" height
      },

      // End of Bottom Sheet Design
})

export default styles;