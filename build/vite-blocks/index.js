(function(_,f,s,a){"use strict";var d=document.createElement("style");d.textContent=`.wp-block-create-block-vite-blocks{background-color:#21759b;color:#fff;padding:2px}
/*$vite$:1*/`,document.head.appendChild(d);var p={exports:{}},l={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x=f,v=Symbol.for("react.element"),y=Symbol.for("react.fragment"),g=Object.prototype.hasOwnProperty,j=x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function m(n,e,o){var r,c={},i=null,u=null;o!==void 0&&(i=""+o),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(u=e.ref);for(r in e)g.call(e,r)&&!h.hasOwnProperty(r)&&(c[r]=e[r]);if(n&&n.defaultProps)for(r in e=n.defaultProps,e)c[r]===void 0&&(c[r]=e[r]);return{$$typeof:v,type:n,key:i,ref:u,props:c,_owner:j.current}}l.Fragment=y,l.jsx=m,l.jsxs=m,p.exports=l;var t=p.exports;function k({attributes:n,setAttributes:e}){const{imageUrl:o}=n;return t.jsxs(t.Fragment,{children:[t.jsx(s.InspectorControls,{children:t.jsx(a.PanelBody,{title:"Select Image",children:t.jsx(s.MediaUpload,{render:({open:r})=>t.jsx(a.Button,{onClick:r,variant:"secondary",children:o?"Replace Image":"Select Image"}),onSelect:r=>e({imageUrl:r.url}),allowedTypes:["image"]})})}),t.jsx("div",{...s.useBlockProps(),children:o?t.jsx("img",{src:o,alt:""}):t.jsx("p",{children:"Select an image in the sidebar"})})]})}function b({attributes:n}){const{imageUrl:e}=n;return t.jsxs("div",{...s.useBlockProps.save(),children:[e?t.jsx("img",{src:e,alt:""}):t.jsx("p",{children:"No image selected"}),";"]})}const R={name:"create-block/vite-blocks"};_.registerBlockType(R.name,{edit:k,save:b})})(wp.blocks,React,wp.blockEditor,wp.components);
