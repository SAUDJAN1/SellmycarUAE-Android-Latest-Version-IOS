import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  TextInput,
  Button,
  ScrollView,
  Dimensions
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './filterview';
import Icon from 'react-native-vector-icons/AntDesign.js';
import * as Animatable from 'react-native-animatable';
import {getCarMake} from '../../api/CarDetails.jsx';

const FilterView = ({title, time, description, active}) => {
  const screenWidth = Dimensions.get('window').width;
  const numItemsPerRow = 12;
  const itemWidth = (screenWidth - 20) / numItemsPerRow; // Subtracting 20 for margins


  const [showDetails, setShowDetails] = useState(active);
  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const [makeCar, setMakeCars] = useState();
  const getCarMakeFun = async () => {
    const {statusCode, data} = await getCarMake();
    setMakeCars(data);
  };
  useEffect(() => {
    getCarMakeFun();
  }, []);
  return (
    <View style={styles.notificationCard}>
      <View style={styles.notificationInner}>
        <View style={styles.helpLeft}>
          <TouchableOpacity onPress={toggleDetails}>
            <Text style={[styles.textBlack, {fontSize: 10, fontWeight: '700'}]}>
              {title}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.helpRight}>
          <TouchableOpacity onPress={toggleDetails}>
            <Text style={[styles.textGray, {fontSize: 8, textAlign: 'right'}]}>
              <Icon
                style={styles.icon}
                name={showDetails ? 'upsquare' : 'downsquare'}
                size={18}
              />
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDetails && (
        <Animatable.View
          animation={showDetails ? 'fadeIn' : 'fadeOut'}
          duration={300}
          style={{height: 200,marginBottom:10}}>
          <ScrollView>
            <View style={styles.container}>
              {makeCar.map((car, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.item, {width: itemWidth}]}>
                  <Text style={styles.text}>{car.makeName}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </Animatable.View>
      )}
    </View>
  );
};

export default FilterView;
