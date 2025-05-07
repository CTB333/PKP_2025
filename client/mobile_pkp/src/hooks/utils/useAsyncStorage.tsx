import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';

const useAsyncStorage = () => {
  const get = async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (e: any) {
      console.log(`Local Storage Err: ${e.message}`);
    }
  };

  const set = async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e: any) {
      console.log(`Local Storage Err: ${e.message}`);
    }
  };

  const clear = async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e: any) {
      console.log(`Local Storage Err: ${e.message}`);
    }
  };

  return {
    get,
    set,
    clear,
  };
};

export default useAsyncStorage;
