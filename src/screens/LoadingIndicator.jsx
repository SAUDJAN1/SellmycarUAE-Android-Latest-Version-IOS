import React from 'react';
import {View, ActivityIndicator, StyleSheet,Modal} from 'react-native';

const LoadingIndicator = () => {
   // Loading Modal
   const [showModal, setShowModal] = useState(false);
  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowModal(false)}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}>
        <View
          style={{
            backgroundColor: '#fff',
            padding: 20,
            borderRadius: 10,
            alignItems: 'center',
          }}>
          <ActivityIndicator size="large" color="green" />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  
});

export default LoadingIndicator;
