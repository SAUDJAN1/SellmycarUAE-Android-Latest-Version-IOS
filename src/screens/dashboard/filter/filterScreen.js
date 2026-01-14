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
    backContainer:{
        display:'flex',
        justifyContent:'space-evenly',
        flexDirection:'row',
        alignItems:'center',
        padding:3,
        gap:5
    },
    backWrapper:{
        marginLeft:11,
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
       
    },
    backArrow:{
        fontSize:10,
        color:primaryColor
    },
    liveCarText:{
        color:'black',
        fontSize:15,
        fontWeight:'700',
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
      // Slider Styling here
      sliderContainer:{
        display:'flex',
        gap:20,
        marginTop:10,
        marginBottom:10,
        
      },
      // Bottom Sheet
      filterContainer:{
        width:'94%',
        marginLeft:'3%',
        marginTop:10
      },
     

      // End of Bottom Sheet Design
      inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor:'#cecece',
        paddingHorizontal: 8,
        marginBottom: 8,
        height: 40,
        backgroundColor:'white'
        
      },
      input: {
        flex: 1,
        height: 40,
        marginLeft: 10,
        color: 'black',
        fontSize: 10,
        
      },
      icon: {
        marginRight: 10,
        color: '#575757',
        fontSize: 15,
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
        minWidth: '90%',
       
      },
      modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      },
      modalContent: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        width: '80%',
        maxHeight: '80%',
      },
      searchInput: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
      },
      option: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'lightgray',
      },
})

export default styles;