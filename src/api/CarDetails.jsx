import {BASE_URL, carDetail} from '../constant/Constant';

// =============Get All Make Car=========================

export const getCarMake = async () => {
  var uri = `${carDetail}/GetCarMake`;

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

// =============End of Get All Make Car=========================



// =============Get All Model Car=========================

export const getCarModel = async (makeId) => {
  var uri = `${carDetail}/GetCarModel?makeID=${makeId}`;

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

// =============End of Get All Model Car=========================
