import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  BackHandler,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar
} from 'react-native';
import React, {useEffect, useState} from 'react';
import DashboardHeader from '../appheader/DashboardHeader.jsx';
import { useFocusEffect } from '@react-navigation/native';
// Icons
import LiveCarIcon from '../../../assets/svg/LiveCarIcon.jsx';
import BidCarIcon from '../../../assets/svg/BidCarIcon.jsx';
import PurchasesIcon from '../../../assets/svg/PurchasesIcon.jsx';
import LostBidIcon from '../../../assets/svg/LostBidIcon.jsx';
import LogoutArrow from '../../../assets/svg/LogoutArrow.jsx';

import SupportIcon from '../../../assets/svg/SupportIcon.jsx';
import FeedBackIcon from '../../../assets/svg/FeedBackIcon.jsx';
import LanguageIcon from '../../../assets/svg/LanguageIcon.jsx';
import messaging from '@react-native-firebase/messaging';
import styles from './home.js';
import Card from './homeCommon/Card.jsx';
import Support from './homeCommon/Support.jsx';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {InActivate_UserLog, updateUserLog,verifyToken} from '../../../api/UserProfile.jsx';
import {getAllCounts} from '../../../api/CarEvaluation.jsx';
import PieChartSellings from '../Charts/PieChartSellings.jsx';
import { primaryColor } from '../../../utils/color.js';


const { width: deviceWidth } = Dimensions.get('window');
const cardHeight = deviceWidth * 0.4; // Adjust this ratio to suit your design


const Home = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const requestUserPermission = async () => {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

     
    };

    requestUserPermission();
  }, []);


  const [liveCarCounts, setLiveCarCounts] = useState(0);
  const [bidCounts, setBidCounts] = useState(0);
  const [purchasedCounts, setPurchasedCounts] = useState(0);
  const [lostbidCounts, setLostBidCounts] = useState(0);


  const [filteredData, setFilteredData] = useState('year');
  const [bgColor, setBgColor] = useState('year');
  const changeFiltered = value => {
    setFilteredData(value);
    setBgColor(value);
  };


  


// =========== Verify Token ======================



const verifyTokenFun = async () => {


  try {
    
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    // const updatedToken = JWTToken + '234'
    if (!JWTToken) {
     
      return;
    }

    verifyToken(JWTToken)
      .then(({ result }) => {
  

        // Handle specific status codes
        if (result.status === 401) {
          return logout(); // Ensure logout is handled as needed
        } else if (result.status === -1) {
        
          return logout();
        } else {
        
        }
      })
      .catch(error => {
        console.log("Error during token verification:", error);
        logout();
      });

  } catch (error) {
    console.log("Error retrieving JWT token:", error);
    await logout();
  }
};
// ============  End of Verify Token ================



  // ====================== Retreive Desktop Counts ==================================
  useFocusEffect(
    React.useCallback(() => {
      const retrieveUserData = async () => {
        const buyerID = await AsyncStorage.getItem('buyerID');
        const buyer_email = await AsyncStorage.getItem('buyer_email');
        const buyer_password = await AsyncStorage.getItem('buyer_password');
        const userID = await AsyncStorage.getItem('userID');
        const usermac = await AsyncStorage.getItem('usermac');
        const JWTToken = await AsyncStorage.getItem('JWTToken');
        if (buyerID && userID && usermac && JWTToken) {
          const { data } = await getAllCounts({ buyerID, filteredData, JWTToken });
       
          setLiveCarCounts(data.newCount);
          setBidCounts(data.bidsCount);
          setPurchasedCounts(data.purchasedCount);
          setLostBidCounts(data.rejectedCount);
         
        }
      };
  
      // Call immediately and set up interval
      retrieveUserData(); // Call it immediately
      // verifyTokenFun();
      const intervalId = setInterval(retrieveUserData, 60000);
  
      // Clean up interval on unfocus
      return () => clearInterval(intervalId);
    }, [filteredData])
  );
  
   // ======================End of Retreive Desktop Counts ==================================


 // ====================== Logout Dealer ==================================
  const logout = async () => {
    try {
      const buyerID = await AsyncStorage.getItem('buyerID');
      const usermac = await AsyncStorage.getItem('usermac');
     
      const {log_data_update} = await updateUserLog({
        buyerID,
        usermac,
      });
      const {data} = await InActivate_UserLog({buyerID,usermac});
       
      
        AsyncStorage.removeItem('buyerID');
        AsyncStorage.removeItem('userID');
        AsyncStorage.removeItem('usermac');
        AsyncStorage.removeItem('JWTToken');

        
    
      navigation.navigate('signin');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };
  // ========================= End of Buyer Logout Function ==============================




  return (
    <ScrollView style={{backgroundColor: '#f8f8f8'}}>
      <StatusBar backgroundColor={primaryColor} barStyle="light-content" />
      <SafeAreaView>
        {/* App Header here */}
        <DashboardHeader />
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 30,
            justifyContent: 'space-around',
            width: '90%',
            alignItems: 'center',
            backgroundColor: '#fff',
            marginLeft: '5%',
            marginTop: 10,
            padding: 10,
            position: 'relative',
            top: 5,
            zIndex: 999,
            borderRadius: 10,
            // iOS Shadow Props
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.3,
            shadowRadius: 4,
            
            // Android Shadow Props
            elevation: 3,
          }}>
          <Text style={styles.title}>Filtered By</Text>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => changeFiltered('year')}>
            <Text
              style={[
                styles.change,
                bgColor === 'year' && styles.selectedButton,
              ]}>
              Year
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => changeFiltered('month')}>
            <Text
              style={[
                styles.change,
                bgColor === 'month' && styles.selectedButton,
              ]}>
              Month
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => changeFiltered('week')}>
            <Text
              style={[
                styles.change,
                bgColor === 'week' && styles.selectedButton,
              ]}>
              Week
            </Text>
          </TouchableOpacity>
        </View>

        {/* Cards on Dashboard */}
        <View style={styles.container}>
          {/* <View style={styles.cardDiv}> */}
           
            <View style={styles.cardDiv}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Live Cars')}>
              <Card
                count={liveCarCounts}
                icon={<LiveCarIcon />}
                carTitle="Live Cars"
                desc="New cars for Bid"
              />
            </TouchableOpacity>
            </View>
          

            <View style={styles.cardDiv}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Bids')}>
              <Card
                count={bidCounts}
                icon={<BidCarIcon />}
                carTitle="Bids"
                desc="Current Bids & Offer"
              />
            </TouchableOpacity>
            </View>
         
            <View style={styles.cardDiv}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Purchased')}>
              <Card
                count={purchasedCounts}
                icon={<PurchasesIcon />}
                carTitle="Purchases"
                desc="See what you bought, easy."
              />
            </TouchableOpacity>
            </View>

            <View style={styles.cardDiv}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('lostbids')}>
              <Card
                count={lostbidCounts}
                icon={<LostBidIcon />}
                carTitle="Lost Bids"
                desc="See bids that didn't make it."
              />
            </TouchableOpacity>
            </View>

          {/* </View> */}
        </View>
       


  
          <PieChartSellings/>
   

      
      </SafeAreaView>
    </ScrollView>
  );
};

export default Home;
