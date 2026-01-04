import { PAYMENT_URL } from '../constants';
import { apiSlice } from './apiSlice';

export const paymentApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createRazorpayOrder: builder.mutation({
            query: (amount) => ({
                url: `${PAYMENT_URL}/create-order`,
                method: 'POST',
                body: { amount },
            }),
        }),
        verifyRazorpayPayment: builder.mutation({
            query: (data) => ({
                url: `${PAYMENT_URL}/verify-payment`,
                method: 'POST',
                body: data,
            }),
        }),
        getRazorpayKey: builder.query({
            query: () => ({
                url: `${PAYMENT_URL}/config/razorpay`,
            }),
            keepUnusedDataFor: 5,
        }),
    }),
});

export const {
    useCreateRazorpayOrderMutation,
    useVerifyRazorpayPaymentMutation,
    useGetRazorpayKeyQuery,
} = paymentApiSlice;
