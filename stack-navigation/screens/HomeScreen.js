import React from 'react';
import { Text, View, Button } from 'react-native';
import PropTypes from 'prop-types';

export default function HomeScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 24, marginBottom: 20 }}>Home Screen</Text>
            <Button
                title="Send params"
                onPress={() => navigation.navigate('Details', {
                    userId: 7,
                    username: 'fasika'
                })}
            />
        </View>
    );
}

// Add PropTypes for validation
HomeScreen.propTypes = {
    navigation: PropTypes.shape({
        navigate: PropTypes.func.isRequired,
    }).isRequired,
};