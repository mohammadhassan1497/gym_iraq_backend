// const axios = require("axios");
// const createLog = require("./log");

// // languageCode is (en, es(kurdish), ar)
// // oneSignalSubscriptionIds is an array of oneSignalSubscriptionId
// exports.sendNotifications = async ({
//   oneSignalSubscriptionIds,
//   title,
//   content,
// //   largeIconURL,
// }) => {
//   // title and content are objects like this: { en: 'English title', es: 'Kurdish title', ar: 'Arabic title' }
//   try {
//     let data = JSON.stringify({
//       app_id: process.env.ONE_SIGNAL_APP_ID,
//       include_player_ids: oneSignalSubscriptionIds,
//       headings: title,
//       contents: content,
//     //   large_icon: largeIconURL,
//     });

//     let config = {
//       method: "post",
//       maxBodyLength: Infinity,
//       url: "https://onesignal.com/api/v1/notifications",
//       headers: {
//         Authorization: `Basic ${process.env.ONE_SIGNAL_REST_API_KEY}`,
//         accept: "application/json",
//         "content-type": "application/json",
//       },
//       data: data,
//     };

//     await axios.request(config);
//   } catch (error) {
//     console.log(error.response.data);
//     createLog({
//       message:error.response.data,
//       statusCode: error.response.status,
//       error: error,
//       type: "backend",
//     });
//   }
// };
