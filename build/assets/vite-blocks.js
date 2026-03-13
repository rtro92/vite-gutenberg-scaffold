(function(f,_,k,l){"use strict";var s=document.createElement("style");s.textContent=`.wp-block-create-block-vite-blocks{background-color:#21759b;color:#fff;padding:2px}.wp-block-create-block-vite-blocks{border:1px dotted #f00}
/*$vite$:1*/`,document.head.appendChild(s);var i={exports:{}},r={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m=_,v=Symbol.for("react.element"),b=Symbol.for("react.fragment"),x=Object.prototype.hasOwnProperty,y=m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function p(o,e,a){var t,n={},c=null,d=null;a!==void 0&&(c=""+a),e.key!==void 0&&(c=""+e.key),e.ref!==void 0&&(d=e.ref);for(t in e)x.call(e,t)&&!h.hasOwnProperty(t)&&(n[t]=e[t]);if(o&&o.defaultProps)for(t in e=o.defaultProps,e)n[t]===void 0&&(n[t]=e[t]);return{$$typeof:v,type:o,key:c,ref:d,props:n,_owner:y.current}}r.Fragment=b,r.jsx=p,r.jsxs=p,i.exports=r;var u=i.exports;function w(){return u.jsx("p",{...l.useBlockProps(),children:k.__("Vite Blocks – hello from the editor!","vite-blocks")})}function E(){return u.jsx("p",{...l.useBlockProps.save(),children:"Vite Blocks – hello from the saved content!"})}const R={name:"create-block/vite-blocks"};f.registerBlockType(R.name,{edit:w,save:E})})(wp.blocks,React,wp.i18n,wp.blockEditor);
