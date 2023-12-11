/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/signup.scss":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/signup.scss ***!
  \*************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.push([module.id, "@import url(https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,700;1,200&display=swap);"]);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `html,
body {
  margin: 0;
  padding: 0;
  font-family: "Archivo", Arial, sans-serif;
  color: #202637;
  background-color: #efeff3;
  display: block;
}

a {
  color: inherit;
  text-decoration: inherit;
}

.snack-msg {
  max-width: 90vw;
  padding: 10px;
  padding-top: 6px;
  padding-bottom: 6px;
  padding-top: 4px;
  padding-bottom: 4px;
  font-size: 0.9em;
  text-align: center;
  background: #ff7070;
  color: #efeff3;
  border-radius: 8px;
  z-index: 2;
  position: fixed;
  top: 10px;
  justify-content: center;
  left: 50%;
  transform: translateX(-50%);
  font-family: "Segoe UI", sans-serif, Georgia;
  display: none;
  /*block*/
}

#auth-container {
  min-height: 90vh;
  width: 80vw;
  background-color: #f6ecdb;
  border-radius: 25px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
}
#auth-container .auth-area {
  padding-left: 40px;
  padding-right: 25px;
  width: 40vw;
}
#auth-container .auth-area .form-fields {
  overflow-y: auto;
  margin-bottom: 40px;
}
#auth-container .auth-area .form-fields .auth-type {
  font-size: 2.2em;
  font-weight: 700;
  margin-top: 15px;
  font-family: "Segoe UI", sans-serif, Georgia;
}
#auth-container .auth-area .form-fields .auth-desc {
  font-size: 1.1em;
  font-weight: 500;
  margin-top: -20px;
}
#auth-container .auth-area .form-fields .auth-details {
  font-size: 0.8em;
  color: #848484;
  font-style: italic;
  margin-top: 24px;
  margin-left: 20px;
}
#auth-container .auth-area .form-fields .auth-details .link-to-terms {
  text-decoration: underline;
}
#auth-container .auth-area .form-fields .auth-fields {
  width: 300px;
  margin-top: 25px;
}
#auth-container .auth-area .form-fields .auth-fields .form-title {
  font-size: 0.85em;
  font-weight: 400;
}
#auth-container .auth-area .form-fields .auth-fields .form-inputs {
  margin-top: -10px;
  margin-left: 20px;
  border: 2px solid #2e333d;
  border-radius: 8px;
  height: 30px;
  width: 260px;
  background-color: #f6ecdb;
}
#auth-container .auth-area .form-fields .auth-fields .auth-loading {
  height: 30px;
  width: 30px;
  margin-left: auto;
  margin-right: auto;
  margin-top: 25px;
  display: none;
  /*block*/
}
#auth-container .auth-area .form-fields .auth-fields .submit-btn {
  border: none;
  margin-top: 25px;
  border-radius: 18px;
  height: 35px;
  width: 140px;
  background: #131313;
  color: #efeff3;
  font-family: "Segoe UI", sans-serif, Georgia;
  font-weight: 700;
  font-size: 0.8em;
  position: relative;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  display: block;
}
#auth-container .auth-area .form-fields .auth-fields .submit-btn:hover {
  background-color: #325dff;
}
#auth-container .auth-area .form-fields .auth-fields .or-option::before {
  content: " ";
  display: block;
  height: 0.6px;
  width: 110px;
  position: absolute;
  top: 50%;
  left: 0%;
  margin-left: 20px;
  background: #848484;
}
#auth-container .auth-area .form-fields .auth-fields .or-option {
  position: relative;
  color: #848484;
  text-align: center;
  font-style: italic;
  font-size: 0.9em;
}
#auth-container .auth-area .form-fields .auth-fields .or-option::after {
  content: " ";
  display: block;
  height: 0.6px;
  width: 110px;
  position: absolute;
  top: 50%;
  right: 0%;
  margin-right: 20px;
  background: #848484;
}
#auth-container .auth-area .form-fields .auth-fields .google-btn {
  border: 2px solid #131313;
  background-color: inherit;
  color: #202637;
  width: 180px;
  margin-top: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
}
#auth-container .auth-area .form-fields .auth-fields .google-btn #g-logo {
  width: 20px;
  height: 20px;
  margin-right: 10px;
}
#auth-container .auth-area .form-fields .auth-fields .google-btn:hover {
  border: none;
  background-color: #325dff;
  color: #efeff3;
}
#auth-container .auth-area .form-navigations {
  width: 340px;
  max-height: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  bottom: 8px;
  font-size: 0.8em;
}
#auth-container .auth-area .form-navigations .form-nav-btns:hover {
  font-weight: 600;
  cursor: pointer;
}
#auth-container .demo-area {
  width: 30vw;
  display: flex;
  align-items: center;
  justify-content: center;
}
#auth-container .demo-area .sample {
  margin-left: 4vw;
}
#auth-container .demo-area .sample .smaple-chats-bg {
  height: 76vh;
  width: 24vw;
  background-color: #131313;
  opacity: 0.92;
  border-radius: 40px;
}
#auth-container .demo-area .sample .smaple-chats-bg .smaple-chats {
  padding-top: 32px;
  padding-bottom: 32px;
  width: 24vw;
  height: 64vh;
  margin-left: -18px;
  color: #efeff3;
}
#auth-container .demo-area .sample .smaple-chats-bg .smaple-chats li {
  padding: 10px;
  font-size: 0.85em;
  list-style: none;
  min-height: 16px;
  max-width: 44vh;
  font-weight: normal;
}
#auth-container .demo-area .sample .smaple-chats-bg .smaple-usr-msg {
  border-radius: 15px;
  border-bottom-right-radius: 3px;
  float: right;
  margin-top: 4px;
  margin-bottom: 4px;
  background-color: #6b8afd;
}
#auth-container .demo-area .sample .smaple-chats-bg .smaple-ai-msg {
  border-radius: 15px;
  border-top-left-radius: 3px;
  float: left;
  margin-top: 4px;
  margin-bottom: 4px;
  margin-left: -40px;
  background-color: #2e333d;
}

/* Loading Circle */
.loading-circ {
  border-radius: 50%;
  width: 20px;
  height: 20px;
  border: 3.8px solid #848484;
  border-top-color: #6b8afd;
  animation: spin 1s infinite linear;
}
.loading-circ--double {
  border-style: double;
  border-width: 0.5rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
#unavailable-body {
  display: none;
  flex-direction: column;
  margin-top: 12vh;
  text-align: left;
  font-size: 1.2em;
  font-weight: 900;
  color: #202637;
  width: 90vw;
  margin-left: auto;
  margin-right: auto;
}
#unavailable-body .unavailable-desc {
  text-align: center;
  margin-top: 6vh;
  font-size: 0.8em;
}

@media (min-width: 1401px) {
  /* Styles applied when the width exceeds 1400, mostly larger monitors just apply fixed widths*/
  #auth-container .auth-area {
    margin-left: 80px;
    padding-top: 60px;
  }
}
@media (max-width: 800px) {
  /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/
  /* To enable signups -> Set auth-container display to flex, set unavailable-body display to none, and remove body background-color*/
  html,
  body {
    background-color: #f6ecdb;
  }
  #auth-container {
    display: none;
  }
  #auth-container .auth-area {
    margin-left: auto;
    margin-right: auto;
    padding-left: 40px;
    padding-right: 40px;
  }
  #auth-container .demo-area {
    display: none;
  }
  #unavailable-body {
    display: flex;
  }
}
@media (max-width: 660px) {
  /* Styles applied when the width is less than 660px, most likely mobiles*/
  /* To enable signups -> Set auth-container display to flex, set unavailable-body display to none, and remove body background-color*/
  html,
  body {
    padding: 0;
    margin: 0;
    overflow-x: hidden;
    background-color: #f6ecdb;
  }
  .snack-msg {
    width: 80vw;
  }
  #auth-container {
    width: 92vw;
    min-height: 92vh;
    display: none;
    align-items: center;
    justify-content: center;
  }
  #auth-container .auth-area {
    width: 80vw;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  #auth-container .auth-area .form-fields {
    margin-bottom: 10px;
  }
  #auth-container .auth-area .form-fields .auth-fields {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 25px;
  }
  #auth-container .auth-area .form-fields .auth-fields .form-inputs {
    margin-left: 0;
  }
  #auth-container .auth-area .form-fields .auth-fields .submit-btn {
    top: 0;
    left: 0;
    transform: none;
    margin-top: 20px;
    margin-bottom: 10px;
  }
  #auth-container .auth-area .form-fields .auth-fields .google-btn {
    margin-top: 20px;
    width: 185px;
  }
  #unavailable-body {
    display: flex;
  }
}`, "",{"version":3,"sources":["webpack://./src/styles/signup.scss"],"names":[],"mappings":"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","sourcesContent":["@import \"https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,700;1,200&display=swap\";\r\n\r\n$font-family-base: \"Archivo\", Arial, sans-serif;\r\n$font-family-second: \"Segoe UI\", sans-serif, Georgia;\r\n$blackColor: #131313;\r\n$darkBlueColor: #202637;\r\n$blueColor: #325dff;\r\n$chatBubbleBlueColor: #6b8afd;\r\n$chatBubbleBlackColor: #2e333d;\r\n$whiteColor: #efeff3;\r\n$beigeColor: #f6ecdb;\r\n$greyColor: #848484;\r\n$errorRed: #ff7070;\r\n\r\nhtml,\r\nbody {\r\n  margin: 0;\r\n  padding: 0;\r\n  font-family: $font-family-base;\r\n  color: $darkBlueColor;\r\n  background-color: $whiteColor;\r\n  display: block;\r\n}\r\n\r\na {\r\n  color: inherit;\r\n  text-decoration: inherit;\r\n}\r\n\r\n.snack-msg {\r\n  max-width: 90vw;\r\n  padding: 10px;\r\n  padding-top: 6px;\r\n  padding-bottom: 6px;\r\n  padding-top: 4px;\r\n  padding-bottom: 4px;\r\n  font-size: 0.9em;\r\n  text-align: center;\r\n  background: $errorRed;\r\n  color: $whiteColor;\r\n  border-radius: 8px;\r\n  z-index: 2;\r\n  position: fixed;\r\n  top: 10px;\r\n  justify-content: center;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  font-family: $font-family-second;\r\n  display: none;\r\n  /*block*/\r\n}\r\n\r\n#auth-container {\r\n  min-height: 90vh;\r\n  width: 80vw;\r\n  background-color: $beigeColor;\r\n  border-radius: 25px;\r\n  position: absolute;\r\n  top: 50%;\r\n  left: 50%;\r\n  transform: translate(-50%, -50%);\r\n  display: flex;\r\n\r\n  .auth-area {\r\n    padding-left: 40px;\r\n    padding-right: 25px;\r\n    width: 40vw;\r\n\r\n    .form-fields {\r\n      overflow-y: auto;\r\n      margin-bottom: 40px;\r\n\r\n      .auth-type {\r\n        font-size: 2.2em;\r\n        font-weight: 700;\r\n        margin-top: 15px;\r\n        font-family: $font-family-second;\r\n      }\r\n\r\n      .auth-desc {\r\n        font-size: 1.1em;\r\n        font-weight: 500;\r\n        margin-top: -20px;\r\n      }\r\n\r\n      .auth-details {\r\n        font-size: 0.8em;\r\n        color: $greyColor;\r\n        font-style: italic;\r\n        margin-top: 24px;\r\n        margin-left: 20px;\r\n\r\n        .link-to-terms {\r\n          text-decoration: underline;\r\n        }\r\n      }\r\n\r\n      .auth-fields {\r\n        width: 300px;\r\n        margin-top: 25px;\r\n\r\n        .form-title {\r\n          font-size: 0.85em;\r\n          font-weight: 400;\r\n        }\r\n\r\n        .form-inputs {\r\n          margin-top: -10px;\r\n          margin-left: 20px;\r\n          border: 2px solid $chatBubbleBlackColor;\r\n          border-radius: 8px;\r\n          height: 30px;\r\n          width: 260px;\r\n          background-color: $beigeColor;\r\n        }\r\n\r\n        .auth-loading {\r\n          height: 30px;\r\n          width: 30px;\r\n          margin-left: auto;\r\n          margin-right: auto;\r\n          margin-top: 25px;\r\n          display: none;\r\n          /*block*/\r\n        }\r\n\r\n        .submit-btn {\r\n          border: none;\r\n          margin-top: 25px;\r\n          border-radius: 18px;\r\n          height: 35px;\r\n          width: 140px;\r\n          background: $blackColor;\r\n          color: $whiteColor;\r\n          font-family: $font-family-second;\r\n          font-weight: 700;\r\n          font-size: 0.8em;\r\n          position: relative;\r\n          top: 50%;\r\n          left: 50%;\r\n          transform: translate(-50%, -50%);\r\n          cursor: pointer;\r\n          display: block;\r\n        }\r\n\r\n        .submit-btn:hover {\r\n          background-color: $blueColor;\r\n        }\r\n\r\n        .or-option::before {\r\n          content: \" \";\r\n          display: block;\r\n          height: 0.6px;\r\n          width: 110px;\r\n          position: absolute;\r\n          top: 50%;\r\n          left: 0%;\r\n          margin-left: 20px;\r\n          background: $greyColor;\r\n        }\r\n\r\n        .or-option {\r\n          position: relative;\r\n          color: $greyColor;\r\n          text-align: center;\r\n          font-style: italic;\r\n          font-size: 0.9em;\r\n        }\r\n\r\n        .or-option::after {\r\n          content: \" \";\r\n          display: block;\r\n          height: 0.6px;\r\n          width: 110px;\r\n          position: absolute;\r\n          top: 50%;\r\n          right: 0%;\r\n          margin-right: 20px;\r\n          background: $greyColor;\r\n        }\r\n\r\n        .google-btn {\r\n          border: 2px solid $blackColor;\r\n          background-color: inherit;\r\n          color: $darkBlueColor;\r\n          width: 180px;\r\n          margin-top: 35px;\r\n          display: flex;\r\n          align-items: center;\r\n          justify-content: center;\r\n\r\n          #g-logo {\r\n            width: 20px;\r\n            height: 20px;\r\n            margin-right: 10px;\r\n          }\r\n        }\r\n\r\n        .google-btn:hover {\r\n          border: none;\r\n          background-color: $blueColor;\r\n          color: $whiteColor;\r\n        }\r\n      }\r\n    }\r\n\r\n    .form-navigations {\r\n      width: 340px;\r\n      max-height: 20px;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      position: absolute;\r\n      bottom: 8px;\r\n      font-size: 0.8em;\r\n\r\n      .form-nav-btns:hover {\r\n        font-weight: 600;\r\n        cursor: pointer;\r\n      }\r\n    }\r\n  }\r\n\r\n  .demo-area {\r\n    width: 30vw;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n\r\n    .sample {\r\n      margin-left: 4vw;\r\n\r\n      .smaple-chats-bg {\r\n        height: 76vh;\r\n        width: 24vw;\r\n        background-color: $blackColor;\r\n        opacity: 0.92;\r\n        border-radius: 40px;\r\n\r\n        .smaple-chats {\r\n          padding-top: 32px;\r\n          padding-bottom: 32px;\r\n          width: 24vw;\r\n          height: 64vh;\r\n          margin-left: -18px;\r\n          color: $whiteColor;\r\n        }\r\n\r\n        .smaple-chats li {\r\n          padding: 10px;\r\n          font-size: 0.85em;\r\n          list-style: none;\r\n          min-height: 16px;\r\n          max-width: 44vh;\r\n          font-weight: normal;\r\n        }\r\n\r\n        .smaple-usr-msg {\r\n          border-radius: 15px;\r\n          border-bottom-right-radius: 3px;\r\n          float: right;\r\n          margin-top: 4px;\r\n          margin-bottom: 4px;\r\n          background-color: $chatBubbleBlueColor;\r\n        }\r\n\r\n        .smaple-ai-msg {\r\n          border-radius: 15px;\r\n          border-top-left-radius: 3px;\r\n          float: left;\r\n          margin-top: 4px;\r\n          margin-bottom: 4px;\r\n          margin-left: -40px;\r\n          background-color: $chatBubbleBlackColor;\r\n        }\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n/* Loading Circle */\r\n.loading-circ {\r\n  border-radius: 50%;\r\n  width: 20px;\r\n  height: 20px;\r\n  border: 3.8px solid $greyColor;\r\n  border-top-color: $chatBubbleBlueColor;\r\n  animation: spin 1s infinite linear;\r\n\r\n  &--double {\r\n    border-style: double;\r\n    border-width: 0.5rem;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  0% {\r\n    transform: rotate(0deg);\r\n  }\r\n\r\n  100% {\r\n    transform: rotate(360deg);\r\n  }\r\n}\r\n\r\n#unavailable-body {\r\n  display: none;\r\n  flex-direction: column;\r\n  margin-top: 12vh;\r\n  text-align: left;\r\n  font-size: 1.2em;\r\n  font-weight: 900;\r\n  color: $darkBlueColor;\r\n  width: 90vw;\r\n  margin-left: auto;\r\n  margin-right: auto;\r\n\r\n  .unavailable-desc {\r\n    text-align: center;\r\n    margin-top: 6vh;\r\n    font-size: 0.8em;\r\n  }\r\n}\r\n\r\n@media (min-width: 1401px) {\r\n  /* Styles applied when the width exceeds 1400, mostly larger monitors just apply fixed widths*/\r\n  #auth-container {\r\n    .auth-area {\r\n      margin-left: 80px;\r\n      padding-top: 60px;\r\n    }\r\n  }\r\n}\r\n\r\n@media (max-width: 800px) {\r\n  /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/\r\n\r\n  /* To enable signups -> Set auth-container display to flex, set unavailable-body display to none, and remove body background-color*/\r\n  html,\r\n  body {\r\n    background-color: $beigeColor;\r\n  }\r\n  \r\n  #auth-container {\r\n    display: none;\r\n    .auth-area {\r\n      margin-left: auto;\r\n      margin-right: auto;\r\n      padding-left: 40px;\r\n      padding-right: 40px;\r\n    }\r\n\r\n    .demo-area {\r\n      display: none;\r\n    }\r\n  }\r\n\r\n  #unavailable-body {\r\n    display: flex;\r\n  }\r\n}\r\n\r\n@media (max-width: 660px) {\r\n  /* Styles applied when the width is less than 660px, most likely mobiles*/\r\n\r\n  /* To enable signups -> Set auth-container display to flex, set unavailable-body display to none, and remove body background-color*/\r\n  html,\r\n  body {\r\n    padding: 0;\r\n    margin: 0;\r\n    overflow-x: hidden;\r\n    background-color: $beigeColor;\r\n  }\r\n\r\n  .snack-msg {\r\n    width: 80vw;\r\n  }\r\n\r\n  #auth-container {\r\n    width: 92vw;\r\n    min-height: 92vh;\r\n    display: none;\r\n    align-items: center;\r\n    justify-content: center;\r\n\r\n    .auth-area {\r\n      width: 80vw;\r\n      display: flex;\r\n      flex-direction: column;\r\n      align-items: center;\r\n      justify-content: center;\r\n      text-align: center;\r\n\r\n      .form-fields {\r\n        margin-bottom: 10px;\r\n\r\n        .auth-fields {\r\n          display: flex;\r\n          flex-direction: column;\r\n          align-items: center;\r\n          justify-content: center;\r\n          margin-bottom: 25px;\r\n\r\n          .form-inputs {\r\n            margin-left: 0;\r\n          }\r\n\r\n          .submit-btn {\r\n            top: 0;\r\n            left: 0;\r\n            transform: none;\r\n            margin-top: 20px;\r\n            margin-bottom: 10px;\r\n          }\r\n\r\n          .google-btn {\r\n            margin-top: 20px;\r\n            width: 185px;\r\n          }\r\n        }\r\n      }\r\n    }\r\n  }\r\n  #unavailable-body {\r\n    display: flex;\r\n  }\r\n}\r\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./src/styles/signup.scss":
/*!********************************!*\
  !*** ./src/styles/signup.scss ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_signup_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!../../node_modules/sass-loader/dist/cjs.js!./signup.scss */ "./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/signup.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_signup_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_signup_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_signup_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_signup_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/commFuncts.js":
/*!***************************!*\
  !*** ./src/commFuncts.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   showSnack: () => (/* binding */ showSnack)
/* harmony export */ });
//Snackbar
const snackMessage = document.querySelector('.snack-msg');
var hideSnackTimer;
function showSnack(isError, message, duration) {
    clearTimeout(hideSnackTimer);
    if (isError) {
        snackMessage.style.color = "#efeff3";
        snackMessage.style.backgroundColor = "#ff7070";
    } else {
        snackMessage.style.color = "#efeff3";
        snackMessage.style.backgroundColor = "#6b8afd";
    }
    snackMessage.innerText = message;
    snackMessage.style.display = "block";
    hideSnackTimer = setTimeout(() => {
        snackMessage.style.display = "none";
    }, duration * 1000);
}



