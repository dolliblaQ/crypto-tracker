import { configureStore } from '@reduxjs/toolkit';

import { cryptoApi } from '../services/cryptoApi';
import { cryptoNewsApi } from '../services/cryptoNewsApi';

export default configureStore({
  reducer: {
    [cryptoApi.reducerPath]: cryptoApi.reducer,
    [cryptoNewsApi.reducerPath]: cryptoNewsApi.reducer,
  },
});

# updated 2024-06-15T00:35:29

# updated 2023-11-24T14:34:31

# updated 2024-07-09T23:59:11

# updated 2022-10-29T17:20:06
