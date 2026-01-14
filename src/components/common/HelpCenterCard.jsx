import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import React, {useState} from 'react';
import styles from './helpcentercard.js';
import Icon from 'react-native-vector-icons/AntDesign.js';
import * as Animatable from 'react-native-animatable';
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
const HelpCenterCard = ({title, time, description, active}) => {
  const [showDetails, setShowDetails] = useState(active);
  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <View style={styles.notificationCard}>
      <View style={styles.notificationInner}>
        <View style={styles.helpLeft}>
          <TouchableOpacity onPress={toggleDetails}>
            <Text style={[styles.textBlack, {fontSize: normalizeFontSize(11), fontWeight: '500'}]}>
              {title}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.helpRight}>
          <TouchableOpacity onPress={toggleDetails}>
            <Text style={[styles.textGray, {fontSize: 8, textAlign: 'right'}]}>
              <Icon
                name={showDetails ? 'minuscircleo' : 'pluscircleo'}
                size={normalizeFontSize(20)}
              />
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDetails && (
        <Animatable.View
          animation={showDetails ? 'fadeIn' : 'fadeOut'}
          duration={300}>
          <Text
            style={[
              styles.textBlack,
              {
                fontSize: normalizeFontSize(10),
                padding: 0,
                paddingLeft: 10,
                paddingRight: 10,
                marginBottom: 10,
              },
            ]}>
            {description}
          </Text>
        </Animatable.View>
      )}
    </View>
  );
};

export default HelpCenterCard;
