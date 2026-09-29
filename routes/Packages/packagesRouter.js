const express = require('express');
const packagesRouter = express.Router();
const { getAllPackages, deletePackage, createPackage, getPackage, updatePackage } =
    require('../../controller/Packages/packagesController');
const { protect } = require("../../controller/Headquarter/headquarterController")

packagesRouter.route('/').get(getAllPackages).post(protect, createPackage);
packagesRouter.route('/:id').delete(protect, deletePackage).get(protect, getPackage).patch(protect, updatePackage);
module.exports = packagesRouter;
