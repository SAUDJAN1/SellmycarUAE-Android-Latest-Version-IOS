import React, { useState } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, StyleSheet,Image } from 'react-native';

const CustomDropdown = ({icon,value,setJobTitle}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');
  const options = ['Sales', 'Manager', 'Owner']; // Your dropdown options


  const handleSelectOption = (option) => {
    setSelectedOption(option);
    setModalVisible(false);
  };

  return (
    <View>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.inputContainer}>
      <Text style={styles.icon}><Image style={{width: 13, height: 13,tintColor:'#575757'}} source={icon} resizeMode='contain'/></Text>
        <TextInput
          placeholder="Select Designation"
          value={value}
          editable={false}
          style={styles.input}
        />
        <Text style={styles.icon}>▼</Text>
      </TouchableOpacity>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.option}
                onPress={() => handleSelectOption(option)}
              >
                <Text>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor:'#cecece',
    borderRadius: 54,
    paddingHorizontal: 8,
    marginBottom: 8,
    height: 40,
    
  },
  input: {
    flex: 1,
    height: 40,
    marginLeft: 10,
    color: 'black',
    fontSize: 10,
  },
  icon: {
    marginRight: 10,
    color: '#575757',
    fontSize: 15,
    width: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    minWidth: 200,
  },
  option: {
    paddingVertical: 8,
  },
});

export default CustomDropdown;
