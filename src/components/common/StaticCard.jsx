import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import styles from './staticcard.js';
import {useNavigation} from '@react-navigation/native';
// Icons
import Flag from '../../assets/svg/Flag.jsx';
import {primaryColor} from '../../utils/color.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {IMAGES_URL} from '../../constant/Constant.js';
import {DateConvert} from '../../utils/DateConvert.js';
import {getInvoiceDetails} from '../../api/CarEvaluation.jsx';
import {ScrollView} from 'react-native-gesture-handler';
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
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};
const StaticCard = ({
  flagCode,
  vin,
  makeName,
  modelName,
  trimName,
  year,
  demand,
  highestOffer,
  routeName,
  carDetailID,
  CarImages,
  timeleft,
  evaluationTime,
  evaluateID,
  buyerID,
  mileage,
  listCarImages,
  date,
  statusTitle,
  notes,
  carTitle,
  carColor,
  metallic,
  fuelType,
  bodyType,
  transmissionType,
  regionalSpecs,
  previousOwners,
  serviceHistory,
  accidentalHistory,
  vehicalDescription,
  carLookStatus,
  buyerValue,
  statusID,
  commission,
}) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state
  const [invoiceData, setInvoiceData] = useState([]);
  const [outstanding, setOutStanding] = useState(0);

  const invoiceFun = async evaluateID => {
    setModalVisible(!modalVisible);
    setLoading(true);
    const JWTToken = await AsyncStorage.getItem('JWTToken');

    const {statusCode, data} = await getInvoiceDetails({evaluateID, JWTToken});
    setInvoiceData(data);

    let paidInvoice = 0.0;
    data[0].listInvoicePayments.map(record => {
      paidInvoice = paidInvoice + record.paymentPaid;
    });
    var OutstandingBalance = data[0].buyerValue + data[0].vat - paidInvoice;
    setOutStanding(OutstandingBalance);
    setLoading(false);
  };

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('cardetails', {
          extraParam: routeName,
          evaluateID: evaluateID,
          buyerID,
          CarImages: listCarImages,
          year: year,
          carMillage: mileage,
          carColor: carColor,
          fuelType: fuelType,
          bodyType,
          transmissionType: transmissionType,
          serviceHistory: serviceHistory,
          accidentalHistory: accidentalHistory,
          vehicalDescription: vehicalDescription,
          makeName,
          modelName,
          trimName,
          regionalSpecs: regionalSpecs,
          previousOwners,
          flagCode,
          vin,
          metallic,
          customerDemand: demand,
          highestOffer,
          buyerValue,
          statusID,
          notes,
          carLookStatus,
        })
      }>
      <ScrollView>
        <View style={styles.staticCard}>
          <View style={styles.cardLeft}>
            <View style={styles.imgContainer}>
              <Image
                style={styles.img}
                source={{uri: `${IMAGES_URL}/${listCarImages[0]?.carImage}`}}
              />
            </View>

            <View style={styles.flagArea}>
              <Flag />

              <Text
                style={[
                  styles.textBlack,
                  {fontSize: normalizeFontSize(9), width: '80%'},
                ]}>
                {flagCode}
              </Text>
            </View>

            <View style={styles.carNo}>
              <Text
                style={[
                  styles.textBlack,
                  {
                    fontSize: normalizeFontSize(8),
                    textAlign: 'left',
                    width: '100%',
                  },
                ]}>
                VIN:{vin}
              </Text>
            </View>
          </View>

          <View style={styles.cardRight}>
            <View>
              <Text
                style={[
                  styles.textBlack,
                  {
                    fontSize: normalizeFontSize(12),
                    padding: 2,
                    fontWeight: '600',
                    letterSpacing: 0.6,
                  },
                ]}>
                {carTitle}
              </Text>
            </View>

            <View style={[styles.invoiceArea, {padding: 2}]}>
              <View style={styles.yearContainer}>
                <Text
                  style={[styles.textGray, {fontSize: normalizeFontSize(8)}]}>
                  Year:{' '}
                </Text>
                <Text
                  style={[
                    styles.textBlack,
                    {fontWeight: '500', fontSize: normalizeFontSize(8)},
                  ]}>
                  {year}
                </Text>
              </View>
              <View style={styles.yearContainer}>
                {statusID == 10 ? (
                  <Text
                    style={[
                      styles.textBlack,
                      {
                        fontSize: normalizeFontSize(10),
                        // backgroundColor: '#29CD00',
                        paddingLeft: 5,
                        paddingRight: 5,
                      },
                    ]}>
                    Your Offer
                  </Text>
                ) : null}

                {statusID == 7 ? (
                  <Text
                    style={[
                      styles.textBlack,
                      {
                        fontSize: normalizeFontSize(10),
                        backgroundColor: '#C24A4E',
                        paddingLeft: 5,
                        paddingRight: 5,
                        color: '#fff',
                        padding: 2,
                      },
                    ]}>
                    Payment Due
                  </Text>
                ) : null}

                {statusID == 8 ? (
                  <Text
                    style={[
                      styles.textBlack,
                      {
                        fontSize: normalizeFontSize(10),
                        backgroundColor: '#8CB48C',
                        paddingLeft: 5,
                        paddingRight: 5,
                        color: '#fff',
                        borderRadius: 2,
                        padding: 2,
                      },
                    ]}>
                    Invoice Paid
                  </Text>
                ) : null}

                {statusID == 9 ? (
                  <Text
                    style={[
                      styles.textBlack,
                      {
                        fontSize: normalizeFontSize(10),
                        backgroundColor: 'green',
                        paddingLeft: 8,
                        paddingRight: 8,
                        color: '#fff',
                        padding: 2,
                      },
                    ]}>
                    Delivered
                  </Text>
                ) : null}
              </View>
            </View>

            <View style={[styles.invoiceArea, {padding: 2}]}>
              <View style={styles.yearContainer}>
                <Text
                  style={[styles.textGray, {fontSize: normalizeFontSize(8)}]}>
                  Mileage:{' '}
                </Text>
                <Text
                  style={[
                    styles.textBlack,
                    {fontWeight: '500', fontSize: normalizeFontSize(8)},
                  ]}>
                  {mileage}
                </Text>
              </View>
              <View style={styles.yearContainer}>
                <Text
                  style={[
                    styles.textBlack,
                    {fontSize: normalizeFontSize(10), fontWeight: '700'},
                  ]}>
                  {buyerValue.toFixed(2)} AED
                </Text>
              </View>
            </View>

            <View style={styles.horizontalLine}></View>

            <View style={[styles.dateArea, {padding: 2}]}>
              {statusID == 10 ? (
                <Text
                  style={[
                    styles.textBlack,
                    {fontSize: normalizeFontSize(8), color: 'black'},
                  ]}>
                  Demand{' '}
                  <Text
                    style={{
                      color: primaryColor,
                      fontWeight: '700',
                      fontSize: 9,
                    }}>
                    {(demand + commission).toFixed(2)} AED{' '}
                  </Text>
                </Text>
              ) : (
                <Text
                  style={[
                    styles.textBlack,
                    {fontSize: normalizeFontSize(8), color: 'black'},
                  ]}>
                  {DateConvert(date)}
                </Text>
              )}

              {statusID == 10 ? (
                <Text
                  style={[styles.textBrown, {fontSize: normalizeFontSize(10)}]}>
                  Lost Bid
                </Text>
              ) : null}

              {statusID == 7 ? (
                <TouchableOpacity onPress={() => invoiceFun(evaluateID)}>
                  <Text
                    style={[
                      {
                        fontSize: normalizeFontSize(12),
                        backgroundColor: primaryColor,
                        padding: 5,
                        color: '#fff',
                        borderRadius: 3,
                        marginTop: 2,
                        paddingLeft: 8,
                        paddingRight: 8,
                        elevation: 5,
                      },
                    ]}>
                    Review & Pay
                  </Text>
                </TouchableOpacity>
              ) : null}

              {statusID == 8 ? (
                <TouchableOpacity onPress={() => invoiceFun(evaluateID)}>
                  <Text
                    style={[
                      styles.textBrown,
                      {
                        fontSize: normalizeFontSize(12),
                        backgroundColor: 'green',
                        padding: 5,
                        borderRadius: 3,
                        marginTop: 2,
                        paddingLeft: 8,
                        paddingRight: 8,
                        elevation: 5,
                        color: '#fff',
                      },
                    ]}>
                    View Invoice
                  </Text>
                </TouchableOpacity>
              ) : null}

              {statusID == 9 ? (
                <TouchableOpacity onPress={() => invoiceFun(evaluateID)}>
                  <Text
                    style={[
                      styles.textBrown,
                      {
                        fontSize: normalizeFontSize(12),
                        backgroundColor: 'green',
                        padding: 5,
                        borderRadius: 3,
                        marginTop: 2,
                        paddingLeft: 8,
                        paddingRight: 8,
                        elevation: 5,
                        color: '#fff',
                      },
                    ]}>
                    View Invoice
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          <Modal
            visible={modalVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                {loading ? ( // Loading indicator
                  <ActivityIndicator size="large" color={primaryColor} />
                ) : (
                  <>
                    <ScrollView>
                      <View style={styles.modalTop}>
                        <Text
                          style={{
                            fontSize: normalizeFontSize(12),
                            color: 'black',
                            fontFamily: 'Poppins-Medium',
                          }}>
                          Invoice Details
                        </Text>
                        {invoiceData[0] &&
                        invoiceData[0].invoiceStatusID == 1 ? (
                          <Text
                            style={{
                              backgroundColor: 'red',
                              fontSize: normalizeFontSize(10),
                              color: 'white',
                              padding: 3,
                              borderRadius: 2,
                              fontFamily: 'Poppins-Medium',
                            }}>
                            UNPAID
                          </Text>
                        ) : null}

                        {invoiceData[0] &&
                        invoiceData[0].invoiceStatusID == 2 ? (
                          <Text
                            style={{
                              backgroundColor: 'red',
                              fontSize: normalizeFontSize(10),
                              color: 'white',
                              padding: 3,
                              borderRadius: 2,
                              fontFamily: 'Poppins-Medium',
                            }}>
                            PARTIAL PAID
                          </Text>
                        ) : null}

                        {invoiceData[0] &&
                        invoiceData[0].invoiceStatusID == 3 ? (
                          <Text
                            style={{
                              backgroundColor: 'green',
                              fontSize: normalizeFontSize(10),
                              color: 'white',
                              padding: 3,
                              borderRadius: 2,
                              fontFamily: 'Poppins-Medium',
                            }}>
                            PAID
                          </Text>
                        ) : null}
                      </View>

                      <View style={styles.horizontalLine}></View>

                      <View style={styles.specificationArea}>
                        <View style={styles.specificationLeft}>
                          <Text
                            style={[
                              styles.textGray,
                              {fontFamily: 'Poppins-Medium'},
                            ]}>
                            Invoice Details
                          </Text>
                          <Text
                            style={[
                              styles.textBlackModal,
                              {fontFamily: 'Poppins-Medium'},
                            ]}>
                            {invoiceData[0] && invoiceData[0].invoiceID}
                          </Text>
                        </View>

                        <View style={styles.specificationRight}>
                          <Text
                            style={[
                              styles.textGray,
                              {
                                textAlign: 'right',
                                fontFamily: 'Poppins-Medium',
                              },
                            ]}>
                            Invoice Date
                          </Text>
                          <Text
                            style={[
                              styles.textBlackModal,
                              {
                                textAlign: 'right',
                                fontFamily: 'Poppins-Medium',
                              },
                            ]}>
                            {invoiceData[0] &&
                              DateConvert(invoiceData[0].invoiceDate)}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.horizontalLine}></View>
                      <View style={[styles.specificationArea, {marginTop: 15}]}>
                        <View>
                          <Text
                            style={[
                              styles.textGray,
                              {fontFamily: 'Poppins-Medium'},
                            ]}>
                            Price
                          </Text>
                        </View>

                        <View>
                          <Text
                            style={[
                              styles.textBlack,
                              {fontWeight: '700', fontFamily: 'Poppins-Medium'},
                            ]}>
                            {invoiceData[0] &&
                              invoiceData[0].buyerValue.toFixed(2)}{' '}
                            <Text
                              style={{
                                fontSize: normalizeFontSize(8),
                                fontFamily: 'Poppins-Medium',
                              }}>
                              AED
                            </Text>
                          </Text>
                        </View>
                      </View>

                      <View
                        style={[
                          styles.specificationArea,
                          {marginTop: 10, fontFamily: 'Poppins-Medium'},
                        ]}>
                        <View>
                          <Text
                            style={[
                              styles.textGray,
                              {fontFamily: 'Poppins-Medium'},
                            ]}>
                            VAT
                          </Text>
                        </View>

                        <View>
                          <Text
                            style={[
                              styles.textBlack,
                              {fontWeight: '700', fontFamily: 'Poppins-Medium'},
                            ]}>
                            {invoiceData[0] && invoiceData[0].vat.toFixed(2)}{' '}
                            <Text
                              style={{
                                fontSize: normalizeFontSize(8),
                                fontFamily: 'Poppins-Medium',
                              }}>
                              AED
                            </Text>
                          </Text>
                        </View>
                      </View>

                      <View style={styles.horizontalLine}></View>
                      <View style={[styles.specificationArea, {marginTop: 10}]}>
                        <View>
                          <Text
                            style={[
                              styles.textGray,
                              {fontFamily: 'Poppins-Medium'},
                            ]}>
                            Total
                          </Text>
                        </View>

                        <View>
                          <Text
                            style={[
                              styles.textBlack,
                              {fontWeight: '700', fontFamily: 'Poppins-Medium'},
                            ]}>
                            {invoiceData[0] &&
                              (
                                invoiceData[0].buyerValue + invoiceData[0].vat
                              ).toFixed(2)}{' '}
                            <Text
                              style={{
                                fontSize: normalizeFontSize(8),
                                fontFamily: 'Poppins-Medium',
                              }}>
                              AED
                            </Text>
                          </Text>
                        </View>
                      </View>
                      <View style={styles.horizontalLine}></View>

                      <View style={[styles.specificationArea, {marginTop: 15}]}>
                        <View style={styles.specificationLeft1}>
                          {invoiceData[0] &&
                            invoiceData[0].listInvoicePayments.length > 0 && (
                              <Text
                                style={[
                                  styles.textGray,
                                  {
                                    color: 'black',
                                    fontSize: normalizeFontSize(10),
                                    marginBottom: 8,
                                    fontFamily: 'Poppins-Medium',
                                  },
                                ]}>
                                Payment History
                              </Text>
                            )}

                          {invoiceData[0] &&
                            invoiceData[0].listInvoicePayments &&
                            invoiceData[0].listInvoicePayments.map(
                              (record, index) => (
                                <View key={index}>
                                  <View
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      flexDirection: 'row',
                                    }}>
                                    <Text
                                      style={[
                                        styles.textBlackModal,
                                        {
                                          textAlign: 'center',
                                          fontFamily: 'Poppins-Regular',
                                        },
                                      ]}>
                                      {DateConvert(record.datePaid)}
                                    </Text>
                                    <Text
                                      style={[
                                        styles.textBlackModal,
                                        {
                                          textAlign: 'center',
                                          fontFamily: 'Poppins-Regular',
                                        },
                                      ]}>
                                      {record.buyerName}
                                    </Text>
                                    <Text
                                      style={[
                                        styles.textBlackModal,
                                        {
                                          textAlign: 'right',
                                          fontWeight: 'bold',
                                          fontFamily: 'Poppins-Regular',
                                        },
                                      ]}>
                                      {record.paymentPaid.toFixed(2)}
                                    </Text>
                                  </View>
                                  <View style={styles.horizontalLine}></View>
                                </View>
                              ),
                            )}
                        </View>
                      </View>

                      <View style={styles.specificationArea}>
                        <View>
                          <Text
                            style={[
                              styles.textBlack,
                              {fontWeight: '600', fontFamily: 'Poppins-Medium'},
                            ]}>
                            Outstanding Balance
                          </Text>
                        </View>

                        <View>
                          <Text
                            style={[
                              styles.textBlack,
                              {fontWeight: '600', fontFamily: 'Poppins-Medium'},
                            ]}>
                            {outstanding ? outstanding.toFixed(2) : 0}{' '}
                            <Text
                              style={{
                                fontSize: normalizeFontSize(8),
                                fontFamily: 'Poppins-Medium',
                                fontWeight: '700',
                              }}>
                              AED
                            </Text>
                          </Text>
                        </View>
                      </View>
                      <View style={styles.horizontalLine}></View>

                      <View
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <TouchableOpacity
                          onPress={() => setModalVisible(!modalVisible)}>
                          <View
                            style={{
                              width: 100,
                              padding: 5,
                              borderRadius: 5,
                              borderColor: primaryColor,
                              borderWidth: 1,
                              marginTop: 15,
                            }}>
                            <Text style={styles.modalCloseBtn}>Back</Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </ScrollView>
                  </>
                )}
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </TouchableOpacity>
  );
};

export default StaticCard;
