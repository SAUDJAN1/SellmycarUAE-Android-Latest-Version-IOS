import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styles from '../styles/registerLogin.js';
import LinearGradient from 'react-native-linear-gradient';
import {primaryColor} from '../utils/color.js';
import Dot from 'react-native-vector-icons/Entypo.js'
const PrivacyPolicy = () => {
  const navigation = useNavigation();

  return (
    <>
      <LinearGradient colors={['#fff', '#EDF4FF']} style={{flex: 1}}>
        <ScrollView>
          <View style={styles.registerContainer}>
            <View style={{width: '94%', marginLeft: '3%'}}>
              <Text
                style={[
                  styles2.bolderStyle,
                  {fontSize: 12, color: 'black', fontFamily: 'Poppins-Medium'},
                ]}>
                <Text>At </Text>
                <Text
                  style={{color: primaryColor, fontFamily: 'Poppins-Medium'}}>
                  DxbSellMyCar
                </Text>{' '}
                we are committed to safeguarding your privacy. This Privacy
                Policy outlines how we collect, use, and protect your personal
                information. Information Collection
              </Text>
              <Text
                style={[
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 10,
                  },
                ]}>
                We may collect personal information, including but not limited
                to, your name, contact details, and vehicle information when you
                use our services or interact with our website.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Use of Information
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Your information is used to provide and improve our services,
                process transactions, and communicate with you. We may also use
                it for analytics and to personalize your experience.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Information Sharing
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We do not sell, trade, or rent your personal information to
                third parties. However, we may share information with trusted
                partners and service providers to enhance our services.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Security Measures
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We implement industry-standard security measures to protect your
                information. However, no method of transmission over the
                internet or electronic storage is entirely secure; hence, we
                cannot guarantee absolute security.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Cookies{' '}
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Our website may use cookies to enhance your browsing experience.
                You can choose to disable cookies through your browser settings
                if you prefer.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Third-Party Links
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Our website may contain links to third-party websites. We are
                not responsible for their privacy practices and encourage you to
                review their policies.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Consent
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                By using{' '}
                <Text
                  style={{color: primaryColor, fontFamily: 'Poppins-Medium'}}>
                  DxbSellMyCar
                </Text>{' '}
                services, you consent to our Privacy Policy.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Updates{' '}
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We may update this Privacy Policy periodically. Any changes will
                be effective upon posting on our website. For questions or
                concerns regarding our Privacy Policy, please contact us at
                [ <Text
    style={{
      color: primaryColor,
      fontFamily: 'Poppins-Medium',
      textDecorationLine: 'underline',
    }}
    onPress={() => Linking.openURL('mailto:support@dxbsellmycar.com')}
  >
    support@dxbsellmycar.com
  </Text>]. Last Updated: [Date]
              </Text>

              <Text
                style={{
                  fontSize: 16,
                  textAlign: 'center',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                  marginTop: 10,
                }}>
                Cookies Policy
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                At{' '}
                <Text
                  style={{color: primaryColor, fontFamily: 'Poppins-Medium'}}>
                  DxbSellMyCar
                </Text>
                , we utilize cookies to enhance your experience on our website.
                This Cookies Policy explains how we use cookies and similar
                tracking technologies.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                What are Cookies
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Cookies are small text files stored on your device when you
                visit our website. They help us recognize your preferences and
                improve your user experience.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Types of Cookies
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                <Text><Dot name="dot-single" size={15}/> Essential Cookies: Necessary for the basic functionality of our
                website. {'\n'}</Text>

                <Text><Dot name="dot-single" size={15}/> Analytical/Performance Cookies: Allow us to analyze site usage and make improvements. {'\n'}</Text> 

                <Text><Dot name="dot-single" size={15}/> Functional Cookies: Enhance your experience by remembering your preferences. {'\n'}</Text>
                
                <Text><Dot name="dot-single" size={15}/> Targeting/Advertising Cookies: Used to deliver content tailored to your interests.{'\n'}</Text>
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                How We Use Cookies
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We use cookies for various purposes, including but not limited
                to: {'\n'}
                <Dot name="dot-single" size={15}/> Remembering your preferences. {'\n'}
                <Dot name="dot-single" size={15}/> Analyzing site traffic and
                user behavior. {'\n'}
                <Dot name="dot-single" size={15}/> Providing personalized content. {'\n'}
                <Dot name="dot-single" size={15}/> Facilitating third-party services integrated into our website. {'\n'}
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Cookie Consent:
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                By using{' '}
                <Text
                  style={{color: primaryColor, fontFamily: 'Poppins-Medium'}}>
                  DxbSellMyCar
                </Text>{' '}
                website, you consent to the use of cookies as described in this
                policy. You can manage your cookie preferences through your
                browser settings.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Third-Party Cookies
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We may allow third-party services to place cookies on our
                website for advertising and analytics purposes. These cookies
                are subject to the respective third parties' privacy policies.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Disabling Cookies
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                You can disable cookies through your browser settings. However,
                please note that certain features of our website may not
                function properly if cookies are disabled.
              </Text>

              <Text
                style={[
                  styles2.bolderStyle,
                  {
                    marginTop: 8,
                    color: 'black',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 12,
                  },
                ]}>
                Updates
              </Text> 
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We may update this Cookies Policy periodically. Any changes will
                be effective upon posting on our website. For questions or
                concerns regarding our Cookies Policy, please contact us at
                [ <Text
    style={{
      color: primaryColor,
      fontFamily: 'Poppins-Medium',
      textDecorationLine: 'underline',
    }}
    onPress={() => Linking.openURL('mailto:support@dxbsellmycar.com')}
  >
    support@dxbsellmycar.com
  </Text>]. Last Updated: [Date]
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={{fontSize: 12, color: 'black'}}>
            Copyright 2024
          </Text>
          
          <Text style={{fontSize: 12, color: 'black'}}>
            {' '}
            All rights reserved.
          </Text>
        </View>
      </LinearGradient>
    </>
  );
};

const styles2 = StyleSheet.create({
  centerStyle: {
    textAlign: 'center',
  },
  bolderStyle: {
    fontWeight: '600',
  },
});

export default PrivacyPolicy;
