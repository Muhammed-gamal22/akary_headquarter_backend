const express = require('express');
const { addCompany, getCompanies, getCompany, deleteCompany, getLatestCompany,
    getCompanyStatus, updateCompany, updateCompanyStatus, getCompanyPackages,
    createUser, getUsers, companyUserLogin, registerCompany, getPlatformStatics } = require('../../controller/Companies/companyController');
const companyRouter = express.Router();
const { protect } = require("../../controller/Headquarter/headquarterController")
const companyPackagesRouter = express.Router();
const companyStatusRouter = express.Router();
companyRouter.route("/platform-statics").get(getPlatformStatics)
companyRouter.route("/get-public-companies").get(getCompanies)
companyRouter.route("/get-latest").get(protect, getLatestCompany, getCompanies);
companyPackagesRouter.route("/").get(protect, getCompanyPackages);
companyPackagesRouter.route("/public").get(getCompanyPackages)
companyRouter.route("/").post(protect, addCompany).get(protect, getCompanies);
companyRouter.route("/register-company").post(registerCompany)
companyRouter.route("/login").post(companyUserLogin)
companyRouter.route("/:id").get(protect, getCompany).delete(protect, deleteCompany).patch(protect, updateCompany).patch(protect, updateCompanyStatus);
companyStatusRouter.route("/").get(protect, getCompanyStatus)
companyStatusRouter.route("/public").get(getCompanyStatus)
companyRouter.route("/users").post(protect, createUser)
companyRouter.route("/:id/users").get(protect, getUsers)

module.exports = {
    companyRouter,
    companyStatusRouter,
    companyPackagesRouter,
}