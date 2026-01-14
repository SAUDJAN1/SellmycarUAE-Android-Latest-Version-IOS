import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
  ToastAndroid,
} from 'react-native';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import {primaryColor} from '../utils/color.js';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  uploadDealerBusinessDocuments,
  getBusinessDocuments,
} from '../api/UserProfile.jsx';

const IMAGE_BASE_URL = 'https://api.dxbsellmycar.com';

const DocumentUpload = ({navigation}) => {
  const [documents, setDocuments] = useState({
    tradeLicense: null,
    ownerID: null,
  });
  const [loading, setLoading] = useState(false);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [businessID, setBusinessID] = useState(null);
  const [businessName, setBusinessName] = useState('');
  const [serverDocs, setServerDocs] = useState([]);

  useEffect(() => {
    const initialize = async () => {
      try {
        const id = await AsyncStorage.getItem('bussinessID');
        const name = await AsyncStorage.getItem('bussinessName');
        const token = await AsyncStorage.getItem('JWTToken');

        if (id) setBusinessID(parseInt(id, 10));
        if (name) setBusinessName(name);

        if (id && token) {
          const result = await getBusinessDocuments({
            businessID: parseInt(id, 10),
            JWTToken: token,
          });

          console.log('=== SERVER DOCUMENTS ===');
          console.log(JSON.stringify(result.data, null, 2));

          if (
            result.statusCode === 200 &&
            result.data &&
            result.data.length > 0
          ) {
            setServerDocs(result.data);
          }
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoadingDocs(false);
      }
    };

    initialize();
  }, []);

  const getServerDoc = docType => {
    if (!serverDocs || serverDocs.length === 0) return null;

    const found = serverDocs.find(doc => {
      if (!doc.document) return false;
      const docName = doc.document.toLowerCase();
      const searchType = docType.toLowerCase();
      return docName.includes(searchType);
    });

    return found;
  };

  const getImageUrl = doc => {
    if (!doc || !doc.document) return null;

    const url = `${IMAGE_BASE_URL}/BusinessMedia/SellMyCarUAE/BusinessDocuments/${doc.businessName}/${doc.document}`;
    console.log('Image URL:', url);
    return url;
  };

  const pickImage = type => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 1024,
      maxHeight: 1024,
    };

    Alert.alert('Upload Document', 'Choose an option', [
      {
        text: 'Camera',
        onPress: () => launchCamera(options, res => handleResponse(res, type)),
      },
      {
        text: 'Gallery',
        onPress: () =>
          launchImageLibrary(options, res => handleResponse(res, type)),
      },
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const handleResponse = (response, type) => {
    if (response.assets && response.assets.length > 0) {
      setDocuments(prev => ({...prev, [type]: response.assets[0]}));
    }
  };

  const removeImage = type => {
    setDocuments(prev => ({...prev, [type]: null}));
  };

  const handleSubmit = async () => {
    if (!documents.tradeLicense && !documents.ownerID) {
      Alert.alert('Required', 'Please select at least one document to upload.');
      return;
    }

    if (!businessID || !businessName) {
      Alert.alert('Error', 'Business details not found.');
      return;
    }

    setLoading(true);

    try {
      const JWTToken = await AsyncStorage.getItem('JWTToken');

      if (!JWTToken) {
        Alert.alert('Session Expired', 'Please login again.');
        navigation.navigate('signin');
        return;
      }

      const docs = [];
      if (documents.tradeLicense) {
        docs.push({
          uri: documents.tradeLicense.uri,
          type: documents.tradeLicense.type || 'image/jpeg',
          fileName: `TradeLicense_${businessID}_${Date.now()}.jpg`,
        });
      }
      if (documents.ownerID) {
        docs.push({
          uri: documents.ownerID.uri,
          type: documents.ownerID.type || 'image/jpeg',
          fileName: `OwnerID_${businessID}_${Date.now()}.jpg`,
        });
      }

      const result = await uploadDealerBusinessDocuments({
        businessID,
        businessName,
        documents: docs,
        JWTToken,
      });

      if (result.statusCode === 200 || result.statusCode === 201) {
        ToastAndroid.show('Documents uploaded!', ToastAndroid.SHORT);

        const refreshResult = await getBusinessDocuments({
          businessID,
          JWTToken,
        });
        if (refreshResult.statusCode === 200) {
          setServerDocs(refreshResult.data);
        }

        setDocuments({tradeLicense: null, ownerID: null});

        Alert.alert('Success! ✅', 'Documents submitted for verification.', [
          {text: 'OK', onPress: () => navigation.navigate('dashboard')},
        ]);
      } else {
        Alert.alert('Failed', result.error || 'Upload failed.');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const DocumentCard = ({type, title, icon, required, serverDocType}) => {
    const newDoc = documents[type];
    const serverDoc = getServerDoc(serverDocType);
    const imageUrl = serverDoc ? getImageUrl(serverDoc) : null;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>{icon}</Text>
          <Text style={styles.cardTitle}>
            {title} {required && <Text style={styles.required}>*</Text>}
          </Text>
        </View>

        {newDoc ? (
          <View style={styles.preview}>
            <Image source={{uri: newDoc.uri}} style={styles.previewImage} />
            <View style={styles.newBadge}>
              <Text style={styles.badgeText}>✓ Selected</Text>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.changeBtn}
                onPress={() => pickImage(type)}>
                <Text style={styles.btnText}>Change</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeImage(type)}>
                <Text style={styles.btnText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : serverDoc ? (
          <View style={styles.preview}>
            <Image
              source={{uri: imageUrl}}
              style={styles.previewImage}
              onError={e => console.log('Image Error:', e.nativeEvent.error)}
            />
            <View style={styles.uploadedBadge}>
              <Text style={styles.badgeText}>✓ Uploaded</Text>
            </View>
            <Text style={styles.fileName}>{serverDoc.document}</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={() => pickImage(type)}>
            <Text style={styles.uploadIcon}>📤</Text>
            <Text style={styles.uploadText}>Tap to Upload</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const tradeLicenseUploaded = getServerDoc('TradeLicense');
  const ownerIDUploaded = getServerDoc('OwnerID');
  const allRequiredUploaded = tradeLicenseUploaded && ownerIDUploaded;

  const hasNewDocuments = documents.tradeLicense || documents.ownerID;

  if (loadingDocs) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={primaryColor} />
        <Text style={styles.loadingText}>Loading documents...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowBack name="arrow-back" size={24} color={primaryColor} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upload Documents</Text>
        <View style={{width: 24}} />
      </View>

      <View style={styles.content}>
        {businessName ? (
          <View style={styles.businessBox}>
            <Text style={styles.businessLabel}>Business:</Text>
            <Text style={styles.businessName}>{businessName}</Text>
          </View>
        ) : null}

        {allRequiredUploaded ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>
              ✅ All required documents uploaded! Waiting for verification.
            </Text>
          </View>
        ) : (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              📋 Upload your business documents for verification
            </Text>
          </View>
        )}

        {serverDocs.length > 0 && (
          <View style={styles.uploadedCountBox}>
            <Text style={styles.uploadedCountText}>
              📁 {serverDocs.length} document(s) uploaded
            </Text>
          </View>
        )}

        <DocumentCard
          type="tradeLicense"
          title="Trade License"
          icon="📜"
          required={true}
          serverDocType="TradeLicense"
        />

        <DocumentCard
          type="ownerID"
          title="Owner ID / Emirates ID"
          icon="🪪"
          required={true}
          serverDocType="OwnerID"
        />

        {hasNewDocuments && (
          <TouchableOpacity
            style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitBtnText}>Submit Documents</Text>
            )}
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.navigate('dashboard')}>
          <Text style={styles.backBtnText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  businessBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  businessLabel: {
    fontSize: 14,
    color: '#888',
    marginRight: 8,
  },
  businessName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  infoBox: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  infoText: {
    fontSize: 14,
    color: '#2E7D32',
  },
  successBox: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  successText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '500',
  },
  uploadedCountBox: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  uploadedCountText: {
    fontSize: 14,
    color: '#1565C0',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  required: {
    color: '#F44336',
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: primaryColor,
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  uploadIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  uploadText: {
    fontSize: 14,
    color: primaryColor,
    fontWeight: '600',
  },
  preview: {
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    resizeMode: 'cover',
    backgroundColor: '#eee',
  },
  newBadge: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 10,
  },
  uploadedBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 10,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  fileName: {
    fontSize: 11,
    color: '#888',
    marginTop: 5,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
  },
  changeBtn: {
    backgroundColor: primaryColor,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  removeBtn: {
    backgroundColor: '#F44336',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  btnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: primaryColor,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnDisabled: {
    opacity: 0.7,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backBtn: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#999',
    fontSize: 14,
  },
});

export default DocumentUpload;