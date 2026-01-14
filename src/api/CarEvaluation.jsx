import {BASE_URL, carEvaluations} from '../constant/Constant';

// =============Get All Live Cars =========================

export const getCarForEvaluations = async ({buyer_id, JWTToken}) => {
  try {
    var uri = `${carEvaluations}/Get_All_LiveCars?UserID=${buyer_id}`;
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });
    const json = await response.json();
    return {data: json};
  } catch (error) {
    console.log('Live Car API Error', error);
    return {data: null};
  }
};

// =============End of Get All Live cars =========================

// =============Get Car Details =========================

export const getCarDetails = async ({buyerID, evaluateID, JWTToken}) => {
  try {
    var uri = `${carEvaluations}/Get_SelectedCarDetail?UserID=${buyerID}&selectedEvaluateID=${evaluateID}`;
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });

    const json = await response.json();
    return {data: json};
  } catch (error) {
    console.log('Live Car API Error', error);
  }
};

// =============End of Get Car Details =========================

// =============Get Car Details =========================

export const getPurchasedCarDetails = async ({
  buyerID,
  evaluateID,
  JWTToken,
}) => {
  try {
    var uri = `${carEvaluations}/Get_SelectedPurchasedCarDetail_DealerWise?UserID=${buyerID}&selectedEvaluateID=${evaluateID}`;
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
  } catch (error) {
    console.log('Live Car API Error', error);
  }
};

// =============End of Get Car Details =========================

// =============Get All Car Dealer Bids =========================

export const getAllCarsDealerBids = async ({buyer_id, JWTToken}) => {
  var uri = `${carEvaluations}/Get_AllCars_DealerBids?UserID=${buyer_id}`;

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

// =============End of Get All Car Dealer bids =========================

// =============Get Heighest Bid =========================

export const getHeighestBidFun = async ({evaluateID, JWTToken}) => {
  var uri = `${carEvaluations}/Get_Buyer_HeighestBid?evaluateID=${evaluateID}`;

  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + JWTToken,
    },
  });

  const json = await response.json();

  return {data: json};
};

// =============End of Get Heighest Bid =========================

// =============== Purchase Car Directly ===============================

export const PurchaseCarDirectly = async (
  buyerID,
  evaluateID,
  carSellingPrice,
  JWTToken,
) => {
  try {
    var uri = `${carEvaluations}/PurchaseVehical`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
      body: JSON.stringify({
        buyerID: buyerID,
        evaluateID: evaluateID,
        value: carSellingPrice,
      }),
    });

    const json = await response.json();

    return {data: json};
  } catch (error) {
    console.log('API Error ', error);
  }
};

// ============= End of Purchase Car Directly =========================

// =============== Add Evaluate Price on Bid ===============================

export const Add_evaluatePrice = async ({
  buyerID,
  evaluateID,
  value,
  JWTToken,
}) => {
  try {
    var uri = `${carEvaluations}/Add_DealerBidPrice`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
      body: JSON.stringify({
        evaluateID: evaluateID,
        buyerID: buyerID,
        value: value,
      }),
    });

    const json = await response.json();

    return {statusCode: response.status, data: json};
  } catch (error) {
    console.log('API Error ', error);
  }
};

// ============= End of Add Evaluate Price on Bid =========================

// =============== Add Evaluate Price on Bid ===============================

export const Add_evaluateCounterPrice = async ({
  buyerID,
  evaluateID,
  value,
  JWTToken,
}) => {
  try {
    var uri = `${carEvaluations}/Add_Dealer_CounterBidPrice`;
    const response = await fetch(BASE_URL + uri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
      body: JSON.stringify({
        evaluateID: evaluateID,
        buyerID: buyerID,
        value: value,
      }),
    });

    const json = await response.json();

    return {statusCode: response.status, data: json};
  } catch (error) {
    console.log('API Error ', error);
  }
};

// ============= End of Add Evaluate Price on Bid =========================

// ================ Get All Counts =========================

export const getAllCounts = async ({buyerID, filteredData, JWTToken}) => {
  try {
    var uri = `${carEvaluations}/Get_All_Counts?FilterBy=${filteredData}&UserID=${buyerID}`;

    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });

    const json = await response.json();

    return {data: json};
  } catch (error) {
    console.log('Count API Error ', error);
  }
};

// ================= End of Get All Counts ================

// ====================== Rejected Bids OR Lost Bids ==================================

export const getAllRejectedDealerBids = async ({buyer_id, JWTToken}) => {
  try {
    var uri = `${carEvaluations}/GetAll_Rejected_DealerBids?UserID=${buyer_id}`;
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });

    const json = await response.json();

    return {data: json};
  } catch (error) {
    console.log('Try catch error ', error);
  }
};

// ====================== End of Rejected Bids OR Lost Bids ==================================

// ====================== Purchases by Dealer ==================================

export const getAllPurchasesByDealer = async (
  buyer_id,
  statusAPI,
  orderBy,
  sortBy,
  PageNumber,
  RowsPerPage,
  JWTToken,
) => {
  try {
    var uri = `${carEvaluations}/Get_All_PurchasedCar_DealerWise?UserID=${buyer_id}&statusID=${statusAPI}&OrderBy=${orderBy}&SortBy=${sortBy}&PageNumber=${PageNumber}&RowsPerPage=${RowsPerPage}`;
    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });
    const json = await response.json();

    return {data: json};
  } catch (error) {
    console.log('Try catch error ', error.message);
  }
};

// ====================== End of Purchases by Dealer ==================================

// =============Get Invoice Details =========================

export const getInvoiceDetails = async ({evaluateID, JWTToken}) => {
  var uri = `${carEvaluations}/Get_BuyerInvoiceDetail?evaluateID=${evaluateID}`;

  const response = await fetch(BASE_URL + uri, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + JWTToken,
    },
  });

  const json = await response.json();

  return {data: json};
};

// =============End of Get Invoice Details =========================

// =============Get All Selling BrandWise =========================

export const getAllSellingsBrandWise = async ({filteredData, JWTToken}) => {
  try {
    var uri = `${carEvaluations}/Get_All_Sellings_BrandWise?FilterBy=${filteredData}`;

    const response = await fetch(BASE_URL + uri, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JWTToken,
      },
    });

    const json = await response.json();

    return {data: json};
  } catch (error) {
    console.log('Filter Data by month week and Year API Failed ', error);
  }
};

// =============End of Get All Selling BrandWise =========================
