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
    padding: 2,
    gap: 2,
  },
  backWrapper: {
    marginLeft: 11,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'white'
  },
  backArrow: {
    fontSize: 15,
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
  cardContainer: {
    display: 'flex',
    gap: 15,
    marginTop: 10,
    marginBottom: 10,
  },
  carDetailsArea: {
    marginRight:50
  },
  notificationTop:{
    display:'flex',
    width:'90%',
    marginLeft:'5%',
    marginTop:10,
    justifyContent:'space-between',
    gap:5
  },
  faqForm:{
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    height: 'auto',
    borderRadius: 5,
    backgroundColor:'white',
  },
  faqFormTitle:{
    color:primaryColor,
    fontSize:12,
    fontWeight:'700',
    padding:8,
  },
  faqFormTagLine:{
    color:'#575757',
    fontSize:10,
    fontWeight:'400',
    paddingLeft:8,
    
  }

});

export default styles;
