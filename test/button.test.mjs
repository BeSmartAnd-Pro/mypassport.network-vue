import test from 'node:test';
import assert from 'node:assert/strict';
import {createSSRApp,h} from 'vue';
import {renderToString} from '@vue/server-renderer';
import {SignInButton} from '../dist/index.js';
test('Vue renders an accessible logo-only button',async()=>{
 const html=await renderToString(createSSRApp({render:()=>h(SignInButton,{href:'/login',logoSrc:'/logo.png',variant:'icon',dark:true})}));
 assert.match(html,/mypassport-signin--icon/);assert.match(html,/aria-label="Zaloguj się przez mypassport.network"/);assert.doesNotMatch(html,/<span/);
});
test('Vue renders a labelled button and escapes its attributes',async()=>{
 const html=await renderToString(createSSRApp({render:()=>h(SignInButton,{href:'/login?x="',logoSrc:'/logo.png'})}));assert.match(html,/<span>Zaloguj się przez mypassport.network<\/span>/);assert.match(html,/&quot;/);
});

test("Vue localizes the accessible logo-only label",async()=>{const html=await renderToString(createSSRApp({render:()=>h(SignInButton,{href:"/login",logoSrc:"/logo.png",variant:"icon",locale:"en-US"})}));assert.match(html,/aria-label="Log in with mypassport.network"/);});
