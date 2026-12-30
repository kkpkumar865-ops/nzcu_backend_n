// src/lib/api.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    prepareHeaders: (headers) => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('coreToken') : null
      if (token) {
        headers.set('Authorization', `${token}`)
      }

      return headers
    },
  }), // adjust baseUrl
  tagTypes: [
    'user',
    'adminProfile',
    'subAdmin',
    'company',
    'banner',
    'homeSection',
    'faqcategory',
    'faq',
    'city',
    'coupon',
    'transaction',
    'vehicle category',
    'vehicle sub category',
    'vehicle',
    'package',
    'driver',
    'driverDetails',
    'order',
    'pdf',
    'excel',
  ], // example tag type
  endpoints: (builder) => ({
    // admi login
    adminLogin: builder.mutation({
      query: (data) => ({
        url: `/registerAdmin`,
        method: 'POST',
        body: data,
      }),
    }),
    getAdminProfile: builder.query({
      query: ({ adminId }) => `/admin/${adminId}`,
      providesTags: ['adminProfile'],
    }),
    updateAdminProfile: builder.mutation({
      query: ({ data, adminId }) => ({
        url: `/updateAdmin/${adminId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['adminProfile'],
    }),

    // user
    getUser: builder.query({
      query: ({ page, search, disable, userType }) => `/getAllUsers?page=${page}&search=${search}&disable=${disable}&userType=${userType}&limit=20`,
      providesTags: ['user'],
    }),
    getUserDetails: builder.query({
      query: ({ userId }) => `/getUserById/${userId}`,
    }),
    disableUser: builder.mutation({
      query: (userId) => ({
        url: `/admin/users/status/${userId}`,
        method: 'PATCH',
      }),
      invalidatesTags: ['user'],
    }),

    // sub admin
    createSubAdmin: builder.mutation({
      query: (data) => ({
        url: `/createSubAdmin`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['user'],
    }),

    // subadmin (admin module)
    getSubAdmins: builder.query({
      query: () => `/admin/subadmins`,
      providesTags: ['subAdmin'],
    }),
    createAdminSubAdmin: builder.mutation({
      query: (data) => ({
        url: `/admin/subadmin`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['subAdmin'],
    }),
    updateAdminSubAdmin: builder.mutation({
      query: ({ data, subadminId }) => ({
        url: `/admin/subadmin/${subadminId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['subAdmin'],
    }),
    toggleAdminSubAdmin: builder.mutation({
      query: ({ subadminId }) => ({
        url: `/admin/subadmin/toggle/${subadminId}`,
        method: 'PATCH',
      }),
      invalidatesTags: ['subAdmin'],
    }),
    deleteAdminSubAdmin: builder.mutation({
      query: ({ subadminId }) => ({
        url: `/admin/subadmin/${subadminId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['subAdmin'],
    }),

    // notification
    sendNotification: builder.mutation({
      query: (data) => ({
        url: `/notification`,
        method: 'POST',
        body: data,
      }),
    }),

    // dashboard
    getDashboard: builder.query({
      query: ({ year }) => `/admin/usersStatistics?year=${year ? year : new Date().getFullYear()}`,
    }),
    getDashboardRevenue: builder.query({
      query: ({ filter }) => `/admin/revenueStatistics?filter=${filter}`,
    }),
    getDashboardStatics: builder.query({
      query: ({ filter }) => `/admin/homeStats?filter=${filter}`,
    }),

    // coupon
    getCoupon: builder.query({
      query: ({ page, search, disabled }) => `/promocodes/getAll?page=${page}&search=${search}&disabled=${disabled}&limit=20`,
      providesTags: ['coupon'],
    }),
    createCoupon: builder.mutation({
      query: (data) => ({
        url: `/promocodes/add`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),
    updateCoupon: builder.mutation({
      query: ({ data, couponId }) => ({
        url: `/promocodes/update/${couponId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),
    deleteCoupon: builder.mutation({
      query: (id) => ({
        url: `/promocodes/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['coupon'],
    }),
    disableCoupon: builder.mutation({
      query: ({ data, couponId }) => ({
        url: `/promocodes/toggle/${couponId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),

    // transaction
    getTransaction: builder.query({
      query: ({ page, search, Type, TransactionType, category }) =>
        `/admin/transactions?page=${page}&search=${search}&type=${Type}&transactionType=${TransactionType}&category=${category}&limit=20`,
      providesTags: ['transaction'],
    }),
    updateTransaction: builder.mutation({
      query: ({ data }) => ({
        url: `/payments/withdraw/manage`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['transaction'],
    }),
    // updateTransaction: builder.mutation({
    //   query: ({ data, transectionId }) => ({
    //     url: `/admin/updateTransactionStatus?transectionId=${transectionId}`,
    //     method: 'PUT',
    //     body: data,
    //   }),
    //   invalidatesTags: ['transaction'],
    // }),

    // vehicle category
    getVehicleCategory: builder.query({
      query: ({ page, search, disable }) => `/getAllVehicleCategories?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['vehicle category'],
    }),
    createVehicleCategory: builder.mutation({
      query: (data) => ({
        url: `/createVehicleCategory`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),
    updateVehicleCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/updateVehicleCategory/${categoryId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),
    disableVehicleCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/updateVehicleCategoryStatus/${categoryId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),

    // vehicle sub category
    getVehicleSubCategory: builder.query({
      query: ({ page, search, disable, categoryId }) =>
        `/getVehicleCategoryById/${categoryId}?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['vehicle sub category'],
    }),
    createVehicleSubCategory: builder.mutation({
      query: (data) => ({
        url: `/createVehicleSubCategory`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['vehicle sub category'],
    }),
    updateVehicleSubCategory: builder.mutation({
      query: ({ data, subCategoryId }) => ({
        url: `/updateVehicleSubCategory/${subCategoryId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['vehicle sub category'],
    }),
    deleteVehicleSubCategory: builder.mutation({
      query: ({ subCategoryId }) => ({
        url: `/deleteVehicleSubCategory/${subCategoryId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['vehicle sub category'],
    }),
    disableVehicleSubCategory: builder.mutation({
      query: ({ data, subCategoryId }) => ({
        url: `/updateVehicleSubCategoryStatus/${subCategoryId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle sub category'],
    }),

    // vehicle
    getVehicle: builder.query({
      query: ({ page, search, disable }) => `/getAllVehicles?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['vehicle'],
    }),
    getVehicleDetails: builder.query({
      query: ({ vehicleId }) => `/vehicle/${vehicleId}`,
    }),
    createVehicle: builder.mutation({
      query: (data) => ({
        url: `/createVehicle`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),
    updateVehicle: builder.mutation({
      query: ({ data, vehicleId }) => ({
        url: `/updateVehicle/${vehicleId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),
    disableVehicle: builder.mutation({
      query: ({ data, vehicleId }) => ({
        url: `/admin/vehicles/disable/${vehicleId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),
    verifyVehicle: builder.mutation({
      query: ({ data, vehicleId }) => ({
        url: `/admin/vehicles/verify/${vehicleId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),

    // package
    getPackage: builder.query({
      query: ({ page, search, disable }) => `/rentalPackages?page=${page}&search=${search}&disabled=${disable}&limit=20`,
      providesTags: ['package'],
    }),
    getPackageDetails: builder.query({
      query: ({ packageId }) => `/rentalPackages/${packageId}`,
    }),
    createPackage: builder.mutation({
      query: (data) => ({
        url: `/rentalPackages`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),
    updatePackage: builder.mutation({
      query: ({ data, packageId }) => ({
        url: `/rentalPackages/${packageId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),
    disablePackage: builder.mutation({
      query: ({ data, packageId }) => ({
        url: `/rentalPackages/status/${packageId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),

    // driver
    getDriver: builder.query({
      query: ({ page, search, disable }) => `/driver/getAllDriver?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['driver'],
    }),
    getDriverDetails: builder.query({
      query: ({ driverId }) => `/driver/getDriverProfile/${driverId}`,
      providesTags: ['driverDetails'],
    }),
    createDriver: builder.mutation({
      query: (data) => ({
        url: `/admin/driver`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    updateDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `admin/driver/${driverId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    disableDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/admin/drivers/status/${driverId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    verifyImageDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/admin/driver/verifyImage/${driverId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    verifyDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/admin/verify/${driverId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    creditWallet: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/wallet/credit?userType=Driver&userId=${driverId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['driverDetails'],
    }),
    debitWallet: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/wallet/debit?userType=Driver&userId=${driverId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['driverDetails'],
    }),

    // fleet
    getFleet: builder.query({
      query: ({ page, search, disable }) => `/fleet/getAllFleets?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['fleet'],
    }),
    getFleetDetails: builder.query({
      query: ({ fleetId }) => `/fleet/getFleetById/${fleetId}`,
    }),
    disableFleet: builder.mutation({
      query: ({ data, fleetId }) => ({
        url: `/fleet/status/${fleetId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['fleet'],
    }),

    // faq category
    getFaqCategory: builder.query({
      query: ({ page, search, disable }) => `/admin/faqCategory?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['faqcategory'],
    }),
    createFaqCategory: builder.mutation({
      query: (data) => ({
        url: `/faqCategory`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['faqcategory'],
    }),
    updateFaqCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/faqCategory/${categoryId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['faqcategory'],
    }),
    deleteFaqCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/faqCategory/${categoryId}`,
        method: 'DELETE',
        body: data,
      }),
      invalidatesTags: ['faqcategory'],
    }),

    // faq
    getFaq: builder.query({
      query: ({ page, search }) => `/getAllQuestion?page=${page}&search=${search}`,
      providesTags: ['faq'],
    }),
    createFaq: builder.mutation({
      query: (data) => ({
        url: `/createQuestion`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['faq'],
    }),
    updateFaq: builder.mutation({
      query: ({ data, faqId }) => ({
        url: `/updateQuestion/${faqId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['faq'],
    }),
    deleteFaq: builder.mutation({
      query: (id) => ({
        url: `/deleteQuestion/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['faq'],
    }),

    // company
    getCompany: builder.query({
      query: () => `/company/getCompany`,
      providesTags: ['company'],
    }),
    updateCompany: builder.mutation({
      query: ({ data, companyId }) => ({
        url: `/company/updateCompany?companyId=${companyId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['company'],
    }),

    // city
    getCities: builder.query({
      query: ({ page, search, limits }) => `/getAllCities?page=${page}&search=${search}&limit=${limits ?? 20}`,
      providesTags: ['city'],
    }),
    createCity: builder.mutation({
      query: (data) => ({
        url: `/createCity`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['city'],
    }),
    updateCity: builder.mutation({
      query: ({ data, cityId }) => ({
        url: `/updateCity/${cityId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['city'],
    }),
    deleteCity: builder.mutation({
      query: ({ cityId }) => ({
        url: `/deleteCity/${cityId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['city'],
    }),

    // banner
    getBanner: builder.query({
      query: () => `/banners/getActiveBanners`,
      providesTags: ['banner'],
    }),
    createBanner: builder.mutation({
      query: (data) => ({
        url: `/banners/add`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['banner'],
    }),
    updateBanner: builder.mutation({
      query: ({ data, bannerId }) => ({
        url: `/banners/update/${bannerId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['banner'],
    }),
    deleteBanner: builder.mutation({
      query: ({ bannerId }) => ({
        url: `/banners/delete/${bannerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['banner'],
    }),

    // home sections
    getHomeSections: builder.query({
      query: () => `/admin/home/sections`,
      providesTags: ['homeSection'],
    }),
    createHomeSection: builder.mutation({
      query: (data) => ({
        url: `/home/section`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['homeSection'],
    }),
    updateHomeSection: builder.mutation({
      query: ({ data, sectionId }) => ({
        url: `/home/section/${sectionId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['homeSection'],
    }),
    deleteHomeSection: builder.mutation({
      query: ({ sectionId }) => ({
        url: `/home/section/${sectionId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['homeSection'],
    }),
    disableHomeSection: builder.mutation({
      query: ({ data, sectionId }) => ({
        url: `/home/section/status/${sectionId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['homeSection'],
    }),

    // order
    getOrder: builder.query({
      query: ({ page, search, status }) => `/order/allHistory?sort=created&sortBy=asc&status=${status}&page=${page}&search=${search}&limit=20`,
      providesTags: ['order'],
    }),
    getOrderDetails: builder.query({
      query: ({ orderId }) => `/order/${orderId}`,
    }),

    // pdf export
    getPdf: builder.query({
      query: ({ role }) => `admin/export/pdf?role=${role}`,
      providesTags: ['pdf'],
    }),

    // excel export
    getExcel: builder.query({
      query: ({ role }) => `admin/export/excel?role=${role}`,
      providesTags: ['excel'],
    }),
  }),
})

// auto-generated hooks
export const {
  useAdminLoginMutation,
  useGetAdminProfileQuery,
  useUpdateAdminProfileMutation,
  useCreateSubAdminMutation,
  useGetSubAdminsQuery,
  useCreateAdminSubAdminMutation,
  useUpdateAdminSubAdminMutation,
  useToggleAdminSubAdminMutation,
  useDeleteAdminSubAdminMutation,
  useGetUserQuery,
  useGetUserDetailsQuery,
  useDisableUserMutation,
  useGetFaqQuery,
  useGetFaqCategoryQuery,
  useCreateFaqCategoryMutation,
  useUpdateFaqCategoryMutation,
  useDeleteFaqCategoryMutation,
  useCreateFaqMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,
  useGetCompanyQuery,
  useUpdateCompanyMutation,
  useGetTransactionQuery,
  useUpdateTransactionMutation,
  useSendNotificationMutation,
  useGetDashboardQuery,
  useGetDashboardRevenueQuery,
  useGetCouponQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useDisableCouponMutation,
  useGetVehicleCategoryQuery,
  useCreateVehicleCategoryMutation,
  useUpdateVehicleCategoryMutation,
  useDisableVehicleCategoryMutation,
  useGetVehicleSubCategoryQuery,
  useCreateVehicleSubCategoryMutation,
  useUpdateVehicleSubCategoryMutation,
  useDeleteVehicleSubCategoryMutation,
  useDisableVehicleSubCategoryMutation,
  useVerifyVehicleMutation,
  useGetVehicleQuery,
  useGetVehicleDetailsQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useDisableVehicleMutation,
  useGetDriverQuery,
  useGetDriverDetailsQuery,
  useCreateDriverMutation,
  useUpdateDriverMutation,
  useDisableDriverMutation,
  useVerifyImageDriverMutation,
  useVerifyDriverMutation,
  useCreditWalletMutation,
  useDebitWalletMutation,
  useGetFleetQuery,
  useGetFleetDetailsQuery,
  useDisableFleetMutation,
  useGetPackageQuery,
  useGetPackageDetailsQuery,
  useCreatePackageMutation,
  useUpdatePackageMutation,
  useDisablePackageMutation,
  useGetCitiesQuery,
  useCreateCityMutation,
  useUpdateCityMutation,
  useDeleteCityMutation,
  useGetBannerQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
  useGetHomeSectionsQuery,
  useCreateHomeSectionMutation,
  useUpdateHomeSectionMutation,
  useDeleteHomeSectionMutation,
  useDisableHomeSectionMutation,
  useGetDashboardStaticsQuery,
  useGetOrderQuery,
  useGetOrderDetailsQuery,
  useGetPdfQuery,
  useGetExcelQuery,
} = api
