/**
 * BuildSheet Data Layer
 * Namespace: window.BuildSheet.Data
 *
 * Async localStorage abstraction for car builds and users.
 * All public methods return Promises for a consistent async API.
 *
 * localStorage keys:
 *   bs_cars           — JSON array of Car objects
 *   bs_users          — JSON array of User objects
 *   bs_current_user   — user id string
 *   bs_initialized    — "true" once mock data has been seeded
 */
(function () {
  'use strict';

  window.BuildSheet = window.BuildSheet || {};

  // ─── Private Helpers ────────────────────────────────────────────────

  /**
   * Wraps a synchronous operation in a resolved/rejected Promise so every
   * public method has the same async signature.
   */
  function asyncOp(fn) {
    return new Promise(function (resolve, reject) {
      try {
        resolve(fn());
      } catch (err) {
        reject(err);
      }
    });
  }

  function readStore(key) {
    var raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  }

  function writeStore(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function generateId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  // ─── Cars ───────────────────────────────────────────────────────────

  function getAllCars() {
    return asyncOp(function () {
      return readStore('bs_cars') || [];
    });
  }

  function getCarById(id) {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      var car = cars.find(function (c) { return c.id === id; });
      return car || null;
    });
  }

  function getCarsByUser(userId) {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      return cars.filter(function (c) { return c.ownerId === userId; });
    });
  }

  function getFeaturedCars() {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      return cars.filter(function (c) { return c.featured === true; });
    });
  }

  function getTrendingCars() {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      return cars.filter(function (c) { return c.trending === true; });
    });
  }

  function getNewCars() {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      return cars
        .slice()
        .sort(function (a, b) {
          return new Date(b.createdAt) - new Date(a.createdAt);
        })
        .slice(0, 8);
    });
  }

  /**
   * Save (create or update) a car.
   *  - Generates an id when missing (new build).
   *  - Sets createdAt / updatedAt timestamps.
   *  - Syncs the owner's garageIds array to include this car.
   */
  function saveCar(car) {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      var now = new Date().toISOString();
      var isNew = !car.id;

      if (isNew) {
        car.id = generateId('build');
        car.createdAt = now;
      }
      car.updatedAt = now;

      // Upsert into the cars array
      var idx = cars.findIndex(function (c) { return c.id === car.id; });
      if (idx === -1) {
        cars.push(car);
      } else {
        cars[idx] = car;
      }
      writeStore('bs_cars', cars);

      // Sync owner garageIds
      if (car.ownerId) {
        var users = readStore('bs_users') || [];
        var owner = users.find(function (u) { return u.id === car.ownerId; });
        if (owner) {
          if (!Array.isArray(owner.garageIds)) {
            owner.garageIds = [];
          }
          if (owner.garageIds.indexOf(car.id) === -1) {
            owner.garageIds.push(car.id);
            owner.updatedAt = now;
            writeStore('bs_users', users);
          }
        }
      }

      return car;
    });
  }

  /**
   * Delete a car by id.
   * Also removes the car id from its owner's garageIds.
   */
  function deleteCar(id) {
    return asyncOp(function () {
      var cars = readStore('bs_cars') || [];
      var car = cars.find(function (c) { return c.id === id; });
      if (!car) return;

      // Remove from cars list
      cars = cars.filter(function (c) { return c.id !== id; });
      writeStore('bs_cars', cars);

      // Remove from owner garageIds
      if (car.ownerId) {
        var users = readStore('bs_users') || [];
        var owner = users.find(function (u) { return u.id === car.ownerId; });
        if (owner && Array.isArray(owner.garageIds)) {
          owner.garageIds = owner.garageIds.filter(function (gid) { return gid !== id; });
          owner.updatedAt = new Date().toISOString();
          writeStore('bs_users', users);
        }
      }
    });
  }

  // ─── Users ──────────────────────────────────────────────────────────

  function getUserById(id) {
    return asyncOp(function () {
      var users = readStore('bs_users') || [];
      var user = users.find(function (u) { return u.id === id; });
      return user || null;
    });
  }

  function getCurrentUser() {
    return asyncOp(function () {
      var currentId = localStorage.getItem('bs_current_user');
      if (!currentId) return null;
      var users = readStore('bs_users') || [];
      var user = users.find(function (u) { return u.id === currentId; });
      return user || null;
    });
  }

  function saveUser(user) {
    return asyncOp(function () {
      var users = readStore('bs_users') || [];
      var now = new Date().toISOString();
      var isNew = !user.id;

      if (isNew) {
        user.id = generateId('user');
        user.createdAt = now;
      }
      user.updatedAt = now;

      var idx = users.findIndex(function (u) { return u.id === user.id; });
      if (idx === -1) {
        users.push(user);
      } else {
        users[idx] = user;
      }
      writeStore('bs_users', users);

      return user;
    });
  }

  // ─── Initialization ─────────────────────────────────────────────────

  /**
   * Seeds localStorage with mock data if not already initialized.
   * Requires window.BuildSheet.MockData to be loaded first.
   */
  function initMockData() {
    return asyncOp(function () {
      if (localStorage.getItem('bs_initialized') === 'true') return;

      var mock = window.BuildSheet.MockData;
      if (!mock) {
        throw new Error('BuildSheet.MockData must be loaded before calling initMockData()');
      }

      writeStore('bs_users', mock.getUsers());
      writeStore('bs_cars', mock.getCars());
      localStorage.setItem('bs_current_user', 'user_001');
      localStorage.setItem('bs_initialized', 'true');
    });
  }

  /**
   * Clears all BuildSheet data and re-seeds from mock data.
   */
  function resetData() {
    return asyncOp(function () {
      localStorage.removeItem('bs_cars');
      localStorage.removeItem('bs_users');
      localStorage.removeItem('bs_current_user');
      localStorage.removeItem('bs_initialized');
    }).then(function () {
      return initMockData();
    });
  }

  // ─── Expose ─────────────────────────────────────────────────────────

  window.BuildSheet.Data = {
    getAllCars: getAllCars,
    getCarById: getCarById,
    getCarsByUser: getCarsByUser,
    getFeaturedCars: getFeaturedCars,
    getTrendingCars: getTrendingCars,
    getNewCars: getNewCars,
    saveCar: saveCar,
    deleteCar: deleteCar,
    getUserById: getUserById,
    getCurrentUser: getCurrentUser,
    saveUser: saveUser,
    initMockData: initMockData,
    resetData: resetData
  };
})();
