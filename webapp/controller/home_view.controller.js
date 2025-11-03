sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, MessageBox, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("app01.controller.home_view", {
        onInit: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("Routedashboard").attachPatternMatched(this._onObjectMatched, this);

            // Initialize the model
            var oUserModel = new JSONModel();
            this.getView().setModel(oUserModel, "oUserModel");
        },

        _onObjectMatched: function (oEvent) {
            var user_name = oEvent.getParameter("arguments").name;
            var pass_word = oEvent.getParameter("arguments").pass;
            this.getView().getModel("oUserModel").setProperty("/username", user_name);
            this.getView().getModel("oUserModel").setProperty("/password", pass_word);
        },

        onNavigateToList: function () {
            let username = this.getView().byId("_IDGenInput1").getValue().trim();
            let password = this.getView().byId("_IDGenInput2").getValue().trim();

            if (username === '' || password === '') {
                MessageBox.error("Invalid Username/Password");
                return; // Stop execution
            } else {
                let oModel = this.getView().getModel();
                oModel.read("/Employees", {
                    filters: [
                        new Filter("FirstName", FilterOperator.EQ, username),
                        new Filter("Extension", FilterOperator.EQ, password)
                    ],
                    success: function (oData) {
                        if (oData.results.length > 0) {
                            MessageBox.success("Correct credentials");
                            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                            oRouter.navTo("Routedashboard", {
                                name: username,
                                pass: password
                            });
                        } else {
                            MessageBox.error("Incorrect Username/Password");
                        }
                    }.bind(this),
                    error: function (oError) {
                        MessageBox.error("Failed to fetch data from Northwind Service");
                    }
                });
            }
        }
    });
});