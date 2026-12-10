// Firestore security rules tests. Run with the emulator:
//   npm i -D firebase-tools @firebase/rules-unit-testing firebase
//   npx firebase emulators:exec --only firestore --project demo-mowen "node tests/firestore-rules.test.js"
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');const fs=require('fs');
(async()=>{const env=await initializeTestEnvironment({projectId:'demo-mowen',firestore:{rules:fs.readFileSync(require('path').join(__dirname,'..','firestore.rules'),'utf8'),host:'127.0.0.1',port:8089}});
await env.withSecurityRulesDisabled(async c=>{await c.firestore().doc('couples/abc123').set({players:{u1:{n:'a'},u2:{n:'b'}},coins:5});await c.firestore().doc('couples/half01').set({players:{u1:{n:'a'}}});await c.firestore().doc('couples/abc123/chat/m1').set({x:'hi'})});
const u1=env.authenticatedContext('u1').firestore(),u3=env.authenticatedContext('u3').firestore(),anon=env.unauthenticatedContext().firestore();
const t=async(n,p)=>{try{await p;console.log('PASS',n)}catch(e){console.log('FAIL',n,e.message.slice(0,80));process.exitCode=1}};
await t('member reads room',assertSucceeds(u1.doc('couples/abc123').get()));
await t('member updates room',assertSucceeds(u1.doc('couples/abc123').update({coins:9})));
await t('member reads chat',assertSucceeds(u1.doc('couples/abc123/chat/m1').get()));
await t('member writes chat',assertSucceeds(u1.collection('couples/abc123/chat').add({x:'yo'})));
await t('member query chat',assertSucceeds(u1.collection('couples/abc123/chat').orderBy('x').limit(5).get()));
await t('stranger can get room by id (join)',assertSucceeds(u3.doc('couples/abc123').get()));
await t('stranger cannot update full room',assertFails(u3.doc('couples/abc123').update({coins:99})));
await t('stranger cannot join full room',assertFails(u3.doc('couples/abc123').update({players:{u1:{},u2:{},u3:{}}})));
await t('stranger cannot read chat',assertFails(u3.doc('couples/abc123/chat/m1').get()));
await t('stranger cannot write chat',assertFails(u3.collection('couples/abc123/chat').add({x:'hack'})));
await t('stranger cannot list rooms',assertFails(u3.collection('couples').get()));
await t('stranger joins half room',assertSucceeds(u3.doc('couples/half01').update({players:{u1:{n:'a'},u3:{n:'c'}}})));
await t('joiner cannot change other fields',assertFails(env.authenticatedContext('u4').firestore().doc('couples/half01').update({players:{u1:{},u3:{},u4:{}},coins:1})));
await t('anon cannot read',assertFails(anon.doc('couples/abc123').get()));
await t('create room as member',assertSucceeds(u3.doc('couples/new001').set({players:{u3:{n:'c'}}})));
await t('create room without me',assertFails(u3.doc('couples/new002').set({players:{u9:{}}})));
await t('delete room with two members denied',assertFails(u1.doc('couples/abc123').delete()));
await t('last member deletes own room',assertSucceeds(u3.doc('couples/new001').delete()));
await t('stranger cannot delete a one-member room',assertFails(u3.doc('couples/half01').delete().then(()=>env.authenticatedContext('u9').firestore().doc('couples/half01').delete())));
await t('own user doc',assertSucceeds(u1.doc('data/users/u1/me').set({code:'abc123'})));
await t('other user doc denied',assertFails(u3.doc('data/users/u1/me').get()));
await env.cleanup();})();
