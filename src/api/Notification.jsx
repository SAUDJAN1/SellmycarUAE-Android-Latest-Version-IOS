import {BASE_URL, Notifications} from '../constant/Constant';

// =============Get All Notification by User Seen 0=========================

export const getAllNotificationApi = async ({userID, JWTToken}) => {
  var uri = `${Notifications}/Get_All_Notifications_DealerWise?UserID=${userID}`;
  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + JWTToken,
    },
  });
  const json = await response.json();

  return {statusCode: response.status, data: json};
};

// ============End of All Notification by User seen = 0=======================

// ====== Get All Notification seen by user seen = 1===========
export const getAllOldNotificationApi = async ({userID, usermac}) => {
  var uri = `${Notifications}/Get_All_NotificationByUser?UserID=${userID}&usermac=${usermac}&seen=${1}`;

  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  const json = await response.json();

  return {statusCode: response.status, data: json};
};

// ============End of All Notification by User seen = 1=======================

// ======================= Notification Count Seen ========================
export const getCountSeenNotification = async ({userID, usermac, JWTToken}) => {
  var uri = `${Notifications}/get_count_Notifications_DealerWise?UserID=${userID}`;

  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + JWTToken,
    },
  });

  const json = await response.json();

  return {statusCode: response.status, data: json};
};
// ======================= End of Notification Count Seen ====================

// ================== Update Notification ====================
export const UpdateNotificationStatus = async ({
  notificationID,
  buyerID,
  usermac,
  JWTToken,
}) => {
  var uri = `${Notifications}/UpdateNotificationStatus`;

  try {
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
      body: JSON.stringify({
        notificationID: notificationID,
        userID: buyerID,
        usermac: usermac,
      }),
    });
    const json = await response.json();

    return {statusCode: response.status, data: json};
  } catch (error) {
    console.log('User Log API Error', error);
  }
};

// ================== End of Notification Update ====================

// ================== Clear All Notifications ====================
export const clearAllNotificationsAPI = async ({
  buyerID,
  usermac,
  JWTToken,
}) => {
  var uri = `${Notifications}/ClearDealerAllNotifications`;

  try {
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
      body: JSON.stringify({
        userID: buyerID,
        usermac: usermac,
      }),
    });
    const json = await response.json();

    return {statusCode: response.status, data: json};
  } catch (error) {
    console.log('User Log API Error', error);
  }
};

// ================== End of All Notifications ====================
