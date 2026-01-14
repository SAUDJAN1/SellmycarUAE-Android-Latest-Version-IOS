import { StyleSheet,Dimensions } from "react-native";
import { primaryColor } from "../../utils/color";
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

    staticCard: {
        backgroundColor:'#fff',
        marginTop:5,
        marginBottom:5,
        minHeight:96,
        width:'94%',
        marginLeft:'3%',
        display:'flex',
        justifyContent:'space-between',
        // justifyContent:'center',
        alignItems:'stretch',
        flexDirection:'row',
        // for IOS
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 4,
        // for Android
        elevation:3,
        borderRadius:3,
      },
      cardLeft:{
        display:'flex',
        alignItems:'flex-start',
        justifyContent:'center',
        width:'30%',
        minHeight:100,
        marginLeft:'2%',
        
        
      },
      cardRight:{
        display:'flex',
        alignItems:'stretch',
        marginTop:2,
        marginLeft:0,
        width:'65%',
        minHeight:120,
        marginRight:'2%'

        
      },
      imgContainer:{
        width:'95%',
        height:normalizeChartSize(75),
        marginTop:8,
        marginBottom:2,  
      },
      img:{
        width:'100%',
        height:'100%',
        borderRadius:3,
        
        
      },
      flagArea:{
        backgroundColor:'#EEE8E8',
        width:'95%',
        marginTop:8,
        display:'flex',
        justifyContent:'flex-start',
        alignItems:'center',
        flexDirection:'row',
        gap:5,
        padding:2,
        borderRadius:2
      },
      carNo:{
        width:'80%',
        textAlign:'center',
        padding:2
      },
      invoiceArea:{
        display:'flex',
        justifyContent:'space-between',
        flexDirection:'row',
        alignItems:'center',
        

      },
      horizontalLine:{
        width:'100%',
        height:1,
        marginTop:10,
        borderTopColor:'#BABABA',
        borderTopWidth:0.5,
        padding:2,
    
      },
      dateArea:{
        display:'flex',
        justifyContent:'space-between',
        flexDirection:'row',
        alignItems:'center',
        marginBottom:10
      },
      yearContainer:{
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row'
      },
      textWhite:{
        color:'white'
      },
      textBlack:{
        color:'black',
        fontWeight:'700'
      },
      textGray:{
        color:'#575757'
      },
      textBrown:{
        color:primaryColor
      },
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
        alignItems: 'center',
        elevation: 5, // Shadow for Android
        shadowColor: '#000', // Shadow for iOS
        shadowOffset: { width: 0, height: 2 }, // Shadow for iOS
        shadowOpacity: 0.25, // Shadow for iOS
        shadowRadius: 3.84, // Shadow for iOS
        width:'80%'
      },
      modalTop:{
        display:'flex',
        justifyContent:'space-between',
        flexDirection:'row',
        gap:5,
        width:'100%'
      },
      specificationArea: {
  
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width:'100%',
        marginTop:2,
        marginBottom:2,
        
      
      },
      specificationLeft:{
        width:'50%',
        padding:2
      },
      specificationLeft1:{
        width:'100%',
        padding:2
      },
      specificationRight:{
        width:'50%',
        padding:2
      },
      textBlack:{
        color:'black',
        fontSize:normalizeFontSize(10),
        paddingTop:2,
      },
      textBlackModal:{
        color:'black',
        fontSize:normalizeFontSize(10),
        paddingTop:2,
      },
      textGray:{
        color:'#575757',
        fontSize:normalizeFontSize(10)
      },
      modalCloseBtn:{fontWeight: '700', fontSize: normalizeFontSize(14),textAlign:'center',color:primaryColor},
      modalCloseBtn1:{fontWeight: '700', fontSize: normalizeFontSize(14),textAlign:'center',color:'white'},
      

});
export default styles;