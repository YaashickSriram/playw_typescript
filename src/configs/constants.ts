export const Tags = {
    SMOKE : '@smoke',
    REGRESSION : '@regression',
    API : '@api',
    UI : '@ui',
    E2E : '@e2e',
    DB : '@db',
    NEGATIVE : '@negative',
    MOCKED : '@mocked'
} as const

export const Timeouts = {
    SHORT : 5_000,
    MEDIUM : 10_000,
    LONG : 30_000,
    POLL_INTERVAL : [250, 500, 1000, 1_500]
} as const

export const StorageStatePath = {
    CUSTOMER : 'auth/customer.json'
} as const

export const AUTH_TOKEN_STORAGE_KEY = 'auth-token'

export const Endpoints = {
    OGIN: '/users/login',
  REGISTER: '/users/register',
  ME: '/users/me',
  LOGOUT: '/users/logout',
  PRODUCTS: '/products',
  PRODUCT: (id: string) => `/products/${id}`,
  PRODUCT_SEARCH: '/products/search',
  CATEGORIES: '/categories',
  CATEGORIES_TREE: '/categories/tree',
  BRANDS: '/brands',
  CARTS: '/carts',
  CART: (id: string) => `/carts/${id}`,
  CART_ITEM: (cartId: string, productId: string) => `/carts/${cartId}/product/${productId}`,
  INVOICES: '/invoices',
  INVOICE: (id: string) => `/invoices/${id}`,
  POSTCODE_LOOKUP: '/postcode-lookup',
} as const

