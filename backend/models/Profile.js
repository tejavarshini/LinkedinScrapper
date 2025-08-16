const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: ':memory:', // Use in-memory database - data will be lost when server stops
  logging: false // Optional: disable SQL logging
});

const Profile = sequelize.define('Profile', {
  name: DataTypes.STRING,
  url: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  about: DataTypes.TEXT,
  bio: DataTypes.TEXT,
  bioLine: DataTypes.STRING,
  location: DataTypes.STRING,
  followerCount: DataTypes.STRING,
  connectionCount: DataTypes.STRING
});

// Sync without force to preserve data
sequelize.sync();

module.exports = Profile;
