import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  notificationCard: {
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    elevation: 5,
    height: 'auto',
    borderRadius: 5,
    backgroundColor:'white',
    
  },
  notificationInner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,

  
  },
  helpLeft:{
    width:'90%',
    padding:5
  },
  helpRight:{
    width:'10%',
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
});

export default styles;
