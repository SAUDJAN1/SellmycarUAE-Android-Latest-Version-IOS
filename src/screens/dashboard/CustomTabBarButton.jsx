// CustomTabBarButton.js
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { primaryColor } from '../../utils/color'; 

const CustomTabBarButton = ({ children, onPress, accessibilityState }) => {
    const isSelected = accessibilityState.selected;

    return (
        <TouchableOpacity
            style={[styles.container, isSelected && styles.selectedContainer]}
            onPress={onPress}
            activeOpacity={1}
        >
            <View style={styles.button}>
                {children}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop:4,
        marginBottom:4,
        marginLeft:10,
        marginRight:10,
    },
    selectedContainer: {
        backgroundColor: primaryColor,
        borderRadius: 10,
    },
    button: {
        padding: 3,
        margin:-6.5
    },
});

export default CustomTabBarButton;
