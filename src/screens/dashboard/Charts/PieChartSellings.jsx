import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  ToastAndroid,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {PieChart} from 'react-native-chart-kit';
import {getAllSellingsBrandWise} from '../../../api/CarEvaluation';
import {notificationColor, primaryColor} from '../../../utils/color';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  return Math.round(size * scale * 1);
};

const PieChartSellings = () => {
  // Filtered data based on Year, month and week
  const [filteredData, setFilteredData] = useState('YEAR');

  // API Data will store in data state
  const [data, setData] = useState([]);

  // Set Active best selling buttons color
  const [bgColor, setBgColor] = useState('year');

  // Add loading state
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getAllSellingsBrandWiseFun = async () => {
    
      try {
        setIsLoading(true);
        const JWTToken = await AsyncStorage.getItem('JWTToken');
        if (JWTToken) {
          const {data} = await getAllSellingsBrandWise({
            filteredData,
            JWTToken,
          });
          if (data) {
          
            setData(data);
            setIsLoading(false);
          } else {
            ToastAndroid.show('Failed to Fetch Data ', ToastAndroid.SHORT);
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching data
      }
    };

    getAllSellingsBrandWiseFun();
    const intervalId = setInterval(getAllSellingsBrandWiseFun, 60000); // Fetch data every 1 minute

    return () => clearInterval(intervalId); // Cleanup function to clear interval
  }, [filteredData]);

  const changeFiltered = value => {
    setFilteredData(value);
    setBgColor(value);
  };

  const dataValues = data.map(item => ({
    name: item.countBy,
    count: item.purchasedCount,
  }));

  // Ensure values are all numbers and not NaN
  const isValidData = dataValues.every(
    value => typeof value.count === 'number' && !isNaN(value.count),
  );

  const stringToColor = str => {
    if (!str) return '#000000'; // Return a default color if the string is undefined or empty

    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const c = (hash & 0x00ffffff).toString(16).toUpperCase();
    return `#${'00000'.substring(0, 6 - c.length)}${c}`;
  };

  // Map through dataValues to assign consistent colors based on labels
  const dataWithColors = dataValues.map((item, index) => ({
    ...item,
    color: stringToColor(item.name || ''), // Pass name value to stringToColor, and handle undefined or empty values
  }));

  // Calculate PieChart dimensions
  const chartWidth = normalizeChartSize(300); // Adjust the base size as needed
  const chartHeight = normalizeChartSize(180); // Adjust the base size as needed

  return (
    <View style={styles.container}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: 5,
          justifyContent: 'space-between',
          width: '95%',
          alignItems: 'center',
          paddingLeft: 20,
          paddingRight: 20,
          marginTop: 20,
       
        }}>
        <Text style={styles.title}>Best Sellings</Text>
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
      {isLoading ? ( // Check if data is being fetched
        <ActivityIndicator size="large" color={primaryColor} /> // Show loader indicator
      ) : isValidData && dataWithColors.length > 0 ? (
        <PieChart
          data={dataWithColors}
          width={chartWidth}
          height={chartHeight}
          chartConfig={{
            backgroundColor: '#A41D22',
            backgroundGradientFrom: '#eff3ff',
            backgroundGradientTo: '#efefef',
            decimalPlaces: 0,
            color: (opacity = 1) => primaryColor, // Set the text color
            labelColor: (opacity = 1) => `rgba(0, 29, 34, ${opacity})`,
            style: {
              borderRadius: normalizeFontSize(12),
            },
            legendLabel: (label, index, data) => {
              const count = data.datasets[0].data[index];
              return `${label} (${count})`; // Format label with count
            },
            legend: {
              enabled: true,
              fontFamily: 'Poppins-Medium',
              fontWeight: 'normal',
              fontSize: normalizeFontSize(12),
              color: '#000',
              formatter: (label, index, data) =>
                `${label}\n(${data.datasets[0].data[index]})`, // Format label with count
            },
            propsForLabels: {
              fontSize: normalizeFontSize(12),
              fontFamily: 'Poppins-Medium',
            },
            propsForDots: {
              r: '3',
              strokeWidth: '2',
              stroke: '#ffa726',
            },
          }}
          accessor="count"
          backgroundColor="transparent"
          paddingLeft="0"
          fromZero={true}
          absolute
        />
      ) : (
        <Text
          style={{
            color: 'black',
            fontSize: normalizeFontSize(12),
            marginTop: 50,
            fontFamily: 'Poppins-Medium',
          }}>
          No Data Available
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    marginLeft: '5%',
    minHeight: normalizeChartSize(250),
    // justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#f8f8f8',
    backgroundColor: '#fff',
    borderRadius: 10,
    // padding:10
    marginBottom: 30,
    marginTop: 25,
    elevation: 5,
  },
  title: {
    fontSize: normalizeFontSize(15),
    fontWeight: 'bold',
    color: '#575757',
    fontFamily: 'Poppins-Medium',
  },
  change: {
    fontSize: normalizeFontSize(10),
    backgroundColor: "white",         // background for NON-active
    color: 'black',                          // white text for NON-active
    padding: 0,
    borderRadius: 5,
    paddingTop: normalizeFontSize(5),
    paddingLeft: normalizeFontSize(12),
    paddingBottom: normalizeFontSize(3),
    paddingRight: normalizeFontSize(12),
    fontFamily: 'Poppins-Medium',
    borderColor: primaryColor,             // border for active
    borderWidth: 1,
    elevation: 5,
    width: '100%',
  },
  
  selectedButton: {
    backgroundColor: primaryColor,            // active button has white background
    borderColor: primaryColor,             // border for active
    borderWidth: 1,
    color: 'white',                        // black text for active
  },
});

export default PieChartSellings;
