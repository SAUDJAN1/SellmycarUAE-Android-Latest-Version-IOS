import {View, Text, TextInput, Image,Dimensions} from 'react-native';
import React from 'react';
import styles from './customInput.js';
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
// import LoginIcon from 'react-native-vector-icons/FontAwesome.js';
const CustomInput = ({
  placeholder,
  onChangeText,
  isValid,
  keyboardType,
  value,
  icon,
  phoneCode,
  faqborder,
  secureTextEntry,
  editable
}) => {
  return (
    <View style={[faqborder?styles.inputContainer1:styles.inputContainer,{  borderColor: isValid ? 'red' : 'lightgray',},editable==false?styles.disabledInput:null]}>
      <View style={styles.icon}>
      {phoneCode
        ? <Text style={{fontSize:normalizeFontSize(9),color:'#575757'}}>+{phoneCode}</Text>
        // : icon && <Image style={{width: 13, height: 13,tintColor:'#575757'}} source={icon} resizeMode='contain'/>}
        : <Text>{icon}</Text>}
        
      </View>

      <TextInput
        style={[styles.input,{fontFamily:'Poppins-Medium'}]}
        placeholder={placeholder}
        placeholderTextColor="#575757"
        value={value}
        onChangeText={txt=>{onChangeText(txt);}}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        editable={editable == false ? editable : true}
        // keyboardType="visible-password"
      />
    </View>
  );
};

export default CustomInput;
