import React from 'react';
import { Image, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../constants';

const Home = () => {
  return (
    <SafeAreaView className='bg-primary h-full'>
      <View className='bg-primary h-full'>
            <Image source={images.cat4}
            className="w-[400px] h-[500px]"
                resizeMode="contain" />
            
          </View>

    </SafeAreaView>
  )
}

export default Home