/***/ }),

/***/ "./src/assets/google.png":
/*!*******************************!*\
  !*** ./src/assets/google.png ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "google.png";

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript)
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && !scriptUrl) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!***********************!*\
  !*** ./src/signup.js ***!
  \***********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_signup_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/signup.scss */ "./src/styles/signup.scss");
/* harmony import */ var _commFuncts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./commFuncts */ "./src/commFuncts.js");
/* harmony import */ var _assets_google_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/google.png */ "./src/assets/google.png");



const API_URL = "https://api.browserai.app";
const API_URL_GOOGLE_CALLBACK = "https://api.browserai.app/auth/google/callback";



const googleLogo = document.getElementById('g-logo');
googleLogo.src = _assets_google_png__WEBPACK_IMPORTED_MODULE_2__;

//Form Elements
const emailInput = document.querySelector('.email-input');
const nameInput = document.querySelector('.name-input');
const passInput = document.querySelector('.password-input');
const loadingIcon = document.querySelector('.auth-loading');
const signupBtn = document.querySelector('.sign-up-btn');

const emailFilter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
const passwordFilter = /^(?=.*[0-9])(?=.*[a-z]).*$/;

async function trySignup(email, password, name) {
    try {
        //Show loading indications
        loadingIcon.style.display = "block";
        signupBtn.style.display = "none";

        const response = await fetch(API_URL + "/signup", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({ "email": email, "password": password, "name": name })
        });
        if (response.ok) {
            //Call account page
            window.location.href = "account";
        } else {
            if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else if (response.status === 409) {
                throw new Error('USER_EXIST');
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.status);
            }
        }
    } catch (e) {
        if (e.message === '500s') {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Something went wrong in the server! Please try again later.", 4);
        } else if (e.message === "USER_EXIST") {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "User already exist! Please try logging in.", 4);
        } else {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Something went wrong! Please try again later.", 4);
        }
        //Hide loading indications
        loadingIcon.style.display = "none";
        signupBtn.style.display = "block";
    }
}

