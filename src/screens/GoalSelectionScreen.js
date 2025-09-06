import React from 'react';
import PlaceholderScreen from '../components/PlaceholderScreen';

export default function GoalSelectionScreen({ navigation }) {
  React.useEffect(() => {
    // Auto navigate after 2 seconds for demo
    const timer = setTimeout(() => {
      navigation.navigate('MainTabs');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);
  
  return <PlaceholderScreen title="Goal Selection" />;
}
