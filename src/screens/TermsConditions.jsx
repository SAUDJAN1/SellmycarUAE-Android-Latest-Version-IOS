import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styles from '../styles/registerLogin.js';
import LinearGradient from 'react-native-linear-gradient';
import {primaryColor} from '../utils/color.js';
const TermsConditions = () => {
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
                <Text
                  style={{color: primaryColor, fontFamily: 'Poppins-Medium'}}>
                  DxbSellMyCar
                </Text>{' '}
                - Terms and Conditions for Selling Your Car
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
                Listing and Information
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                By using <Text style={{color:primaryColor}}>DxbSellMyCar</Text>, you agree to provide accurate and
                truthful information about your vehicle during the listing
                process. Any misrepresentation may result in the suspension of
                your account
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
                Ownership and Legal Compliance
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                You must confirm that you are the legal owner of the vehicle and
                have the right to sell it. Additionally, you are responsible for
                ensuring that the sale of your car complies with all applicable
                laws and regulations.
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
                Financial Obligations
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                If there is any outstanding finance, loans, or other financial
                obligations associated with the vehicle, you must disclose this
                information accurately. DxbSellMyCar may assist in settling
                outstanding finance as part of the service.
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
                Payment and Transaction Process
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Upon accepting an offer, you agree to complete the transaction
                promptly. Payments will be processed through a secure system,
                and any outstanding financial obligations will be settled before
                the finalization of the sale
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
                Inspection and Verification
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                <Text style={{color:primaryColor}}>DxbSellMyCar</Text> reserves the right to inspect and verify the
                condition of the vehicle before finalizing the sale. Any
                discrepancies between the listed information and the actual
                condition may lead to adjustments in the offer or cancellation
                of the transaction.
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
                Cancellation and Withdrawal
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                Once an offer is accepted, both parties are committed to
                completing the transaction. Cancellation or withdrawal may
                result in penalties or account suspension.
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
                Fees and Charges
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                <Text style={{color:primaryColor}}>DxbSellMyCar</Text> may charge fees for its services. These fees will
                be clearly communicated, and you agree to pay them as part of
                the selling process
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
                Dispute Resolution
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                In the event of a dispute, DxbSellMyCar will work to mediate
                between the buyer and seller. However, ultimate resolution lies
                at the discretion of DxbSellMyCar.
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
                Privacy and Data Security
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                <Text style={{color:primaryColor}}>DxbSellMyCar</Text> values your privacy. Information provided during
                the selling process will be handled in accordance with our
                Privacy Policy, ensuring the security and confidentiality of
                your data.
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
                Modification of Terms
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                <Text style={{color:primaryColor}}>DxbSellMyCar</Text> reserves the right to modify these terms and
                conditions. Users will be notified of any changes, and continued
                use of the platform implies acceptance of the updated terms.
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
                Evaluation tool
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                }}>
                We do not offer our valuation services to car dealer or
                commercial cutomers. We keep a close eye on how our Valuation
                Tool is used. If it s used in a way it shouldnt be, like for
                commercial purposes without permission, you will be charged a
                fee for each unauthorized use. Make sure to use it the right way
                to avoid any extra charges.
              </Text>

              <Text
                style={{
                  fontSize: 10,
                  textAlign: 'justify',
                  color: 'black',
                  fontFamily: 'Poppins-Regular',
                  marginTop: 10,
                }}>
                By using <Text style={{color:primaryColor}}>DxbSellMyCar</Text> you acknowledge that you have read,
                understood, and agreed to these terms and conditions.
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

export default TermsConditions;
