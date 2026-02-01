import { View, Text } from 'react-native';
import React from 'react';
import { Redirect } from 'expo-router';

const Index = () => {
  const isAuthenticate = false;
  return isAuthenticate ? (
    <Redirect href={'/(tabs)/dashboard'} />
  ) : (
    <Redirect href={'/(auth)/login'} />
  );
};

export default Index;
