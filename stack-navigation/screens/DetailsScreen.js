import React from "react";
import { View, Text } from "react-native";
import PropTypes from "prop-types";

export default function DetailsScreen({ route }) {
    const { userId, username } = route.params;

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>User ID: {userId}</Text>
            <Text>Username: {username}</Text>
        </View>
    );
}

// Add PropTypes for validation
DetailsScreen.propTypes = {
    route: PropTypes.shape({
        params: PropTypes.shape({
            userId: PropTypes.string.isRequired,  // Change to PropTypes.number if userId is a number
            username: PropTypes.string.isRequired,
        }).isRequired,
    }).isRequired,
};