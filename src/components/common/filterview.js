import {StyleSheet} from 'react-native';
import { primaryColor } from '../../utils/color';

const styles = StyleSheet.create({
  notificationCard: {
    display: 'flex',
    width: '100%',
    // marginLeft: '2%',
    // elevation: 2,
    height: 'auto',
    borderRadius: 5,
    backgroundColor:'white',
    marginBottom:5
    
  },
  notificationInner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
  
  
  },
  helpLeft:{
    width:'80%',
    padding:5
  },
  helpRight:{
    width:'20%',
    padding:5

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
  icon:{
    color:primaryColor
    
    
  },
  
  container: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'white',
    padding: 5,
    justifyContent:'center',
    
  },
  item: {
    margin: 2,
    padding: 3,
    backgroundColor: '#f3f3f3',
    textAlign:'center',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    width:120
    
  },
  text: {
    fontSize: 8,
    color: 'black',
  },

});

export default styles;
