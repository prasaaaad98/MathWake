import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

import AlarmListScreen from '../screens/AlarmListScreen';
import SetAlarmScreen from '../screens/SetAlarmScreen';
import SolveMathScreen from '../screens/SolveMathScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Set up notification listeners
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Notification received:', notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('Notification response:', response);
      
      const data = response.notification.request.content.data;
      
      // Navigate to SolveMathScreen when alarm is triggered
      // Note: You'll need to pass navigation ref or use a different approach
      // This is a simplified version - you might need to handle navigation differently
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="AlarmList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="AlarmList"
          component={AlarmListScreen}
          options={{ title: 'Math Alarms' }}
        />
        <Stack.Screen
          name="SetAlarm"
          component={SetAlarmScreen}
          options={{ title: 'Set New Alarm' }}
        />
        <Stack.Screen
          name="SolveMath"
          component={SolveMathScreen}
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
