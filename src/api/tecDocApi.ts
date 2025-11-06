import axios from 'axios';

// const api = axios.create({
//   baseURL: 'https://tecdoc-catalog.p.rapidapi.com',
//   headers: {
//     'x-rapidapi-key': process.env.REACT_APP_RAPIDAPI_KEY,
//     'x-rapidapi-host': process.env.REACT_APP_RAPIDAPI_HOST,
//   },
// });

// ambil api ManufactureListVehicle
// export const getManufactureListVehicle = async () => {
//   const response = await api.get('/types/list-vehicles-type');
//   return response.data;
// };

// export const getManufactureListVehicleTypeId = async (typeId: string) => {
//   const response = await api.get('/manufacturers/list/type-id/$', {
//     params: { typeId },
//   });
//   return response.data;
// };

const api = axios.create({
  baseURL: 'http://localhost:5000',
});
export const getVehicleTypes = async (page: number, pageSize: number) => {
  const response = await api.get('/vehicleTypes', {
    params: {
      _page: page,
      _limit: pageSize,
    },
  });
  const totalRes = await api.get(`/vehicleTypes`);
  const totalCount = totalRes.data.length;
  return {
    data: response.data,
    totalCount,
  };
};

export const getVehicleDetail = async (id: string) => {
  const response = await api.get(`/vehicleTypes/${id}`);
  return response.data;
};
