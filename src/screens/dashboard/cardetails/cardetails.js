import {StyleSheet,Dimensions} from 'react-native';
import {primaryColor} from '../../../utils/color';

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
    fontSize: 14,
    color: primaryColor,
  },
  liveCarText: {
    color: 'black',
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    fontFamily: '', // Make sure to add a specific fontFamily if needed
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
  cardContainer: {
    display: 'flex',
    gap: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  carDetailsArea: {
    marginRight: 50,
  },
  bottomView: {
    backgroundColor: '#f9f9f9',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderTopColor:'#e7e7e7',
    borderTopWidth:1
  },
  bottomLeft: {
    width: '65%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bottomRight: {
    width: '30%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  input: {
    borderColor: '#9A9797',
    borderWidth: 1,
    width: '100%', // Adjusted to use full width of the bottomLeft container
    height: normalizeChartSize(30),
    borderRadius: 7,
    backgroundColor: '#EBEBEB',
    marginTop: 5,
    fontSize: normalizeFontSize(8),
    fontWeight: '400',
    paddingHorizontal: 10,
    paddingVertical:5,
    color: 'black',
  },
  inputText: {
    fontSize: normalizeFontSize(10),
    fontWeight: '400',
    marginLeft: 2,
    color: '#575757',
  },
  appBtn: {
    backgroundColor: primaryColor,
    width: '100%', // Adjusted to fill the container
    padding: 8,
    borderRadius: 7,
    marginTop: 5,
    alignItems: 'center', // Center text horizontally
  },
  appBtnOutline: {
    borderWidth: 1,
    borderColor: primaryColor,
    width: '100%', // Adjusted to fill the container
    padding: normalizeChartSize(5),
    borderRadius: 7,
    marginTop: 4,
    alignItems: 'center', // Center text horizontally
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: normalizeFontSize(12),
    fontWeight: '700',
  },
  appBtnTextOutline: {
    color: primaryColor,
    fontWeight: '700',
  },
  amount: {
    color: '#575757',
    fontWeight: '300',
  },

  // Modal
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  openButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 5,
  },
  openButtonText: {
    color: 'white',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color:'#000'
  },
  closeText: {
    fontSize: 18,
    color: '#888',
  },
  modalBodyText: {
    fontSize: 13,
    // textAlign: 'center',
    marginBottom: 15,
    color:'#000'
  },
  priceText: {
    color: 'red',
    fontWeight: 'bold',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop:10
  },
  buttonYes: {
    backgroundColor: primaryColor,
    padding: 10,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center',
    
  },
  buttonNo: {
    backgroundColor: '#888',
    padding: 10,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  // end of modal
});

export default styles;
