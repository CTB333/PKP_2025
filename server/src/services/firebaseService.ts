import { applicationDefault, cert, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";



export const testFirebaseService = () => {
    initializeApp({
     credential: applicationDefault(),
});

// This registration token comes from the client FCM SDKs.
const registrationToken = 'ehlTny-STaCqlBVnL6JJ2h:APA91bGIbeqxbvXU1PggTbjMurp8ZIJeXDIAVr_swEd9W4DWaHU4QlBuZABMMltQ6PLnFcHjmoGzKtLBpvt_tuIRW88jaLzP4djNzrZc3jWeSLF2rXwK6lA';

const message = {
  notification: {
    title: 'Hello',
    body: 'This is a test message from Firebase Cloud Messaging!'
  },
  token: registrationToken
};

// Send a message to the device corresponding to the provided
// registration token.
getMessaging().send(message)
  .then((response) => {
    // Response is a message ID string.
    console.log('Successfully sent message:', response);
    return response;
  })
  .catch((error) => {
    console.log('Error sending message:', error);
    return error;
  });
} ;