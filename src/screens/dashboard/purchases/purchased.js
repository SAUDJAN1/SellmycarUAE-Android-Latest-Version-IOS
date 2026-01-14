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
    
  },
  backContainer: {
    // backgroundColor:'orange',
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
    
  },
  backArrow: {
    fontSize: 13,
    color: primaryColor,
    
  },
  liveCarText: {
    color: 'black',
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    
  },

  filter: {
    marginRight: 11,
    
  },
  filterData: {
    minWidth: 50,
    minHeight: 16,
    borderRadius: 5,
    // borderWidth:1,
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
    gap: 20,
    marginTop: 10,
    marginBottom: 10,
  
  },

  // sort
  modalOverlay1: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: normalizeFontSize(16),
    minWidth: normalizeChartSize(200),
    
    
  },
  option: {
    paddingVertical: normalizeFontSize(8),
  
  },
  icon1: {
    fontSize: normalizeFontSize(15),
    width: normalizeChartSize(25),
    height: normalizeChartSize(25),
    borderRadius: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight:5,
    
  },
});

export default styles;