signupBtn.addEventListener('click', () => {
    if (!emailFilter.test(emailInput.value)) {
        emailInput.focus();
        (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Please enter a valid email!", 3);
    } else if (nameInput.value.length <= 3 || nameInput.value.length >= 10) {
        nameInput.focus();
        (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Name should be between 4 and 10 characters.", 5);
    } else if (passInput.value.length <= 5 || !passwordFilter.test(passInput.value)) {
        passInput.focus();
        (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Password should contain atleast 6 characters including atleaset 1 digit.", 5);
    } else {
        trySignup(emailInput.value.toLowerCase(), passInput.value, nameInput.value);
    }
});


//Google oAuth
const gSignInBtn = document.querySelector('.g-sign-up-btn');
gSignInBtn.addEventListener('click', async () => {

    //Get google client_id
    const response = await fetch(API_URL + "/auth/google", {
        method: "GET",
    });
    if (response.ok) {
        const data = await response.json();
        try {
            // Google's OAuth 2.0 endpoint for requesting an access token
            var oauth2Endpoint = 'https://accounts.google.com/o/oauth2/v2/auth';

            // Create <form> element to submit parameters to OAuth 2.0 endpoint.
            var form = document.createElement('form');
            form.setAttribute('method', 'GET'); // Send as a GET request.
            form.setAttribute('action', oauth2Endpoint);

            // Parameters to pass to OAuth 2.0 endpoint.
            var params = {
                'client_id': data.client_id,
                'redirect_uri': API_URL_GOOGLE_CALLBACK,
                'response_type': 'code',
                'scope': 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
                'include_granted_scopes': 'true',
                'state': 'pass-through value'
            };

            // Add form parameters as hidden input values.
            for (var p in params) {
                var input = document.createElement('input');
                input.setAttribute('type', 'hidden');
                input.setAttribute('name', p);
                input.setAttribute('value', params[p]);
                form.appendChild(input);
            }

            // Add form to page and submit it to open the OAuth 2.0 endpoint.
            document.body.appendChild(form);
            form.submit();

        } catch (e) {
            console.error('Error during Google OAuth:', e);
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, 'Something went wrong! Please try again later.', 4);
        }
    } else {
        console.error('Google oAuth Client ID Failed:', response.statusText);
        (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, 'Something went wrong! Please try again later.', 4);
    }
});

function isMobileTablet() {
    var check = false;
    (function (a) {
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4)))
            check = true;
    })(navigator.userAgent || navigator.vendor || window.opera);
    return check;
}

function updateChatSample() {
    //Based on screen size removes last message from the sample chat demo
    if (window.innerHeight < 863) {
        //Remove last one element from smaple-chats
        const sampleChatBox = document.querySelector('.smaple-chats');
        sampleChatBox.lastElementChild.remove();
    }

    //Disable signup for mobile/tablet devices
    if (isMobileTablet()) {
        //Site disabled for mobile/tablet devices
        document.body.style.backgroundColor = '$beigeColor';
        document.querySelector('#auth-container').style.display = 'none';
        document.querySelector('#unavailable-body').style.display = 'flex';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    updateChatSample();
});

window.addEventListener('resize', function () {
    updateChatSample();
});
})();

/******/ })()
;
//# sourceMappingURL=signup6ba7bb0a38478fe07284.js.map