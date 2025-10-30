import React from 'react';
import { Image, View } from 'react-native';
import { images } from '../../constants';

const Bookmark = () => {
  return (
    <View className='bg-primary h-full'>
      <Image source={images.cat1}
      className="w-[400px] h-[500px]"
          resizeMode="contain" />
      
    </View>
  )
}

export default Bookmark