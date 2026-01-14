import { useEffect, useState } from 'react';
import { Text, StyleSheet, Button,Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { primaryColor } from './color';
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
function Timer({ evaluationTime, timeLeft }) {
    const [seconds, setSeconds] = useState(evaluationTime - timeLeft);
    const [isCompleted, setIsCompleted] = useState(false);
    const navigation = useNavigation();

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prevSeconds => {
                if (prevSeconds > 0) {
                    return prevSeconds - 1;
                } else {
                    clearInterval(interval);
                    setIsCompleted(true); // Set isCompleted to true when the timer reaches zero
                    return 0;
                }
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

   

    // Convert seconds to hours, minutes, and seconds
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    const formattedTime = `${hours}:${minutes}:${remainingSeconds}`;

    return (
        <>
            <Text style={[{color:primaryColor}, styles.timeShow]}>
                {isCompleted ? "Please Wait for Client Approval" : formattedTime}
                

            </Text>
            
        </>
    );
}

const styles = StyleSheet.create({
    timeShow: {
        fontSize: normalizeFontSize(7),
        fontWeight: '700',
        letterSpacing: 1,
        textAlign: 'center'
    },
    textBlack: {
        color: 'black',
    },
});

export default Timer;
