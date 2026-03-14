// const axios = require("axios");
// const createLog = require("./log");

// exports.newResidentSMSService = async (message, type) => {
//   try {
//     let phone = message.login_value;
//     let response = await axios(`${process.env.WHATSAPP_API_URL}`, {
//       method: "post",
//       json: true,
//       headers: {
//         authorization: `Bearer ${process.env.WHATSAPP_AUTH_TOKEN}`,
//         "content-type": "application/json",
//       },
//       data: {
//         messaging_product: "whatsapp",
//         recipient_type: "individual",
//         to: phone,
//         type: "template",
//         template: {
//           name: "new_resident_message_city_app",
//           language: {
//             code: "en",
//           },
//           components: [
//             {
//               type: "body",
//               parameters: [
//                 {
//                   type: "text",
//                   text: message.full_name,
//                 },
//                 {
//                   type: "text",
//                   text: message.login_value,
//                 },
//                 {
//                   type: "text",
//                   text: message.password,
//                 },
//                 {
//                   type: "text",
//                   text: process.env.COMPANY_NAME,
//                 },
//                 {
//                   type: "text",
//                   text: process.env.ANDROID_STORE_URL,
//                 },
//                 {
//                   type: "text",
//                   text: process.env.IOS_STORE_URL,
//                 },
//               ],
//             },
//           ],
//         },
//       },
//     });
//     return response;
//   } catch (error) {
//     createLog({
//       type: "backend",
//       statusCode: 500,
//       message: "Error sending message via whatsapp service",
//       error: error.message,
//       extra: JSON.stringify(error),
//     });
//     return null;
//   }
// };

// exports.otpResidentSMSService = async (message) => {
//   try {
//     let phone = message.login_value;
//     let response = await axios(`${process.env.WHATSAPP_API_URL}`, {
//       method: "post",
//       json: true,
//       headers: {
//         authorization: `Bearer ${process.env.WHATSAPP_AUTH_TOKEN}`,
//         "content-type": "application/json",
//       },
//       data: {
//         messaging_product: "whatsapp",
//         recipient_type: "individual",
//         to: phone,
//         type: "template",
//         template: {
//           name: "otp_message_city_app",
//           language: {
//             code: "en",
//           },
//           components: [
//             {
//               type: "body",
//               parameters: [
//                 {
//                   type: "text",
//                   text: process.env.COMPANY_NAME,
//                 },
//                 {
//                   type: "text",
//                   text: message.otp,
//                 },
//               ],
//             },
//           ],
//         },
//       },
//     });
//     return response;
//   } catch (error) {
//     createLog({
//       type: "backend",
//       statusCode: 500,
//       message: "Error sending message via whatsapp service",
//       error: error.message,
//       extra: JSON.stringify(message),
//     });
//     return null;
//   }
// };

// exports.otpResidentSMSService2 = async (message) => {
//   try {
//     let response = await axios(`${process.env.WHATSAPP_API_URL}`, {
//       method: "post",
//       json: true,
//       headers: {
//         authorization: `Bearer ${process.env.WHATSAPP_AUTH_TOKEN}`,
//         "content-type": "application/json",
//       },
//       data: {
//         messaging_product: "whatsapp",
//         recipient_type: "individual",
//         to: message.login_value,
//         type: "template",
//         template: {
//           name: "city_app_otp",
//           language: {
//             code: "en",
//           },
//           components: [
//             {
//               type: "body",
//               parameters: [
//                 {
//                   type: "text",
//                   text: message.otp,
//                 },
//               ],
//             },
//             {
//               type: "button",
//               sub_type: "url",
//               index: "0",
//               parameters: [
//                 {
//                   type: "text",
//                   text: message.otp,
//                 },
//               ],
//             },
//           ],
//         },
//       },
//     });
//     return response;
//   } catch (error) {
//     console.log(error);
//     createLog({
//       type: "backend",
//       statusCode: 500,
//       message: "Error sending message via whatsapp service",
//       error: error.message,
//       extra: JSON.stringify(message),
//     });
//     return null;
//   }
// };
