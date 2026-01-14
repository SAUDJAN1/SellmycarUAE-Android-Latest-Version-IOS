import {
  View,
  Text,
  Dimensions
} from 'react-native';

import styles from '../home.js';
import React from 'react';
// Utility function to calculate font size based on device width
const { width: deviceWidth,height: deviceHeight } = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = (size) => {
  if (deviceWidth >= 768) { // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};
const Card = ({count,icon,carTitle,desc}) => {
  return (
    <View style={styles.dashboard_box}>
      <View style={styles.inner_dashboard_box}>
        <View style={styles.inner_dashboard_box_content_left}>
          <Text style={[styles.textBlack, styles.countSize,{fontFamily:'Poppins-Medium',fontSize:normalizeFontSize(30)}]}>{count}</Text>
        </View>
        <View style={styles.inner_dashboard_box_content_right}>
          {icon}
          <Text style={[styles.textBrown,{fontFamily:'Poppins-Medium',fontWeight:'bold',fontSize:normalizeFontSize(12)}]}>{carTitle}</Text>
          <Text style={[styles.tagLine, styles.textBlack,{fontFamily:'Poppins-Medium',fontSize:normalizeFontSize(8)}]}>
            {desc}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Card;
