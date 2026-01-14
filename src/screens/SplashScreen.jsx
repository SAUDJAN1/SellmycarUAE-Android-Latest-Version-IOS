


import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View, Dimensions } from 'react-native';
import { BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width: screenWidth } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  const logoAnimation = useRef(new Animated.Value(0)).current; // Initial value for opacity: 0

  useEffect(() => {
 

    Animated.timing(logoAnimation, {
      toValue: 1, // Fully opaque
      duration: 2000, // 2000ms
      useNativeDriver: true, // Add this line
    }).start(() => {
      const retrieveUserData = async () => {
        const userID = await AsyncStorage.getItem('buyerID');
        const token = await AsyncStorage.getItem('JWTToken');
        if (userID && token) {
         
          navigation.reset({ // Reset the navigation stack
            index: 0,
            routes: [{ name: 'dashboard' }],
          });
        } else {
          
          navigation.reset({ // Reset the navigation stack
            index: 0,
            routes: [{ name: 'signin' }],
          });
        }
      };
      
      retrieveUserData();
    });

    // return () => backHandler.remove(); 
  }, [navigation, logoAnimation]);

  const handleBackPress = () => {
    // Prevent the app from exiting when the back button is pressed
    return true;
  };

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/images/splash1.png')} 
        style={[styles.logo, { opacity: logoAnimation }]} 
        resizeMode="contain" // This ensures the full image is shown without cropping
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  logo: {
    width: screenWidth * 0.7,  // 70% of screen width for better visibility
    height: 300,               // Increased height to show full logo
  },
});

export default SplashScreen;