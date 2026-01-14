import {StyleSheet} from 'react-native';
import {primaryColor} from '../../../utils/color';

const styles = StyleSheet.create({
  searchArea: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 8,
    paddingBottom: 8,
    borderBottomColor: '#BABABA',
    borderBottomWidth: 0.5,
    minHeight: 50,
    backgroundColor: '#fff',
  },
  backContainer: {
    backgroundColor:'white',
    display: 'flex',
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
    gap: 0,
  },
  backWrapper: {
    marginLeft: 11,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'white'
  },
  backArrow: {
    fontSize: 13,
    color: primaryColor,
  },
  liveCarText: {
    color: 'black',
    fontSize: 15,
    fontWeight: '700',
    fontFamily:''
  },

  filter: {
    marginRight: 11,
  },
  filterData: {
    minWidth: 50,
    minHeight: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: primaryColor,
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 3,
    paddingBottom: 3,
    gap: 5,
    padding: 2,
  },
  filterText: {
    fontSize: 8,
    color: primaryColor,
  },
  // Slider Styling here
  
  carDetailsArea: {
    marginRight:50
  },
  notificationTop:{
    display:'flex',
    width:'92%',
    marginLeft:'4%',
    marginTop:10,
    justifyContent:'space-between',
    gap:5,
    flexDirection:'row',
    marginBottom:10
  }
});

export default styles;
