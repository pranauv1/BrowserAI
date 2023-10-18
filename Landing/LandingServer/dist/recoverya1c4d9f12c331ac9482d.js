/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/recovery.scss":
/*!***************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/recovery.scss ***!
  \***************************************************************************************************************/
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
  background-color: #EFEFF3;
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
  font-size: 0.9em;
  text-align: center;
  background: #ff7070;
  color: #EFEFF3;
  border-radius: 8px;
  z-index: 2;
  position: fixed;
  top: 10px;
  justify-content: center;
  left: 50%;
  transform: translateX(-50%);
  display: none;
  /*block*/
}

#auth-container {
  min-height: 90vh;
  width: 80vw;
  background-color: #F6ECDB;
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
#auth-container .auth-area .auth-type {
  font-size: 2.2em;
  font-weight: 700;
  margin-top: 30px;
  font-family: "Segoe UI", sans-serif, Georgia;
}
#auth-container .auth-area .auth-desc {
  font-size: 1.1em;
  font-weight: 500;
  margin-top: -20px;
}
#auth-container .auth-area .auth-fields {
  width: 300px;
  margin-top: 45px;
}
#auth-container .auth-area .auth-fields .form-title {
  font-size: 0.85em;
  font-weight: 400;
}
#auth-container .auth-area .auth-fields .form-inputs {
  margin-top: -10px;
  margin-left: 20px;
  border: 2px solid #2E333D;
  border-radius: 8px;
  height: 30px;
  width: 260px;
  background-color: #F6ECDB;
}
#auth-container .auth-area .auth-fields .auth-loading {
  height: 30px;
  width: 30px;
  margin-left: auto;
  margin-right: auto;
  margin-top: 60px;
  display: none;
  /*block*/
}
#auth-container .auth-area .auth-fields .submit-btn {
  border: none;
  margin-top: 80px;
  border-radius: 18px;
  height: 35px;
  width: 160px;
  background: #131313;
  color: #EFEFF3;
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
#auth-container .auth-area .auth-fields .submit-btn:hover {
  background-color: #325DFF;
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
  color: #EFEFF3;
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
  background-color: #2E333D;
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
@media (min-width: 1401px) {
  /* Styles applied when the width exceeds 1400, mostly larger monitors just apply fixed widths*/
  #auth-container .auth-area {
    margin-left: 80px;
    padding-top: 60px;
  }
}
@media (max-width: 800px) {
  /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/
  #auth-container .auth-area {
    margin-left: auto;
    margin-right: auto;
    padding-left: 40px;
    padding-right: 40px;
  }
  #auth-container .demo-area {
    display: none;
  }
}
@media (max-width: 660px) {
  /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/
  html,
  body {
    padding: 0;
    margin: 0;
    overflow-x: hidden;
  }
  .snack-msg {
    width: 80vw;
  }
  #auth-container {
    width: 92vw;
    height: 92vh;
    display: flex;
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
  #auth-container .auth-area .auth-fields {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 10px;
  }
  #auth-container .auth-area .auth-fields .form-inputs {
    margin-left: 0;
  }
  #auth-container .auth-area .auth-fields .submit-btn {
    top: 0;
    left: 0;
    transform: none;
    margin-top: 20px;
    margin-bottom: 10px;
  }
  #auth-container .auth-area .auth-fields .google-btn {
    margin-top: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/styles/recovery.scss"],"names":[],"mappings":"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","sourcesContent":["@import 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,700;1,200&display=swap';\r\n\r\n$font-family-base: 'Archivo', Arial, sans-serif;\r\n$font-family-second: 'Segoe UI', sans-serif, Georgia;\r\n$blackColor: #131313;\r\n$darkBlueColor: #202637;\r\n$blueColor: #325DFF;\r\n$chatBubbleBlueColor: #6b8afd;\r\n$chatBubbleBlackColor: #2E333D;\r\n$whiteColor: #EFEFF3;\r\n$beigeColor: #F6ECDB;\r\n$greyColor: #848484;\r\n$errorRed: #ff7070;\r\n\r\nhtml,\r\nbody {\r\n    margin: 0;\r\n    padding: 0;\r\n    font-family: $font-family-base;\r\n    color: $darkBlueColor;\r\n    background-color: $whiteColor;\r\n    display: block;\r\n}\r\n\r\na {\r\n    color: inherit;\r\n    text-decoration: inherit;\r\n}\r\n\r\n.snack-msg {\r\n    max-width: 90vw;\r\n    padding: 10px;\r\n    padding-top: 6px;\r\n    padding-bottom: 6px;\r\n    font-size: 0.9em;\r\n    text-align: center;\r\n    background: $errorRed;\r\n    color: $whiteColor;\r\n    border-radius: 8px;\r\n    z-index: 2;\r\n    position: fixed;\r\n    top: 10px;\r\n    justify-content: center;\r\n    left: 50%;\r\n    transform: translateX(-50%);\r\n    display: none;\r\n    /*block*/\r\n}\r\n\r\n#auth-container {\r\n    min-height: 90vh;\r\n    width: 80vw;\r\n    background-color: $beigeColor;\r\n    border-radius: 25px;\r\n    position: absolute;\r\n    top: 50%;\r\n    left: 50%;\r\n    transform: translate(-50%, -50%);\r\n    display: flex;\r\n\r\n    .auth-area {\r\n        padding-left: 40px;\r\n        padding-right: 25px;\r\n        width: 40vw;\r\n\r\n        .auth-type {\r\n            font-size: 2.2em;\r\n            font-weight: 700;\r\n            margin-top: 30px;\r\n            font-family: $font-family-second;\r\n        }\r\n\r\n        .auth-desc {\r\n            font-size: 1.1em;\r\n            font-weight: 500;\r\n            margin-top: -20px;\r\n        }\r\n\r\n        .auth-fields {\r\n            width: 300px;\r\n            margin-top: 45px;\r\n\r\n            .form-title {\r\n                font-size: 0.85em;\r\n                font-weight: 400;\r\n            }\r\n\r\n            .form-inputs {\r\n                margin-top: -10px;\r\n                margin-left: 20px;\r\n                border: 2px solid $chatBubbleBlackColor;\r\n                border-radius: 8px;\r\n                height: 30px;\r\n                width: 260px;\r\n                background-color: $beigeColor;\r\n            }\r\n\r\n            .auth-loading {\r\n                height: 30px;\r\n                width: 30px;\r\n                margin-left: auto;\r\n                margin-right: auto;\r\n                margin-top: 60px;\r\n                display: none;\r\n                /*block*/\r\n            }\r\n\r\n            .submit-btn {\r\n                border: none;\r\n                margin-top: 80px;\r\n                border-radius: 18px;\r\n                height: 35px;\r\n                width: 160px;\r\n                background: $blackColor;\r\n                color: $whiteColor;\r\n                font-family: $font-family-second;\r\n                font-weight: 700;\r\n                font-size: 0.8em;\r\n                position: relative;\r\n                top: 50%;\r\n                left: 50%;\r\n                transform: translate(-50%, -50%);\r\n                cursor: pointer;\r\n                display: block;\r\n            }\r\n\r\n            .submit-btn:hover {\r\n                background-color: $blueColor;\r\n            }\r\n        }\r\n\r\n        .form-navigations {\r\n            width: 340px;\r\n            max-height: 20px;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: space-between;\r\n            position: absolute;\r\n            bottom: 8px;\r\n            font-size: 0.8em;\r\n\r\n            .form-nav-btns:hover {\r\n                font-weight: 600;\r\n                cursor: pointer;\r\n            }\r\n        }\r\n    }\r\n\r\n    .demo-area {\r\n        width: 30vw;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n\r\n        .sample {\r\n            margin-left: 4vw;\r\n\r\n            .smaple-chats-bg {\r\n                height: 76vh;\r\n                width: 24vw;\r\n                background-color: $blackColor;\r\n                opacity: 0.92;\r\n                border-radius: 40px;\r\n\r\n                .smaple-chats {\r\n                    padding-top: 32px;\r\n                    padding-bottom: 32px;\r\n                    width: 24vw;\r\n                    height: 64vh;\r\n                    margin-left: -18px;\r\n                    color: $whiteColor;\r\n                }\r\n\r\n                .smaple-chats li {\r\n                    padding: 10px;\r\n                    font-size: 0.85em;\r\n                    list-style: none;\r\n                    min-height: 16px;\r\n                    max-width: 44vh;\r\n                    font-weight: normal;\r\n                }\r\n\r\n                .smaple-usr-msg {\r\n                    border-radius: 15px;\r\n                    border-bottom-right-radius: 3px;\r\n                    float: right;\r\n                    margin-top: 4px;\r\n                    margin-bottom: 4px;\r\n                    background-color: $chatBubbleBlueColor;\r\n                }\r\n\r\n                .smaple-ai-msg {\r\n                    border-radius: 15px;\r\n                    border-top-left-radius: 3px;\r\n                    float: left;\r\n                    margin-top: 4px;\r\n                    margin-bottom: 4px;\r\n                    margin-left: -40px;\r\n                    background-color: $chatBubbleBlackColor;\r\n                }\r\n            }\r\n        }\r\n    }\r\n}\r\n\r\n/* Loading Circle */\r\n.loading-circ {\r\n    border-radius: 50%;\r\n    width: 20px;\r\n    height: 20px;\r\n    border: 3.8px solid $greyColor;\r\n    border-top-color: $chatBubbleBlueColor;\r\n    animation: spin 1s infinite linear;\r\n\r\n    &--double {\r\n        border-style: double;\r\n        border-width: .5rem;\r\n    }\r\n}\r\n\r\n@keyframes spin {\r\n    0% {\r\n        transform: rotate(0deg);\r\n    }\r\n\r\n    100% {\r\n        transform: rotate(360deg);\r\n    }\r\n}\r\n\r\n\r\n@media (min-width: 1401px) {\r\n\r\n    /* Styles applied when the width exceeds 1400, mostly larger monitors just apply fixed widths*/\r\n    #auth-container {\r\n        .auth-area {\r\n            margin-left: 80px;\r\n            padding-top: 60px;\r\n        }\r\n    }\r\n\r\n}\r\n\r\n@media (max-width: 800px) {\r\n\r\n    /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/\r\n    #auth-container {\r\n        .auth-area {\r\n            margin-left: auto;\r\n            margin-right: auto;\r\n            padding-left: 40px;\r\n            padding-right: 40px;\r\n        }\r\n\r\n        .demo-area {\r\n            display: none;\r\n        }\r\n    }\r\n}\r\n\r\n@media (max-width: 660px) {\r\n\r\n    /* Styles applied when the width is less than 800px, most likely mobiles and tablets*/\r\n\r\n    html,\r\n    body {\r\n        padding: 0;\r\n        margin: 0;\r\n        overflow-x: hidden;\r\n    }\r\n\r\n    .snack-msg {\r\n        width: 80vw;\r\n    }\r\n\r\n    #auth-container {\r\n        width: 92vw;\r\n        height: 92vh;\r\n        display: flex;\r\n        align-items: center;\r\n        justify-content: center;\r\n\r\n        .auth-area {\r\n            width: 80vw;\r\n            display: flex;\r\n            flex-direction: column;\r\n            align-items: center;\r\n            justify-content: center;\r\n            text-align: center;\r\n\r\n            .auth-fields {\r\n                display: flex;\r\n                flex-direction: column;\r\n                align-items: center;\r\n                justify-content: center;\r\n                margin-bottom: 10px;\r\n\r\n                .form-inputs {\r\n                    margin-left: 0;\r\n                }\r\n\r\n                .submit-btn {\r\n                    top: 0;\r\n                    left: 0;\r\n                    transform: none;\r\n                    margin-top: 20px;\r\n                    margin-bottom: 10px;\r\n                }\r\n\r\n                .google-btn {\r\n                    margin-top: 20px;\r\n                }\r\n            }\r\n        }\r\n    }\r\n}"],"sourceRoot":""}]);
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

