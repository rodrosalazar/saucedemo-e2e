// fixtures/testData.ts
// Centralizes all test data — easy to update credentials or product selection

export const credentials = {
  validUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
};

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    dataTestId: 'add-to-cart-sauce-labs-backpack',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    dataTestId: 'add-to-cart-sauce-labs-bike-light',
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    dataTestId: 'add-to-cart-sauce-labs-bolt-t-shirt',
  },
};

export const checkoutInfo = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
};

export const urls = {
  base: 'https://www.saucedemo.com',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStep1: '/checkout-step-one.html',
  checkoutStep2: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
};
