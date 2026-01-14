import {StyleSheet} from 'react-native';
import {primaryColor} from '../../../utils/color';
import {Dimensions} from 'react-native';
// Utility function to calculate font size based on device width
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
    backgroundColor: 'white',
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
    backgroundColor: 'white',
  },
  backArrow: {
    fontSize: 13,
    color: primaryColor,
  },
  liveCarText: {
    color: 'black',
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    fontFamily: '',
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
    marginRight: 50,
  },
  notificationTop: {
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    marginTop: 10,
    justifyContent: 'space-between',
    gap: 5,
  },
  faqForm: {
    display: 'flex',
    width: '90%',
    marginLeft: '5%',
    height: 'auto',
    borderRadius: 5,
    backgroundColor: 'white',
  },
  faqFormTitle: {
    color: primaryColor,
    fontSize: 12,
    fontWeight: '700',
    padding: 8,
  },
  faqFormTagLine: {
    color: '#575757',
    fontSize: 10,
    fontWeight: '400',
    paddingLeft: 8,
    
  },

  // MODAL

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  triggerText: {
    color: '#fff',
    backgroundColor:primaryColor,
    padding:8,
    borderRadius:5,
    fontSize:normalizeFontSize(11)
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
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
  },
  openButton: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  faqFormTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  faqFormTagLine: {
    fontSize: 14,
    marginVertical: 10,
    color:'#000'
   
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: primaryColor,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // END OF MODAL
});

export default styles;
