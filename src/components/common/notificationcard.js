import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  notificationCard: {
    display: 'flex',
    width: '92%',
    marginLeft: '4%',
    elevation: 5,
    minHeight: 60,
    borderRadius: 5,
    backgroundColor:'white',
    marginTop:4,
    marginBottom:4
  },
  notificationInner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 2,
    marginTop:2,
    paddingLeft: 5,
    paddingRight: 5,
    
  },
  notificationData: {
    display: 'flex',
    paddingLeft: 5,
    paddingRight: 5,
    marginBottom:3
  },
  textBlack: {
    color: 'black',
  },
  textGray: {
    color: '#575757',
  },
});

export default styles;
