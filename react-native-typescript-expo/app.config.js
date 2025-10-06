// import 'dotevn'


/**
 * Here we add variables 
 * using this everywhere: import Constants from 'expo-constants';
 * and after we can find the variables like this:
 * Constants.expoConfig?.extra.API_URL
 * where API_URL = API_URL: process.env.API_URL,
 * This is how it should be in react
 * For those to work we need:
 * npm install dotenv
 * npx expo install expo-constants
 * I am not sure why dotenv here need because we don't use it but what we can do, that is what we need to do :)
 */

export default {
  var1: 'var1',
  var2: 'var2',







  // Add or update the 'ios' block here:
  ios: {
    // 💡 Add your unique identifier here
    // the name must be the same with the firebase ios and android applications
    bundleIdentifier: "com.koda.koda2025PedroZlatko",
    // ... potentially other iOS config like supportsTablet: true
  },

  extra: {


    eas: {
      // 💡 This is the line you must add manually
      projectId: "3438f69d-9f62-43cb-bc3c-7be5313a2e11",
    },

    API_DOCUMENTS_URL: process.env.API_URL + '/api/files/',
    API_NOTIFICATIONS_URL: process.env.API_URL + '/api/notifications/',
    API_USERS_URL: process.env.API_URL + '/api/users/',
    API_CHATS_URL: process.env.API_URL + '/api/chats/',
    API_AI_URL: process.env.API_URL + '/api/ai/',
    // API_KEY: process.env.API_KEY,

    ALGOLIA_APPLICATION_ID: process.env.ALGOLIA_APPLICATION_ID,
    ALGOLIA_SEARCH_API_KEY: process.env.ALGOLIA_SEARCH_API_KEY,
    ALGOLIA_WRITE_API_KEY: process.env.ALGOLIA_WRITE_API_KEY,

  }
}