import { StyleSheet } from "react-native";
import { primaryColor } from "../../../utils/color";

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
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 54,
        paddingHorizontal: 8,
        height: 24,
        marginLeft:11,
        width:200,
        borderWidth:0.5,
        borderColor:'#BABABA',
        backgroundColor:'#fff'
      },
      input: {
        flex: 1,
        height: 40,
        color: 'black',
        fontSize: 10,
      },
      icon: {
        fontSize: 12,
        width: 22,
      },
      filter:{
        marginRight:11,
        
      },
      filterData:{
        width:50,
        minHeight:16,
        borderRadius:5,
        borderWidth:1,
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

      // filter Buttons Style here
      filterButtonsContainer:{
       
        marginTop:8,
        marginBottom:5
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
        color:'#575757',
        display:'flex',
        
        
      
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
        
      },

      // Bottom Sheet
      
      modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      },
      modalView: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        minHeight: 500, // Set this to your desired "peek" height
      },

      // End of Bottom Sheet Design

      
});

export default styles;