/***/ "./src/styles/recovery.scss":
/*!**********************************!*\
  !*** ./src/styles/recovery.scss ***!
  \**********************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_recovery_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!../../node_modules/sass-loader/dist/cjs.js!./recovery.scss */ "./node_modules/css-loader/dist/cjs.js!./node_modules/sass-loader/dist/cjs.js!./src/styles/recovery.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_recovery_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_recovery_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_recovery_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_recovery_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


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
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!*************************!*\
  !*** ./src/recovery.js ***!
  \*************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_recovery_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/recovery.scss */ "./src/styles/recovery.scss");
/* harmony import */ var _commFuncts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./commFuncts */ "./src/commFuncts.js");




const API_URL_RECOVERY = "https://api.browserai.app/recover";

//Form Elements
const emailInput = document.querySelector('.email-input');
const loadingIcon = document.querySelector('.auth-loading');
const recoverBtn = document.querySelector('.recover-btn');

const emailFilter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

async function tryRecovery(email) {
    try {
        //Show loading indications
        loadingIcon.style.display = "block";
        recoverBtn.style.display = "none";

        const response = await fetch(API_URL_RECOVERY, {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({ "email": email })
        });
        if (response.ok) {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(false, "You will receive an email with account recovery instructions shortly.", 8);
            //Redirect user to login after the snack message
            setTimeout(function () {
                window.location.href = "login";
            }, 8000);
        } else {
            if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else if (response.status === 404) {
                throw new Error("USER_NOT_FOUND");
            } else if (response.status === 403) {
                throw new Error("USER_BLOCKED");
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.status);
            }
        }
    } catch (e) {
        if (e.message === '500s') {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Something went wrong in the server! Please try again later.", 4);
        } else if (e.message === "USER_NOT_FOUND") {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "This email is not registered, Please signup!", 6);
        } else if (e.message === "USER_BLOCKED") {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "This user is blocked, Please contact us via email to recover this account.", 6);
        } else {
            (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Something went wrong! Please try again later.", 4);
        }
    }
    //Hide loading indications
    loadingIcon.style.display = "none";
    recoverBtn.style.display = "block";
}

emailInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        recoverBtn.click();
    }
});

recoverBtn.addEventListener('click', () => {
    if (!emailFilter.test(emailInput.value)) {
        emailInput.focus();
        (0,_commFuncts__WEBPACK_IMPORTED_MODULE_1__.showSnack)(true, "Please enter a valid email!", 3);
    } else {
        tryRecovery(emailInput.value.toLowerCase());
    }
});

function updateChatSample() {
    //Based on screen size removes last message from the sample chat demo
    if (window.innerHeight < 863) {
        //Remove last one element from smaple-chats
        const sampleChatBox = document.querySelector('.smaple-chats');
        sampleChatBox.lastElementChild.remove();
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
//# sourceMappingURL=recoverya1c4d9f12c331ac9482d.js.map