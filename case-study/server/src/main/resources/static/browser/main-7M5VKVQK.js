var QM=Object.defineProperty,JM=Object.defineProperties;var eI=Object.getOwnPropertyDescriptors;var By=Object.getOwnPropertySymbols;var tI=Object.prototype.hasOwnProperty,nI=Object.prototype.propertyIsEnumerable;var Hy=(t,n,e)=>n in t?QM(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,x=(t,n)=>{for(var e in n||={})tI.call(n,e)&&Hy(t,e,n[e]);if(By)for(var e of By(n))nI.call(n,e)&&Hy(t,e,n[e]);return t},re=(t,n)=>JM(t,eI(n));var Os=[null],nd=[!1],Vr=1,iI=null,rt=Symbol("SIGNAL");function X(t){let n=Os[0];return Os[0]=t,n}function id(){return Os[0]}var nr={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function wi(t){if(nd[0])throw new Error("");let n=Os[0];if(n===null)return;n.consumerOnSignalRead(t);let e=n.producersTail;if(e!==void 0&&e.producer===t)return;let i,r=n.recomputing;if(r&&(i=e!==void 0?e.nextProducer:n.producers,i!==void 0&&i.producer===t)){n.producersTail=i,i.lastReadVersion=t.version,i.knownValidAtEpoch=Vr;return}let o=t.consumersTail;if(o!==void 0&&o.consumer===n&&(!r||o.knownValidAtEpoch===Vr))return;let a=Ko(n),s={producer:t,consumer:n,nextProducer:i,prevConsumer:void 0,knownValidAtEpoch:Vr,lastReadVersion:t.version,nextConsumer:void 0};n.producersTail=s,e!==void 0?e.nextProducer=s:n.producers=s,a&&Wy(t,s)}function zy(){Vr++}function ir(t){if(!(Ko(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Vr)){if(!t.producerMustRecompute(t)&&!Yo(t)){qo(t);return}t.producerRecomputeValue(t),qo(t)}}function bp(t){if(t.consumers===void 0)return;let n=nd[0];nd[0]=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||rI(i)}}finally{nd[0]=n}}function vp(){return Os[0]?.consumerAllowSignalWrites!==!1}function rI(t){t.dirty=!0,bp(t),t.consumerMarkedDirty?.(t)}function qo(t){t.dirty=!1,t.lastCleanEpoch=Vr}function Ci(t){return t&&Uy(t),X(t)}function Uy(t){if(t.producersTail?.knownValidAtEpoch===Vr){let n=t.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}t.producersTail=void 0,t.recomputing=!0}function rr(t,n){X(n),t&&$y(t)}function $y(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(Ko(t))do e=yp(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function Yo(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,i=n.lastReadVersion;if(i!==e.version||(ir(e),i!==e.version))return!0}return!1}function or(t){if(Ko(t)){let n=t.producers;for(;n!==void 0;)n=yp(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function Wy(t,n){let e=t.consumersTail,i=Ko(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!i)for(let r=t.producers;r!==void 0;r=r.nextProducer)Wy(r.producer,r)}function yp(t){let n=t.producer,e=t.nextProducer,i=t.nextConsumer,r=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:n.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(n.consumers=i,!Ko(n)){let o=n.producers;for(;o!==void 0;)o=yp(o)}return e}function Ko(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function Ps(t){iI?.(t)}function Fs(t,n){return Object.is(t,n)}function Ls(t,n){let e=Object.create(oI);e.computation=t,n!==void 0&&(e.equal=n);let i=()=>{if(ir(e),wi(e),e.value===bn)throw e.error;return e.value};return i[rt]=e,Ps(e),i}var jr=Symbol("UNSET"),Br=Symbol("COMPUTING"),bn=Symbol("ERRORED"),oI=re(x({},nr),{value:jr,dirty:!0,error:null,equal:Fs,kind:"computed",producerMustRecompute(t){return t.value===jr||t.value===Br},producerRecomputeValue(t){if(t.value===Br)throw new Error("");let n=t.value;t.value=Br;let e=Ci(t),i,r=!1;try{i=t.computation(),X(null),r=n!==jr&&n!==bn&&i!==bn&&t.equal(n,i)}catch(o){i=bn,t.error=o}finally{rr(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function aI(){throw new Error}var Gy=aI;function qy(t){Gy(t)}function _p(t){Gy=t}var sI=null;function xp(t,n){let e=Object.create(Zo);e.value=t,n!==void 0&&(e.equal=n);let i=()=>Yy(e);return i[rt]=e,Ps(e),[i,a=>ar(e,a),a=>rd(e,a)]}function Yy(t){return wi(t),t.value}function ar(t,n){vp()||qy(t),t.equal(t.value,n)||(t.value=n,lI(t))}function rd(t,n){vp()||qy(t),ar(t,n(t.value))}var Zo=re(x({},nr),{equal:Fs,value:void 0,kind:"signal"});function lI(t){t.version++,zy(),bp(t),sI?.(t)}var wp=re(x({},nr),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function Cp(t){if(t.dirty=!1,t.version>0&&!Yo(t))return;t.version++;let n=Ci(t);try{t.cleanup(),t.fn()}finally{rr(t,n)}}var Sp=[void 0];function od(){return Sp[0]}function ni(t){let n=Sp[0];return Sp[0]=t,n}var Ky=Symbol("NotFound");function Xo(t){return t===Ky||t?.name==="\u0275NotFound"}function Dp(t,n,e){let i=Object.create(cI);i.source=t,i.computation=n,e!=null&&(i.equal=e);let o=()=>{if(ir(i),wi(i),i.value===bn)throw i.error;return i.value};return o[rt]=i,Ps(i),o}function Ep(t,n){ir(t),ar(t,n),qo(t)}function Zy(t,n){if(ir(t),t.value===bn)throw t.error;rd(t,n),qo(t)}var cI=re(x({},nr),{value:jr,dirty:!0,error:null,equal:Fs,kind:"linkedSignal",producerMustRecompute(t){return t.value===jr||t.value===Br},producerRecomputeValue(t){if(t.value===Br)throw new Error("");let n=t.value;t.value=Br;let e=Ci(t),i,r=!1;try{let o=t.source(),a=n!==jr&&n!==bn,s=a?{source:t.sourceValue,value:n}:void 0;i=t.computation(o,s),t.sourceValue=o,X(null),r=a&&i!==bn&&t.equal(n,i)}catch(o){i=bn,t.error=o}finally{rr(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function Xy(t){let n=X(null);try{return t()}finally{X(n)}}function be(t){return typeof t=="function"}function Qo(t){let e=t(i=>{Error.call(i),i.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var ad=Qo(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function Hr(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var le=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(be(i))try{i()}catch(o){n=o instanceof ad?o.errors:[o]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let o of r)try{Qy(o)}catch(a){n=n??[],a instanceof ad?n=[...n,...a.errors]:n.push(a)}}if(n)throw new ad(n)}}add(n){var e;if(n&&n!==this)if(this.closed)Qy(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&Hr(e,n)}remove(n){let{_finalizers:e}=this;e&&Hr(e,n),n instanceof t&&n._removeParent(this)}};le.EMPTY=(()=>{let t=new le;return t.closed=!0,t})();var Mp=le.EMPTY;function sd(t){return t instanceof le||t&&"closed"in t&&be(t.remove)&&be(t.add)&&be(t.unsubscribe)}function Qy(t){be(t)?t():t.unsubscribe()}var On={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Jo={setTimeout(t,n,...e){let{delegate:i}=Jo;return i?.setTimeout?i.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Jo;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function ld(t){Jo.setTimeout(()=>{let{onUnhandledError:n}=On;if(n)n(t);else throw t})}function Vs(){}var Jy=Ip("C",void 0,void 0);function e_(t){return Ip("E",void 0,t)}function t_(t){return Ip("N",t,void 0)}function Ip(t,n,e){return{kind:t,value:n,error:e}}var zr=null;function ea(t){if(On.useDeprecatedSynchronousErrorHandling){let n=!zr;if(n&&(zr={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:i}=zr;if(zr=null,e)throw i}}else t()}function n_(t){On.useDeprecatedSynchronousErrorHandling&&zr&&(zr.errorThrown=!0,zr.error=t)}var Ur=class extends le{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,sd(n)&&n.add(this)):this.destination=mI}static create(n,e,i){return new Si(n,e,i)}next(n){this.isStopped?Np(t_(n),this):this._next(n)}error(n){this.isStopped?Np(e_(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?Np(Jy,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},dI=Function.prototype.bind;function kp(t,n){return dI.call(t,n)}var Tp=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(i){cd(i)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(i){cd(i)}else cd(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){cd(e)}}},Si=class extends Ur{constructor(n,e,i){super();let r;if(be(n)||!n)r={next:n??void 0,error:e??void 0,complete:i??void 0};else{let o;this&&On.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),r={next:n.next&&kp(n.next,o),error:n.error&&kp(n.error,o),complete:n.complete&&kp(n.complete,o)}):r=n}this.destination=new Tp(r)}};function cd(t){On.useDeprecatedSynchronousErrorHandling?n_(t):ld(t)}function uI(t){throw t}function Np(t,n){let{onStoppedNotification:e}=On;e&&Jo.setTimeout(()=>e(t,n))}var mI={closed:!0,next:Vs,error:uI,complete:Vs};var ta=typeof Symbol=="function"&&Symbol.observable||"@@observable";function on(t){return t}function dd(...t){return Rp(t)}function Rp(t){return t.length===0?on:t.length===1?t[0]:function(e){return t.reduce((i,r)=>r(i),e)}}var oe=class t{constructor(n){n&&(this._subscribe=n)}lift(n){let e=new t;return e.source=this,e.operator=n,e}subscribe(n,e,i){let r=pI(n)?n:new Si(n,e,i);return ea(()=>{let{operator:o,source:a}=this;r.add(o?o.call(r,a):a?this._subscribe(r):this._trySubscribe(r))}),r}_trySubscribe(n){try{return this._subscribe(n)}catch(e){n.error(e)}}forEach(n,e){return e=i_(e),new e((i,r)=>{let o=new Si({next:a=>{try{n(a)}catch(s){r(s),o.unsubscribe()}},error:r,complete:i});this.subscribe(o)})}_subscribe(n){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(n)}[ta](){return this}pipe(...n){return Rp(n)(this)}toPromise(n){return n=i_(n),new n((e,i)=>{let r;this.subscribe(o=>r=o,o=>i(o),()=>e(r))})}};oe.create=t=>new oe(t);function i_(t){var n;return(n=t??On.Promise)!==null&&n!==void 0?n:Promise}function fI(t){return t&&be(t.next)&&be(t.error)&&be(t.complete)}function pI(t){return t&&t instanceof Ur||fI(t)&&sd(t)}function Ap(t){return be(t?.lift)}function pe(t){return n=>{if(Ap(n))return n.lift(function(e){try{return t(e,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function me(t,n,e,i,r){return new Op(t,n,e,i,r)}var Op=class extends Ur{constructor(n,e,i,r,o,a){super(n),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=e?function(s){try{e(s)}catch(l){n.error(l)}}:super._next,this._error=r?function(s){try{r(s)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};function r_(){return pe((t,n)=>{let e=null;t._refCount++;let i=me(n,void 0,void 0,void 0,()=>{if(!t||t._refCount<=0||0<--t._refCount){e=null;return}let r=t._connection,o=e;e=null,r&&(!o||r===o)&&r.unsubscribe(),n.unsubscribe()});t.subscribe(i),i.closed||(e=t.connect())})}var js=class extends oe{constructor(n,e){super(),this.source=n,this.subjectFactory=e,this._subject=null,this._refCount=0,this._connection=null,Ap(n)&&(this.lift=n.lift)}_subscribe(n){return this.getSubject().subscribe(n)}getSubject(){let n=this._subject;return(!n||n.isStopped)&&(this._subject=this.subjectFactory()),this._subject}_teardown(){this._refCount=0;let{_connection:n}=this;this._subject=this._connection=null,n?.unsubscribe()}connect(){let n=this._connection;if(!n){n=this._connection=new le;let e=this.getSubject();n.add(this.source.subscribe(me(e,void 0,()=>{this._teardown(),e.complete()},i=>{this._teardown(),e.error(i)},()=>this._teardown()))),n.closed&&(this._connection=null,n=le.EMPTY)}return n}refCount(){return r_()(this)}};var na={schedule(t){let n=requestAnimationFrame,e=cancelAnimationFrame,{delegate:i}=na;i&&(n=i.requestAnimationFrame,e=i.cancelAnimationFrame);let r=n(o=>{e=void 0,t(o)});return new le(()=>e?.(r))},requestAnimationFrame(...t){let{delegate:n}=na;return(n?.requestAnimationFrame||requestAnimationFrame)(...t)},cancelAnimationFrame(...t){let{delegate:n}=na;return(n?.cancelAnimationFrame||cancelAnimationFrame)(...t)},delegate:void 0};var o_=Qo(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var D=class extends oe{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let e=new ud(this,this);return e.operator=n,e}_throwIfClosed(){if(this.closed)throw new o_}next(n){ea(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(n)}})}error(n){ea(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:e}=this;for(;e.length;)e.shift().error(n)}})}complete(){ea(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:e,isStopped:i,observers:r}=this;return e||i?Mp:(this.currentObservers=null,r.push(n),new le(()=>{this.currentObservers=null,Hr(r,n)}))}_checkFinalizedStatuses(n){let{hasError:e,thrownError:i,isStopped:r}=this;e?n.error(i):r&&n.complete()}asObservable(){let n=new oe;return n.source=this,n}};D.create=(t,n)=>new ud(t,n);var ud=class extends D{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,n)}error(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,i;return(i=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&i!==void 0?i:Mp}};var Ye=class extends D{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:i}=this;if(n)throw e;return this._throwIfClosed(),i}next(n){super.next(this._value=n)}};var Bs={now(){return(Bs.delegate||Date).now()},delegate:void 0};var $r=class extends D{constructor(n=1/0,e=1/0,i=Bs){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:o,_windowTime:a}=this;e||(i.push(n),!r&&i.push(o.now()+a)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:i,_buffer:r}=this,o=r.slice();for(let a=0;a<o.length&&!n.closed;a+=i?1:2)n.next(o[a]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,o=(r?1:2)*n;if(n<1/0&&o<i.length&&i.splice(0,i.length-o),!r){let a=e.now(),s=0;for(let l=1;l<i.length&&i[l]<=a;l+=2)s=l;s&&i.splice(0,s+1)}}};var md=class extends le{constructor(n,e){super()}schedule(n,e=0){return this}};var Hs={setInterval(t,n,...e){let{delegate:i}=Hs;return i?.setInterval?i.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=Hs;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var sr=class extends md{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var i;if(this.closed)return this;this.state=n;let r=this.id,o=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(o,r,e)),this.pending=!0,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,i=0){return Hs.setInterval(n.flush.bind(n,this),i)}recycleAsyncId(n,e,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return e;e!=null&&Hs.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(n,e);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let i=!1,r;try{this.work(n)}catch(o){i=!0,r=o||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=!1,Hr(i,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var hI=1,Pp,Fp={};function a_(t){return t in Fp?(delete Fp[t],!0):!1}var s_={setImmediate(t){let n=hI++;return Fp[n]=!0,Pp||(Pp=Promise.resolve()),Pp.then(()=>a_(n)&&t()),n},clearImmediate(t){a_(t)}};var{setImmediate:gI,clearImmediate:bI}=s_,zs={setImmediate(...t){let{delegate:n}=zs;return(n?.setImmediate||gI)(...t)},clearImmediate(t){let{delegate:n}=zs;return(n?.clearImmediate||bI)(t)},delegate:void 0};var fd=class extends sr{constructor(n,e){super(n,e),this.scheduler=n,this.work=e}requestAsyncId(n,e,i=0){return i!==null&&i>0?super.requestAsyncId(n,e,i):(n.actions.push(this),n._scheduled||(n._scheduled=zs.setImmediate(n.flush.bind(n,void 0))))}recycleAsyncId(n,e,i=0){var r;if(i!=null?i>0:this.delay>0)return super.recycleAsyncId(n,e,i);let{actions:o}=n;e!=null&&((r=o[o.length-1])===null||r===void 0?void 0:r.id)!==e&&(zs.clearImmediate(e),n._scheduled===e&&(n._scheduled=void 0))}};var ia=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,i){return new this.schedulerActionCtor(this,n).schedule(i,e)}};ia.now=Bs.now;var lr=class extends ia{constructor(n,e=ia.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let i;this._active=!0;do if(i=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,i){for(;n=e.shift();)n.unsubscribe();throw i}}};var pd=class extends lr{flush(n){this._active=!0;let e=this._scheduled;this._scheduled=void 0;let{actions:i}=this,r;n=n||i.shift();do if(r=n.execute(n.state,n.delay))break;while((n=i[0])&&n.id===e&&i.shift());if(this._active=!1,r){for(;(n=i[0])&&n.id===e&&i.shift();)n.unsubscribe();throw r}}};var hd=new pd(fd);var Us=new lr(sr),l_=Us;var gd=class extends sr{constructor(n,e){super(n,e),this.scheduler=n,this.work=e}requestAsyncId(n,e,i=0){return i!==null&&i>0?super.requestAsyncId(n,e,i):(n.actions.push(this),n._scheduled||(n._scheduled=na.requestAnimationFrame(()=>n.flush(void 0))))}recycleAsyncId(n,e,i=0){var r;if(i!=null?i>0:this.delay>0)return super.recycleAsyncId(n,e,i);let{actions:o}=n;e!=null&&e===n._scheduled&&((r=o[o.length-1])===null||r===void 0?void 0:r.id)!==e&&(na.cancelAnimationFrame(e),n._scheduled=void 0)}};var bd=class extends lr{flush(n){this._active=!0;let e;n?e=n.id:(e=this._scheduled,this._scheduled=void 0);let{actions:i}=this,r;n=n||i.shift();do if(r=n.execute(n.state,n.delay))break;while((n=i[0])&&n.id===e&&i.shift());if(this._active=!1,r){for(;(n=i[0])&&n.id===e&&i.shift();)n.unsubscribe();throw r}}};var vd=new bd(gd);var it=new oe(t=>t.complete());function yd(t){return t&&be(t.schedule)}function Lp(t){return t[t.length-1]}function _d(t){return be(Lp(t))?t.pop():void 0}function ii(t){return yd(Lp(t))?t.pop():void 0}function c_(t,n){return typeof Lp(t)=="number"?t.pop():n}function u_(t,n,e,i){function r(o){return o instanceof e?o:new e(function(a){a(o)})}return new(e||(e=Promise))(function(o,a){function s(d){try{c(i.next(d))}catch(m){a(m)}}function l(d){try{c(i.throw(d))}catch(m){a(m)}}function c(d){d.done?o(d.value):r(d.value).then(s,l)}c((i=i.apply(t,n||[])).next())})}function d_(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],i=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function Wr(t){return this instanceof Wr?(this.v=t,this):new Wr(t)}function m_(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(t,n||[]),r,o=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),r[Symbol.asyncIterator]=function(){return this},r;function a(f){return function(v){return Promise.resolve(v).then(f,m)}}function s(f,v){i[f]&&(r[f]=function(C){return new Promise(function(E,T){o.push([f,C,E,T])>1||l(f,C)})},v&&(r[f]=v(r[f])))}function l(f,v){try{c(i[f](v))}catch(C){p(o[0][3],C)}}function c(f){f.value instanceof Wr?Promise.resolve(f.value.v).then(d,m):p(o[0][2],f)}function d(f){l("next",f)}function m(f){l("throw",f)}function p(f,v){f(v),o.shift(),o.length&&l(o[0][0],o[0][1])}}function f_(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof d_=="function"?d_(t):t[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(o){e[o]=t[o]&&function(a){return new Promise(function(s,l){a=t[o](a),r(s,l,a.done,a.value)})}}function r(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var xd=(t=>t&&typeof t.length=="number"&&typeof t!="function");function wd(t){return be(t?.then)}function Cd(t){return be(t[ta])}function Sd(t){return Symbol.asyncIterator&&be(t?.[Symbol.asyncIterator])}function Dd(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function vI(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Ed=vI();function Md(t){return be(t?.[Ed])}function Id(t){return m_(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:i,done:r}=yield Wr(e.read());if(r)return yield Wr(void 0);yield yield Wr(i)}}finally{e.releaseLock()}})}function kd(t){return be(t?.getReader)}function Ge(t){if(t instanceof oe)return t;if(t!=null){if(Cd(t))return yI(t);if(xd(t))return _I(t);if(wd(t))return xI(t);if(Sd(t))return p_(t);if(Md(t))return wI(t);if(kd(t))return CI(t)}throw Dd(t)}function yI(t){return new oe(n=>{let e=t[ta]();if(be(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function _I(t){return new oe(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function xI(t){return new oe(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,ld)})}function wI(t){return new oe(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function p_(t){return new oe(n=>{SI(t,n).catch(e=>n.error(e))})}function CI(t){return p_(Id(t))}function SI(t,n){var e,i,r,o;return u_(this,void 0,void 0,function*(){try{for(e=f_(t);i=yield e.next(),!i.done;){let a=i.value;if(n.next(a),n.closed)return}}catch(a){r={error:a}}finally{try{i&&!i.done&&(o=e.return)&&(yield o.call(e))}finally{if(r)throw r.error}}n.complete()})}function Qt(t,n,e,i=0,r=!1){let o=n.schedule(function(){e(),r?t.add(this.schedule(null,i)):this.unsubscribe()},i);if(t.add(o),!r)return o}function Nd(t,n=0){return pe((e,i)=>{e.subscribe(me(i,r=>Qt(i,t,()=>i.next(r),n),()=>Qt(i,t,()=>i.complete(),n),r=>Qt(i,t,()=>i.error(r),n)))})}function Td(t,n=0){return pe((e,i)=>{i.add(t.schedule(()=>e.subscribe(i),n))})}function h_(t,n){return Ge(t).pipe(Td(n),Nd(n))}function g_(t,n){return Ge(t).pipe(Td(n),Nd(n))}function b_(t,n){return new oe(e=>{let i=0;return n.schedule(function(){i===t.length?e.complete():(e.next(t[i++]),e.closed||this.schedule())})})}function v_(t,n){return new oe(e=>{let i;return Qt(e,n,()=>{i=t[Ed](),Qt(e,n,()=>{let r,o;try{({value:r,done:o}=i.next())}catch(a){e.error(a);return}o?e.complete():e.next(r)},0,!0)}),()=>be(i?.return)&&i.return()})}function Rd(t,n){if(!t)throw new Error("Iterable cannot be null");return new oe(e=>{Qt(e,n,()=>{let i=t[Symbol.asyncIterator]();Qt(e,n,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value)})},0,!0)})})}function y_(t,n){return Rd(Id(t),n)}function __(t,n){if(t!=null){if(Cd(t))return h_(t,n);if(xd(t))return b_(t,n);if(wd(t))return g_(t,n);if(Sd(t))return Rd(t,n);if(Md(t))return v_(t,n);if(kd(t))return y_(t,n)}throw Dd(t)}function et(t,n){return n?__(t,n):Ge(t)}function Q(...t){let n=ii(t);return et(t,n)}function $s(t,n){let e=be(t)?t:()=>t,i=r=>r.error(e());return new oe(n?r=>n.schedule(i,0,r):i)}function Gr(t){return!!t&&(t instanceof oe||be(t.lift)&&be(t.subscribe))}var qr=Qo(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence"});function x_(t){return t instanceof Date&&!isNaN(t)}function ae(t,n){return pe((e,i)=>{let r=0;e.subscribe(me(i,o=>{i.next(t.call(n,o,r++))}))})}var{isArray:DI}=Array;function EI(t,n){return DI(n)?t(...n):t(n)}function Ad(t){return ae(n=>EI(t,n))}var{isArray:MI}=Array,{getPrototypeOf:II,prototype:kI,keys:NI}=Object;function Od(t){if(t.length===1){let n=t[0];if(MI(n))return{args:n,keys:null};if(TI(n)){let e=NI(n);return{args:e.map(i=>n[i]),keys:e}}}return{args:t,keys:null}}function TI(t){return t&&typeof t=="object"&&II(t)===kI}function Pd(t,n){return t.reduce((e,i,r)=>(e[i]=n[r],e),{})}function an(...t){let n=ii(t),e=_d(t),{args:i,keys:r}=Od(t);if(i.length===0)return et([],n);let o=new oe(RI(i,n,r?a=>Pd(r,a):on));return e?o.pipe(Ad(e)):o}function RI(t,n,e=on){return i=>{w_(n,()=>{let{length:r}=t,o=new Array(r),a=r,s=r;for(let l=0;l<r;l++)w_(n,()=>{let c=et(t[l],n),d=!1;c.subscribe(me(i,m=>{o[l]=m,d||(d=!0,s--),s||i.next(e(o.slice()))},()=>{--a||i.complete()}))},i)},i)}}function w_(t,n,e){t?Qt(e,t,n):n()}function C_(t,n,e,i,r,o,a,s){let l=[],c=0,d=0,m=!1,p=()=>{m&&!l.length&&!c&&n.complete()},f=C=>c<i?v(C):l.push(C),v=C=>{o&&n.next(C),c++;let E=!1;Ge(e(C,d++)).subscribe(me(n,T=>{r?.(T),o?f(T):n.next(T)},()=>{E=!0},void 0,()=>{if(E)try{for(c--;l.length&&c<i;){let T=l.shift();a?Qt(n,a,()=>v(T)):v(T)}p()}catch(T){n.error(T)}}))};return t.subscribe(me(n,f,()=>{m=!0,p()})),()=>{s?.()}}function Gt(t,n,e=1/0){return be(n)?Gt((i,r)=>ae((o,a)=>n(i,o,r,a))(Ge(t(i,r))),e):(typeof n=="number"&&(e=n),pe((i,r)=>C_(i,r,t,e)))}function Fd(t=1/0){return Gt(on,t)}function S_(){return Fd(1)}function cr(...t){return S_()(et(t,ii(t)))}function Yr(t){return new oe(n=>{Ge(t()).subscribe(n)})}function Ws(...t){let n=_d(t),{args:e,keys:i}=Od(t),r=new oe(o=>{let{length:a}=e;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let m=!1;Ge(e[d]).subscribe(me(o,p=>{m||(m=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!m)&&(c||o.next(i?Pd(i,s):s),o.complete())}))}});return n?r.pipe(Ad(n)):r}function D_(t=0,n,e=l_){let i=-1;return n!=null&&(yd(n)?e=n:i=n),new oe(r=>{let o=x_(t)?+t-e.now():t;o<0&&(o=0);let a=0;return e.schedule(function(){r.closed||(r.next(a++),0<=i?this.schedule(void 0,i):r.complete())},o)})}function bt(...t){let n=ii(t),e=c_(t,1/0),i=t;return i.length?i.length===1?Ge(i[0]):Fd(e)(et(i,n)):it}function Se(t,n){return pe((e,i)=>{let r=0;e.subscribe(me(i,o=>t.call(n,o,r++)&&i.next(o)))})}function E_(t){return pe((n,e)=>{let i=!1,r=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,i){i=!1;let c=r;r=null,e.next(c)}a&&e.complete()},l=()=>{o=null,a&&e.complete()};n.subscribe(me(e,c=>{i=!0,r=c,o||Ge(t(c)).subscribe(o=me(e,s,l))},()=>{a=!0,(!i||!o||o.closed)&&e.complete()}))})}function ra(t,n=Us){return E_(()=>D_(t,n))}function Kr(t){return pe((n,e)=>{let i=null,r=!1,o;i=n.subscribe(me(e,void 0,void 0,a=>{o=Ge(t(a,Kr(t)(n))),i?(i.unsubscribe(),i=null,o.subscribe(e)):r=!0})),r&&(i.unsubscribe(),i=null,o.subscribe(e))})}function oa(t,n){return be(n)?Gt(t,n,1):Gt(t,1)}function Zr(t,n=Us){return pe((e,i)=>{let r=null,o=null,a=null,s=()=>{if(r){r.unsubscribe(),r=null;let c=o;o=null,i.next(c)}};function l(){let c=a+t,d=n.now();if(d<c){r=this.schedule(void 0,c-d),i.add(r);return}s()}e.subscribe(me(i,c=>{o=c,a=n.now(),r||(r=n.schedule(l,t),i.add(r))},()=>{s(),i.complete()},void 0,()=>{o=r=null}))})}function M_(t){return pe((n,e)=>{let i=!1;n.subscribe(me(e,r=>{i=!0,e.next(r)},()=>{i||e.next(t),e.complete()}))})}function Dt(t){return t<=0?()=>it:pe((n,e)=>{let i=0;n.subscribe(me(e,r=>{++i<=t&&(e.next(r),t<=i&&e.complete())}))})}function Ld(t,n=on){return t=t??AI,pe((e,i)=>{let r,o=!0;e.subscribe(me(i,a=>{let s=n(a);(o||!t(r,s))&&(o=!1,r=s,i.next(a))}))})}function AI(t,n){return t===n}function I_(t=OI){return pe((n,e)=>{let i=!1;n.subscribe(me(e,r=>{i=!0,e.next(r)},()=>i?e.complete():e.error(t())))})}function OI(){return new qr}function ri(t){return pe((n,e)=>{try{n.subscribe(e)}finally{e.add(t)}})}function Di(t,n){let e=arguments.length>=2;return i=>i.pipe(t?Se((r,o)=>t(r,o,i)):on,Dt(1),e?M_(n):I_(()=>new qr))}function Vd(t){return t<=0?()=>it:pe((n,e)=>{let i=[];n.subscribe(me(e,r=>{i.push(r),t<i.length&&i.shift()},()=>{for(let r of i)e.next(r);e.complete()},void 0,()=>{i=null}))})}function jd(){return pe((t,n)=>{let e,i=!1;t.subscribe(me(n,r=>{let o=e;e=r,i&&n.next([o,r]),i=!0}))})}function Gs(t={}){let{connector:n=()=>new D,resetOnError:e=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=t;return o=>{let a,s,l,c=0,d=!1,m=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=l=void 0,d=m=!1},v=()=>{let C=a;f(),C?.unsubscribe()};return pe((C,E)=>{c++,!m&&!d&&p();let T=l=l??n();E.add(()=>{c--,c===0&&!m&&!d&&(s=Vp(v,r))}),T.subscribe(E),!a&&c>0&&(a=new Si({next:Z=>T.next(Z),error:Z=>{m=!0,p(),s=Vp(f,e,Z),T.error(Z)},complete:()=>{d=!0,p(),s=Vp(f,i),T.complete()}}),Ge(C).subscribe(a))})(o)}}function Vp(t,n,...e){if(n===!0){t();return}if(n===!1)return;let i=new Si({next:()=>{i.unsubscribe(),t()}});return Ge(n(...e)).subscribe(i)}function Bd(t,n,e){let i,r=!1;return t&&typeof t=="object"?{bufferSize:i=1/0,windowTime:n=1/0,refCount:r=!1,scheduler:e}=t:i=t??1/0,Gs({connector:()=>new $r(i,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function qs(t){return Se((n,e)=>t<=e)}function Et(...t){let n=ii(t);return pe((e,i)=>{(n?cr(t,e,n):cr(t,e)).subscribe(i)})}function vt(t,n){return pe((e,i)=>{let r=null,o=0,a=!1,s=()=>a&&!r&&i.complete();e.subscribe(me(i,l=>{r?.unsubscribe();let c=0,d=o++;Ge(t(l,d)).subscribe(r=me(i,m=>i.next(n?n(l,m,d,c++):m),()=>{r=null,s()}))},()=>{a=!0,s()}))})}function we(t){return pe((n,e)=>{Ge(t).subscribe(me(e,()=>e.complete(),Vs)),!e.closed&&n.subscribe(e)})}function jp(t,n=!1){return pe((e,i)=>{let r=0;e.subscribe(me(i,o=>{let a=t(o,r++);(a||n)&&i.next(o),!a&&i.complete()}))})}function Mt(t,n,e){let i=be(t)||n||e?{next:t,error:n,complete:e}:t;return i?pe((r,o)=>{var a;(a=i.subscribe)===null||a===void 0||a.call(i);let s=!0;r.subscribe(me(o,l=>{var c;(c=i.next)===null||c===void 0||c.call(i,l),o.next(l)},()=>{var l;s=!1,(l=i.complete)===null||l===void 0||l.call(i),o.complete()},l=>{var c;s=!1,(c=i.error)===null||c===void 0||c.call(i,l),o.error(l)},()=>{var l,c;s&&((l=i.unsubscribe)===null||l===void 0||l.call(i)),(c=i.finalize)===null||c===void 0||c.call(i)}))}):on}var th="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",M=class extends Error{code;constructor(n,e){super(Pn(n,e)),this.code=n}};function PI(t){return`NG0${Math.abs(t)}`}function Pn(t,n){return`${PI(t)}${n?": "+n:""}`}function Fe(t){for(let n in t)if(t[n]===Fe)return n;throw Error("")}function O_(t,n){for(let e in n)Object.hasOwn(n,e)&&!Object.hasOwn(t,e)&&(t[e]=n[e])}function el(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(el).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function qd(t,n){return t?n?`${t} ${n}`:t:n||""}var FI=Fe({__forward_ref__:Fe});function Vt(t){return t.__forward_ref__=Vt,t}function Nt(t){return nh(t)?t():t}function nh(t){return typeof t=="function"&&Object.hasOwn(t,FI)&&t.__forward_ref__===Vt}function de(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function j(t){return{providers:t.providers||[],imports:t.imports||[]}}function tl(t){return LI(t,Yd)}function ih(t){return tl(t)!==null}function LI(t,n){return Object.hasOwn(t,n)&&t[n]||null}function VI(t){let n=t?.[Yd]??null;return n||null}function Hp(t){return t&&Object.hasOwn(t,zd)?t[zd]:null}var Yd=Fe({\u0275prov:Fe}),zd=Fe({\u0275inj:Fe}),_=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=de({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function rh(t){return t&&!!t.\u0275providers}var nl=Fe({\u0275cmp:Fe}),il=Fe({\u0275dir:Fe}),oh=Fe({\u0275pipe:Fe}),ah=Fe({\u0275mod:Fe}),Zs=Fe({\u0275fac:Fe}),no=Fe({__NG_ELEMENT_ID__:Fe}),k_=Fe({__NG_ENV_ID__:Fe});function P_(t){return Zd(t,"@NgModule"),t[ah]||null}function mr(t){return Zd(t,"@Component"),t[nl]||null}function Kd(t){return Zd(t,"@Directive"),t[il]||null}function F_(t){return Zd(t,"@Pipe"),t[oh]||null}function Zd(t,n){if(t==null)throw new M(-919,!1)}function ai(t){return typeof t=="string"?t:t==null?"":String(t)}var L_=Fe({ngErrorCode:Fe}),jI=Fe({ngErrorMessage:Fe}),BI=Fe({ngTokenPath:Fe});function sh(t,n){return V_("",-200,n)}function Xd(t,n){throw new M(-201,!1)}function V_(t,n,e){let i=new M(n,t);return i[L_]=n,i[jI]=t,e&&(i[BI]=e),i}function HI(t){return t[L_]}var zp;function j_(){return zp}function qt(t){let n=zp;return zp=t,n}function lh(t,n,e){let i=tl(t);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(n!==void 0)return n;Xd(t,"")}var vn=globalThis;var zI={},Xr=zI,UI="__NG_DI_FLAG__",Up=class{injector;constructor(n){this.injector=n}retrieve(n,e){let i=Qr(e)||0;try{return this.injector.get(n,i&8?null:Xr,i)}catch(r){if(Xo(r))return r;throw r}}};function $I(t,n=0){let e=od();if(e===void 0)throw new M(-203,!1);if(e===null)return lh(t,void 0,n);{let i=WI(n),r=e.retrieve(t,i);if(Xo(r)){if(i.optional)return null;throw r}return r}}function z(t,n=0){return(j_()||$I)(Nt(t),n)}function u(t,n){return z(t,Qr(n))}function Qr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function WI(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function $p(t){let n=[];for(let e=0;e<t.length;e++){let i=Nt(t[e]);if(Array.isArray(i)){if(i.length===0)throw new M(900,!1);let r,o=0;for(let a=0;a<i.length;a++){let s=i[a],l=GI(s);typeof l=="number"?l===-1?r=s.token:o|=l:r=s}n.push(z(r,o))}else n.push(z(i))}return n}function GI(t){return t[UI]}function ur(t,n){let e=Object.hasOwn(t,Zs);return e?t[Zs]:null}function B_(t,n,e){if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(e&&(r=e(r),o=e(o)),o!==r)return!1}return!0}function H_(t){return t.flat(Number.POSITIVE_INFINITY)}function Qd(t,n){t.forEach(e=>Array.isArray(e)?Qd(e,n):n(e))}function ch(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function rl(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function z_(t,n){let e=[];for(let i=0;i<t;i++)e.push(n);return e}function U_(t,n,e,i){let r=t.length;if(r==n)t.push(e,i);else if(r===1)t.push(i,t[0]),t[0]=e;else{for(r--,t.push(t[r-1],t[r]);r>n;){let o=r-2;t[r]=t[o],r--}t[n]=e,t[n+1]=i}}function Jd(t,n,e){let i=la(t,n);return i>=0?t[i|1]=e:(i=~i,U_(t,i,n,e)),i}function eu(t,n){let e=la(t,n);if(e>=0)return t[e|1]}function la(t,n){return qI(t,n,1)}function qI(t,n,e){let i=0,r=t.length>>e;for(;r!==i;){let o=i+(r-i>>1),a=t[o<<e];if(n===a)return o<<e;a>n?r=o:i=o+1}return~(r<<e)}var fr={},Ft=[],io=new _(""),dh=new _("",-1),uh=new _(""),sa=class{get(n,e=Xr){if(e===Xr){let r=V_("",-201);throw r.name="\u0275NotFound",r}return e}};function Fn(t){return{\u0275providers:t}}function $_(t){return Fn([{provide:io,multi:!0,useValue:t}])}function W_(...t){return{\u0275providers:mh(!0,t),\u0275fromNgModule:!0}}function mh(t,...n){let e=[],i=new Set,r,o=a=>{e.push(a)};return Qd(n,a=>{let s=a;Ud(s,o,[],i)&&(r||=[],r.push(s))}),r!==void 0&&G_(r,o),e}function G_(t,n){for(let e=0;e<t.length;e++){let{ngModule:i,providers:r}=t[e];fh(r,o=>{n(o,i)})}}function Ud(t,n,e,i){if(t=Nt(t),!t)return!1;let r=null,o=Hp(t),a=!o&&mr(t);if(!o&&!a){let l=t.ngModule;if(o=Hp(l),o)r=l;else return!1}else{if(a&&!a.standalone)return!1;r=t}let s=i.has(r);if(a){if(s)return!1;if(i.add(r),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)Ud(c,n,e,i)}}else if(o){if(o.imports!=null&&!s){i.add(r);let c;Qd(o.imports,d=>{Ud(d,n,e,i)&&(c||=[],c.push(d))}),c!==void 0&&G_(c,n)}if(!s){let c=ur(r)||(()=>new r);n({provide:r,useFactory:c,deps:Ft},r),n({provide:uh,useValue:r,multi:!0},r),n({provide:io,useValue:()=>z(r),multi:!0},r)}let l=o.providers;if(l!=null&&!s){let c=t;fh(l,d=>{n(d,c)})}}else return!1;return r!==t&&t.providers!==void 0}function fh(t,n){for(let e of t)rh(e)&&(e=e.\u0275providers),Array.isArray(e)?fh(e,n):n(e)}var YI=Fe({provide:String,useValue:Fe});function q_(t){return t!==null&&typeof t=="object"&&YI in t}function KI(t){return!!(t&&t.useExisting)}function ZI(t){return!!(t&&t.useFactory)}function Jr(t){return typeof t=="function"}function Y_(t){return!!t.useClass}var ol=new _(""),Hd={},N_={},Bp;function ca(){return Bp===void 0&&(Bp=new sa),Bp}var ze=class{},eo=class extends ze{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,Gp(n,a=>this.processProvider(a)),this.records.set(dh,aa(void 0,this)),r.has("environment")&&this.records.set(ze,aa(void 0,this));let o=this.records.get(ol);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(uh,Ft,{self:!0}))}retrieve(n,e){let i=Qr(e)||0;try{return this.get(n,Xr,i)}catch(r){if(Xo(r))return r;throw r}}destroy(){Ys(this),this._destroyed=!0;let n=X(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),X(n)}}onDestroy(n){return Ys(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){Ys(this);let e=ni(this),i=qt(void 0),r;try{return n()}finally{ni(e),qt(i)}}get(n,e=Xr,i){if(Ys(this),Object.hasOwn(n,k_))return n[k_](this);let r=Qr(i),o,a=ni(this),s=qt(void 0);try{if(!(r&4)){let c=this.records.get(n);if(c===void 0){let d=tk(n)&&tl(n);d&&this.injectableDefInScope(d)?c=aa(Wp(n),Hd):c=null,this.records.set(n,c)}if(c!=null)return this.hydrate(n,c,r)}let l=r&2?ca():this.parent;return e=r&8&&e===Xr?null:e,l.get(n,e)}catch(l){let c=HI(l);throw c===-200||c===-201?new M(c,null):l}finally{qt(s),ni(a)}}resolveInjectorInitializers(){let n=X(null),e=ni(this),i=qt(void 0),r;try{let o=this.get(io,Ft,{self:!0});for(let a of o)a()}finally{ni(e),qt(i),X(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=Nt(n);let e=Jr(n)?n:Nt(n&&n.provide),i=QI(n);if(!Jr(n)&&n.multi===!0){let r=this.records.get(e);r||(r=aa(void 0,Hd,!0),r.factory=()=>$p(r.multi),this.records.set(e,r)),e=n,r.multi.push(n)}this.records.set(e,i)}hydrate(n,e,i){let r=X(null);try{if(e.value===N_)throw sh("");return e.value===Hd&&(e.value=N_,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&ek(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{X(r)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=Nt(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function Wp(t){let n=tl(t),e=n!==null?n.factory:ur(t);if(e!==null)return e;if(t instanceof _)throw new M(-204,!1);if(t instanceof Function)return XI(t);throw new M(-204,!1)}function XI(t){if(t.length>0)throw new M(-204,!1);let e=VI(t);return e!==null?()=>e.factory(t):()=>new t}function QI(t){if(q_(t))return aa(void 0,t.useValue);{let n=ph(t);return aa(n,Hd)}}function ph(t,n,e){let i;if(Jr(t)){let r=Nt(t);return ur(r)||Wp(r)}else if(q_(t))i=()=>Nt(t.useValue);else if(ZI(t))i=()=>t.useFactory(...$p(t.deps||[]));else if(KI(t))i=(r,o)=>z(Nt(t.useExisting),o!==void 0&&o&8?8:void 0);else{let r=Nt(t&&(t.useClass||t.provide));if(JI(t))i=()=>new r(...$p(t.deps));else return ur(r)||Wp(r)}return i}function Ys(t){if(t.destroyed)throw new M(-205,!1)}function aa(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function JI(t){return!!t.deps}function ek(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function tk(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function Gp(t,n){for(let e of t)Array.isArray(e)?Gp(e,n):e&&rh(e)?Gp(e.\u0275providers,n):n(e)}function Ct(t,n){let e;t instanceof eo?(Ys(t),e=t):e=new Up(t);let i,r=ni(e),o=qt(void 0);try{return n()}finally{ni(r),qt(o)}}function K_(){return j_()!==void 0||od()!=null}var Ln=0,te=1,ce=2,ft=3,yn=4,Tt=5,ro=6,da=7,ot=8,ki=9,Vn=10,Ue=11,ua=12,hh=13,pr=14,jt=15,hr=16,oo=17,si=18,al=19,gh=20,Ei=21,tu=22,Mi=23,sn=24,ao=25,Z_=26,ma=27,tt=28,X_=1,bh=6,so=7,sl=8,lo=9,at=10;function Ni(t){return Array.isArray(t)&&typeof t[X_]=="object"}function _n(t){return Array.isArray(t)&&t[X_]===!0}function vh(t){return(t.flags&4)!==0}function Ti(t){return t.componentOffset>-1}function fa(t){return(t.flags&1)===1}function li(t){return!!t.template}function pa(t){return(t[ce]&512)!==0}function co(t){return(t[ce]&256)===256}var Te=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",t})(Te||{}),Ks,to="svg",nu="math",qp="",T_="*",Yp=()=>Object.create(null);function nk(){return Ks||(Ks=Yp(),dr(Te.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),dr(Te.STYLE,void 0,[["*",["style"]]]),dr(Te.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),dr(Te.URL,nu,[["*",["href","xlink:href"]]]),dr(Te.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),dr(Te.URL,to,[["a",["href","xlink:href"]]]),dr(Te.ATTRIBUTE_NO_BINDING,to,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),dr(Te.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),Ks)}function dr(t,n,e){let i=n??qp;for(let[r,o]of e){let a=r.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=Ks[l]??=Yp(),d=c[i]??=Yp();d[a]=t}}}function Q_(t,n,e){let r=nk()[n.toLowerCase()];if(!r)return Te.NONE;let o=t.toLowerCase(),a;if(e){let s=r[e];s&&(a=s[o]??s[T_])}if(a===void 0){let s=r[qp];s&&(a=s[o]??s[T_])}if(a===void 0&&(!e||e===qp)){let s=r[to];s&&(a=s[o])}return a??Te.NONE}function Rt(t){for(;Array.isArray(t);)t=t[Ln];return t}function yh(t,n){return Rt(n[t])}function ln(t,n){return Rt(n[t.index])}function iu(t,n){return t.data[n]}function _h(t,n){return t[n]}function xh(t,n,e,i){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=i}function xn(t,n){let e=n[t];return Ni(e)?e:e[Ln]}function J_(t){return(t[ce]&4)===4}function ru(t){return(t[ce]&128)===128}function ex(t){return _n(t[ft])}function cn(t,n){return n==null?null:t[n]}function wh(t){t[oo]=0}function Ch(t){t[ce]&1024||(t[ce]|=1024,ru(t)&&uo(t))}function tx(t,n){for(;t>0;)n=n[pr],t--;return n}function ll(t){return!!(t[ce]&9216||t[sn]?.dirty)}function ou(t){t[Vn].changeDetectionScheduler?.notify(8),t[ce]&64&&(t[ce]|=1024),ll(t)&&uo(t)}function uo(t){t[Vn].changeDetectionScheduler?.notify(0);let n=Ii(t);for(;n!==null&&!(n[ce]&8192||(n[ce]|=8192,!ru(n)));)n=Ii(n)}function au(t,n){if(co(t))throw new M(911,!1);t[Ei]===null&&(t[Ei]=[]),t[Ei].push(n)}function nx(t,n){if(t[Ei]===null)return;let e=t[Ei].indexOf(n);e!==-1&&t[Ei].splice(e,1)}function Ii(t){let n=t[ft];return _n(n)?n[ft]:n}function Sh(t){return t[da]??=[]}function Dh(t){return t.cleanup??=[]}function ix(t,n,e,i){let r=Sh(n);r.push(e),t.firstCreatePass&&Dh(t).push(i,r.length-1)}var ye={lFrame:px(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Kp=!1;function rx(){return ye.lFrame.elementDepthCount}function ox(){ye.lFrame.elementDepthCount++}function Eh(){ye.lFrame.elementDepthCount--}function su(){return ye.bindingsEnabled}function Mh(){return ye.skipHydrationRootTNode!==null}function Ih(t){return ye.skipHydrationRootTNode===t}function kh(){ye.skipHydrationRootTNode=null}function ne(){return ye.lFrame.lView}function $e(){return ye.lFrame.tView}function Le(t){return ye.lFrame.contextLView=t,t[ot]}function Ve(t){return ye.lFrame.contextLView=null,t}function yt(){let t=Nh();for(;t!==null&&t.type===64;)t=t.parent;return t}function Nh(){return ye.lFrame.currentTNode}function ax(){let t=ye.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function ha(t,n){let e=ye.lFrame;e.currentTNode=t,e.isParent=n}function Th(){return ye.lFrame.isParent}function Rh(){ye.lFrame.isParent=!1}function sx(){return ye.lFrame.contextLView}function Ah(){return Kp}function Xs(t){let n=Kp;return Kp=t,n}function Oh(){let t=ye.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function Ph(){return ye.lFrame.bindingIndex}function lx(t){return ye.lFrame.bindingIndex=t}function gr(){return ye.lFrame.bindingIndex++}function cl(t){let n=ye.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function cx(){return ye.lFrame.inI18n}function dx(t,n){let e=ye.lFrame;e.bindingIndex=e.bindingRootIndex=t,lu(n)}function ux(){return ye.lFrame.currentDirectiveIndex}function lu(t){ye.lFrame.currentDirectiveIndex=t}function mx(t){let n=ye.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function cu(){return ye.lFrame.currentQueryIndex}function dl(t){ye.lFrame.currentQueryIndex=t}function ik(t){let n=t[te];return n.type===2?n.declTNode:n.type===1?t[Tt]:null}function Fh(t,n,e){if(e&4){let r=n,o=t;for(;r=r.parent,r===null&&!(e&1);)if(r=ik(o),r===null||(o=o[pr],r.type&10))break;if(r===null)return!1;n=r,t=o}let i=ye.lFrame=fx();return i.currentTNode=n,i.lView=t,!0}function du(t){let n=fx(),e=t[te];ye.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function fx(){let t=ye.lFrame,n=t===null?null:t.child;return n===null?px(t):n}function px(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function hx(){let t=ye.lFrame;return ye.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var Lh=hx;function uu(){let t=hx();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function gx(t){return(ye.lFrame.contextLView=tx(t,ye.lFrame.contextLView))[ot]}function wn(){return ye.lFrame.selectedIndex}function br(t){ye.lFrame.selectedIndex=t}function mo(){let t=ye.lFrame;return iu(t.tView,t.selectedIndex)}function jn(){ye.lFrame.currentNamespace=to}function Vh(){return ye.lFrame.currentNamespace}var bx=!0;function mu(){return bx}function ul(t){bx=t}function Zp(t,n=null,e=null,i){let r=jh(t,n,e,i);return r.resolveInjectorInitializers(),r}function jh(t,n=null,e=null,i,r=new Set){let o=[e||Ft,W_(t)],a;return new eo(o,n||ca(),a||null,r)}var se=class t{static THROW_IF_NOT_FOUND=Xr;static NULL=new sa;static create(n,e){if(Array.isArray(n))return Zp({name:""},e,n,"");{let i=n.name??"";return Zp({name:i},n.parent,n.providers,i)}}static \u0275prov=de({token:t,providedIn:"any",factory:()=>z(dh)});static __NG_ELEMENT_ID__=-1},$=new _(""),pt=class{static __NG_ELEMENT_ID__=rk;static __NG_ENV_ID__=n=>n},$d=class extends pt{_lView;constructor(n){super(),this._lView=n}get destroyed(){return co(this._lView)}onDestroy(n){let e=this._lView;return au(e,n),()=>nx(e,n)}};function rk(){return new $d(ne())}var vx=!1,yx=new _(""),Ri=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Ye(!1);debugTaskTracker=u(yx,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new oe(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),Xp=class extends D{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,K_()&&(this.destroyRef=u(pt,{optional:!0})??void 0,this.pendingTasks=u(Ri,{optional:!0})??void 0)}emit(n){let e=X(null);try{super.next(n)}finally{X(e)}}subscribe(n,e,i){let r=n,o=e||(()=>null),a=i;if(n&&typeof n=="object"){let l=n;r=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),r&&(r=this.wrapInTimeout(r)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:r,error:o,complete:a});return n instanceof le&&n.add(s),s}wrapInTimeout(n){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},U=Xp;function Wd(...t){}function Bh(t){let n,e;function i(){t=Wd;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch{}}return n=setTimeout(()=>{t(),i()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),i()})),()=>i()}function _x(t){return queueMicrotask(()=>t()),()=>{t=Wd}}var Hh="isAngularZone",Qs=Hh+"_ID",ok=0,B=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new U(!1);onMicrotaskEmpty=new U(!1);onStable=new U(!1);onError=new U(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:o=vx}=n;if(typeof Zone>"u")throw new M(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!r&&i,a.shouldCoalesceRunChangeDetection=r,a.callbackScheduled=!1,a.scheduleInRootZone=o,lk(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Hh)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new M(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new M(909,!1)}run(n,e,i){return this._inner.run(n,e,i)}runTask(n,e,i,r){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+r,n,ak,Wd,Wd);try{return o.runTask(a,e,i)}finally{o.cancelTask(a)}}runGuarded(n,e,i){return this._inner.runGuarded(n,e,i)}runOutsideAngular(n){return this._outer.run(n)}},ak={};function zh(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function sk(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){Bh(()=>{t.callbackScheduled=!1,Qp(t),t.isCheckStableRunning=!0,zh(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),Qp(t)}function lk(t){let n=()=>{sk(t)},e=ok++;t._inner=t._inner.fork({name:"angular",properties:{[Hh]:!0,[Qs]:e,[Qs+e]:!0},onInvokeTask:(i,r,o,a,s,l)=>{if(ck(l))return i.invokeTask(o,a,s,l);try{return R_(t),i.invokeTask(o,a,s,l)}finally{(t.shouldCoalesceEventChangeDetection&&a.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),A_(t)}},onInvoke:(i,r,o,a,s,l,c)=>{try{return R_(t),i.invoke(o,a,s,l,c)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!dk(l)&&n(),A_(t)}},onHasTask:(i,r,o,a)=>{i.hasTask(o,a),r===o&&(a.change=="microTask"?(t._hasPendingMicrotasks=a.microTask,Qp(t),zh(t)):a.change=="macroTask"&&(t.hasPendingMacrotasks=a.macroTask))},onHandleError:(i,r,o,a)=>(i.handleError(o,a),t.runOutsideAngular(()=>t.onError.emit(a)),!1)})}function Qp(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function R_(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function A_(t){t._nesting--,zh(t)}var Js=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new U;onMicrotaskEmpty=new U;onStable=new U;onError=new U;run(n,e,i){return n.apply(e,i)}runGuarded(n,e,i){return n.apply(e,i)}runOutsideAngular(n){return n()}runTask(n,e,i,r){return n.apply(e,i)}};function ck(t){return xx(t,"__ignore_ng_zone__")}function dk(t){return xx(t,"__scheduler_tick__")}function xx(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var Lt=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function wx(t){return Cx(t)?t:new Jp(t)}function Cx(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Jp=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},dn=new _("",{factory:()=>{let t=u(B),n=u(ze),e;return i=>{t.runOutsideAngular(()=>{n.destroyed&&!e?setTimeout(()=>{throw i}):(e??=n.get(Lt),e.handleError(i))})}}}),Sx={provide:io,useValue:()=>{let t=u(Lt,{optional:!0})},multi:!0},uk=new _("",{factory:()=>{let t=u($).defaultView;if(!t)return;let n=u(dn),e=o=>{n(o.reason),o.preventDefault()},i=o=>{o.error?n(o.error):n(new Error(o.message,{cause:o})),o.preventDefault()},r=()=>{t.addEventListener("unhandledrejection",e),t.addEventListener("error",i)};typeof Zone<"u"?Zone.root.run(r):r(),u(pt).onDestroy(()=>{t.removeEventListener("error",i),t.removeEventListener("unhandledrejection",e)})}});function Uh(){return Fn([$_(()=>{u(uk)})])}function R(t,n){let[e,i,r]=xp(t,n?.equal),o=e,a=o[rt];return o.set=i,o.update=r,o.asReadonly=fu.bind(o),o}function fu(){let t=this[rt];if(t.readonlyFn===void 0){let n=()=>this();n[rt]=t,t.readonlyFn=n}return t.readonlyFn}var Ai=new _("",{factory:()=>mk}),mk="ng";var pu=new _(""),fo=new _("",{providedIn:"platform",factory:()=>"unknown"}),ml=new _(""),vr=new _("",{factory:()=>u($).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var ga=(()=>{class t{view;node;constructor(e,i){this.view=e,this.node=i}static __NG_ELEMENT_ID__=fk}return t})();function fk(){return new ga(ne(),yt())}var oi=class{},fl=new _("",{factory:()=>!0});var $h=new _(""),hu=(()=>{class t{static \u0275prov=de({token:t,providedIn:"root",factory:()=>new eh})}return t})(),eh=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,i=this.queues.get(e);i.has(n)&&(i.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(n)||i.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,i]of this.queues)e===null?n||=this.flushQueue(i):n||=e.run(()=>this.flushQueue(i));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let i of n)i.dirty&&(this.dirtyEffectCount--,e=!0,i.run());return e}},Gd=class{[rt];constructor(n){this[rt]=n}destroy(){this[rt].destroy()}};function un(t,n){let e=n?.injector??u(se),i=n?.manualCleanup!==!0?e.get(pt):null,r,o=e.get(ga,null,{optional:!0}),a=e.get(oi);return o!==null?(r=Ex(o.view,a,t),i instanceof $d&&i._lView===o.view&&(i=null)):r=gk(t,e.get(hu),a),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new Gd(r)}var Dx=re(x({},wp),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=Xs(!1);try{Cp(this)}finally{Xs(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=X(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],X(t)}}}),pk=re(x({},Dx),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(or(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),hk=re(x({},Dx),{consumerMarkedDirty(){this.view[ce]|=8192,uo(this.view),this.notifier.notify(13)},destroy(){if(or(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[Mi]?.delete(this)}});function Ex(t,n,e){let i=Object.create(hk);return i.view=t,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=n,i.userFn=e,i.fn=Mx(i,e),t[Mi]??=new Set,t[Mi].add(i),i.consumerMarkedDirty(i),i}function gk(t,n,e){let i=Object.create(pk);return i.userFn=t,i.fn=Mx(i,t),i.scheduler=n,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function Mx(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function Bt(t){return typeof t=="function"&&t[rt]!==void 0}function gu(t){return Bt(t)&&typeof t.set=="function"}var pl=(()=>{class t{internalPendingTasks=u(Ri);scheduler=u(oi);errorHandler=u(dn);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let i=this.add();try{e().catch(this.errorHandler).finally(i)}catch(r){this.errorHandler(r),i()}}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})();var zu=Symbol("InputSignalNode#UNSET"),hw=re(x({},Zo),{transformFn:void 0,applyValueToInputSignal(t,n){ar(t,n)}});function Sl(t){return{toString:t}.toString()}var Me=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(Me||{}),Du=class{previousValue;currentValue;firstChange;constructor(n,e,i){this.previousValue=n,this.currentValue=e,this.firstChange=i}isFirstChange(){return this.firstChange}};function gw(t,n,e,i){n!==null?n.applyValueToInputSignal(n,i):t[e]=i}var bw=null,Ie=(()=>{bw=Ix;let t=()=>Ix;return t.ngInherit=!0,t})();function Dk(){return bw}function Ix(t){return t.type.prototype.ngOnChanges&&(t.setInput=Mk),Ek}function Ek(){let t=vw(this),n=t?.current;if(n){let e=t.previous;if(e===fr)t.previous=n;else for(let i in n)e[i]=n[i];t.current=null,this.ngOnChanges(n)}}function Mk(t,n,e,i,r){let o=this.declaredInputs[i],a=vw(t)||Ik(t,{previous:fr,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new Du(c&&c.currentValue,e,l===fr),gw(t,n,r,e)}var ng="__ngSimpleChanges__";function vw(t){return Object.hasOwn(t,ng)&&t[ng]||null}function Ik(t,n){return t[ng]=n}var kx=[];var je=function(t,n=null,e){for(let i=0;i<kx.length;i++){let r=kx[i];r(t,n,e)}};function kk(t,n,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:o}=n.type.prototype;if(i){let a=Dk()(n);(e.preOrderHooks??=[]).push(t,a),(e.preOrderCheckHooks??=[]).push(t,a)}r&&(e.preOrderHooks??=[]).push(0-t,r),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function yw(t,n){for(let e=n.directiveStart,i=n.directiveEnd;e<i;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(t.contentHooks??=[]).push(-e,a),s&&((t.contentHooks??=[]).push(e,s),(t.contentCheckHooks??=[]).push(e,s)),l&&(t.viewHooks??=[]).push(-e,l),c&&((t.viewHooks??=[]).push(e,c),(t.viewCheckHooks??=[]).push(e,c)),d!=null&&(t.destroyHooks??=[]).push(e,d)}}function xu(t,n,e){_w(t,n,3,e)}function wu(t,n,e,i){(t[ce]&3)===e&&_w(t,n,e,i)}function Wh(t,n){let e=t[ce];(e&3)===n&&(e&=16383,e+=1,t[ce]=e)}function _w(t,n,e,i){let r=i!==void 0?t[oo]&65535:0,o=i??-1,a=n.length-1,s=0;for(let l=r;l<a;l++)if(typeof n[l+1]=="number"){if(s=n[l],i!=null&&s>=i)break}else n[l]<0&&(t[oo]+=65536),(s<o||o==-1)&&(Nk(t,e,n,l),t[oo]=(t[oo]&4294901760)+l+2),l++}function Nx(t,n){je(Me.LifecycleHookStart,t,n);let e=X(null);try{n.call(t)}finally{X(e),je(Me.LifecycleHookEnd,t,n)}}function Nk(t,n,e,i){let r=e[i]<0,o=e[i+1],a=r?-e[i]:e[i],s=t[a];r?t[ce]>>14<t[oo]>>16&&(t[ce]&3)===n&&(t[ce]+=16384,Nx(s,o)):Nx(s,o)}var ya=-1,ho=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,i,r){this.factory=n,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i}};function Tk(t){return(t.flags&8)!==0}function Rk(t){return(t.flags&16)!==0}function Ak(t,n,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let o=e[i++],a=e[i++],s=e[i++];t.setAttribute(n,a,s,o)}else{let o=r,a=e[++i];Ok(o)?t.setProperty(n,o,a):t.setAttribute(n,o,a),i++}}return i}function xw(t){return t===3||t===4||t===6}function Ok(t){return t.charCodeAt(0)===64}function xa(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let i=0;i<n.length;i++){let r=n[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?Tx(t,e,r,null,n[++i]):Tx(t,e,r,null,null))}}return t}function Tx(t,n,e,i,r){let o=0,a=t.length;if(n===-1)a=-1;else for(;o<t.length;){let s=t[o++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=o-1;break}}}for(;o<t.length;){let s=t[o];if(typeof s=="number")break;if(s===e){r!==null&&(t[o+1]=r);return}o++,r!==null&&o++}a!==-1&&(t.splice(a,0,n),o=a+1),t.splice(o++,0,e),r!==null&&t.splice(o++,0,r)}function ww(t){return t!==ya}function Eu(t){return t&32767}function Pk(t){return t>>16}function Mu(t,n){let e=Pk(t),i=n;for(;e>0;)i=i[pr],e--;return i}var ig=!0;function Iu(t){let n=ig;return ig=t,n}var Fk=256,Cw=Fk-1,Sw=5,Lk=0,ci={};function Vk(t,n,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:Object.hasOwn(e,no)&&(i=e[no]),i==null&&(i=e[no]=Lk++);let r=i&Cw,o=1<<r;n.data[t+(r>>Sw)]|=o}function ku(t,n){let e=Dw(t,n);if(e!==-1)return e;let i=n[te];i.firstCreatePass&&(t.injectorIndex=n.length,Gh(i.data,t),Gh(n,null),Gh(i.blueprint,null));let r=jg(t,n),o=t.injectorIndex;if(ww(r)){let a=Eu(r),s=Mu(r,n),l=s[te].data;for(let c=0;c<8;c++)n[o+c]=s[a+c]|l[a+c]}return n[o+8]=r,o}function Gh(t,n){t.push(0,0,0,0,0,0,0,0,n)}function Dw(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function jg(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,i=null,r=n;for(;r!==null;){if(i=Nw(r),i===null)return ya;if(e++,r=r[pr],i.injectorIndex!==-1)return i.injectorIndex|e<<16}return ya}function rg(t,n,e){Vk(t,n,e)}function jk(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let i=e.length,r=0;for(;r<i;){let o=e[r];if(xw(o))break;if(o===0)r=r+2;else if(typeof o=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else{if(o===n)return e[r+1];r=r+2}}}return null}function Ew(t,n,e){if(e&8||t!==void 0)return t;Xd(n,"NodeInjector")}function Mw(t,n,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=t[ki],o=qt(void 0);try{return r?r.get(n,i,e&8):lh(n,i,e&8)}finally{qt(o)}}return Ew(i,n,e)}function Iw(t,n,e,i=0,r){if(t!==null){if(n[ce]&2048&&!(i&2)){let a=Uk(t,n,e,i,ci);if(a!==ci)return a}let o=kw(t,n,e,i,ci);if(o!==ci)return o}return Mw(n,e,i,r)}function kw(t,n,e,i,r){let o=Hk(e);if(typeof o=="function"){if(!Fh(n,t,i))return i&1?Ew(r,e,i):Mw(n,e,i,r);try{let a;if(a=o(i),a==null&&!(i&8))Xd(e);else return a}finally{Lh()}}else if(typeof o=="number"){let a=null,s=Dw(t,n),l=ya,c=i&1?n[jt][Tt]:null;for((s===-1||i&4)&&(l=s===-1?jg(t,n):n[s+8],l===ya||!Ax(i,!1)?s=-1:(a=n[te],s=Eu(l),n=Mu(l,n)));s!==-1;){let d=n[te];if(Rx(o,s,d.data)){let m=Bk(s,n,e,a,i,c);if(m!==ci)return m}l=n[s+8],l!==ya&&Ax(i,n[te].data[s+8]===c)&&Rx(o,s,n)?(a=d,s=Eu(l),n=Mu(l,n)):s=-1}}return r}function Bk(t,n,e,i,r,o){let a=n[te],s=a.data[t+8],l=i==null?Ti(s)&&ig:i!=a&&(s.type&3)!==0,c=r&1&&o===s,d=Cu(s,a,e,l,c);return d!==null?vl(n,a,d,s,r):ci}function Cu(t,n,e,i,r){let o=t.providerIndexes,a=n.data,s=o&1048575,l=t.directiveStart,c=t.directiveEnd,d=o>>20,m=i?s:s+d,p=r?s+d:c;for(let f=m;f<p;f++){let v=a[f];if(f<l&&e===v||f>=l&&v.type===e)return f}if(r){let f=a[l];if(f&&li(f)&&f.type===e)return l}return null}function vl(t,n,e,i,r){let o=t[e],a=n.data;if(o instanceof ho){let s=o;if(s.resolving)throw sh("");let l=Iu(s.canSeeViewProviders);s.resolving=!0;let c=a[e].type||a[e],d,m=s.injectImpl?qt(s.injectImpl):null,p=Fh(t,i,0);try{o=t[e]=s.factory(void 0,r,a,t,i),n.firstCreatePass&&e>=i.directiveStart&&kk(e,a[e],n)}finally{m!==null&&qt(m),Iu(l),s.resolving=!1,Lh()}}return o}function Hk(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=Object.hasOwn(t,no)?t[no]:void 0;return typeof n=="number"?n>=0?n&Cw:zk:n}function Rx(t,n,e){let i=1<<t;return!!(e[n+(t>>Sw)]&i)}function Ax(t,n){return!(t&2)&&!(t&1&&n)}var Oi=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,i){return Iw(this._tNode,this._lView,n,Qr(i),e)}};function zk(){return new Oi(yt(),ne())}function Ce(t){return Sl(()=>{let n=t.prototype.constructor,e=n[Zs]||og(n),i=Object.prototype,r=Object.getPrototypeOf(t.prototype).constructor;for(;r&&r!==i;){let o=r[Zs]||og(r);if(o&&o!==e)return o;r=Object.getPrototypeOf(r)}return o=>new o})}function og(t){return nh(t)?()=>{let n=og(Nt(t));return n&&n()}:ur(t)}function Uk(t,n,e,i,r){let o=t,a=n;for(;o!==null&&a!==null&&a[ce]&2048&&!pa(a);){let s=kw(o,a,e,i|2,ci);if(s!==ci)return s;i&=-5;let l=o.parent;if(!l){let c=a[gh];if(c){let d=c.get(e,ci,i);if(d!==ci)return d}l=Nw(a),a=a[pr]}o=l}return r}function Nw(t){let n=t[te],e=n.type;return e===2?n.declTNode:e===1?t[Tt]:null}function Dl(t){return jk(yt(),t)}function P(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}function $k(){return Ma(yt(),ne())}function Ma(t,n){return new A(ln(t,n))}var A=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=$k}return t})();function Tw(t){return t instanceof A?t.nativeElement:t}function Wk(){return this._results[Symbol.iterator]()}var zn=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new D}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let i=H_(n);(this._changesDetected=!B_(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Wk};function Rw(t){return(t.flags&128)===128}var Bg=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(Bg||{}),Aw=new Map,Gk=0;function qk(){return Gk++}function Yk(t){Aw.set(t[al],t)}function ag(t){Aw.delete(t[al])}var Ox="__ngContext__";function wa(t,n){Ni(n)?(t[Ox]=n[al],Yk(n)):t[Ox]=n}function Ow(t){return Fw(t[ua])}function Pw(t){return Fw(t[yn])}function Fw(t){for(;t!==null&&!_n(t);)t=t[yn];return t}var sg;function Hg(t){sg=t}function Lw(){if(sg!==void 0)return sg;if(typeof document<"u")return document;throw new M(210,!1)}var Vw="r";var jw="di";var Bw=!1,Hw=new _("",{factory:()=>Bw});var Px=new WeakMap;function Kk(t,n){if(t==null||typeof t!="object")return;let e=Px.get(t);e||(e=new WeakSet,Px.set(t,e)),e.add(n)}var Zk=(t,n,e,i)=>{};function Xk(t,n,e,i){Zk(t,n,e,i)}function Uu(t){return(t.flags&32)===32}var Qk=()=>null;function zw(t,n,e=!1){return Qk(t,n,e)}function Uw(t,n){let e=t.contentQueries;if(e!==null){let i=X(null);try{for(let r=0;r<e.length;r+=2){let o=e[r],a=e[r+1];if(a!==-1){let s=t.data[a];dl(o),s.contentQueries(2,n[a],a)}}}finally{X(i)}}}function lg(t,n,e){dl(0);let i=X(null);try{n(t,e)}finally{X(i)}}function zg(t,n,e){if(vh(n)){let i=X(null);try{let r=n.directiveStart,o=n.directiveEnd;for(let a=r;a<o;a++){let s=t.data[a];if(s.contentQueries){let l=e[a];s.contentQueries(1,l,a)}}}finally{X(i)}}}var Un=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(Un||{}),Pi=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},cg=class extends Pi{getTypeName(){return"HTML"}},dg=class extends Pi{getTypeName(){return"Style"}},ug=class extends Pi{getTypeName(){return"Script"}},mg=class extends Pi{getTypeName(){return"URL"}},fg=class extends Pi{getTypeName(){return"ResourceURL"}};function mn(t){return t instanceof Pi?t.changingThisBreaksApplicationSecurity:t}function Fi(t,n){let e=$w(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${e} (see ${th})`)}return e===n}function $w(t){return t instanceof Pi&&t.getTypeName()||null}function Ug(t){return new cg(t)}function $g(t){return new dg(t)}function Wg(t){return new ug(t)}function Gg(t){return new mg(t)}function qg(t){return new fg(t)}var Jk={"http://www.w3.org/2000/svg":to,"http://www.w3.org/1998/Math/MathML":nu},bu;function eN(){if(bu===void 0&&(bu=null,vn.trustedTypes))try{bu=vn.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return bu}function $u(t){return eN()?.createHTML(t)||t}var vu;function tN(){if(vu===void 0&&(vu=null,vn.trustedTypes))try{vu=vn.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return vu}function Fx(t){return tN()?.createScriptURL(t)||t}function nN(t){let n=new hg(t);return iN()?new pg(n):n}var pg=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString($u(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch{return null}}},hg=class{defaultDoc;inertDocument;constructor(n){this.defaultDoc=n,this.inertDocument=this.defaultDoc.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=$u(n),e}};function iN(){try{return!!new window.DOMParser().parseFromString($u(""),"text/html")}catch{return!1}}var rN=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function El(t){return t=String(t),t.match(rN)?t:"unsafe:"+t}function Li(t){let n=Object.create(null);for(let e of t.split(","))n[e]=!0;return n}function Ml(...t){let n=Object.create(null);for(let e of t)for(let i in e)Object.hasOwn(e,i)&&(n[i]=!0);return n}var Ww=Li("area,br,col,hr,img,wbr"),Gw=Li("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),qw=Li("rp,rt"),oN=Ml(qw,Gw),aN=Ml(Gw,Li("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),sN=Ml(qw,Li("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),Lx=Ml(Ww,aN,sN,oN),Yw=Li("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),lN=Li("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),cN=Li("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),dN=Ml(Yw,lN,cN),uN=Li("script,style,template"),gg=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let e=n.firstChild,i=!0,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,i&&e.firstChild){r.push(e),e=pN(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=fN(e);if(o){e=o;break}e=r.pop()}}return this.buf.join("")}startElement(n){let e=Vx(n).toLowerCase();if(!Object.hasOwn(Lx,e))return this.sanitizedSomething=!0,!Object.hasOwn(uN,e);this.buf.push("<"),this.buf.push(e);let i=n.attributes;for(let r=0;r<i.length;r++){let o=i.item(r),a=o.name,s=a.toLowerCase();if(!Object.hasOwn(dN,s)){this.sanitizedSomething=!0;continue}let l=o.value;Yw[s]&&(l=El(l)),this.buf.push(" ",a,'="',jx(l),'"')}return this.buf.push(">"),!0}endElement(n){let e=Vx(n).toLowerCase();Object.hasOwn(Lx,e)&&!Object.hasOwn(Ww,e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(n){this.buf.push(jx(n))}};function mN(t,n){return(t.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY)!==Node.DOCUMENT_POSITION_CONTAINED_BY}function fN(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Kw(n);return n}function pN(t){let n=t.firstChild;if(n&&mN(t,n))throw Kw(n);return n}function Vx(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Kw(t){return new Error(`Failed to sanitize html because the element is clobbered: ${t.outerHTML}`)}var hN=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,gN=/([^\#-~ |!])/g;function jx(t){return t.replace(/&/g,"&amp;").replace(hN,function(n){let e=n.charCodeAt(0),i=n.charCodeAt(1);return"&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(gN,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var yu;function Yg(t,n){let e=null;try{yu=yu||nN(t);let i=n?String(n):"";e=yu.getInertBodyElement(i);let r=5,o=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=o,o=e.innerHTML,e=yu.getInertBodyElement(i)}while(i!==o);let s=new gg().sanitizeChildren(Bx(e)||e);return $u(s)}finally{if(e){let i=Bx(e)||e;for(;i.firstChild;)i.firstChild.remove()}}}function Bx(t){return"content"in t&&bN(t)?t.content:null}function bN(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}var vN=/^>|^->|<!--|-->|--!>|<!-$/g,yN=/(<|>)/g,_N="\u200B$1\u200B";function xN(t){return t.replace(vN,n=>n.replace(yN,_N))}function wN(t,n){return t.createText(n)}function CN(t,n,e){t.setValue(n,e)}function SN(t,n){return t.createComment(xN(n))}function Zw(t,n,e){return t.createElement(n,e)}function po(t,n,e,i,r){t.insertBefore(n,e,i,r)}function Xw(t,n,e){t.appendChild(n,e)}function Hx(t,n,e,i,r){i!==null?po(t,n,e,i,r):Xw(t,n,e)}function Qw(t,n,e,i){t.removeChild(null,n,e,i)}function DN(t,n,e){t.setAttribute(n,"style",e)}function EN(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function Jw(t,n,e){let{mergedAttrs:i,classes:r,styles:o}=e;i!==null&&Ak(t,n,i),r!==null&&EN(t,n,r),o!==null&&DN(t,n,o)}function MN(t,n=!0){if(t[0]!=":")return[null,t];let e=t.indexOf(":",1);if(e===-1){if(n)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,e),t.slice(e+1)]}function e0(t){let n=n0();return n?n.sanitize(Te.URL,t)||"":Fi(t,"URL")?mn(t):El(ai(t))}function t0(t){let n=n0();if(n)return Fx(n.sanitize(Te.RESOURCE_URL,t)||"");if(Fi(t,"ResourceURL"))return Fx(mn(t));throw new M(-904,!1)}function IN(t,n){switch(kN(t,n)){case Te.RESOURCE_URL:return t0;case Te.URL:return e0;default:return null}}function Kg(t,n,e){return IN(n,e)?.(t)??t}function n0(){let t=ne();return t&&t[Vn].sanitizer}function kN(t,n){let[e,i]=NN(t);return Q_(i,n,e)}function NN(t){t=t.toLowerCase();let n=MN(t,!1);if(n[0])return n;let i=wn()===-1?null:mo(),r=i?.namespace;if(t==="#host"&&i?.type===2){let o=ln(i,ne());if(o.tagName&&(t=o.tagName.toLowerCase()),r==null){let a=o.namespaceURI;r=a&&Jk[a]}}return[r,t]}function TN(t){return t instanceof Function?t():t}function RN(t,n,e){let i=t.length;for(;;){let r=t.indexOf(n,e);if(r===-1)return r;if(r===0||t.charCodeAt(r-1)<=32){let o=n.length;if(r+o===i||t.charCodeAt(r+o)<=32)return r}e=r+1}}var i0="ng-template";function AN(t,n,e,i){let r=0;if(i){for(;r<n.length&&typeof n[r]=="string";r+=2)if(n[r]==="class"&&RN(n[r+1].toLowerCase(),e,0)!==-1)return!0}else if(Zg(t))return!1;if(r=n.indexOf(1,r),r>-1){let o;for(;++r<n.length&&typeof(o=n[r])=="string";)if(o.toLowerCase()===e)return!0}return!1}function Zg(t){return t.type===4&&t.value!==i0}function ON(t,n,e){let i=t.type===4&&!e?i0:t.value;return n===i}function PN(t,n,e){let i=4,r=t.attrs,o=r!==null?VN(r):0,a=!1;for(let s=0;s<n.length;s++){let l=n[s];if(typeof l=="number"){if(!a&&!Bn(i)&&!Bn(l))return!1;if(a&&Bn(l))continue;a=!1,i=l|i&1;continue}if(!a)if(i&4){if(i=2|i&1,l!==""&&!ON(t,l,e)||l===""&&n.length===1){if(Bn(i))return!1;a=!0}}else if(i&8){if(r===null||!AN(t,r,l,e)){if(Bn(i))return!1;a=!0}}else{let c=n[++s],d=FN(l,r,Zg(t),e);if(d===-1){if(Bn(i))return!1;a=!0;continue}if(c!==""){let m;if(d>o?m="":m=r[d+1].toLowerCase(),i&2&&c!==m){if(Bn(i))return!1;a=!0}}}}return Bn(i)||a}function Bn(t){return(t&1)===0}function FN(t,n,e,i){if(n===null)return-1;let r=0;if(i||!e){let o=!1;for(;r<n.length;){let a=n[r];if(a===t)return r;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=n[++r];for(;typeof s=="string";)s=n[++r];continue}else{if(a===4)break;if(a===0){r+=4;continue}}r+=o?1:2}return-1}else return jN(n,t)}function r0(t,n,e=!1){for(let i=0;i<n.length;i++)if(PN(t,n[i],e))return!0;return!1}function LN(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function VN(t){for(let n=0;n<t.length;n++){let e=t[n];if(xw(e))return n}return t.length}function jN(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let i=t[e];if(typeof i=="number")return-1;if(i===n)return e;e++}return-1}function BN(t,n){e:for(let e=0;e<n.length;e++){let i=n[e];if(t.length===i.length){for(let r=0;r<t.length;r++)if(t[r]!==i[r])continue e;return!0}}return!1}function zx(t,n){return t?":not("+n.trim()+")":n}function HN(t){let n=t[0],e=1,i=2,r="",o=!1;for(;e<t.length;){let a=t[e];if(typeof a=="string")if(i&2){let s=t[++e];r+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else i&8?r+="."+a:i&4&&(r+=" "+a);else r!==""&&!Bn(a)&&(n+=zx(o,r),r=""),i=a,o=o||!Bn(i);e++}return r!==""&&(n+=zx(o,r)),n}function zN(t){return t.map(HN).join(",")}function UN(t){let n=[],e=[],i=1,r=2;for(;i<t.length;){let o=t[i];if(typeof o=="string")r===2?o!==""&&n.push(o,t[++i]):r===8&&e.push(o);else{if(!Bn(r))break;r=o}i++}return e.length&&n.push(1,...e),n}var At={},di=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(di||{}),$N;function Xg(t,n){return $N(t,n)}var Qg=new Set;var l5=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var bg=new WeakMap;function o0(t){return t?t[pr]??t:null}var ba=new WeakSet;function WN(t,n,e){let i=bg.get(t);if(!i||i.length===0)return;let r=n.parentNode,o=n.previousSibling,a=o0(e);for(let s=i.length-1;s>=0;s--){let{el:l,declarationView:c}=i[s],d=l.parentNode;l===n?(i.splice(s,1),ba.add(l),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):o&&l===o?(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l)):d&&r&&d!==r&&(a===null||c===null||a===c)&&(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l))}}function GN(t,n,e){let i=o0(e),r=bg.get(t);r?r.some(o=>o.el===n)||r.push({el:n,declarationView:i}):bg.set(t,[{el:n,declarationView:i}])}var Wu=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(Wu||{}),$n=new _(""),Ux=new Set;function Vi(t){Ux.has(t)||(Ux.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var Gu=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),Jg=[0,1,2,3],eb=(()=>{class t{ngZone=u(B);scheduler=u(oi);errorHandler=u(Lt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){u($n,{optional:!0})}execute(){let e=this.sequences.size>0;e&&je(Me.AfterRenderHooksStart),this.executing=!0;for(let i of Jg)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[i];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&je(Me.AfterRenderHooksEnd)}register(e){let{view:i}=e;i!==void 0?((i[ao]??=[]).push(e),uo(i),i[ce]|=8192):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,i){return i?i.run(Wu.AFTER_NEXT_RENDER,e):e()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),yl=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,i,r,o,a=null){this.impl=n,this.hooks=e,this.view=i,this.once=r,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[ao];n&&(this.view[ao]=n.filter(e=>e!==this))}};function St(t,n){let e=n?.injector??u(se);return Vi("NgAfterNextRender"),YN(t,e,n,!0)}function qN(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function YN(t,n,e,i){let r=n.get(Gu);r.impl??=n.get(eb);let o=n.get($n,null,{optional:!0}),a=e?.manualCleanup!==!0?n.get(pt):null,s=n.get(ga,null,{optional:!0}),l=new yl(r.impl,qN(t),s?.view,i,a,o?.snapshot(null));return r.impl.register(l),l}var vg=null,a0=null;function $x(t,n,e,i){vg?.maybeQueueEnterAnimation(t,n,e,i)}function Wx(t,n,e,i){vg===null?i(!1):vg.runLeaveAnimationsWithCallback(t,n,e,i)}function KN(t){a0?.initViewDetachAnimations(t)}function ZN(t){a0?.clearViewDetachAnimations(t)}function va(t,n,e,i,r,o,a,s){if(r!=null){let l,c=!1;_n(r)?l=r:Ni(r)&&(c=!0,r=r[Ln]);let d=Rt(r);t===0&&i!==null?($x(s,i,o,e),a==null?Xw(n,i,d):po(n,i,d,a||null,!0)):t===1&&i!==null?(po(n,i,d,a||null,!0),WN(o,d,s),ba.has(d)||$x(s,i,o,e)):t===2?(s?.[Z_]?.leave?.has(o.index)&&GN(o,d,s),ba.delete(d),Wx(s,o,e,m=>{if(ba.has(d)){ba.delete(d);return}Qw(n,d,c,m)})):t===3&&(ba.delete(d),Wx(s,o,e,()=>{n.destroyNode(d)})),l!=null&&sT(n,t,e,l,o,i,a)}}function XN(t,n){s0(t,n),n[Ln]=null,n[Tt]=null}function QN(t,n,e,i,r,o){i[Ln]=r,i[Tt]=n,Yu(t,i,e,1,r,o)}function s0(t,n){n[Vn].changeDetectionScheduler?.notify(9),Yu(t,n,n[Ue],2,null,null)}function JN(t){let n=t[ua];if(!n)return qh(t[te],t);for(;n;){let e=null;if(Ni(n))e=n[ua];else{let i=n[at];i&&(e=i)}if(!e){for(;n&&!n[yn]&&n!==t;)Ni(n)&&qh(n[te],n),n=n[ft];n===null&&(n=t),Ni(n)&&qh(n[te],n),e=n&&n[yn]}n=e}}function tb(t,n){let e=t[lo],i=e.indexOf(n);e.splice(i,1)}function qu(t,n){if(co(n))return;let e=n[Ue];e.destroyNode&&Yu(t,n,e,3,null,null),JN(n)}function qh(t,n){if(co(n))return;let e=X(null);try{n[ce]&=-129,n[ce]|=256,n[sn]&&or(n[sn]),tT(t,n),eT(t,n),n[te].type===1&&n[Ue].destroy();let i=n[hr];if(i!==null&&_n(n[ft])){i!==n[ft]&&tb(i,n);let r=n[si];r!==null&&r.detachView(t)}ag(n)}finally{X(e)}}function eT(t,n){let e=t.cleanup,i=n[da];if(e!==null)for(let a=0;a<e.length-1;a+=2)if(typeof e[a]=="string"){let s=e[a+3];s>=0?i[s]():i[-s].unsubscribe(),a+=2}else{let s=i[e[a+1]];e[a].call(s)}i!==null&&(n[da]=null);let r=n[Ei];if(r!==null){n[Ei]=null;for(let a=0;a<r.length;a++){let s=r[a];s()}}let o=n[Mi];if(o!==null){n[Mi]=null;for(let a of o)a.destroy()}}function tT(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=n[e[i]];if(!(r instanceof ho)){let o=e[i+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=r[o[a]],l=o[a+1];je(Me.LifecycleHookStart,s,l);try{l.call(s)}finally{je(Me.LifecycleHookEnd,s,l)}}else{je(Me.LifecycleHookStart,r,o);try{o.call(r)}finally{je(Me.LifecycleHookEnd,r,o)}}}}}function l0(t,n,e){if(n===null)throw new M(510,!1);return nT(t,n.parent,e)}function nT(t,n,e){let i=n;for(;i!==null&&i.type&168;)n=i,i=n.parent;if(i===null)return e[Ln];if(Ti(i)){let{encapsulation:r}=t.data[i.directiveStart+i.componentOffset];if(r===Un.None||r===Un.Emulated)return null}return ln(i,e)}function c0(t,n,e){return rT(t,n,e)}function iT(t,n,e){return t.type&40?ln(t,e):null}var rT=iT,Gx;function nb(t,n,e,i){let r=l0(t,i,n),o=n[Ue],a=i.parent||n[Tt],s=c0(a,i,n);if(r!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)Hx(o,r,e[l],s,!1);else Hx(o,r,e,s,!1);Gx!==void 0&&Gx(o,i,n,e,r)}function gl(t,n){if(n!==null){let e=n.type;if(e&3)return ln(n,t);if(e&4)return yg(-1,t[n.index]);if(e&8){let i=n.child;if(i!==null)return gl(t,i);{let r=t[n.index];return _n(r)?yg(-1,r):Rt(r)}}else{if(e&128)return gl(t,n.next);if(e&32)return Xg(n,t)()||Rt(t[n.index]);{let i=d0(t,n);if(i!==null){if(Array.isArray(i))return i[0];let r=Ii(t[jt]);return gl(r,i)}else return gl(t,n.next)}}}return null}function d0(t,n){if(n!==null){let i=t[jt][Tt],r=n.projection;return i.projection[r]}return null}function yg(t,n){let e=at+t+1;if(e<n.length){let i=n[e],r=i[te].firstChild;if(r!==null)return gl(i,r)}return n[so]}function ib(t,n,e,i,r,o,a){for(;e!=null;){let s=i[ki];if(e.type===128){e=e.next;continue}let l=i[e.index],c=e.type;if(a&&n===0&&(l&&wa(Rt(l),i),e.flags|=2),!Uu(e))if(c&8)ib(t,n,e.child,i,r,o,!1),va(n,t,s,r,l,e,o,i);else if(c&32){let d=Xg(e,i),m;for(;m=d();)va(n,t,s,r,m,e,o,i);va(n,t,s,r,l,e,o,i)}else c&16?u0(t,n,i,e,r,o):va(n,t,s,r,l,e,o,i);e=a?e.projectionNext:e.next}}function Yu(t,n,e,i,r,o){t.type===3?oT(e,i,n,r,o):ib(e,i,t.firstChild,n,r,o,!1)}function oT(t,n,e,i,r){let a=e[te].firstChild,s=a.next,l=Rt(e[a.index]),c=Rt(e[s.index]),d=s.index+1,m=e[d];if(n===1||n===0)i!==null&&(m&&m.hasChildNodes()?po(t,i,m,r,!0):(po(t,i,l,r,!0),po(t,i,c,r,!0)));else if(n===2){if(m||(m=document.createDocumentFragment(),e[d]=m),l&&l.parentNode===m)return;let p=l;for(;p!==null;){let f=p.nextSibling;if(m.appendChild(p),p===c)break;p=f}}}function aT(t,n,e){let i=n[Ue],r=l0(t,e,n),o=e.parent||n[Tt],a=c0(o,e,n);u0(i,0,n,e,r,a)}function u0(t,n,e,i,r,o){let a=e[jt],l=a[Tt].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];va(n,t,e[ki],r,d,i,o,e)}else{let c=l,d=a[ft];Rw(i)&&(c.flags|=128),ib(t,n,c,d,r,o,!0)}}function sT(t,n,e,i,r,o,a){let s=i[so],l=Rt(i);if(s!==l&&va(n,t,e,o,s,r,a),(i[ce]&4)===0)for(let c=at;c<i.length;c++){let d=i[c];Yu(d[te],d,t,n,o,s)}}function lT(t,n,e,i,r){if(n)r?t.addClass(e,i):t.removeClass(e,i);else{let o=i.indexOf("-")===-1?void 0:di.DashCase;r==null?t.removeStyle(e,i,o):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),o|=di.Important),t.setStyle(e,i,r,o))}}function rb(t,n,e,i,r,o,a,s,l,c,d){let m=tt+i,p=m+r,f=cT(m,p),v=typeof c=="function"?c():c;return f[te]={type:t,blueprint:f,template:e,queries:null,viewQuery:s,declTNode:n,data:f.slice().fill(null,m),bindingStartIndex:m,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:v,incompleteFirstPass:!1,ssrId:d}}function cT(t,n){let e=[];for(let i=0;i<n;i++)e.push(i<t?null:At);return e}function dT(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=rb(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function ob(t,n,e,i,r,o,a,s,l,c,d){let m=n.blueprint.slice();return m[Ln]=r,m[ce]=i|4|128|8|64|1024,(c!==null||t&&t[ce]&2048)&&(m[ce]|=2048),wh(m),m[ft]=m[pr]=t,m[ot]=e,m[Vn]=a||t&&t[Vn],m[Ue]=s||t&&t[Ue],m[ki]=l||t&&t[ki]||null,m[Tt]=o,m[al]=qk(),m[ro]=d,m[gh]=c,m[jt]=n.type==2?t[jt]:m,m}function uT(t,n,e){let i=ln(n,t),r=dT(e),o=t[Vn].rendererFactory,a=ab(t,ob(t,r,null,m0(e),i,n,null,o.createRenderer(i,e),null,null,null));return t[n.index]=a}function m0(t){let n=16;return t.signals?n=4096:t.onPush&&(n=64),n}function f0(t,n,e,i){if(e===0)return-1;let r=n.length;for(let o=0;o<e;o++)n.push(i),t.blueprint.push(i),t.data.push(null);return r}function ab(t,n){return t[ua]?t[hh][yn]=n:t[ua]=n,t[hh]=n,n}function b(t=1){p0($e(),ne(),wn()+t,!1)}function p0(t,n,e,i){if(!i)if((n[ce]&3)===3){let o=t.preOrderCheckHooks;o!==null&&xu(n,o,e)}else{let o=t.preOrderHooks;o!==null&&wu(n,o,0,e)}br(e)}var Il=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(Il||{});function go(t,n,e,i){let r=X(null);try{let[o,a,s]=t.inputs[e],l=null;(a&Il.SignalBased)!==0&&(l=n[o][rt]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):s!==null&&(i=s.call(n,i)),t.setInput!==null?t.setInput(n,l,i,e,o):gw(n,l,o,i)}finally{X(r)}}function h0(t,n,e,i,r){let o=wn(),a=i&2;try{br(-1),a&&n.length>tt&&p0(t,n,tt,!1);let s=a?Me.TemplateUpdateStart:Me.TemplateCreateStart;je(s,r,e),e(i,r)}finally{br(o);let s=a?Me.TemplateUpdateEnd:Me.TemplateCreateEnd;je(s,r,e)}}function Ku(t,n,e){bT(t,n,e),(e.flags&64)===64&&vT(t,n,e)}function kl(t,n,e=ln){let i=n.localNames;if(i!==null){let r=n.index+1;for(let o=0;o<i.length;o+=2){let a=i[o+1],s=a===-1?e(n,t):t[a];t[r++]=s}}}function mT(t,n,e,i){let o=i.get(Hw,Bw)||e===Un.ShadowDom||e===Un.ExperimentalIsolatedShadowDom,a=t.selectRootElement(n,o);return fT(a),a}function fT(t){pT(t)}var pT=()=>null;function hT(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function g0(t,n,e,i,r,o){let a=n[te];if(db(t,a,n,e,i)){Ti(t)&&gT(n,t.index);return}t.type&3&&(e=hT(e)),b0(t,n,e,i,r,o)}function b0(t,n,e,i,r,o){if(t.type&3){let a=ln(t,n);i=o!=null?o(i,t.value||"",e):i,i=v0(e,a,i),r.setProperty(a,e,i)}else t.type&12}function v0(t,n,e){return t==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?e==null?"":mn(e):e}function gT(t,n){let e=xn(n,t);e[ce]&16||(e[ce]|=64)}function bT(t,n,e){let i=e.directiveStart,r=e.directiveEnd;Ti(e)&&uT(n,e,t.data[i+e.componentOffset]),t.firstCreatePass||ku(e,n);let o=e.initialInputs;for(let a=i;a<r;a++){let s=t.data[a],l=vl(n,t,a,e);if(wa(l,n),o!==null&&wT(n,a-i,l,s,e,o),li(s)){let c=xn(e.index,n);c[ot]=vl(n,t,a,e)}}}function vT(t,n,e){let i=e.directiveStart,r=e.directiveEnd,o=e.index,a=ux();try{br(o);for(let s=i;s<r;s++){let l=t.data[s],c=n[s];lu(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&yT(l,c)}}finally{br(-1),lu(a)}}function yT(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function sb(t,n){let e=t.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let o=e[r];r0(n,o.selectors,!1)&&(i??=[],li(o)?i.unshift(o):i.push(o))}return i}function _T(t,n,e,i,r,o){let a=ln(t,n);i=v0(e,a,i),xT(n[Ue],a,o,t.value,e,i,r)}function xT(t,n,e,i,r,o,a){if(o==null)a?.(o,i||"",r),t.removeAttribute(n,r,e);else{let s=a==null?ai(o):a(o,i||"",r);t.setAttribute(n,r,s,e)}}function wT(t,n,e,i,r,o){let a=o[n];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];go(i,e,l,c)}}function lb(t,n,e,i,r){let o=tt+e,a=n[te],s=r(a,n,t,i,e);n[o]=s,ha(t,!0);let l=t.type===2;return l?(Jw(n[Ue],s,t),(rx()===0||fa(t))&&wa(s,n),ox()):wa(s,n),mu()&&(!l||!Uu(t))&&nb(a,n,s,t),t}function cb(t){let n=t;return Th()?Rh():(n=n.parent,ha(n,!1)),n}function CT(t,n){let e=t[ki];if(!e)return;let i;try{i=e.get(dn,null)}catch{i=null}i?.(n)}function db(t,n,e,i,r){let o=t.inputs?.[i],a=t.hostDirectiveInputs?.[i],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],m=n.data[c];go(m,e[c],d,r),s=!0}if(o)for(let l of o){let c=e[l],d=n.data[l];go(d,c,i,r),s=!0}return s}function ST(t,n,e,i,r,o){let a=null,s=null,l=null,c=!1,d=t.directiveToIndex.get(i.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,r)){let m=t.hostDirectiveInputs[r];for(let p=0;p<m.length;p+=2){let f=m[p];if(f>=s&&f<=l){let v=n.data[f],C=m[p+1];go(v,e[f],C,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(i.inputs,r)&&(go(i,e[a],r,o),c=!0),c}function DT(t,n){let e=xn(n,t),i=e[te];ET(i,e);let r=e[Ln];r!==null&&e[ro]===null&&(e[ro]=zw(r,e[ki])),je(Me.ComponentStart);try{ub(i,e,e[ot])}finally{je(Me.ComponentEnd,e[ot])}}function ET(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function ub(t,n,e){du(n);try{let i=t.viewQuery;i!==null&&lg(1,i,e);let r=t.template;r!==null&&h0(t,n,r,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[si]?.finishViewCreation(t),t.staticContentQueries&&Uw(t,n),t.staticViewQueries&&lg(2,t.viewQuery,e);let o=t.components;o!==null&&MT(n,o)}catch(i){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),i}finally{n[ce]&=-5,uu()}}function MT(t,n){for(let e=0;e<n.length;e++)DT(t,n[e])}function Nl(t,n,e,i){let r=X(null);try{let o=n.tView,s=t[ce]&4096?4096:16,l=ob(t,o,e,s,null,n,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=t[n.index];l[hr]=c;let d=t[si];return d!==null&&(l[si]=d.createEmbeddedView(o)),ub(o,l,e),l}finally{X(r)}}function Ca(t,n){return!n||n.firstChild===null||Rw(t)}function _l(t,n,e,i,r=!1){if(t.type===3){let o=t.firstChild,a=o.next,s=Rt(n[o.index]),l=Rt(n[a.index]),c=s;for(;c!==null&&(i.push(c),c!==l);)c=c.nextSibling;return i}for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let o=n[e.index];if(o!==null)if(_n(o)){let s=o[so];s!==o[Ln]&&i.push(Rt(o)),o[ce]&4||y0(o,i),i.push(s)}else i.push(Rt(o));let a=e.type;if(a&8)_l(t,n,e.child,i);else if(a&32){let s=Xg(e,n),l;for(;l=s();)i.push(l)}else if(a&16){let s=d0(n,e);if(Array.isArray(s))i.push(...s);else{let l=Ii(n[jt]);_l(l[te],l,s,i,!0)}}e=r?e.projectionNext:e.next}return i}function y0(t,n){for(let e=at;e<t.length;e++){let i=t[e],r=i[te].firstChild;r!==null&&_l(i[te],i,r,n)}}function _0(t){if(t[ao]!==null){for(let n of t[ao])n.impl.addSequence(n);t[ao].length=0}}var x0=[];function IT(t){return t[sn]??kT(t)}function kT(t){let n=x0.pop()??Object.create(TT);return n.lView=t,n}function NT(t){t.lView[sn]!==t&&(t.lView=null,x0.push(t))}var TT=re(x({},nr),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{uo(t.lView)},consumerOnSignalRead(){this.lView[sn]=this}});function RT(t){let n=t[sn]??Object.create(AT);return n.lView=t,n}var AT=re(x({},nr),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=Ii(t.lView);for(;n&&!w0(n[te]);)n=Ii(n);n&&Ch(n)},consumerOnSignalRead(){this.lView[sn]=this}});function w0(t){return t.type!==2}function C0(t){if(t[Mi]===null)return;let n=!0;for(;n;){let e=!1;for(let i of t[Mi])if(i.dirty&&(e=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()),t[Mi]===null))return;n=e&&!!(t[ce]&8192)}}var OT=100;function S0(t,n=0){let i=t[Vn].rendererFactory,r=!1;r||i.begin?.();try{PT(t,n)}finally{r||i.end?.()}}function PT(t,n){let e=Ah();try{Xs(!0),_g(t,n);let i=0;for(;ll(t);){if(i===OT)throw new M(103,!1);i++,_g(t,1)}}finally{Xs(e)}}function FT(t,n,e,i){if(co(n))return;let r=n[ce],o=!1,a=!1;du(n);let s=!0,l=null,c=null;o||(w0(t)?(c=IT(n),l=Ci(c)):id()===null?(s=!1,c=RT(n),l=Ci(c)):n[sn]&&(or(n[sn]),n[sn]=null));try{wh(n),lx(t.bindingStartIndex),e!==null&&h0(t,n,e,2,i);let d=(r&3)===3;if(!o)if(d){let f=t.preOrderCheckHooks;f!==null&&xu(n,f,null)}else{let f=t.preOrderHooks;f!==null&&wu(n,f,0,null),Wh(n,0)}if(a||LT(n),C0(n),D0(n,0),t.contentQueries!==null&&Uw(t,n),!o)if(d){let f=t.contentCheckHooks;f!==null&&xu(n,f)}else{let f=t.contentHooks;f!==null&&wu(n,f,1),Wh(n,1)}jT(t,n);let m=t.components;m!==null&&M0(n,m,0);let p=t.viewQuery;if(p!==null&&lg(2,p,i),!o)if(d){let f=t.viewCheckHooks;f!==null&&xu(n,f)}else{let f=t.viewHooks;f!==null&&wu(n,f,2),Wh(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[tu]){for(let f of n[tu])f();n[tu]=null}o||(_0(n),n[ce]&=-73)}catch(d){let m=!1,p=d,f=n;for(;f!==null;){if(_n(f)){f=f[ft];continue}let v=f[ma];if(v)try{let C=n[jt][ot],E=C?.constructor,T={declarationInstance:C,declarationType:E,caughtBy:v},Z=X(null);try{v(wx(p),T)}finally{X(Z)}m=!0;break}catch(C){p=C}f=f[ft]}if(!m)throw o||uo(n),p}finally{c!==null&&(rr(c,l),s&&NT(c)),uu()}}function D0(t,n){for(let e=Ow(t);e!==null;e=Pw(e))for(let i=at;i<e.length;i++){let r=e[i];E0(r,n)}}function LT(t){for(let n=Ow(t);n!==null;n=Pw(n)){if(!(n[ce]&2))continue;let e=n[lo];for(let i=0;i<e.length;i++){let r=e[i];Ch(r)}}}function VT(t,n,e){je(Me.ComponentStart);let i=xn(n,t);try{E0(i,e)}finally{je(Me.ComponentEnd,i[ot])}}function E0(t,n){ru(t)&&_g(t,n)}function _g(t,n){let i=t[te],r=t[ce],o=t[sn],a=!!(n===0&&r&16);if(a||=!!(r&64&&n===0),a||=!!(r&1024),a||=!!(o?.dirty&&Yo(o)),a||=!1,o&&(o.dirty=!1),t[ce]&=-9217,a)FT(i,t,i.template,t[ot]);else if(r&8192){let s=X(null);try{C0(t),D0(t,1);let l=i.components;l!==null&&M0(t,l,1),_0(t)}finally{X(s)}}}function M0(t,n,e){for(let i=0;i<n.length;i++)VT(t,n[i],e)}function jT(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)br(~r);else{let o=r,a=e[++i],s=e[++i];dx(a,o);let l=n[o];je(Me.HostBindingsUpdateStart,l);try{s(2,l)}finally{je(Me.HostBindingsUpdateEnd,l)}}}}finally{br(-1)}}function mb(t,n){let e=Ah()?64:1088;for(t[Vn].changeDetectionScheduler?.notify(n);t;){t[ce]|=e;let i=Ii(t);if(pa(t)&&!i)return t;t=i}return null}function I0(t,n,e,i){return[t,!0,0,n,null,i,null,e,null,null]}function k0(t,n){let e=at+n;if(e<t.length)return t[e]}function Tl(t,n,e,i=!0){let r=n[te];if(BT(r,n,t,e),i){let a=yg(e,t),s=n[Ue],l=s.parentNode(t[so]);l!==null&&QN(r,t[Tt],s,n,l,a)}let o=n[ro];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function N0(t,n){let e=xl(t,n);return e!==void 0&&qu(e[te],e),e}function xl(t,n){if(t.length<=at)return;let e=at+n,i=t[e];if(i){let r=i[hr];r!==null&&r!==t&&tb(r,i),n>0&&(t[e-1][yn]=i[yn]);let o=rl(t,at+n);XN(i[te],i);let a=o[si];a!==null&&a.detachView(o[te]),i[ft]=null,i[yn]=null,i[ce]&=-129}return i}function BT(t,n,e,i){let r=at+i,o=e.length;i>0&&(e[r-1][yn]=n),i<o-at?(n[yn]=e[r],ch(e,at+i,n)):(e.push(n),n[yn]=null),n[ft]=e;let a=n[hr];a!==null&&e!==a&&T0(a,n);let s=n[si];s!==null&&s.insertView(t),ou(n),n[ce]|=128}function T0(t,n){let e=t[lo],i=n[ft];if(Ni(i))t[ce]|=2;else{let r=i[ft][jt];n[jt]!==r&&(t[ce]|=2)}e===null?t[lo]=[n]:e.push(n)}var yr=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[te];return _l(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[ot]}set context(n){this._lView[ot]=n}get destroyed(){return co(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[ft];if(_n(n)){let e=n[sl],i=e?e.indexOf(this):-1;i>-1&&(xl(n,i),rl(e,i))}this._attachedToViewContainer=!1}qu(this._lView[te],this._lView)}onDestroy(n){au(this._lView,n)}markForCheck(){mb(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[ce]&=-129}reattach(){ou(this._lView),this._lView[ce]|=128}detectChanges(){this._lView[ce]|=1024,S0(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new M(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=pa(this._lView),e=this._lView[hr];e!==null&&!n&&tb(e,this._lView),s0(this._lView[te],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new M(902,!1);this._appRef=n;let e=pa(this._lView),i=this._lView[hr];i!==null&&!e&&T0(i,this._lView),ou(this._lView)}};var _t=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=HT;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let o=Nl(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new yr(o)}}return t})();function HT(){return Zu(yt(),ne())}function Zu(t,n){return t.type&4?new _t(n,t,Ma(t,n)):null}function Ia(t,n,e,i,r){let o=t.data[n];if(o===null)o=zT(t,n,e,i,r),cx()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=i,o.attrs=r;let a=ax();o.injectorIndex=a===null?-1:a.injectorIndex}return ha(o,!0),o}function zT(t,n,e,i,r){let o=Nh(),a=Th(),s=a?o:o&&o.parent,l=t.data[n]=$T(t,s,e,n,i,r);return UT(t,l,o,a),l}function UT(t,n,e,i){t.firstChild===null&&(t.firstChild=n),e!==null&&(i?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function $T(t,n,e,i,r,o){let a=n?n.injectorIndex:-1,s=0;return Mh()&&(s|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:r,namespace:Vh(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function WT(t){let n=t[bh]??[],i=t[ft][Ue],r=[];for(let o of n)o.data[jw]!==void 0?r.push(o):GT(o,i);t[bh]=r}function GT(t,n){let e=0,i=t.firstChild;if(i){let r=t.data[Vw];for(;e<r;){let o=i.nextSibling;Qw(n,i,!1),i=o,e++}}}var qT=()=>null,YT=()=>null;function Nu(t,n){return qT(t,n)}function R0(t,n,e){return YT(t,n,e)}var A0=class{},xt=class{},Ae=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>KT()};function KT(){let t=ne(),n=yt(),e=xn(n.index,t);return(Ni(e)?e:t)[Ue]}var O0=(()=>{class t{static \u0275prov=de({token:t,providedIn:"root",factory:()=>null})}return t})();function P0(t){return t.debugInfo?.className||t.type.name||null}var Su={},Tu=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,i){let r=this.injector.get(n,Su,i);return r!==Su||e===Su?r:this.parentInjector.get(n,e,i)}};function fb(t){return L0(t)?Array.isArray(t)||!(t instanceof Map)&&Symbol.iterator in t:!1}function F0(t,n){if(Array.isArray(t))for(let e=0;e<t.length;e++)n(t[e]);else{let e=t[Symbol.iterator](),i;for(;!(i=e.next()).done;)n(i.value)}}function L0(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function V0(t,n,e){return t[n]=e}function ZT(t,n){return t[n]}function Cn(t,n,e){if(e===At)return!1;let i=t[n];return Object.is(i,e)?!1:(t[n]=e,!0)}function xg(t,n,e,i){let r=Cn(t,n,e);return Cn(t,n+1,i)||r}function XT(t,n,e,i,r,o){let a=xg(t,n,e,i);return xg(t,n+2,r,o)||a}function _a(t,n,e){return function i(r){let o=i.__ngNativeEl__;o!==void 0&&Kk(r,o);let a=Ti(t)?xn(t.index,n):n;mb(a,5);let s=n[ot],l=qx(n,s,e,r),c=i.__ngNextListenerFn__;for(;c;)l=qx(n,s,c,r)&&l,c=c.__ngNextListenerFn__;return l}}function qx(t,n,e,i){let r=X(null);try{return je(Me.OutputStart,n,e),e(i)!==!1}catch(o){return CT(t,o),!1}finally{je(Me.OutputEnd,n,e),X(r)}}function j0(t,n,e,i,r,o,a,s){let l=fa(t),c=!1,d=null;if(!i&&l&&(d=JT(n,e,o,t.index)),d!==null){let m=d.__ngLastListenerFn__||d;m.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let m=ln(t,e),p=i?i(m):m;Xk(e,p,o,s),i||(s.__ngNativeEl__=m);let f=r.listen(p,o,s);if(!QT(o)){let v=i?C=>i(Rt(C[t.index])):t.index;B0(v,n,e,o,s,f,!1)}}return c}function QT(t){return t.startsWith("animation")||t.startsWith("transition")}function JT(t,n,e,i){let r=t.cleanup;if(r!=null)for(let o=0;o<r.length-1;o+=2){let a=r[o];if(a===e&&r[o+1]===i){let s=n[da],l=r[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function B0(t,n,e,i,r,o,a){let s=n.firstCreatePass?Dh(n):null,l=Sh(e),c=l.length;l.push(r,o),s&&s.push(i,t,c,(c+1)*(a?-1:1))}function Yx(t,n,e,i,r){let o=null,a=null,s=null,l=!1,c=t.directiveToIndex.get(e.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,i)){let d=t.hostDirectiveOutputs[i];for(let m=0;m<d.length;m+=2){let p=d[m];if(p>=a&&p<=s)l=!0,Ru(t,n,p,d[m+1],i,r);else if(p>s)break}}return Object.hasOwn(e.outputs,i)&&(l=!0,Ru(t,n,o,i,i,r)),l}function Ru(t,n,e,i,r,o){let a=n[e],s=n[te],c=s.data[e].outputs[i],m=a[c].subscribe(o);B0(t.index,s,n,r,o,m,!0)}function Ke(){eR()}function eR(){let t=ne(),n=$e(),e=yt();if(n.firstCreatePass&&nR(n,e),e.controlDirectiveIndex===-1)return;Vi("NgSignalForms");let i=t[e.controlDirectiveIndex];n.data[e.controlDirectiveIndex].controlDef.create(i,new Au(t,n,e))}function Ze(){tR()}function tR(){let t=ne(),n=$e(),e=mo();if(e.controlDirectiveIndex===-1)return;let i=n.data[e.controlDirectiveIndex].controlDef,r=t[e.controlDirectiveIndex];i.update(r,new Au(t,n,e))}var Au=class{lView;tView;tNode;hasPassThrough;constructor(n,e,i){this.lView=n,this.tView=e,this.tNode=i,this.hasPassThrough=!!(i.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return ln(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,e){let i=this.tView.data[this.tNode.customControlIndex];Yx(this.tNode,this.lView,i,n,_a(this.tNode,this.lView,e))}listenToCustomControlModel(n){let e=this.tNode.flags&1024?"valueChange":"checkedChange",i=this.tView.data[this.tNode.customControlIndex];Yx(this.tNode,this.lView,i,e,_a(this.tNode,this.lView,n))}setInputOnDirectives(n,e,i){let r=this.tNode.inputs?.[n],o=this.tNode.hostDirectiveInputs?.[n];if(!r&&!o)return!1;let a=!1;if(r)for(let s of r){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!i||i(Zx(l,c,n)))&&(go(c,l,n,e),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],m=this.tView.data[l];(!i||i(Zx(c,m,n)))&&(go(m,c,d,e),a=!0)}return a}setCustomControlModelInput(n){let e=this.tView.data[this.tNode.customControlIndex],i=this.tNode.flags&1024?"value":"checked";ST(this.tNode,this.tView,this.lView,e,i,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let e=this.tView.data[this.tNode.customControlIndex];return(e.signalFormsInputPresence??=this._buildCustomControlInputCache(e))[n]===!0}_buildCustomControlInputCache(n){let e={};for(let i in n.inputs)e[i]=!0;if(n.hostDirectives!==null){let i=[...n.hostDirectives];for(;i.length>0;){let r=i.shift();if(typeof r!="function"){for(let a in r.inputs)e[r.inputs[a]]=!0;let o=Kx(r.directive);o!==null&&i.push(...o);continue}for(let o of r()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];e[l]=!0}let a=Kx(o.directive);a!==null&&i.push(...a)}}}return e}};function Kx(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function Zx(t,n,e){if(!n.inputs||!Object.hasOwn(n.inputs,e))return;let[i,r]=n.inputs[e];if((r&Il.SignalBased)!==0){let a=t[i][rt];return a.value===zu?void 0:a.value}return t[i]}function nR(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++)if(t.data[r].controlDef){n.controlDirectiveIndex=r;break}if(n.controlDirectiveIndex===-1)return;let i=t.data[n.controlDirectiveIndex].controlDef;if(i.passThroughInput&&(n.inputs?.[i.passThroughInput]?.length??0)>1){n.flags|=4096;return}iR(t,n)}function iR(t,n){for(let e=n.directiveStart;e<n.directiveEnd;e++){let i=t.data[e];if(!(n.directiveToIndex&&!n.directiveToIndex.has(i.type))){if(Xx(i,"value")){n.flags|=1024,n.customControlIndex=e;return}if(Xx(i,"checked")){n.flags|=2048,n.customControlIndex=e;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let e=(i,r)=>{let o=n.hostDirectiveInputs[i],a=n.hostDirectiveOutputs[i+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let m of n.directiveToIndex.values()){if(!Array.isArray(m))continue;let[p,f,v]=m;if(l>=f&&l<=v)return n.flags|=r,n.customControlIndex=p,!0}}}return!1};if(e("value",1024)||e("checked",2048))return}}function Xx(t,n){return rR(t,n)&&oR(t,n+"Change")}function rR(t,n){return n in t.inputs}function oR(t,n){return n in t.outputs}var wg=Symbol("BINDING");var vo=new _("");function Ou(t,n,e){let i=e?t.styles:null,r=e?t.classes:null,o=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")o=s;else if(o==1)r=qd(r,s);else if(o==2){let l=s,c=n[++a];i=qd(i,l+": "+c+";")}}e?t.styles=i:t.stylesWithoutHost=i,e?t.classes=r:t.classesWithoutHost=r}function q(t,n=0){let e=ne();if(e===null)return z(t,n);let i=yt();return Iw(i,e,Nt(t),n)}function Rl(){let t="invalid";throw new Error(t)}function H0(t,n,e,i,r){let o=i===null?null:{"":-1},a=r(t,e);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}lR(t,n,e,s,o,l,c)}o!==null&&i!==null&&aR(e,i,o)}function aR(t,n,e){let i=t.localNames=[];for(let r=0;r<n.length;r+=2){let o=e[n[r+1]];if(o==null)throw new M(-301,!1);i.push(n[r],o)}}function sR(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function lR(t,n,e,i,r,o,a){let s=i.length,l=null;for(let p=0;p<s;p++){let f=i[p];l===null&&li(f)&&(l=f,sR(t,e,p)),rg(ku(e,n),t,f.type)}pR(e,t.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let f=i[p];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,m=f0(t,n,s,null);s>0&&(e.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=i[p];if(e.mergedAttrs=xa(e.mergedAttrs,f.hostAttrs),dR(t,e,n,m,f),fR(m,f,r),a!==null&&a.has(f)){let[C,E]=a.get(f);e.directiveToIndex.set(f.type,[m,C+e.directiveStart,E+e.directiveStart])}else(o===null||!o.has(f))&&e.directiveToIndex.set(f.type,m);f.contentQueries!==null&&(e.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(e.flags|=64);let v=f.type.prototype;!c&&(v.ngOnChanges||v.ngOnInit||v.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),c=!0),!d&&(v.ngOnChanges||v.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),d=!0),m++}cR(t,e,o)}function cR(t,n,e){for(let i=n.directiveStart;i<n.directiveEnd;i++){let r=t.data[i];if(e===null||!e.has(r))Qx(0,n,r,i),Qx(1,n,r,i),ew(n,i,!1);else{let o=e.get(r);Jx(0,n,o,i),Jx(1,n,o,i),ew(n,i,!0)}}}function Qx(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a;t===0?a=n.inputs??={}:a=n.outputs??={},a[o]??=[],a[o].push(i),z0(n,o)}}function Jx(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a=r[o],s;t===0?s=n.hostDirectiveInputs??={}:s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(i,o),z0(n,a)}}function z0(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function ew(t,n,e){let{attrs:i,inputs:r,hostDirectiveInputs:o}=t;if(i===null||!e&&r===null||e&&o===null||Zg(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let a=null,s=0;for(;s<i.length;){let l=i[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(r,l)){let c=r[l];for(let d of c)if(d===n){a??=[],a.push(l,i[s+1]);break}}else if(e&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===n){a??=[],a.push(c[d+1],i[s+1]);break}}s+=2}t.initialInputs??=[],t.initialInputs.push(a)}function dR(t,n,e,i,r){t.data[i]=r;let o=r.factory||(r.factory=ur(r.type,!0)),a=new ho(o,li(r),q,null);t.blueprint[i]=a,e[i]=a,uR(t,n,i,f0(t,e,r.hostVars,At),r)}function uR(t,n,e,i,r){let o=r.hostBindings;if(o){let a=t.hostBindingOpCodes;a===null&&(a=t.hostBindingOpCodes=[]);let s=~n.index;mR(a)!=s&&a.push(s),a.push(e,i,o)}}function mR(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function fR(t,n,e){if(e){if(n.exportAs)for(let i=0;i<n.exportAs.length;i++)e[n.exportAs[i]]=t;li(n)&&(e[""]=t)}}function pR(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function pb(t,n,e,i,r,o,a,s){let l=n[te],c=l.consts,d=cn(c,a),m=Ia(l,t,e,i,d);return o&&H0(l,n,m,cn(c,s),r),m.mergedAttrs=xa(m.mergedAttrs,m.attrs),m.attrs!==null&&Ou(m,m.attrs,!1),m.mergedAttrs!==null&&Ou(m,m.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,m),m}function hb(t,n){yw(t,n),vh(n)&&t.queries.elementEnd(n)}function hR(t,n,e,i,r,o){let a=n.consts,s=cn(a,r),l=Ia(n,t,e,i,s);if(l.mergedAttrs=xa(l.mergedAttrs,l.attrs),o!=null){let c=cn(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&Ou(l,l.attrs,!1),l.mergedAttrs!==null&&Ou(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}var U0=typeof ShadowRoot<"u",gR=typeof Document<"u";function bR(t){return Object.keys(t).map(n=>{let[e,i,r]=t[n],o={propName:e,templateName:n,isSignal:(i&Il.SignalBased)!==0};return r&&(o.transform=r),o})}function vR(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function yR(t,n,e){let i=n instanceof ze?n:n?.injector;return i&&t.getStandaloneInjector!==null&&(i=t.getStandaloneInjector(i)||i),i?new Tu(e,i):e}function _R(t){let n=t.get(xt,null);if(n===null)throw new M(407,!1);let e=t.get(O0,null),i=t.get(oi,null),r=t.get($n,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:i,ngReflect:!1,tracingService:r}}function xR(t,n,e){let i=$0(t);return Zw(n,i,i==="svg"?to:i==="math"?nu:e)}function wR(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new M(905,!1)}function $0(t){return(t.selectors[0][0]||"div").toLowerCase()}var Sa=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=bR(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=vR(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=zN(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,i,r,o,a,s,l){je(Me.DynamicComponentStart);let c=X(null);try{let d=this.componentDef,m=yR(d,r||this.ngModule,n),p=_R(m),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(P0(d),()=>this.createComponentRef(p,m,e,i,o,a,s,l)):this.createComponentRef(p,m,e,i,o,a,s,l)}finally{X(c)}}createComponentRef(n,e,i,r,o,a,s,l){let c=this.componentDef,d=CR(r,c,a,o,l),m=n.rendererFactory.createRenderer(null,c),p=r?mT(m,r,c.encapsulation,e):xR(c,m,s??null);wR(p);let f=e.get(vo,null),v=SR(p,()=>e.get($,null)??Lw());f&&f.addHost(v);let C=a?.some(tw)||o?.some(Z=>typeof Z!="function"&&Z.bindings.some(tw)),E=ob(null,d,null,512|m0(c),null,null,n,m,e,null,zw(p,e,!0));f&&U0&&v instanceof ShadowRoot&&au(E,()=>{f.removeHost(v)}),E[tt]=p,du(E);let T=null;try{let Z=pb(tt,E,2,"#host",()=>d.directiveRegistry,!0,0);Jw(m,p,Z),wa(p,E),Ku(d,E,Z),zg(d,Z,E),hb(d,Z),i!==void 0&&ER(Z,this.ngContentSelectors,i),T=xn(Z.index,E),E[ot]=T[ot],ub(d,E,null)}catch(Z){throw T!==null&&ag(T),ag(E),Z}finally{je(Me.DynamicComponentEnd),uu()}return new Pu(this.componentType,E,!!C)}};function CR(t,n,e,i,r){let o=t?["ng-version","22.2.3"]:UN(n.selectors[0]),a=null,s=null,l=0;if(e)for(let m of e)l+=m[wg].requiredVars,m.create&&(m.targetIdx=0,(a??=[]).push(m)),m.update&&(m.targetIdx=0,(s??=[]).push(m));if(i)for(let m=0;m<i.length;m++){let p=i[m];if(typeof p!="function")for(let f of p.bindings){l+=f[wg].requiredVars;let v=m+1;f.create&&(f.targetIdx=v,(a??=[]).push(f)),f.update&&(f.targetIdx=v,(s??=[]).push(f))}}let c=[n];if(i)for(let m of i){let p=typeof m=="function"?m:m.type,f=Kd(p);c.push(f)}return rb(0,null,DR(a,s),1,l,c,null,null,null,[o],null)}function SR(t,n){let e=t.getRootNode?.();return gR&&e instanceof Document?e.head:e&&U0&&e instanceof ShadowRoot?e:n().head}function DR(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let i of t)i.create();if(e&2&&n)for(let i of n)i.update()}}function tw(t){let n=t[wg].kind;return n==="input"||n==="twoWay"}var Pu=class extends A0{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=iu(e[te],tt),this.location=Ma(this._tNode,e),this.instance=xn(this._tNode.index,e)[ot],this.hostView=this.changeDetectorRef=new yr(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let r=this._rootLView,o=db(i,r[te],r,n,e);this.previousInputValues.set(n,e);let a=xn(i.index,r);mb(a,1)}get injector(){return new Oi(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function ER(t,n,e){let i=t.projection=[];for(let r=0;r<n.length;r++){let o=e[r];i.push(o!=null&&o.length?Array.from(o):null)}}var Xe=(()=>{class t{static __NG_ELEMENT_ID__=MR}return t})();function MR(){let t=yt();return W0(t,ne())}var Cg=class t extends Xe{_lContainer;_hostTNode;_hostLView;constructor(n,e,i){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=i}get element(){return Ma(this._hostTNode,this._hostLView)}get injector(){return new Oi(this._hostTNode,this._hostLView)}get parentInjector(){let n=jg(this._hostTNode,this._hostLView);if(ww(n)){let e=Mu(n,this._hostLView),i=Eu(n),r=e[te].data[i+8];return new Oi(r,e)}else return new Oi(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=nw(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-at}createEmbeddedView(n,e,i){let r,o,a;typeof i=="number"?r=i:i!=null&&(r=i.index,o=i.injector,a=i.onError);let s=Nu(this._lContainer,n.ssrId),l=n.createEmbeddedViewImpl(e||{},o,s);return a&&(l._lView[ma]=a),this.insertImpl(l,r,Ca(this._hostTNode,s)),l}createComponent(n,e,i,r,o,a,s){let l,c,d=e||{};l=d.index,i=d.injector,r=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let m=new Sa(mr(n)),p=i||this.parentInjector;if(!o&&m.ngModule==null){let Z=this.parentInjector.get(ze,null);Z&&(o=Z)}let f=mr(m.componentType??{}),v=Nu(this._lContainer,f?.id??null),C=v?.firstChild??null,E=m.create(p,r,C,o,a,s,this._getHostElementNamespace());return c&&(E.hostView._lView[ma]=c),this.insertImpl(E.hostView,l,Ca(this._hostTNode,v)),E}_getHostElementNamespace(){if(this._hostTNode.type&2){let n=this._hostTNode.parent??this._hostLView[Tt];return n!==null&&n.type&2&&typeof n.value=="string"&&n.value.toLowerCase()==="foreignobject"?null:n?.namespace??null}return this._hostTNode.namespace}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,i){let r=n._lView;if(ex(r)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let l=r[ft],c=new t(l,l[Tt],l[ft]);c.detach(c.indexOf(n))}}let o=this._adjustIndex(e),a=this._lContainer;return Tl(a,r,o,i),n.attachToViewContainerRef(),ch(Yh(a),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=nw(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),i=xl(this._lContainer,e);i&&(rl(Yh(this._lContainer),e),qu(i[te],i))}detach(n){let e=this._adjustIndex(n,-1),i=xl(this._lContainer,e);return i&&rl(Yh(this._lContainer),e)!=null?new yr(i):null}_adjustIndex(n,e=0){return n??this.length+e}};function nw(t){return t[sl]}function Yh(t){return t[sl]||(t[sl]=[])}function W0(t,n){let e,i=n[t.index];return _n(i)?e=i:(e=I0(i,n,null,t),n[t.index]=e,ab(n,e)),kR(e,n,t,i),new Cg(e,t,n)}function IR(t,n){let e=t[Ue],i=e.createComment(""),r=ln(n,t),o=e.parentNode(r);return po(e,o,i,e.nextSibling(r),!1),i}var kR=RR,NR=()=>!1;function TR(t,n,e){return NR(t,n,e)}function RR(t,n,e,i){if(t[so])return;let r;e.type&8?r=Rt(i):r=IR(n,e),t[so]=r}var Sg=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},Dg=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let i=n.contentQueries!==null?n.contentQueries[0]:e.length,r=[];for(let o=0;o<i;o++){let a=e.getByIndex(o),s=this.queries[a.indexInDeclarationView];r.push(s.clone())}return new t(r)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)bb(n,e).matches!==null&&this.queries[e].setDirty()}},Fu=class{flags;read;predicate;constructor(n,e,i=null){this.flags=e,this.read=i,typeof n=="string"?this.predicate=LR(n):this.predicate=n}},Eg=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,o=this.getByIndex(i).embeddedTView(n,r);o&&(o.indexInDeclarationView=i,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},Mg=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=n.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];this.matchTNodeWithReadOption(n,e,AR(e,o)),this.matchTNodeWithReadOption(n,e,Cu(e,n,o,!1,!1))}else i===_t?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,Cu(e,n,i,!1,!1))}matchTNodeWithReadOption(n,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===A||r===Xe||r===se||r===_t&&e.type&4)this.addMatch(e.index,-2);else{let o=Cu(e,n,r,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,i)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function AR(t,n){let e=t.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===n)return e[i+1]}return null}function OR(t,n){return t.type&11?Ma(t,n):t.type&4?Zu(t,n):null}function PR(t,n,e,i){return e===-1?OR(n,t):e===-2?FR(t,n,i):vl(t,t[te],e,n)}function FR(t,n,e){if(e===A)return Ma(n,t);if(e===_t)return Zu(n,t);if(e===Xe)return W0(n,t);if(e===se)return new Oi(n,t)}function G0(t,n,e,i){let r=n[si].queries[i];if(r.matches===null){let o=t.data,a=e.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(PR(n,d,a[l+1],e.metadata.read))}}r.matches=s}return r.matches}function Ig(t,n,e,i){let r=t.queries.getByIndex(e),o=r.matches;if(o!==null){let a=G0(t,n,r,e);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)i.push(a[s/2]);else{let c=o[s+1],d=n[-l];for(let m=at;m<d.length;m++){let p=d[m];p[hr]===p[ft]&&Ig(p[te],p,c,i)}if(d[lo]!==null){let m=d[lo];for(let p=0;p<m.length;p++){let f=m[p];Ig(f[te],f,c,i)}}}}}return i}function gb(t,n){return t[si].queries[n].queryList}function q0(t,n,e){let i=new zn((e&4)===4);return ix(t,n,i,i.destroy),(n[si]??=new Dg).queries.push(new Sg(i))-1}function Y0(t,n,e){let i=$e();return i.firstCreatePass&&(Z0(i,new Fu(t,n,e),-1),(n&2)===2&&(i.staticViewQueries=!0)),q0(i,ne(),n)}function K0(t,n,e,i){let r=$e();if(r.firstCreatePass){let o=yt();Z0(r,new Fu(n,e,i),o.index),VR(r,t),(e&2)===2&&(r.staticContentQueries=!0)}return q0(r,ne(),e)}function LR(t){return t.split(",").map(n=>n.trim())}function Z0(t,n,e){t.queries===null&&(t.queries=new Eg),t.queries.track(new Mg(n,e))}function VR(t,n){let e=t.contentQueries||(t.contentQueries=[]),i=e.length?e[e.length-1]:-1;n!==i&&e.push(t.queries.length-1,n)}function bb(t,n){return t.queries.getByIndex(n)}function X0(t,n){let e=t[te],i=bb(e,n);return i.crossesNgTemplate?Ig(e,t,n,[]):G0(e,t,i,n)}function Q0(t,n,e){let i,r=Ls(()=>{i._dirtyCounter();let o=jR(i,t);if(n&&o===void 0)throw new M(-951,!1);return o});return i=r[rt],i._dirtyCounter=R(0),i._flatValue=void 0,r}function vb(t){return Q0(!0,!1,t)}function yb(t){return Q0(!0,!0,t)}function J0(t,n){let e=t[rt];e._lView=ne(),e._queryIndex=n,e._queryList=gb(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1))}function jR(t,n){let e=t._lView,i=t._queryIndex;if(e===void 0||i===void 0||e[ce]&4)return n?void 0:Ft;let r=gb(e,i),o=X0(e,i);return r.reset(o,Tw),n?r.first:r._changesDetected||t._flatValue===void 0?t._flatValue=r.toArray():t._flatValue}function ji(t){return!!t&&typeof t.then=="function"}function _b(t){return!!t&&typeof t.subscribe=="function"}var ui=class{},Xu=class{};var Lu=class extends ui{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(n,e,i,r=!0){super(),this.ngModuleType=n,this._parent=e;let o=P_(n);this._bootstrapComponents=TN(o.bootstrap),this._r3Injector=jh(n,e,[{provide:ui,useValue:this},...i],el(n),new Set(["environment"])),r&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(n){this.destroyCbs.push(n)}},Vu=class extends Xu{moduleType;constructor(n){super(),this.moduleType=n}create(n){return new Lu(this.moduleType,n,[])}};var wl=class extends ui{injector;instance=null;constructor(n){super();let e=new eo([...n.providers,{provide:ui,useValue:this}],n.parent||ca(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function Al(t,n,e=null){return new wl({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var BR=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=mh(!1,e.type),r=i.length>0?Al([i],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=de({token:t,providedIn:"environment",factory:()=>new t(z(ze))})}return t})();function N(t){return Sl(()=>{let n=eC(t),e=re(x({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Bg.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?r=>r.get(BR).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,signals:t.signals??!1,data:t.data||{},encapsulation:t.encapsulation||Un.Emulated,styles:t.styles||Ft,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&Vi("NgStandalone"),tC(e);let i=t.dependencies;return e.directiveDefs=iw(i,HR),e.pipeDefs=iw(i,F_),e.id=$R(e),e})}function HR(t){return mr(t)||Kd(t)}function H(t){return Sl(()=>({type:t.type,bootstrap:t.bootstrap||Ft,declarations:t.declarations||Ft,imports:t.imports||Ft,exports:t.exports||Ft,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function zR(t,n){if(t==null)return fr;let e={};for(let i in t)if(Object.hasOwn(t,i)){let r=t[i],o,a,s,l;Array.isArray(r)?(s=r[0],o=r[1],a=r[2]??o,l=r[3]||null):(o=r,a=r,s=Il.None,l=null),e[o]=[i,s,l],n[o]=a}return e}function UR(t){if(t==null)return fr;let n={};for(let e in t)Object.hasOwn(t,e)&&(n[t[e]]=e);return n}function w(t){return Sl(()=>{let n=eC(t);return tC(n),n})}function xb(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function eC(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||fr,exportAs:t.exportAs||null,standalone:t.standalone??!0,signals:t.signals===!0,selectors:t.selectors||Ft,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:zR(t.inputs,n),outputs:UR(t.outputs),debugInfo:null}}function tC(t){t.features?.forEach(n=>n(t))}function iw(t,n){return t?()=>{let e=typeof t=="function"?t():t,i=[];for(let r of e){let o=n(r);o!==null&&i.push(o)}return i}:null}function $R(t){let n=0,e=typeof t.consts=="function"?"":t.consts,i=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.signals,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of i.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var nC=new _("");var wb=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i});appInits=u(nC,{optional:!0})??[];injector=u(se);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){let o=Ct(this.injector,r);if(ji(o))e.push(o);else if(_b(o)){let a=new Promise((s,l)=>{o.subscribe({complete:s,error:l})});e.push(a)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(e).then(()=>{i()}).catch(r=>{this.reject(r)}),e.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Qu(t){return n=>{n.controlDef={create:(e,i)=>{e?.\u0275ngControlCreate(i)},update:(e,i)=>{e?.\u0275ngControlUpdate?.(i)},passThroughInput:t}}}function WR(t){return Object.getPrototypeOf(t.prototype).constructor}function ie(t){let n=WR(t.type),e=!0,i=[t];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let r,o=Object.hasOwn(n,nl)?n[nl]:void 0,a=Object.hasOwn(n,il)?n[il]:void 0;if(li(t))r=o??a;else{if(o)throw new M(903,!1);r=a}if(r){if(e){i.push(r);let l=t;l.inputs=Kh(t.inputs),l.declaredInputs=Kh(t.declaredInputs),l.outputs=Kh(t.outputs);let c=r.hostBindings;c&&ZR(t,c);let d=r.viewQuery,m=r.contentQueries;if(d&&YR(t,d),m&&KR(t,m),GR(t,r),O_(t.outputs,r.outputs),li(r)&&r.data.animation){let p=t.data;p.animation=(p.animation||[]).concat(r.data.animation)}}let s=r.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(t),c===ie&&(e=!1)}}n=Object.getPrototypeOf(n)}qR(i)}function GR(t,n){for(let e in n.inputs){if(!Object.hasOwn(n.inputs,e)||Object.hasOwn(t.inputs,e))continue;let i=n.inputs[e];i!==void 0&&(t.inputs[e]=i,t.declaredInputs[e]=n.declaredInputs[e])}}function qR(t){let n=0,e=null;for(let i=t.length-1;i>=0;i--){let r=t[i];r.hostVars=n+=r.hostVars,r.hostAttrs=xa(r.hostAttrs,e=xa(e,r.hostAttrs))}}function Kh(t){return t===fr?{}:t===Ft?[]:t}function YR(t,n){let e=t.viewQuery;e?t.viewQuery=(i,r)=>{n(i,r),e(i,r)}:t.viewQuery=n}function KR(t,n){let e=t.contentQueries;e?t.contentQueries=(i,r,o)=>{n(i,r,o),e(i,r,o)}:t.contentQueries=n}function ZR(t,n){let e=t.hostBindings;e?t.hostBindings=(i,r)=>{n(i,r),e(i,r)}:t.hostBindings=n}function iC(t,n,e,i,r,o,a,s){if(e.firstCreatePass){t.mergedAttrs=xa(t.mergedAttrs,t.attrs);let d=t.tView=rb(2,t,r,o,a,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),d.queries=e.queries.embeddedTView(t))}s&&(t.flags|=s),ha(t,!1);let l=QR(e,n,t,i);mu()&&nb(e,n,l,t),wa(l,n);let c=I0(l,n,l,t);n[i+tt]=c,ab(n,c),TR(c,t,n)}function XR(t,n,e,i,r,o,a,s,l,c,d){let m=e+tt,p;return n.firstCreatePass?(p=Ia(n,m,4,a||null,s||null),su()&&H0(n,t,p,cn(n.consts,c),sb),yw(n,p)):p=n.data[m],iC(p,t,n,e,i,r,o,l),fa(p)&&Ku(n,t,p),c!=null&&kl(t,p,d),p}function Da(t,n,e,i,r,o,a,s,l,c,d){let m=e+tt,p;if(n.firstCreatePass){if(p=Ia(n,m,4,a||null,s||null),c!=null){let f=cn(n.consts,c);p.localNames=[];for(let v=0;v<f.length;v+=2)p.localNames.push(f[v],-1)}}else p=n.data[m];return iC(p,t,n,e,i,r,o,l),c!=null&&kl(t,p,d),p}function ke(t,n,e,i,r,o,a,s){let l=ne(),c=$e(),d=cn(c.consts,o);return XR(l,c,t,n,e,i,r,d,void 0,a,s),ke}function Ju(t,n,e,i,r,o,a,s){let l=ne(),c=$e(),d=cn(c.consts,o);return Da(l,c,t,n,e,i,r,d,void 0,a,s),Ju}var QR=JR;function JR(t,n,e,i){return ul(!0),n[Ue].createComment("")}var em=(()=>{class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var Cb=new _("");var Ol=new _("");function rC(){_p(t=>{let n="";throw new M(-600,n)})}var eA=10;var Jt=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=u(dn);afterRenderManager=u(Gu);zonelessEnabled=u(fl);rootEffectScheduler=u(hu);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new D;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=u(Ri);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(ae(e=>!e))}constructor(){u($n,{optional:!0})}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{e.unsubscribe()})}_injector=u(ze);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=se.NULL){return this._injector.get(B).run(()=>{if(je(Me.BootstrapComponentStart),!this._injector.get(wb).done){let T="";throw new M(405,T)}let s=mr(e),l=this._injector.get(ui),c=new Sa(s,l);this.componentTypes.push(e);let{hostElement:d,directives:m,bindings:p}=tA(i),f=d||c.selector,v=c.create(r,[],f,l.injector,m,p),C=v.location.nativeElement,E=v.injector.get(Cb,null);return E?.registerApplication(C),v.onDestroy(()=>{this.detachView(v.hostView),bl(this.components,v),E?.unregisterApplication(C)}),this._loadComponent(v),je(Me.BootstrapComponentEnd,v),v})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){je(Me.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Wu.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw je(Me.ChangeDetectionEnd),new M(101,!1);let e=X(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,X(e),this.afterTick.next(),je(Me.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(xt,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<eA;){je(Me.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{je(Me.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!ll(r))continue;let o=i&&!this.zonelessEnabled?0:1;S0(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>ll(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this)}detachView(e){let i=e;bl(this._views,i),i.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(Ol,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>bl(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new M(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function tA(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function bl(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function _e(t,n,e,i){let r=ne(),o=gr();if(Cn(r,o,n)){let a=$e(),s=mo();_T(s,r,t,n,e,i)}return _e}var kg=class{destroy(n){}updateValue(n,e){}swap(n,e){let i=Math.min(n,e),r=Math.max(n,e),o=this.detach(r);if(r-i>1){let a=this.detach(i);this.attach(i,o),this.attach(r,a)}else this.attach(i,o)}move(n,e){this.attach(e,this.detach(n))}};function Zh(t,n,e,i,r){return t===e&&Object.is(n,i)?1:Object.is(r(t,n),r(e,i))?-1:0}function nA(t,n,e,i){let r,o,a=0,s=t.length-1,l=void 0;if(Array.isArray(n)){X(i);let c=n.length-1;for(X(null);a<=s&&a<=c;){let d=t.at(a),m=n[a],p=Zh(a,d,a,m,e);if(p!==0){p<0&&t.updateValue(a,m),a++;continue}let f=t.at(s),v=n[c],C=Zh(s,f,c,v,e);if(C!==0){C<0&&t.updateValue(s,v),s--,c--;continue}let E=e(a,d),T=e(s,f),Z=e(a,m);if(Object.is(Z,T)){let Je=e(c,v);Object.is(Je,E)?(t.swap(a,s),t.updateValue(s,v),c--,s--):t.move(s,a),t.updateValue(a,m),a++;continue}if(r??=new ju,o??=ow(t,a,s,e),Ng(t,r,a,Z))t.updateValue(a,m),a++,s++;else if(o.has(Z))r.set(E,t.detach(a)),s--;else{let Je=t.create(a,n[a]);t.attach(a,Je),a++,s++}}for(;a<=c;)rw(t,r,e,a,n[a]),a++}else if(n!=null){X(i);let c=n[Symbol.iterator]();X(null);let d=c.next();for(;!d.done&&a<=s;){let m=t.at(a),p=d.value,f=Zh(a,m,a,p,e);if(f!==0)f<0&&t.updateValue(a,p),a++,d=c.next();else{r??=new ju,o??=ow(t,a,s,e);let v=e(a,p);if(Ng(t,r,a,v))t.updateValue(a,p),a++,s++,d=c.next();else if(!o.has(v))t.attach(a,t.create(a,p)),a++,s++,d=c.next();else{let C=e(a,m);r.set(C,t.detach(a)),s--}}}for(;!d.done;)rw(t,r,e,t.length,d.value),d=c.next()}for(;a<=s;)t.destroy(t.detach(s--));r?.forEach(c=>{t.destroy(c)})}function Ng(t,n,e,i){return n!==void 0&&n.has(i)?(t.attach(e,n.get(i)),n.delete(i),!0):!1}function rw(t,n,e,i,r){if(Ng(t,n,i,e(i,r)))t.updateValue(i,r);else{let o=t.create(i,r);t.attach(i,o)}}function ow(t,n,e,i){let r=new Set;for(let o=n;o<=e;o++)r.add(i(o,t.at(o)));return r}var ju=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let i=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,i]of this.kvMap)if(n(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),n(i,e)}}};function I(t,n,e,i,r,o,a,s){Vi("NgControlFlow");let l=ne(),c=$e(),d=cn(c.consts,o);return Da(l,c,t,n,e,i,r,d,256,a,s),Sb}function Sb(t,n,e,i,r,o,a,s){return Vi("NgControlFlow"),iA(t,n,e,i,r,o,a,s),Sb}function iA(t,n,e,i,r,o,a,s){let l=ne(),c=$e(),d=cn(c.consts,o);Da(l,c,t,n,e,i,r,d,512,a,s)}function k(t,n){Vi("NgControlFlow");let e=ne(),i=gr(),r=e[i]!==At?e[i]:-1,o=r!==-1?Bu(e,tt+r):void 0,a=0;if(Cn(e,i,t)){let s=X(null);try{if(o!==void 0&&N0(o,a),t!==-1){let l=tt+t,c=Bu(e,l),d=Og(e[te],l),m=R0(c,d,e),p=Nl(e,d,n,{dehydratedView:m});Tl(c,p,a,Ca(d,m))}}finally{X(s)}}else if(o!==void 0){let s=k0(o,a);s!==void 0&&(s[ot]=n)}}var Tg=class{lContainer;$implicit;$index;constructor(n,e,i){this.lContainer=n,this.$implicit=e,this.$index=i}get $count(){return this.lContainer.length-at}};var Rg=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,i){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=i}};function Wn(t,n,e,i,r,o,a,s,l,c,d,m,p){Vi("NgControlFlow");let f=ne(),v=$e(),C=l!==void 0,E=ne(),T=s?a.bind(E[jt][ot]):a,Z=new Rg(C,T);E[tt+t]=Z,Da(f,v,t+1,n,e,i,r,cn(v.consts,o),256),C&&Da(f,v,t+2,l,c,d,m,cn(v.consts,p),512)}var Ag=class extends kg{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,i){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=i}get length(){return this.lContainer.length-at}at(n){return this.getLView(n)[ot].$implicit}attach(n,e){let i=e[ro];this.needsIndexUpdate||=n!==this.length,Tl(this.lContainer,e,n,Ca(this.templateTNode,i)),rA(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,oA(this.lContainer,n),aA(this.lContainer,n)}create(n,e){let i=Nu(this.lContainer,this.templateTNode.tView.ssrId);return Nl(this.hostLView,this.templateTNode,new Tg(this.lContainer,e,n),{dehydratedView:i})}destroy(n){qu(n[te],n)}updateValue(n,e){this.getLView(n)[ot].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[ot].$index=n}getLView(n){return sA(this.lContainer,n)}};function Gn(t){let n=X(null),e=wn();try{let i=ne(),r=i[te],o=i[e],a=e+1,s=Bu(i,a);if(o.liveCollection===void 0){let c=Og(r,a);o.liveCollection=new Ag(s,i,c)}else o.liveCollection.reset();let l=o.liveCollection;if(nA(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let c=gr(),d=l.length===0;if(Cn(i,c,d)){let m=e+2,p=Bu(i,m);if(d){let f=Og(r,m),v=R0(p,f,i),C=Nl(i,f,void 0,{dehydratedView:v});Tl(p,C,0,Ca(f,v))}else r.firstUpdatePass&&WT(p),N0(p,0)}}}finally{X(n)}}function Bu(t,n){return t[n]}function rA(t,n){if(t.length<=at)return;let e=at+n,i=t[e];i&&ZN(i)}function oA(t,n){if(t.length<=at)return;let e=at+n,i=t[e];i&&KN(i)}function aA(t,n){return xl(t,n)}function sA(t,n){return k0(t,n)}function Og(t,n){return iu(t,n)}function K(t,n,e){let i=ne(),r=gr();if(Cn(i,r,n)){let o=$e(),a=mo();g0(a,i,t,n,i[Ue],e)}return K}function Pg(t,n,e,i,r){db(n,t,e,r?"class":"style",i)}function g(t,n,e,i){let r=ne(),o=r[te],a=t+tt,s=o.firstCreatePass?pb(a,r,2,n,sb,su(),e,i):o.data[a];if(Ti(s)){let l=r[Vn].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(P0(c),()=>(aw(t,n,r,s,i),g))}}return aw(t,n,r,s,i),g}function aw(t,n,e,i,r){if(lb(i,e,t,n,oC),fa(i)){let o=e[te];Ku(o,e,i),zg(o,i,e)}r!=null&&kl(e,i)}function h(){let t=$e(),n=yt(),e=cb(n);return t.firstCreatePass&&hb(t,e),Ih(e)&&kh(),Eh(),e.classesWithoutHost!=null&&Tk(e)&&Pg(t,e,ne(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&Rk(e)&&Pg(t,e,ne(),e.stylesWithoutHost,!1),h}function ue(t,n,e,i){return g(t,n,e,i),h(),ue}function We(t,n,e,i){let r=ne(),o=r[te],a=t+tt,s=o.firstCreatePass?hR(a,o,2,n,e,i):o.data[a];return lb(s,r,t,n,oC),i!=null&&kl(r,s),We}function qe(){let t=yt(),n=cb(t);return Ih(n)&&kh(),Eh(),qe}function Ht(t,n,e,i){return We(t,n,e,i),qe(),Ht}var oC=(t,n,e,i,r)=>(ul(!0),Zw(n[Ue],i,Vh()));function st(t,n,e){let i=ne(),r=i[te],o=t+tt,a=r.firstCreatePass?pb(o,i,8,"ng-container",sb,su(),n,e):r.data[o];if(lb(a,i,t,"ng-container",lA),fa(a)){let s=i[te];Ku(s,i,a),zg(s,a,i)}return e!=null&&kl(i,a),st}function lt(){let t=$e(),n=yt(),e=cb(n);return t.firstCreatePass&&hb(t,e),lt}function It(t,n,e){return st(t,n,e),lt(),It}var lA=(t,n,e,i,r)=>(ul(!0),SN(n[Ue],""));function ct(){return ne()}function qn(t,n,e){let i=ne(),r=gr();if(Cn(i,r,n)){let o=$e(),a=mo();b0(a,i,t,n,i[Ue],e)}return qn}var hl=void 0;function cA(t){let n=Math.floor(Math.abs(t)),e=t.toString().replace(/^[^.]*\.?/,"").length;return n===1&&e===0?1:5}var dA=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],hl,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],hl,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",hl,hl,hl],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",cA],Xh=Object.create(null);function Pl(t){let n=uA(t),e=sw(n);if(e)return e;let i=n.split("-")[0];if(e=sw(i),e)return e;if(i==="en")return dA;throw new M(701,!1)}function sw(t){if(!(t in Xh)){let n=vn.ng&&vn.ng.common&&vn.ng.common.locales&&vn.ng.common.locales[t];return n!==void 0&&(Xh[t]=n),n}return Xh[t]}var yo={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function uA(t){return t.toLowerCase().replace(/_/g,"-")}var Fl="en-US",mA="USD";var fA=Fl;function aC(t){typeof t=="string"&&(fA=t.toLowerCase().replace(/_/g,"-"))}function J(t,n,e){let i=ne(),r=$e(),o=yt();return sC(r,i,i[Ue],o,t,n,e),J}function ka(t,n,e){let i=ne(),r=$e(),o=yt();return(o.type&3||e)&&j0(o,r,i,e,i[Ue],t,n,_a(o,i,n)),ka}function sC(t,n,e,i,r,o,a){let s=!0,l=null;if((i.type&3||a)&&(l??=_a(i,n,o),j0(i,t,n,a,e,r,o,l)&&(s=!1)),s){let c=i.outputs?.[r],d=i.hostDirectiveOutputs?.[r];if(d&&d.length)for(let m=0;m<d.length;m+=2){let p=d[m],f=d[m+1];l??=_a(i,n,o),Ru(i,n,p,f,r,l)}if(c&&c.length)for(let m of c)l??=_a(i,n,o),Ru(i,n,m,r,r,l)}}function F(t=1){return gx(t)}function pA(t,n){let e=null,i=LN(t);for(let r=0;r<n.length;r++){let o=n[r];if(o==="*"){e=r;continue}if(i===null?r0(t,o,!0):BN(i,o))return r}return e}function Ee(t){let n=ne()[jt][Tt];if(!n.projection){let e=t?t.length:1,i=n.projection=z_(e,null),r=i.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let a=t?pA(o,t):0;a!==null&&(r[a]?r[a].projectionNext=o:i[a]=o,r[a]=o)}o=o.next}}}function V(t,n=0,e,i,r,o){let a=ne(),s=$e(),l=i?t+1:null;l!==null&&Da(a,s,l,i,r,o,null,e);let c=Ia(s,tt+t,16,null,e||null);c.projection===null&&(c.projection=n),Rh();let m=!a[ro]||Mh();a[jt][Tt].projection[c.projection]===null&&l!==null?hA(a,s,l):m&&!Uu(c)&&aT(s,a,c)}function hA(t,n,e){let i=tt+e,r=n.data[i],o=t[i],a=Nu(o,r.tView.ssrId),s=Nl(t,r,void 0,{dehydratedView:a});Tl(o,s,0,Ca(r,a))}function wt(t,n,e,i){return K0(t,n,e,i),wt}function ht(t,n,e){return Y0(t,n,e),ht}function W(t){let n=ne(),e=$e(),i=cu();dl(i+1);let r=bb(e,i);if(t.dirty&&J_(n)===((r.metadata.flags&2)===2)){if(r.matches===null)t.reset([]);else{let o=X0(n,i);t.reset(o,Tw),t.notifyOnChanges()}return!0}return!1}function G(){return gb(ne(),cu())}function tm(t,n,e,i,r){return J0(n,K0(t,e,i,r)),tm}function nm(t,n,e,i){return J0(t,Y0(n,e,i)),nm}function im(t=1){dl(cu()+t)}function Bi(t){let n=sx();return _h(n,tt+t)}function _u(t,n){return t<<17|n<<2}function bo(t){return t>>17&32767}function gA(t){return(t&2)==2}function bA(t,n){return t&131071|n<<17}function Fg(t){return t|2}function Ea(t){return(t&131068)>>2}function Qh(t,n){return t&-131069|n<<2}function vA(t){return(t&1)===1}function Lg(t){return t|1}function yA(t,n,e,i,r,o){let a=o?n.classBindings:n.styleBindings,s=bo(a),l=Ea(a);t[i]=e;let c=!1,d;if(Array.isArray(e)){let m=e;d=m[1],(d===null||la(m,d)>0)&&(c=!0)}else d=e;if(r)if(l!==0){let p=bo(t[s+1]);t[i+1]=_u(p,s),p!==0&&(t[p+1]=Qh(t[p+1],i)),t[s+1]=bA(t[s+1],i)}else t[i+1]=_u(s,0),s!==0&&(t[s+1]=Qh(t[s+1],i)),s=i;else t[i+1]=_u(l,0),s===0?s=i:t[l+1]=Qh(t[l+1],i),l=i;c&&(t[i+1]=Fg(t[i+1])),lw(t,d,i,!0),lw(t,d,i,!1),_A(n,d,t,i,o),a=_u(s,l),o?n.classBindings=a:n.styleBindings=a}function _A(t,n,e,i,r){let o=r?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&la(o,n)>=0&&(e[i+1]=Lg(e[i+1]))}function lw(t,n,e,i){let r=t[e+1],o=n===null,a=i?bo(r):Ea(r),s=!1;for(;a!==0&&(s===!1||o);){let l=t[a],c=t[a+1];xA(l,n)&&(s=!0,t[a+1]=i?Lg(c):Fg(c)),a=i?bo(c):Ea(c)}s&&(t[e+1]=i?Fg(r):Lg(r))}function xA(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?la(t,n)>=0:!1}var Hn={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function wA(t){return t.substring(Hn.key,Hn.keyEnd)}function CA(t){return SA(t),lC(t,cC(t,0,Hn.textEnd))}function lC(t,n){let e=Hn.textEnd;return e===n?-1:(n=Hn.keyEnd=DA(t,Hn.key=n,e),cC(t,n,e))}function SA(t){Hn.key=0,Hn.keyEnd=0,Hn.value=0,Hn.valueEnd=0,Hn.textEnd=t.length}function cC(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function DA(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function _o(t,n,e){return dC(t,n,e,!1),_o}function Y(t,n){return dC(t,n,null,!0),Y}function fn(t){MA(AA,EA,t,!0)}function EA(t,n){for(let e=CA(n);e>=0;e=lC(n,e))Jd(t,wA(n),!0)}function dC(t,n,e,i){let r=ne(),o=$e(),a=cl(2);if(o.firstUpdatePass&&mC(o,t,a,i),n!==At&&Cn(r,a,n)){let s=o.data[wn()];fC(o,s,r,r[Ue],t,r[a+1]=PA(n,e),i,a)}}function MA(t,n,e,i){let r=$e(),o=cl(2);r.firstUpdatePass&&mC(r,null,o,i);let a=ne();if(e!==At&&Cn(a,o,e)){let s=r.data[wn()];if(pC(s,i)&&!uC(r,o)){let l=i?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=qd(l,e||"")),Pg(r,s,a,e,i)}else OA(r,s,a,a[Ue],a[o+1],a[o+1]=RA(t,n,e),i,o)}}function uC(t,n){return n>=t.expandoStartIndex}function mC(t,n,e,i){let r=t.data;if(r[e+1]===null){let o=r[wn()],a=uC(t,e);pC(o,i)&&n===null&&!a&&(n=!1),n=IA(r,o,n,i),yA(r,o,n,e,a,i)}}function IA(t,n,e,i){let r=mx(t),o=i?n.residualClasses:n.residualStyles;if(r===null)(i?n.classBindings:n.styleBindings)===0&&(e=Jh(null,t,n,e,i),e=Cl(e,n.attrs,i),o=null);else{let a=n.directiveStylingLast;if(a===-1||t[a]!==r)if(e=Jh(r,t,n,e,i),o===null){let l=kA(t,n,i);l!==void 0&&Array.isArray(l)&&(l=Jh(null,t,n,l[1],i),l=Cl(l,n.attrs,i),NA(t,n,i,l))}else o=TA(t,n,i)}return o!==void 0&&(i?n.residualClasses=o:n.residualStyles=o),e}function kA(t,n,e){let i=e?n.classBindings:n.styleBindings;if(Ea(i)!==0)return t[bo(i)]}function NA(t,n,e,i){let r=e?n.classBindings:n.styleBindings;t[bo(r)]=i}function TA(t,n,e){let i,r=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<r;o++){let a=t[o].hostAttrs;i=Cl(i,a,e)}return Cl(i,n.attrs,e)}function Jh(t,n,e,i,r){let o=null,a=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<a&&(o=n[s],i=Cl(i,o.hostAttrs,r),o!==t);)s++;return t!==null&&(e.directiveStylingLast=s),i}function Cl(t,n,e){let i=e?1:2,r=-1;if(n!==null)for(let o=0;o<n.length;o++){let a=n[o];typeof a=="number"?r=a:r===i&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Jd(t,a,e?!0:n[++o]))}return t===void 0?null:t}function RA(t,n,e){if(e==null||e==="")return Ft;let i=[],r=mn(e);if(Array.isArray(r))for(let o=0;o<r.length;o++)t(i,r[o],!0);else if(r instanceof Set)for(let o of r)t(i,o,!0);else if(typeof r=="object")for(let o in r)Object.hasOwn(r,o)&&t(i,o,r[o]);else typeof r=="string"&&n(i,r);return i}function AA(t,n,e){let i=String(n);i!==""&&!i.includes(" ")&&Jd(t,i,e)}function OA(t,n,e,i,r,o,a,s){r===At&&(r=Ft);let l=0,c=0,d=0<r.length?r[0]:null,m=0<o.length?o[0]:null;for(;d!==null||m!==null;){let p=l<r.length?r[l+1]:void 0,f=c<o.length?o[c+1]:void 0,v=null,C;d===m?(l+=2,c+=2,p!==f&&(v=m,C=f)):m===null||d!==null&&d<m?(l+=2,v=d):(c+=2,v=m,C=f),v!==null&&fC(t,n,e,i,v,C,a,s),d=l<r.length?r[l]:null,m=c<o.length?o[c]:null}}function fC(t,n,e,i,r,o,a,s){if(!(n.type&3))return;let l=t.data,c=l[s+1],d=vA(c)?cw(l,n,e,r,Ea(c),a):void 0;if(!Hu(d)){Hu(o)||gA(c)&&(o=cw(l,null,e,r,s,a));let m=yh(wn(),e);lT(i,a,m,r,o)}}function cw(t,n,e,i,r,o){let a=n===null,s;for(;r>0;){let l=t[r],c=Array.isArray(l),d=c?l[1]:l,m=d===null,p=e[r+1];p===At&&(p=m?Ft:void 0);let f=m?eu(p,i):d===i?p:void 0;if(c&&!Hu(f)&&(f=eu(l,i)),Hu(f)&&(s=f,a))return s;let v=t[r+1];r=a?bo(v):Ea(v)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(s=eu(l,i))}return s}function Hu(t){return t!==void 0}function PA(t,n){return t==null||t===""||(typeof n=="string"?t=mn(t)+n:typeof t=="object"&&(t=el(mn(t)))),t}function pC(t,n){return(t.flags&(n?8:16))!==0}function y(t,n=""){let e=ne(),i=$e(),r=t+tt,o=i.firstCreatePass?Ia(i,r,1,n,null):i.data[r],a=FA(i,e,o,n);e[r]=a,mu()&&nb(i,e,a,o),ha(o,!1)}var FA=(t,n,e,i)=>(ul(!0),wN(n[Ue],i));function LA(t,n,e,i=""){return Cn(t,gr(),e)?n+ai(e)+i:At}function VA(t,n,e,i,r,o=""){let a=Ph(),s=xg(t,a,e,r);return cl(2),s?n+ai(e)+i+ai(r)+o:At}function jA(t,n,e,i,r,o,a,s,l,c=""){let d=Ph(),m=XT(t,d,e,r,a,l);return cl(4),m?n+ai(e)+i+ai(r)+o+ai(a)+s+ai(l)+c:At}function Be(t){return Qe("",t),Be}function Qe(t,n,e){let i=ne(),r=LA(i,t,n,e);return r!==At&&Db(i,wn(),r),Qe}function _r(t,n,e,i,r){let o=ne(),a=VA(o,t,n,e,i,r);return a!==At&&Db(o,wn(),a),_r}function rm(t,n,e,i,r,o,a,s,l){let c=ne(),d=jA(c,t,n,e,i,r,o,a,s,l);return d!==At&&Db(c,wn(),d),rm}function Db(t,n,e){let i=yh(n,t);CN(t[Ue],i,e)}function Na(t,n,e){gu(n)&&(n=n());let i=ne(),r=gr();if(Cn(i,r,n)){let o=$e(),a=mo();g0(a,i,t,n,i[Ue],e)}return Na}function Ll(t,n){let e=gu(t);return e&&t.set(n),e}function Ta(t,n){let e=ne(),i=$e(),r=yt();return sC(i,e,e[Ue],r,t,n),Ta}function dw(t,n,e){let i=$e();i.firstCreatePass&&hC(n,i.data,i.blueprint,li(t),e)}function hC(t,n,e,i,r){if(t=Nt(t),Array.isArray(t))for(let o=0;o<t.length;o++)hC(t[o],n,e,i,r);else{let o=$e(),a=ne(),s=yt(),l=Jr(t)?t:Nt(t.provide),c=ph(t),d=s.providerIndexes&1048575,m=s.directiveStart,p=s.providerIndexes>>20;if(Jr(t)||!t.multi){let f=new ho(c,r,q,null),v=tg(l,n,r?d:d+p,m);v===-1?(rg(ku(s,a),o,l),eg(o,t,n.length),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(f),a.push(f)):(e[v]=f,a[v]=f)}else{let f=tg(l,n,d+p,m),v=tg(l,n,d,d+p),C=f>=0&&e[f],E=v>=0&&e[v];if(r&&!E||!r&&!C){rg(ku(s,a),o,l);let T=zA(r?HA:BA,e.length,r,i,c,t);!r&&E&&(e[v].providerFactory=T),eg(o,t,n.length,0),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(T),a.push(T)}else{let T=gC(e[r?v:f],c,!r&&i);eg(o,t,f>-1?f:v,T)}!r&&i&&E&&e[v].componentProviders++}}}function eg(t,n,e,i){let r=Jr(n),o=Y_(n);if(r||o){let l=(o?Nt(n.useClass):n).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!r&&n.multi){let d=c.indexOf(e);d===-1?c.push(e,[i,l]):c[d+1].push(i,l)}else c.push(e,l)}}}function gC(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function tg(t,n,e,i){for(let r=e;r<i;r++)if(n[r]===t)return r;return-1}function BA(t,n,e,i,r){return Vg(this.multi,[])}function HA(t,n,e,i,r){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=vl(i,i[te],this.providerFactory.index,r);a=l.slice(0,s),Vg(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],Vg(o,a);return a}function Vg(t,n){for(let e=0;e<t.length;e++){let i=t[e];n.push(i())}return n}function zA(t,n,e,i,r,o){let a=new ho(t,e,q,null);return a.multi=[],a.index=n,a.componentProviders=0,gC(a,r,i&&!e),a}function he(t,n){return e=>{e.providersResolver=(i,r)=>dw(i,r?r(t):t,!1),n&&(e.viewProvidersResolver=(i,r)=>dw(i,r?r(n):n,!0))}}function xo(t,n){let e=Oh()+t,i=ne();return i[e]===At?V0(i,e,n()):ZT(i,e)}function UA(t,n){let e=t[n];return e===At?void 0:e}function $A(t,n,e,i,r,o){let a=n+e;return Cn(t,a,r)?V0(t,a+1,o?i.call(o,r):i(r)):UA(t,a+1)}function zt(t,n){let e=$e(),i,r=t+tt;e.firstCreatePass?(i=WA(n,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let o=i.factory||(i.factory=ur(i.type,!0)),a,s=qt(q);try{let l=Iu(!1),c=o();return Iu(l),xh(e,ne(),r,c),c}finally{qt(s)}}function WA(t,n){if(n)for(let e=n.length-1;e>=0;e--){let i=n[e];if(t===i.name)return i}}function Ut(t,n,e){let i=t+tt,r=ne(),o=_h(r,i);return GA(r,i)?$A(r,Oh(),n,o.transform,e,o):o.transform(e)}function GA(t,n){return t[te].data[n].pure}function om(t,n){return Zu(t,n)}var bC=(()=>{class t{applicationErrorHandler=u(dn);appRef=u(Jt);taskService=u(Ri);ngZone=u(B);zonelessEnabled=u(fl);tracing=u($n,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new le;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Qs):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(u($h,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?_x:Bh;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Qs+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.applicationErrorHandler(i)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function vC(){return[{provide:oi,useExisting:bC},{provide:B,useClass:Js},{provide:fl,useValue:!0}]}var Eb=(()=>{class t{compileModuleSync(e){return new Vu(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function qA(){return typeof $localize<"u"&&$localize.locale||Fl}var Vl=new _("",{factory:()=>u(Vl,{optional:!0,skipSelf:!0})||qA()}),Mb=new _("",{factory:()=>mA});var am=class{destroyed=!1;listeners=null;errorHandler=u(Lt,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=u(pt);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(n){if(this.destroyed)throw new M(953,!1);return(this.listeners??=[]).push(n),{unsubscribe:()=>{let e=this.listeners?this.listeners.indexOf(n):-1;e>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[e]=null):this.listeners.splice(e,1))}}}emit(n){if(this.destroyed){console.warn(Pn(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let e=X(null);try{for(let i of this.listeners)try{i!==null&&i(n)}catch(r){this.errorHandler?.handleError(r)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&YA(this.listeners)),X(e),this.isEmitting=!1}}};function YA(t){let n=t.length-1;for(;n>-1;)t[n]===null&&t.splice(n,1),n--}function Yt(t,n){return Ls(t,n?.equal)}function ve(t){return Xy(t)}var yC=class t extends Error{_brand;constructor(n){super(n)}static IDLE=new t("IDLE");static LOADING=new t("LOADING")},KA=t=>t;function sm(t,n){if(typeof t=="function"){let e=Dp(t,KA,n?.equal);return _C(e,n?.debugName,n?.set)}else{let e=Dp(t.source,t.computation,t.equal);return _C(e,t.debugName,t.set)}}function _C(t,n,e){let i=t[rt],r=t;if(e!==void 0){let o=a=>Ep(i,a);r.set=a=>e(a,o),r.update=a=>e(a(ve(t)),o)}else r.set=o=>Ep(i,o),r.update=o=>Zy(i,o);return r.asReadonly=fu.bind(t),r}function IC(t,n){let e=Object.create(hw);e.value=t,e.transformFn=n?.transform;function i(){if(wi(e),e.value===zu){let r=null;throw new M(-950,r)}return e.value}return i[rt]=e,i}var Sn=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>Dl(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Fb(t){return lO(t)?t.default:t}function lO(t){return t&&typeof t=="object"&&"default"in t}function wr(t){return new am}function xC(t,n){return IC(t,n)}function cO(t){return IC(zu,t)}var en=(xC.required=cO,xC);function wC(t,n){return vb(n)}function dO(t,n){return yb(n)}var Bl=(wC.required=dO,wC);function CC(t,n){return vb(n)}function uO(t,n){return yb(n)}var kC=(CC.required=uO,CC);var mO=1e4;var sY=mO-1e3;var kb=class{supports(n){return fb(n)}create(n){return new Nb(n)}},fO=(t,n)=>n,Nb=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(n){this._trackByFn=n||fO}forEachItem(n){let e;for(e=this._itHead;e!==null;e=e._next)n(e)}forEachOperation(n){let e=this._itHead,i=this._removalsHead,r=0,o=null;for(;e||i;){let a=!i||e&&e.currentIndex<SC(i,r,o)?e:i,s=SC(a,r,o),l=a.currentIndex;if(a===i)r--,i=i._nextRemoved;else if(e=e._next,a.previousIndex==null)r++;else{o||(o=[]);let c=s-r,d=l-r;if(c!=d){for(let p=0;p<c;p++){let f=p<o.length?o[p]:o[p]=0,v=f+p;d<=v&&v<c&&(o[p]=f+1)}let m=a.previousIndex;o[m]=d-c}}s!==l&&n(a,s,l)}}forEachPreviousItem(n){let e;for(e=this._previousItHead;e!==null;e=e._nextPrevious)n(e)}forEachAddedItem(n){let e;for(e=this._additionsHead;e!==null;e=e._nextAdded)n(e)}forEachMovedItem(n){let e;for(e=this._movesHead;e!==null;e=e._nextMoved)n(e)}forEachRemovedItem(n){let e;for(e=this._removalsHead;e!==null;e=e._nextRemoved)n(e)}forEachIdentityChange(n){let e;for(e=this._identityChangesHead;e!==null;e=e._nextIdentityChange)n(e)}diff(n){if(n==null&&(n=[]),!fb(n))throw new M(900,!1);return this.check(n)?this:null}onDestroy(){}check(n){this._reset();let e=this._itHead,i=!1,r,o,a;if(Array.isArray(n)){this.length=n.length;for(let s=0;s<this.length;s++)o=n[s],a=this._trackByFn(s,o),e===null||!Object.is(e.trackById,a)?(e=this._mismatch(e,o,a,s),i=!0):(i&&(e=this._verifyReinsertion(e,o,a,s)),Object.is(e.item,o)||this._addIdentityChange(e,o)),e=e._next}else r=0,F0(n,s=>{a=this._trackByFn(r,s),e===null||!Object.is(e.trackById,a)?(e=this._mismatch(e,s,a,r),i=!0):(i&&(e=this._verifyReinsertion(e,s,a,r)),Object.is(e.item,s)||this._addIdentityChange(e,s)),e=e._next,r++}),this.length=r;return this._truncate(e),this.collection=n,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let n;for(n=this._previousItHead=this._itHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._additionsHead;n!==null;n=n._nextAdded)n.previousIndex=n.currentIndex;for(this._additionsHead=this._additionsTail=null,n=this._movesHead;n!==null;n=n._nextMoved)n.previousIndex=n.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(n,e,i,r){let o;return n===null?o=this._itTail:(o=n._prev,this._remove(n)),n=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._reinsertAfter(n,o,r)):(n=this._linkedRecords===null?null:this._linkedRecords.get(i,r),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._moveAfter(n,o,r)):n=this._addAfter(new Tb(e,i),o,r)),n}_verifyReinsertion(n,e,i,r){let o=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null);return o!==null?n=this._reinsertAfter(o,n._prev,r):n.currentIndex!=r&&(n.currentIndex=r,this._addToMoves(n,r)),n}_truncate(n){for(;n!==null;){let e=n._next;this._addToRemovals(this._unlink(n)),n=e}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(n,e,i){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(n);let r=n._prevRemoved,o=n._nextRemoved;return r===null?this._removalsHead=o:r._nextRemoved=o,o===null?this._removalsTail=r:o._prevRemoved=r,this._insertAfter(n,e,i),this._addToMoves(n,i),n}_moveAfter(n,e,i){return this._unlink(n),this._insertAfter(n,e,i),this._addToMoves(n,i),n}_addAfter(n,e,i){return this._insertAfter(n,e,i),this._additionsTail===null?this._additionsTail=this._additionsHead=n:this._additionsTail=this._additionsTail._nextAdded=n,n}_insertAfter(n,e,i){let r=e===null?this._itHead:e._next;return n._next=r,n._prev=e,r===null?this._itTail=n:r._prev=n,e===null?this._itHead=n:e._next=n,this._linkedRecords===null&&(this._linkedRecords=new cm),this._linkedRecords.put(n),n.currentIndex=i,n}_remove(n){return this._addToRemovals(this._unlink(n))}_unlink(n){this._linkedRecords!==null&&this._linkedRecords.remove(n);let e=n._prev,i=n._next;return e===null?this._itHead=i:e._next=i,i===null?this._itTail=e:i._prev=e,n}_addToMoves(n,e){return n.previousIndex===e||(this._movesTail===null?this._movesTail=this._movesHead=n:this._movesTail=this._movesTail._nextMoved=n),n}_addToRemovals(n){return this._unlinkedRecords===null&&(this._unlinkedRecords=new cm),this._unlinkedRecords.put(n),n.currentIndex=null,n._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=n,n._prevRemoved=null):(n._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=n),n}_addIdentityChange(n,e){return n.item=e,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=n:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=n,n}},Tb=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(n,e){this.item=n,this.trackById=e}},Rb=class{_head=null;_tail=null;add(n){this._head===null?(this._head=this._tail=n,n._nextDup=null,n._prevDup=null):(this._tail._nextDup=n,n._prevDup=this._tail,n._nextDup=null,this._tail=n)}get(n,e){let i;for(i=this._head;i!==null;i=i._nextDup)if((e===null||e<=i.currentIndex)&&Object.is(i.trackById,n))return i;return null}remove(n){let e=n._prevDup,i=n._nextDup;return e===null?this._head=i:e._nextDup=i,i===null?this._tail=e:i._prevDup=e,this._head===null}},cm=class{map=new Map;put(n){let e=n.trackById,i=this.map.get(e);i||(i=new Rb,this.map.set(e,i)),i.add(n)}get(n,e){let i=n,r=this.map.get(i);return r?r.get(n,e):null}remove(n){let e=n.trackById;return this.map.get(e).remove(n)&&this.map.delete(e),n}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function SC(t,n,e){let i=t.previousIndex;if(i===null)return i;let r=0;return e&&i<e.length&&(r=e[i]),i+n+r}function DC(){return new Ra([new kb])}var Ra=(()=>{class t{factories;static \u0275prov=de({token:t,providedIn:"root",factory:DC});constructor(e){this.factories=e}static create(e,i){if(i!=null){let r=i.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let i=u(t,{optional:!0,skipSelf:!0});return t.create(e,i||DC())}}}find(e){let i=this.factories.find(r=>r.supports(e));if(i!=null)return i;throw new M(901,!1)}}return t})();var He=(()=>{class t{static __NG_ELEMENT_ID__=pO}return t})();function pO(t){return hO(yt(),ne(),(t&16)===16)}function hO(t,n,e){if(Ti(t)&&!e){let i=xn(t.index,n);return new yr(i,i)}else if(t.type&175){let i=n[jt];return new yr(i,n)}return null}var Ab=new _(""),gO=new _("");function jl(t){return!t.moduleRef}function bO(t){let n=jl(t)?t.r3Injector:t.moduleRef.injector,e=n.get(B);return e.run(()=>{jl(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let i=n.get(dn),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i})}),jl(t)){let o=()=>n.destroy(),a=t.platformInjector.get(Ab);a.add(o),n.onDestroy(()=>{r.unsubscribe(),a.delete(o)})}else{let o=()=>t.moduleRef.destroy(),a=t.platformInjector.get(Ab);a.add(o),t.moduleRef.onDestroy(()=>{bl(t.allPlatformModules,t.moduleRef),r.unsubscribe(),a.delete(o)})}return yO(i,e,()=>{let o=n.get(Ri),a=o.add(),s=n.get(wb);return s.runInitializers(),s.donePromise.then(()=>{let l=n.get(Vl,Fl);if(aC(l||Fl),!n.get(gO,!0))return jl(t)?n.get(Jt):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(jl(t)){let d=n.get(Jt);return t.rootComponent!==void 0&&d.bootstrap(t.rootComponent),d}else return vO?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{o.remove(a)})})})}var vO;function yO(t,n,e){try{let i=e();return ji(i)?i.catch(r=>{throw n.runOutsideAngular(()=>t(r)),r}):i}catch(i){throw n.runOutsideAngular(()=>t(i)),i}}var lm=null;function _O(t=[],n){return se.create({name:n,providers:[{provide:ol,useValue:"platform"},{provide:Ab,useValue:new Set([()=>lm=null])},...t]})}function xO(t=[]){if(lm)return lm;let n=_O(t);return lm=n,rC(),wO(n),n}function wO(t){let n=t.get(pu,null);Ct(t,()=>{n?.forEach(e=>e())})}function NC(t){let{rootComponent:n,appProviders:e,platformProviders:i,platformRef:r}=t;je(Me.BootstrapApplicationStart);try{let o=r?.injector??xO(i),a=[vC(),Sx,...e||[]],s=new wl({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});return bO({r3Injector:s.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{je(Me.BootstrapApplicationEnd)}}function O(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function wo(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var Ib=Symbol("NOT_SET"),TC=new Set,CO=re(x({},Zo),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:Ib,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==Ib&&!Yo(this))return this.signal;try{for(let r of this.cleanup??TC)r()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=Ci(this),i;try{i=this.userFn.apply(null,n)}finally{rr(this,e)}return(this.value===Ib||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),Ob=class extends yl{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,i,r,o,a=null,s){super(n,[void 0,void 0,void 0,void 0],i,!1,o.get(pt),a),this.scheduler=r;for(let l of Jg){let c=e[l];if(c===void 0)continue;let d=Object.create(CO);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(wi(d),d.value),d.signal[rt]=d,d.registerCleanupFn=m=>(d.cleanup??=new Set).add(m),this.nodes[l]=d,this.hooks[l]=m=>d.phaseFn(m)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??TC)e()}finally{or(n)}}};function Lb(t,n){let e=n?.injector??u(se),i=e.get(oi),r=e.get(Gu),o=e.get($n,null,{optional:!0});r.impl??=e.get(eb);let a=t;typeof a=="function"&&(a={mixedReadWrite:t});let s=e.get(ga,null,{optional:!0}),l=new Ob(r.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,i,e,o?.snapshot(null),void 0);return r.impl.register(l),l}function dm(t,n){let e=mr(t),i=n.elementInjector||ca(),o=new Sa(e).create(i,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(o.hostView._lView[ma]=n.onError),o}var RC=null;function Dn(){return RC}function Vb(t){RC??=t}var Hl=class{},Aa=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>u(AC),providedIn:"platform"})}return t})();var AC=(()=>{class t extends Aa{_location;_history;_doc=u($);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Dn().getBaseHref(this._doc)}onPopState(e){let i=Dn().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,!1),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=Dn().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,!1),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function FC(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function OC(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function Cr(t){return t&&t[0]!=="?"?`?${t}`:t}var Oa=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>u(DO),providedIn:"root"})}return t})(),SO=new _(""),DO=(()=>{class t extends Oa{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??u($).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return FC(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+Cr(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+Cr(o));this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+Cr(o));this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||t)(z(Aa),z(SO,8))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Sr=(()=>{class t{_subject=new D;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=IO(OC(PC(i))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+Cr(i))}normalize(e){return t.stripTrailingSlash(MO(this._basePath,PC(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Cr(i)),r)}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Cr(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=Cr;static joinWithSlash=FC;static stripTrailingSlash=OC;static \u0275fac=function(i){return new(i||t)(z(Oa))};static \u0275prov=de({token:t,factory:()=>EO(),providedIn:"root"})}return t})();function EO(){return new Sr(z(Oa))}function MO(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function PC(t){return t.replace(/\/index\.html$/,"")}function IO(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var jC={ADP:[void 0,void 0,0],AFN:[void 0,"\u060B",0],ALL:[void 0,void 0,0],AMD:[void 0,"\u058F",2],AOA:[void 0,"Kz"],ARS:[void 0,"$"],AUD:["A$","$"],AZN:[void 0,"\u20BC"],BAM:[void 0,"KM"],BBD:[void 0,"$"],BDT:[void 0,"\u09F3"],BHD:[void 0,void 0,3],BIF:[void 0,void 0,0],BMD:[void 0,"$"],BND:[void 0,"$"],BOB:[void 0,"Bs"],BRL:["R$"],BSD:[void 0,"$"],BWP:[void 0,"P"],BYN:[void 0,void 0,2],BYR:[void 0,void 0,0],BZD:[void 0,"$"],CAD:["CA$","$",2],CHF:[void 0,void 0,2],CLF:[void 0,void 0,4],CLP:[void 0,"$",0],CNY:["CN\xA5","\xA5"],COP:[void 0,"$",2],CRC:[void 0,"\u20A1",2],CUC:[void 0,"$"],CUP:[void 0,"$"],CZK:[void 0,"K\u010D",2],DJF:[void 0,void 0,0],DKK:[void 0,"kr",2],DOP:[void 0,"$"],EGP:[void 0,"E\xA3"],ESP:[void 0,"\u20A7",0],EUR:["\u20AC"],FJD:[void 0,"$"],FKP:[void 0,"\xA3"],GBP:["\xA3"],GEL:[void 0,"\u20BE"],GHS:[void 0,"GH\u20B5"],GIP:[void 0,"\xA3"],GNF:[void 0,"FG",0],GTQ:[void 0,"Q"],GYD:[void 0,"$",2],HKD:["HK$","$"],HNL:[void 0,"L"],HRK:[void 0,"kn"],HUF:[void 0,"Ft",2],IDR:[void 0,"Rp",2],ILS:["\u20AA"],INR:["\u20B9"],IQD:[void 0,void 0,0],IRR:[void 0,void 0,0],ISK:[void 0,"kr",0],ITL:[void 0,void 0,0],JMD:[void 0,"$"],JOD:[void 0,void 0,3],JPY:["\xA5",void 0,0],KGS:[void 0,"\u20C0"],KHR:[void 0,"\u17DB"],KMF:[void 0,"CF",0],KPW:[void 0,"\u20A9",0],KRW:["\u20A9",void 0,0],KWD:[void 0,void 0,3],KYD:[void 0,"$"],KZT:[void 0,"\u20B8"],LAK:[void 0,"\u20AD",0],LBP:[void 0,"L\xA3",0],LKR:[void 0,"Rs"],LRD:[void 0,"$"],LTL:[void 0,"Lt"],LUF:[void 0,void 0,0],LVL:[void 0,"Ls"],LYD:[void 0,void 0,3],MGA:[void 0,"Ar",0],MGF:[void 0,void 0,0],MMK:[void 0,"K",0],MNT:[void 0,"\u20AE",2],MRO:[void 0,void 0,0],MUR:[void 0,"Rs",2],MXN:["MX$","$"],MYR:[void 0,"RM"],NAD:[void 0,"$"],NGN:[void 0,"\u20A6"],NIO:[void 0,"C$"],NOK:[void 0,"kr",2],NPR:[void 0,"Rs"],NZD:["NZ$","$"],OMR:[void 0,void 0,3],PHP:["\u20B1"],PKR:[void 0,"Rs",2],PLN:[void 0,"z\u0142"],PYG:[void 0,"\u20B2",0],RON:[void 0,"lei"],RSD:[void 0,void 0,0],RUB:[void 0,"\u20BD"],RWF:[void 0,"RF",0],SBD:[void 0,"$"],SEK:[void 0,"kr",2],SGD:[void 0,"$"],SHP:[void 0,"\xA3"],SLE:[void 0,void 0,2],SLL:[void 0,void 0,0],SOS:[void 0,void 0,0],SRD:[void 0,"$"],SSP:[void 0,"\xA3"],STD:[void 0,void 0,0],STN:[void 0,"Db"],SYP:[void 0,"\xA3",0],THB:[void 0,"\u0E3F"],TMM:[void 0,void 0,0],TND:[void 0,void 0,3],TOP:[void 0,"T$"],TRL:[void 0,void 0,0],TRY:[void 0,"\u20BA"],TTD:[void 0,"$"],TWD:["NT$","$",2],TZS:[void 0,void 0,2],UAH:[void 0,"\u20B4"],UGX:[void 0,void 0,0],USD:["$"],UYI:[void 0,void 0,0],UYU:[void 0,"$"],UYW:[void 0,void 0,4],UZS:[void 0,void 0,2],VEF:[void 0,"Bs",2],VND:["\u20AB",void 0,0],VUV:[void 0,void 0,0],XAF:["FCFA",void 0,0],XCD:["EC$","$"],XCG:["Cg."],XOF:["F\u202FCFA",void 0,0],XPF:["CFPF",void 0,0],XXX:["\xA4"],YER:[void 0,void 0,0],ZAR:[void 0,"R"],ZMK:[void 0,void 0,0],ZMW:[void 0,"ZK"],ZWD:[void 0,void 0,0]},Hb=(function(t){return t[t.Decimal=0]="Decimal",t[t.Percent=1]="Percent",t[t.Currency=2]="Currency",t[t.Scientific=3]="Scientific",t})(Hb||{});var Yn={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function Pa(t,n){let e=Pl(t),i=e[yo.NumberSymbols][n];if(typeof i>"u"){if(n===Yn.CurrencyDecimal)return e[yo.NumberSymbols][Yn.Decimal];if(n===Yn.CurrencyGroup)return e[yo.NumberSymbols][Yn.Group]}return i}function BC(t,n){return Pl(t)[yo.NumberFormats][n]}function kO(t){return Pl(t)[yo.Currencies]}function HC(t,n,e="en"){let i=kO(e)[t]||jC[t]||[],r=i[1];return n==="narrow"&&typeof r=="string"?r:i[0]||t}var NO=2;function zC(t){let n,e=jC[t];return e&&(n=e[2]),typeof n=="number"?n:NO}var TO=/^(\d+)?\.((\d+)(-(\d+))?)?$/,LC=22,um=".",zl="0",RO=";",AO=",",jb="#",VC="\xA4";function OO(t,n,e,i,r,o,a=!1){let s="",l=!1;if(!isFinite(t))s=Pa(e,Number.isNaN(t)?Yn.NaN:Yn.Infinity);else{let c=LO(t);a&&(c=FO(c));let d=n.minInt,m=n.minFrac,p=n.maxFrac;if(o){let Z=o.match(TO);if(Z===null)throw new M(2306,!1);let Je=Z[1],Rn=Z[3],rn=Z[5];Je!=null&&(d=Bb(Je)),Rn!=null&&(m=Bb(Rn)),rn!=null?p=Bb(rn):Rn!=null&&m>p&&(p=m);let An=100;if(d>An||m>An||p>An)throw new M(2306,!1)}VO(c,m,p);let f=c.digits,v=c.integerLen,C=c.exponent,E=[];for(l=f.every(Z=>!Z);v<d;v++)f.unshift(0);for(;v<0;v++)f.unshift(0);v>0?E=f.splice(v,f.length):(E=f,f=[0]);let T=[];for(f.length>=n.lgSize&&T.unshift(f.splice(-n.lgSize,f.length).join(""));f.length>n.gSize;)T.unshift(f.splice(-n.gSize,f.length).join(""));f.length&&T.unshift(f.join("")),s=T.join(Pa(e,i)),E.length&&(s+=Pa(e,r)+E.join("")),C&&(s+=Pa(e,Yn.Exponential)+"+"+C)}return t<0&&!l?s=n.negPre+s+n.negSuf:s=n.posPre+s+n.posSuf,s}function UC(t,n,e,i,r){let o=BC(n,Hb.Currency),a=PO(o,Pa(n,Yn.MinusSign));return a.minFrac=zC(i),a.maxFrac=a.minFrac,OO(t,a,n,Yn.CurrencyGroup,Yn.CurrencyDecimal,r).replace(VC,e).replace(VC,"").trim()}function PO(t,n="-"){let e={minInt:1,minFrac:0,maxFrac:0,posPre:"",posSuf:"",negPre:"",negSuf:"",gSize:0,lgSize:0},i=t.split(RO),r=i[0],o=i[1],a=r.indexOf(um)!==-1?r.split(um):[r.substring(0,r.lastIndexOf(zl)+1),r.substring(r.lastIndexOf(zl)+1)],s=a[0],l=a[1]||"";e.posPre=s.substring(0,s.indexOf(jb));for(let d=0;d<l.length;d++){let m=l.charAt(d);m===zl?e.minFrac=e.maxFrac=d+1:m===jb?e.maxFrac=d+1:e.posSuf+=m}let c=s.split(AO);if(e.gSize=c[1]?c[1].length:0,e.lgSize=c[2]||c[1]?(c[2]||c[1]).length:0,o){let d=r.length-e.posPre.length-e.posSuf.length,m=o.indexOf(jb);e.negPre=o.substring(0,m).replace(/'/g,""),e.negSuf=o.slice(m+d).replace(/'/g,"")}else e.negPre=n+e.posPre,e.negSuf=e.posSuf;return e}function FO(t){if(t.digits[0]===0)return t;let n=t.digits.length-t.integerLen;return t.exponent?t.exponent+=2:(n===0?t.digits.push(0,0):n===1&&t.digits.push(0),t.integerLen+=2),t}function LO(t){let n=Math.abs(t)+"",e=0,i,r,o,a,s;for((r=n.indexOf(um))>-1&&(n=n.replace(um,"")),(o=n.search(/e/i))>0?(r<0&&(r=o),r+=+n.slice(o+1),n=n.substring(0,o)):r<0&&(r=n.length),o=0;n.charAt(o)===zl;o++);if(o===(s=n.length))i=[0],r=1;else{for(s--;n.charAt(s)===zl;)s--;for(r-=o,i=[],a=0;o<=s;o++,a++)i[a]=Number(n.charAt(o))}return r>LC&&(i=i.splice(0,LC-1),e=r-1,r=1),{digits:i,exponent:e,integerLen:r}}function VO(t,n,e){if(n>e)throw new M(2307,!1);let i=t.digits,r=i.length-t.integerLen,o=Math.min(Math.max(n,r),e),a=o+t.integerLen,s=i[a];if(a>0){i.splice(Math.max(t.integerLen,a));for(let m=a;m<i.length;m++)i[m]=0}else{r=Math.max(0,r),t.integerLen=1,i.length=Math.max(1,a=o+1),i[0]=0;for(let m=1;m<a;m++)i[m]=0}if(s>=5)if(a-1<0){for(let m=0;m>a;m--)i.unshift(0),t.integerLen++;i.unshift(1),t.integerLen++}else i[a-1]++;for(;r<Math.max(0,o);r++)i.push(0);let l=o!==0,c=n+t.integerLen,d=i.reduceRight(function(m,p,f,v){return p=p+m,v[f]=p<10?p:p-10,l&&(v[f]===0&&f>=c?v.pop():l=!1),p>=10?1:0},0);d&&(i.unshift(d),t.integerLen++)}function Bb(t){let n=parseInt(t);if(isNaN(n))throw new M(2305,!1);return n}var zb=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=u(se);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||t)(q(Xe))};static \u0275dir=w({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Ie]})}return t})();function jO(t,n){return new M(2100,!1)}var Co=(()=>{class t{_locale;_defaultCurrencyCode;constructor(e,i="USD"){this._locale=e,this._defaultCurrencyCode=i}transform(e,i=this._defaultCurrencyCode,r="symbol",o,a){if(!BO(e))return null;a||=this._locale,typeof r=="boolean"&&(r=r?"symbol":"code");let s=i||this._defaultCurrencyCode;r!=="code"&&(r==="symbol"||r==="symbol-narrow"?s=HC(s,r==="symbol"?"wide":"narrow",a):s=r);try{let l=HO(e);return UC(l,a,s,i,o)}catch(l){throw jO(t,l.message)}}static \u0275fac=function(i){return new(i||t)(q(Vl,16),q(Mb,16))};static \u0275pipe=xb({name:"currency",type:t,pure:!0})}return t})();function BO(t){return!(t==null||t===""||t!==t)}function HO(t){if(typeof t=="string"&&!isNaN(Number(t)-parseFloat(t)))return Number(t);if(typeof t!="number")throw new M(2309,!1);return t}function Ul(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let i=e.indexOf("="),[r,o]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var Ub="browser";function $C(t){return t===Ub}var $l=class{_doc;constructor(n){this._doc=n}manager},mm=(()=>{class t extends $l{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static \u0275fac=function(i){return new(i||t)(z($))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),hm=new _(""),qb=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof mm));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof mm);o&&this._plugins.push(o)}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new M(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||t)(z(hm),z(B))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),$b="ng-app-id";function WC(t){for(let n of t)n.remove()}function GC(t,n){let e=n.createElement("style");return e.textContent=t,e}function GO(t,n,e,i){let r=t.head?.querySelectorAll(`style[${$b}="${n}"],link[${$b}="${n}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute($b),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Gb(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Yb=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,GO(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,GC);i?.forEach(r=>this.addUsage(r,this.external,Gb))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(WC(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])WC(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,GC(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Gb(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||t)(z($),z(Ai),z(vr,8),z(fo))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Wb={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Kb=/%COMP%/g;var YC="%COMP%",qO=`_nghost-${YC}`,YO=`_ngcontent-${YC}`,KO=!0,ZO=new _("",{factory:()=>KO}),XO=new _("");function QO(t){return YO.replace(Kb,t)}function JO(t){return qO.replace(Kb,t)}function KC(t,n){return n.map(e=>e.replace(Kb,t))}var Zb=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,o,a,s,l=null,c=null,d=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new Wl(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof pm?r.applyToHost(e):r instanceof Gl&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,m=this.tracingService;switch(i.encapsulation){case Un.Emulated:o=new pm(l,c,i,this.appId,d,a,s,m,this.cssVarNamespace);break;case Un.ShadowDom:return new fm(l,e,i,a,s,this.nonce,m,this.cssVarNamespace,c);case Un.ExperimentalIsolatedShadowDom:return new fm(l,e,i,a,s,this.nonce,m,this.cssVarNamespace);default:o=new Gl(l,c,i,d,a,s,m,this.cssVarNamespace);break}r.set(i.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(i){return new(i||t)(z(qb),z(vo),z(Ai),z(ZO),z($),z(B),z(vr),z($n,8),z(XO,8))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Wl=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,i,r,o=""){this.eventManager=n,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(Wb[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(qC(n)?n.content:n).appendChild(e)}insertBefore(n,e,i){if(n){let r=qC(n)?n.content:n;if(i!=null&&i.parentNode!==r)throw new M(-5106,!1);r.insertBefore(e,i)}}removeChild(n,e){e.remove()}selectRootElement(n,e){let i=typeof n=="string"?this.doc.querySelector(n):n;if(!i)throw new M(-5104,!1);return e||(i.textContent=""),i}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,i,r){if(r){e=r+":"+e;let o=Wb[r];o?n.setAttributeNS(o,e,i):n.setAttribute(e,i)}else n.setAttribute(e,i)}removeAttribute(n,e,i){if(i){let r=Wb[i];r?n.removeAttributeNS(r,e):n.removeAttribute(`${i}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,i,r){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||r&(di.DashCase|di.Important)?n.style.setProperty(e,i,r&di.Important?"important":""):n.style[e]=i}removeStyle(n,e,i){let r=e.startsWith("--");r&&(e=e.replace("%NS%",this.cssVarNamespace)),r||i&di.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,i){n!=null&&(n[e]=i)}setValue(n,e){n.nodeValue=e}listen(n,e,i,r){if(typeof n=="string"&&(n=Dn().getGlobalEventTarget(this.doc,n),!n))throw new M(-5102,!1);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function qC(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var fm=class extends Wl{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,i,r,o,a,s,l,c){super(n,r,o,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=i.styles;d=KC(i.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let m=i.getExternalStyles?.();if(m)for(let p of m){let f=Gb(p,r);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,i){return super.insertBefore(this.nodeOrShadowRoot(n),e,i)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Gl=class extends Wl{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,i,r,o,a,s,l,c){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let d=i.styles,m=c?KC(c,d):d;this.styles=m.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Qg.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},pm=class extends Gl{contentAttr;hostAttr;constructor(n,e,i,r,o,a,s,l,c){let d=r+"-"+i.id;super(n,e,i,o,a,s,l,c,d),this.contentAttr=QO(d),this.hostAttr=JO(d)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let i=super.createElement(n,e);return super.setAttribute(i,this.contentAttr,""),i}};var gm=class t extends Hl{supportsDOMEvents=!0;static makeCurrent(){Vb(new t)}onAndCancel(n,e,i,r){return n.addEventListener(e,i,r),()=>{n.removeEventListener(e,i,r)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=e1();return e==null?null:t1(e)}resetBaseElement(){ql=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Ul(document.cookie,n)}},ql=null;function e1(){return ql=ql||document.head.querySelector("base"),ql?ql.getAttribute("href"):null}function t1(t){return new URL(t,document.baseURI).pathname}var ZC=["alt","control","meta","shift"],n1={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},i1={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},XC=(()=>{class t extends $l{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,i,r,o){let a=t.parseEventName(i),s=t.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Dn().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(i.pop()),a="",s=i.indexOf("code");if(s>-1&&(i.splice(s,1),a="code."),ZC.forEach(c=>{let d=i.indexOf(c);d>-1&&(i.splice(d,1),a+=c+".")}),a+=o,i.length!=0||o.length===0)return null;let l={};return l.domEventName=r,l.fullKey=a,l}static matchEventFullKeyCode(e,i){let r=n1[e.key]||e.key,o="";return i.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),ZC.forEach(a=>{if(a!==r){let s=i1[a];s(e)&&(o+=a+".")}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||t)(z($))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})();async function Xb(t,n,e){let i=x({rootComponent:t},r1(n,e));return NC(i)}function r1(t,n){return{platformRef:n?.platformRef,appProviders:[...c1,...t?.providers??[]],platformProviders:l1}}function o1(){gm.makeCurrent()}function a1(){return new Lt}function s1(){return Hg(document),document}var l1=[{provide:fo,useValue:Ub},{provide:pu,useValue:o1,multi:!0},{provide:$,useFactory:s1}];var c1=[{provide:ol,useValue:"root"},{provide:Lt,useFactory:a1},{provide:hm,useClass:mm,multi:!0},{provide:hm,useClass:XC,multi:!0},Zb,{provide:vo,useClass:Yb},{provide:Yb,useExisting:vo},qb,{provide:xt,useExisting:Zb},[]];var zi=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[e,i]of n.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,n.normalizedNames.get(e))}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let i=n.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(n.name,e);let r=n.op==="a"?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case"d":let o=n.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let i=n.toLowerCase();this.maybeSetNormalizedName(n,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(n,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=n.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(n,r)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var vm=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},ym=class{encodeKey(n){return QC(n)}encodeValue(n){return QC(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function d1(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(r=>{let o=r.indexOf("="),[a,s]=o==-1?[n.decodeKey(r),""]:[n.decodeKey(r.slice(0,o)),n.decodeValue(r.slice(o+1))],l=e.get(a)||[];l.push(s),e.set(a,l)}),e}var u1=/[&+#]/g;function QC(t){return encodeURI(t).replace(u1,encodeURIComponent)}function bm(t){return`${t}`}var Hi=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new ym,n.fromString){if(n.fromObject)throw new M(2805,!1);this.map=d1(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let i=n.fromObject[e],r=Array.isArray(i)?i.map(bm):[bm(i)];this.map.set(e,r)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(i=>{let r=n[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:"a"})}):e.push({param:i,value:r,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,e]of this.cloneFrom.map.entries())this.map.set(n,e);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=n.op==="a"?(this.map.get(n.param)||[]).slice():[];e.push(bm(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let i=(this.map.get(n.param)||[]).slice(),r=i.indexOf(bm(n.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(n.param,i):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function m1(t){switch(t){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function JC(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function eS(t){return typeof Blob<"u"&&t instanceof Blob}function tS(t){return typeof FormData<"u"&&t instanceof FormData}function f1(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var Qb="Content-Type",nS="Accept",oS="text/plain",aS="application/json",p1=`${aS}, ${oS}, */*`,Fa=class t{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,i,r){this.url=e,this.method=n.toUpperCase();let o;if(m1(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new M(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new zi,this.context??=new vm,!this.params)this.params=new Hi,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let d=s.indexOf("?"),m=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+m+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||JC(this.body)||eS(this.body)||tS(this.body)||f1(this.body)?this.body:this.body instanceof Hi?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||tS(this.body)?null:eS(this.body)?this.body.type||null:JC(this.body)?null:typeof this.body=="string"?oS:this.body instanceof Hi?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?aS:null}clone(n={}){let e=n.method||this.method,i=n.url||this.url,r=n.responseType||this.responseType,o=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,d=n.credentials||this.credentials,m=n.referrer??this.referrer,p=n.integrity||this.integrity,f=n.referrerPolicy||this.referrerPolicy,v=n.transferCache??this.transferCache,C=n.timeout??this.timeout,E=n.body!==void 0?n.body:this.body,T=n.withCredentials??this.withCredentials,Z=n.reportProgress??this.reportProgress,Je=n.reportUploadProgress??this.reportUploadProgress,Rn=n.reportDownloadProgress??this.reportDownloadProgress,rn=n.headers||this.headers,An=n.params||this.params,Lr=n.context??this.context;return n.setHeaders!==void 0&&(rn=Object.keys(n.setHeaders).reduce((tr,ti)=>tr.set(ti,n.setHeaders[ti]),rn)),n.setParams&&(An=Object.keys(n.setParams).reduce((tr,ti)=>tr.set(ti,n.setParams[ti]),An)),new t(e,i,E,{params:An,headers:rn,context:Lr,reportProgress:Z,reportUploadProgress:Je,reportDownloadProgress:Rn,responseType:r,withCredentials:T,transferCache:v,keepalive:o,cache:s,priority:a,timeout:C,mode:l,redirect:c,credentials:d,referrer:m,integrity:p,referrerPolicy:f})}},Do=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(Do||{}),La=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,i="OK"){this.headers=n.headers||new zi,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||i,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},_m=class t extends La{constructor(n={}){super(n)}type=Do.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},Yl=class t extends La{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=Do.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},So=class extends La{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},h1=200;var g1=/^\)\]\}',?\n/,yK=1024*1024,sS=new _("",{factory:()=>null}),Va=(()=>{class t{fetchImpl=u(ev,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=u(B);destroyRef=u(pt);maxResponseSize=u(sS);handle(e){return new oe(i=>{let r=new AbortController,o=!1,a={next:l=>{l.type===Do.Response&&(o=!0),i.next(l)},error:l=>{o=!0,i.error(l)},complete:()=>{o=!0,i.complete()}};this.doRequest(e,r.signal,a).then(tv,l=>a.error(new So({error:l})));let s;return e.timeout&&(s=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s!==void 0&&clearTimeout(s),!o&&!r.signal.aborted&&r.abort()}})}async doRequest(e,i,r){let o=this.createRequestInit(e),a;try{let E=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,x({signal:i},o)));b1(E),r.next({type:Do.Sent}),a=await E}catch(E){r.error(new So({error:E,status:E.status??0,statusText:E.statusText,url:e.urlWithParams,headers:E.headers}));return}let s=new zi(a.headers),l=a.statusText,c=a.url||e.urlWithParams,d=a.status,m=null,p=e.reportProgress||e.reportDownloadProgress;if(p&&r.next(new _m({headers:s,status:d,statusText:l,url:c})),a.body){let E=a.headers.get(Qb)??"",T=a.headers.get("content-length"),Z=T!==null?Number(T):NaN;this.maxResponseSize!==null&&Number.isFinite(Z)&&Z>this.maxResponseSize&&(await a.body.cancel(),iS(this.maxResponseSize));let Je=[],Rn=a.body.getReader(),rn=0,An,Lr,tr=typeof Zone<"u"&&Zone.current,ti=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await Rn.cancel(),ti=!0;break}let{done:Re,value:S}=await Rn.read();if(Re)break;if(Je.push(S),rn+=S.length,this.maxResponseSize!==null&&rn>this.maxResponseSize&&(await Rn.cancel(),iS(this.maxResponseSize)),p){Lr=e.responseType==="text"?(Lr??"")+(An??=rS(E)).decode(S,{stream:!0}):void 0;let Pe=()=>r.next({type:Do.DownloadProgress,total:Number.isFinite(Z)?Z:void 0,loaded:rn,partialText:Lr});tr?tr.run(Pe):Pe()}}}),ti){r.complete();return}let fe=this.concatChunks(Je,rn);try{m=this.parseBody(e,fe,E,d)}catch(Re){r.error(new So({error:Re,headers:new zi(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}d===0&&(d=m?h1:0);let f=d>=200&&d<300,v=a.redirected,C=a.type;f?(r.next(new Yl({body:m,headers:s,status:d,statusText:l,url:c,redirected:v,responseType:C})),r.complete()):r.error(new So({error:m,headers:s,status:d,statusText:l,url:c,redirected:v,responseType:C}))}parseBody(e,i,r,o){switch(e.responseType){case"json":let a=new TextDecoder().decode(i).replace(g1,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return rS(r).decode(i);case"blob":return new Blob([i],{type:r});case"arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new M(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((o,a)=>i[o]=a.join(",")),e.headers.has(nS)||(i[nS]=p1),!e.headers.has(Qb)){let o=e.detectContentTypeHeader();o!==null&&(i[Qb]=o)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),ev=class{};function tv(){}function b1(t){t.then(tv,tv)}function iS(t){throw new M(-2825,!1)}var v1=/charset=\s*["']?([^;"'\s]+)["']?/i;function rS(t){let n=t.match(v1);if(n!==null)try{return new TextDecoder(n[1])}catch{}return new TextDecoder}var y1=new _("",{factory:()=>!0}),_1="XSRF-TOKEN",x1=new _("",{factory:()=>_1}),w1="X-XSRF-TOKEN",C1=new _("",{factory:()=>w1}),S1=(()=>{class t{cookieName=u(x1);doc=u($);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=Ul(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),lS=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=z(S1),r},providedIn:"root"})}return t})();function cS(t,n){if(!u(y1)||t.method==="GET"||t.method==="HEAD")return n(t);try{let r=u(Aa).href,{origin:o}=new URL(r),{origin:a}=new URL(t.url,o);if(o!==a)return n(t)}catch{return n(t)}let e=u(lS).getToken(),i=u(C1);return e!=null&&!t.headers.has(i)&&(t=t.clone({headers:t.headers.set(i,e)})),n(t)}function D1(t,n){return n(t)}function E1(t,n,e){return(i,r)=>Ct(e,()=>n(i,o=>t(o,r)))}var dS=new _("",{factory:()=>[cS]}),uS=new _(""),mS=new _("",{factory:()=>!0});var wm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=z(Va),r},providedIn:"root"})}return t})();var xm=(()=>{class t{backend;injector;chain=null;pendingTasks=u(pl);contributeToStability=u(mS);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(Cm,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(uS,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(dS),...a]));this.chain=s.reduceRight((l,c)=>E1(l,c,this.injector),D1)}let i=this.chain;if(this.contributeToStability){let r=this.pendingTasks.add();return ve(()=>i(e,o=>this.backend.handle(o))).pipe(ri(r))}else return ve(()=>i(e,r=>this.backend.handle(r)))}static \u0275fac=function(i){return new(i||t)(z(wm),z(ze))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Cm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=z(xm),r},providedIn:"root"})}return t})();function Jb(t,n){return x({body:n},t)}var mi=(()=>{class t{handler;constructor(e){this.handler=e}request(e,i,r={}){let o;if(e instanceof Fa)o=e;else{let l;r.headers instanceof zi?l=r.headers:l=new zi(r.headers);let c;r.params&&(r.params instanceof Hi?c=r.params:c=new Hi({fromObject:r.params})),o=new Fa(e,i,r.body!==void 0?r.body:null,{headers:l,context:r.context,params:c,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=Q(o).pipe(oa(l=>this.handler.handle(l)));if(e instanceof Fa||r.observe==="events")return a;let s=a.pipe(Se(l=>l instanceof Yl));switch(r.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(ae(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new M(2806,!1);return l.body}));case"blob":return s.pipe(ae(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new M(2807,!1);return l.body}));case"text":return s.pipe(ae(l=>{if(l.body!==null&&typeof l.body!="string")throw new M(2808,!1);return l.body}));default:return s.pipe(ae(l=>l.body))}case"response":return s;default:throw new M(2809,!1)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new Hi().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,Jb(r,i))}post(e,i,r={}){return this.request("POST",e,Jb(r,i))}put(e,i,r={}){return this.request("PUT",e,Jb(r,i))}static \u0275fac=function(i){return new(i||t)(z(Cm))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var nv=(function(t){return t[t.Interceptors=0]="Interceptors",t[t.LegacyInterceptors=1]="LegacyInterceptors",t[t.CustomXsrfConfiguration=2]="CustomXsrfConfiguration",t[t.NoXsrfProtection=3]="NoXsrfProtection",t[t.JsonpSupport=4]="JsonpSupport",t[t.RequestsMadeViaParent=5]="RequestsMadeViaParent",t[t.Fetch=6]="Fetch",t[t.Xhr=7]="Xhr",t})(nv||{});function M1(t,n){return{\u0275kind:t,\u0275providers:n}}function iv(...t){let n=[mi,Va,xm,{provide:Cm,useExisting:xm},{provide:wm,useFactory:()=>u(Va)},{provide:dS,useValue:cS,multi:!0}];for(let e of t)n.push(...e.\u0275providers);return Fn(n)}function rv(){return M1(nv.Fetch,[Va,{provide:wm,useExisting:Va}])}var fS=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(i){return new(i||t)(z($))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Kl=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=z(I1),r},providedIn:"root"})}return t})(),I1=(()=>{class t extends Kl{_doc=u($);sanitize(e,i){if(i==null)return null;switch(e){case Te.NONE:return i;case Te.HTML:return Fi(i,"HTML")?mn(i):Yg(this._doc,String(i)).toString();case Te.STYLE:return Fi(i,"Style")?mn(i):i;case Te.SCRIPT:if(Fi(i,"Script"))return mn(i);throw new M(5200,!1);case Te.URL:return Fi(i,"URL")?mn(i):El(String(i));case Te.RESOURCE_URL:if(Fi(i,"ResourceURL"))return mn(i);throw new M(-5201,!1);default:throw new M(5202,!1)}}bypassSecurityTrustHtml(e){return Ug(e)}bypassSecurityTrustStyle(e){return $g(e)}bypassSecurityTrustScript(e){return Wg(e)}bypassSecurityTrustUrl(e){return Gg(e)}bypassSecurityTrustResourceUrl(e){return qg(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var ge="primary",dc=Symbol("RouteTitle"),dv=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function Mo(t){return new dv(t)}function ov(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function wS(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let l={},c=t.slice(0,i.length);return ov(i,c,l)?{consumed:c,posParams:l}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let s={};return!ov(o,t.slice(0,o.length),s)||!ov(a,t.slice(t.length-a.length),s)?null:{consumed:t,posParams:s}}function Nm(t){return new Promise((n,e)=>{t.pipe(Di()).subscribe({next:i=>n(i),error:i=>e(i)})})}function N1(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!pi(t[e],n[e]))return!1;return!0}function pi(t,n){let e=t?uv(t):void 0,i=n?uv(n):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let o=0;o<e.length;o++)if(r=e[o],!CS(t[r],n[r]))return!1;return!0}function uv(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function CS(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function T1(t){return t.length>0?t[t.length-1]:null}function Ro(t){return Gr(t)?t:ji(t)?et(Promise.resolve(t)):Q(t)}function SS(t){return Gr(t)?Nm(t):Promise.resolve(t)}var R1={exact:MS,subset:IS},DS={exact:A1,subset:O1,ignored:()=>!0},ES={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},Tm={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function mv(t,n,e){let i=x(x({},Tm),e||{});return R1[i.paths](t.root,n.root,i.matrixParams)&&DS[i.queryParams](t.queryParams,n.queryParams)&&!(i.fragment==="exact"&&t.fragment!==n.fragment)}function A1(t,n){return pi(t,n)}function MS(t,n,e){if(!Eo(t.segments,n.segments)||!Mm(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!t.children[i]||!MS(t.children[i],n.children[i],e))return!1;return!0}function O1(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>CS(t[e],n[e]))}function IS(t,n,e){return kS(t,n,n.segments,e)}function kS(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!Eo(r,e)||n.hasChildren()||!Mm(r,e,i))}else if(t.segments.length===e.length){if(!Eo(t.segments,e)||!Mm(t.segments,e,i))return!1;for(let r in n.children)if(!t.children[r]||!IS(t.children[r],n.children[r],i))return!1;return!0}else{let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!Eo(t.segments,r)||!Mm(t.segments,r,i)||!t.children[ge]?!1:kS(t.children[ge],n,o,i)}}function Mm(t,n,e){return n.every((i,r)=>DS[e](t[r].parameters,i.parameters))}var pn=class{root;queryParams;fragment;_queryParamMap;constructor(n=new Oe([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=Mo(this.queryParams),this._queryParamMap}toString(){return V1.serialize(this)}},Oe=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Im(this)}},Dr=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=Mo(this.parameters),this._parameterMap}toString(){return TS(this)}};function P1(t,n){return Eo(t,n)&&t.every((e,i)=>pi(e.parameters,n[i].parameters))}function Eo(t,n){return t.length!==n.length?!1:t.every((e,i)=>e.path===n[i].path)}function F1(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===ge&&(e=e.concat(n(r,i)))}),Object.entries(t.children).forEach(([i,r])=>{i!==ge&&(e=e.concat(n(r,i)))}),e}var Ga=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>new Er})}return t})(),Er=class{parse(n){let e=new pv(n);return new pn(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${Zl(n.root,!0)}`;L1(e)&&(e="/");let i=H1(n.queryParams),r=typeof n.fragment=="string"?`#${j1(n.fragment)}`:"";return`${e}${i}${r}`}},hS="http://fake";function L1(t){try{let n=new URL(t,hS);return n.origin!==hS||n.pathname.startsWith("//")}catch{return!0}}var V1=new Er;function Im(t){return t.segments.map(n=>TS(n)).join("/")}function Zl(t,n){if(!t.hasChildren())return Im(t);if(n){let e=t.children[ge]?Zl(t.children[ge],!1):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==ge&&i.push(`${r}:${Zl(o,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{let e=F1(t,(i,r)=>r===ge?[Zl(t.children[ge],!1)]:[`${r}:${Zl(i,!1)}`]);return Object.keys(t.children).length===1&&t.children[ge]!=null?`${Im(t)}/${e[0]}`:`${Im(t)}/(${e.join("//")})`}}function NS(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Dm(t){return NS(t).replace(/%3B/gi,";")}function j1(t){return encodeURI(t)}function fv(t){return NS(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function km(t){return decodeURIComponent(t)}function gS(t){return km(t.replace(/\+/g,"%20"))}function TS(t){return`${fv(t.path)}${B1(t.parameters)}`}function B1(t){return Object.entries(t).map(([n,e])=>`;${fv(n)}=${fv(e)}`).join("")}function H1(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${Dm(e)}=${Dm(r)}`).join("&"):`${Dm(e)}=${Dm(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var av=1073741824;function Rm(t,n,e){Number(n)>=32&&!Object.hasOwn(t,av)&&(t[av]=e,delete t[av]),t[n]=e}var z1=/^[^\/()?;#]+/;function sv(t){let n=t.match(z1);return n?n[0]:""}var U1=/^[^\/()?;=#]+/;function $1(t){let n=t.match(U1);return n?n[0]:""}var W1=/^[^=?&#]+/;function G1(t){let n=t.match(W1);return n?n[0]:""}var q1=/^[^&#]+/;function Y1(t){let n=t.match(q1);return n?n[0]:""}var pv=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new Oe([],{}):new Oe([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new M(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(e.length>0||Object.keys(i).length>0)&&(r[ge]=new Oe(e,i)),r}parseSegment(){let n=sv(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new M(4009,!1);return this.capture(n),new Dr(km(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=$1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=sv(this.remaining);r&&(i=r,this.capture(i))}Rm(n,km(e),km(i))}parseQueryParam(n){let e=G1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let a=Y1(this.remaining);a&&(i=a,this.capture(i))}let r=gS(e),o=gS(i);if(Object.hasOwn(n,r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=sv(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new M(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=ge);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[ge]?s[ge]:new Oe([],s);Rm(i,a??ge,l),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new M(4011,!1)}};function RS(t){return t.segments.length>0?new Oe([],{[ge]:t}):t}function AS(t){let n=Object.create(null);for(let[i,r]of Object.entries(t.children)){let o=AS(r);if(i===ge&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))Rm(n,a,s);else(o.segments.length>0||o.hasChildren())&&Rm(n,i,o)}let e=new Oe(t.segments,n);return K1(e)}function K1(t){if(t.numberOfChildren===1&&t.children[ge]){let n=t.children[ge];return new Oe(t.segments.concat(n.segments),n.children)}return t}function Mr(t){return t instanceof pn}function OS(t,n,e=null,i=null,r=new Er){let o=PS(t);return FS(o,n,e,i,r)}function PS(t){let n;function e(o){let a={};for(let l of o.children){let c=e(l);a[l.outlet]=c}let s=new Oe(o.url,a);return o===t&&(n=s),s}let i=e(t.root),r=RS(i);return n??r}function FS(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return lv(o,o,o,e,i,r);let a=Z1(n);if(a.toRoot())return lv(o,o,new Oe([],{}),e,i,r);let s=X1(a,o,t),l=s.processChildren?Ql(s.segmentGroup,s.index,a.commands):VS(s.segmentGroup,s.index,a.commands);return lv(o,s.segmentGroup,l,e,i,r)}function Am(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function nc(t){return typeof t=="object"&&t!=null&&t.outlets}function bS(t,n,e){t||="\u0275";let i=new pn;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function lv(t,n,e,i,r,o){let a={};for(let[c,d]of Object.entries(i??{}))a[c]=Array.isArray(d)?d.map(m=>bS(c,m,o)):bS(c,d,o);let s;t===n?s=e:s=LS(t,n,e);let l=RS(AS(s));return new pn(l,a,r)}function LS(t,n,e){let i=Object.create(null);return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=LS(o,n,e)}),new Oe(t.segments,i)}var Om=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&Am(i[0]))throw new M(4003,!1);let r=i.find(nc);if(r&&r!==T1(i))throw new M(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function Z1(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new Om(!0,0,t);let n=0,e=!1,i=t.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([l,c])=>{s[l]=typeof c=="string"?c.split("/"):c}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,l)=>{l==0&&s==="."||(l==0&&s===""?e=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new Om(e,n,i)}var Ba=class{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i}};function X1(t,n,e){if(t.isAbsolute)return new Ba(n,!0,0);if(!e)return new Ba(n,!1,NaN);if(e.parent===null)return new Ba(e,!0,0);let i=Am(t.commands[0])?0:1,r=e.segments.length-1+i;return Q1(e,r,t.numberOfDoubleDots)}function Q1(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new M(4005,!1);r=i.segments.length}return new Ba(i,!1,r-o)}function J1(t){return nc(t[0])?t[0].outlets:{[ge]:t}}function VS(t,n,e){if(t??=new Oe([],{}),t.segments.length===0&&t.hasChildren())return Ql(t,n,e);let i=eP(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new Oe(t.segments.slice(0,i.pathIndex),{});return o.children[ge]=new Oe(t.segments.slice(i.pathIndex),t.children),Ql(o,0,r)}else return i.match&&r.length===0?new Oe(t.segments,{}):i.match&&!t.hasChildren()?hv(t,n,e):i.match?Ql(t,0,r):hv(t,n,e)}function Ql(t,n,e){if(e.length===0)return new Oe(t.segments,{});{let i=J1(e),r=Object.create(null);if(Object.keys(i).some(o=>o!==ge)&&t.children[ge]&&t.numberOfChildren===1&&t.children[ge].segments.length===0){let o=Ql(t.children[ge],n,e);return new Oe(t.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=VS(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new Oe(t.segments,r)}}function eP(t,n,e){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let a=t.segments[r],s=e[i];if(nc(s))break;let l=`${s}`,c=i<e.length-1?e[i+1]:null;if(r>0&&l===void 0)break;if(l&&c&&typeof c=="object"&&c.outlets===void 0){if(!yS(l,c,a))return o;i+=2}else{if(!yS(l,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function hv(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(nc(o)){let l=tP(o.outlets);return new Oe(i,l)}if(r===0&&Am(e[0])){let l=t.segments[n];i.push(new Dr(l.path,vS(e[0]))),r++;continue}let a=nc(o)?o.outlets[ge]:`${o}`,s=r<e.length-1?e[r+1]:null;a&&s&&Am(s)?(i.push(new Dr(a,vS(s))),r+=2):(i.push(new Dr(a,{})),r++)}return new Oe(i,{})}function tP(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=hv(new Oe([],{}),0,i))}),n}function vS(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function yS(t,n,e){return t==e.path&&pi(n,e.parameters)}var Pm=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new Io(this.rootInjector)}resetChildren(){this.children=new Io(this.rootInjector)}},Io=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new Pm(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(z(ze))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Fm=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=gv(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=gv(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=bv(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return bv(n,this._root).map(e=>e.value)}};function gv(t,n){if(t===n.value)return n;for(let e of n.children){let i=gv(t,e);if(i)return i}return null}function bv(t,n){if(t===n.value)return[n];for(let e of n.children){let i=bv(t,e);if(i.length)return i.unshift(n),i}return[]}var Kt=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function ja(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var ic=class extends Fm{snapshot;constructor(n,e){super(n),this.snapshot=e,Mv(this,n)}toString(){return this.snapshot.toString()}};function jS(t,n){let e=nP(t,n),i=new Ye([new Dr("",{})]),r=new Ye({}),o=new Ye({}),a=new Ye({}),s=new Ye(""),l=new Ui(i,r,a,s,o,ge,t,e.root);return l.snapshot=e.root,new ic(new Kt(l,[]),e)}function nP(t,n){let e={},i={},r={},a=new za([],e,r,"",i,ge,t,null,{},n);return new rc("",new Kt(a,[]))}var Ui=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,i,r,o,a,s,l){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(ae(c=>c[dc]))??Q(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(ae(n=>Mo(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(ae(n=>Mo(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}},iP="always";function Ev(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:Object.keys(t.params).length===0?n.params:Object.freeze(x(x({},n.params),t.params)),data:Object.freeze(x(x({},n.data),t.data)),resolve:x(x(x(x({},t.data),n.data),r?.data),t._resolvedData)}:i={params:Object.freeze(x({},t.params)),data:Object.freeze(x({},t.data)),resolve:x(x({},t.data),t._resolvedData??{})},r&&HS(r)&&(i.resolve[dc]=r.title),i}var za=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[dc]}constructor(n,e,i,r,o,a,s,l,c,d){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=l,this._resolve=c,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Mo(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Mo(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${e}')`}},rc=class extends Fm{url;constructor(n,e){super(e),this.url=n,Mv(this,e)}toString(){return BS(this._root)}};function Mv(t,n){n.value._routerState=t,n.children.forEach(e=>Mv(t,e))}function BS(t){let n=t.children.length>0?` { ${t.children.map(BS).join(", ")} } `:"";return`${t.value}${n}`}function cv(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,pi(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),pi(n.params,e.params)||t.paramsSubject.next(e.params),N1(n.url,e.url)||t.urlSubject.next(e.url),pi(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function vv(t,n){let e=pi(t.params,n.params)&&P1(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||vv(t.parent,n.parent))}function HS(t){return typeof t.title=="string"||t.title===null}var zS=new _(""),uc=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=ge;activateEvents=new U;deactivateEvents=new U;attachEvents=new U;detachEvents=new U;routerOutletData=en();parentContexts=u(Io);location=u(Xe);changeDetector=u(He);inputBinder=u(Km,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new M(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new M(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new M(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,i){if(this.isActivated)throw new M(4013,!1);this._activatedRoute=e;let r=this.location,a=e.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,l=new yv(e,s,r.injector,this.routerOutletData);this.activated=r.createComponent(a,{index:r.length,injector:l,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Ie]})}return t})(),yv=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r}get(n,e){return n===Ui?this.route:n===Io?this.childContexts:n===zS?this.outletData:this.parent.get(n,e)}},Km=new _("");var Iv=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&ue(0,"router-outlet")},dependencies:[uc],encapsulation:2,changeDetection:1})}return t})();function kv(t){let n=t.children&&t.children.map(kv),e=n?re(x({},t),{children:n}):x({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==ge&&(e.component=Iv),e}var Jl="imperative",kt=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(kt||{}),hn=class{id;url;constructor(n,e){this.id=n,this.url=e}},ko=class extends hn{type=kt.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},hi=class extends hn{urlAfterRedirects;type=kt.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Ot=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(Ot||{}),oc=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(oc||{}),En=class extends hn{reason;code;type=kt.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function US(t){return t instanceof En&&(t.code===Ot.Redirect||t.code===Ot.SupersededByNewNavigation)}var $i=class extends hn{reason;code;type=kt.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}},No=class extends hn{error;target;type=kt.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},ac=class extends hn{urlAfterRedirects;state;type=kt.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Lm=class extends hn{urlAfterRedirects;state;type=kt.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Vm=class extends hn{urlAfterRedirects;state;shouldActivate;type=kt.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},jm=class extends hn{urlAfterRedirects;state;type=kt.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Bm=class extends hn{urlAfterRedirects;state;type=kt.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Hm=class{route;type=kt.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},zm=class{route;type=kt.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},Um=class{snapshot;type=kt.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},$m=class{snapshot;type=kt.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Wm=class{snapshot;type=kt.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Gm=class{snapshot;type=kt.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var Ua=class{},sc=class{},$a=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function rP(t){return!(t instanceof Ua)&&!(t instanceof $a)&&!(t instanceof sc)}function oP(t,n,e){let i=new Set,r=lc(t,n._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new ic(r,n)}}function lc(t,n,e,i){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let r=e.value;r._setPending(n.value);let o=aP(t,n,e,i);return new Kt(r,o)}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let s=a.route;return s.value._setPending(n.value),s.children=n.children.map(l=>lc(t,l,void 0,i)),s}}let r=sP(n.value);r._setPending(n.value),i.add(r);let o=n.children.map(a=>lc(t,a,void 0,i));return new Kt(r,o)}}function aP(t,n,e,i){return n.children.map(r=>{for(let o of e.children)if(t.shouldReuseRoute(r.value,o.value.snapshot))return lc(t,r,o,i);return lc(t,r,void 0,i)})}function sP(t){return new Ui(new Ye(t.url),new Ye(t.params),new Ye(t.queryParams),new Ye(t.fragment),new Ye(t.data),t.outlet,t.component,t)}var To=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(n,e){super(),this.redirectTo=n,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}},$S="ngNavigationCancelingError";function ec(t,n){let{redirectTo:e,navigationBehaviorOptions:i}=Mr(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=WS(!1,Ot.Redirect);return r.url=e,r.navigationBehaviorOptions=i,r}function WS(t,n){let e=new Error(`NavigationCancelingError: ${t||""}`);return e[$S]=!0,e.cancellationCode=n,e}function lP(t){return GS(t)&&Mr(t.url)}function GS(t){return!!t&&t[$S]}var _v=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),cv(this.futureState.root),this.activateChildRoutes(e,i,n)}deactivateChildRoutes(n,e,i){let r=ja(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=ja(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.contexts;i.resetChildren(),this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=ja(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,i){let r=ja(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new Gm(o.value.snapshot))}),n.children.length&&this.forwardEvent(new $m(n.value.snapshot))}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(cv(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),cv(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},qm=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},Ha=class{component;route;constructor(n,e){this.component=n,this.route=e}};function cP(t,n,e){let i=t._root,r=n?n._root:null;return Xl(i,r,e,[i.value])}function dP(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function qa(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!ih(t)?t:n.get(t):i}function Xl(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=ja(n);return t.children.forEach(a=>{uP(a,o[a.value.outlet],e,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>tc(s,e.getContext(a),e,r)),r}function uP(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,s=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let l=mP(a,o,o.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new qm(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?Xl(t,n,s?s.children:null,i,r):Xl(t,n,e,i,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new Ha(s.outlet.component,a))}else a&&tc(n,s,e,r),r.canActivateChecks.push(new qm(i)),o.component?Xl(t,null,s?s.children:null,i,r):Xl(t,null,e,i,r);return r}function mP(t,n,e){if(typeof e=="function")return Ct(n._environmentInjector,()=>e(t,n));switch(e){case"pathParamsChange":return!Eo(t.url,n.url);case"pathParamsOrQueryParamsChange":return!Eo(t.url,n.url)||!pi(t.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!vv(t,n)||!pi(t.queryParams,n.queryParams);default:return!vv(t,n)}}function tc(t,n,e,i){let r=ja(t),o=t.value;Object.entries(r).forEach(([a,s])=>{o.component?n?tc(s,n.children.getContext(a),n.children,i):tc(s,null,null,i):tc(s,e?e.getContext(a):null,e,i)}),o.component?n&&n.outlet&&n.outlet.isActivated?i.canDeactivateChecks.push(new Ha(n.outlet.component,o)):i.canDeactivateChecks.push(new Ha(null,o)):i.canDeactivateChecks.push(new Ha(null,o))}function mc(t){return typeof t=="function"}function fP(t){return typeof t=="boolean"}function pP(t){return t&&mc(t.canLoad)}function hP(t){return t&&mc(t.canActivate)}function gP(t){return t&&mc(t.canActivateChild)}function bP(t){return t&&mc(t.canDeactivate)}function vP(t){return t&&mc(t.canMatch)}function qS(t){return t instanceof qr||t?.name==="EmptyError"}var Em=Symbol("INITIAL_VALUE");function Wa(){return vt(t=>an(t.map(n=>n.pipe(Dt(1),Et(Em)))).pipe(ae(n=>{for(let e of n)if(e!==!0){if(e===Em)return Em;if(e===!1||yP(e))return e}return!0}),Se(n=>n!==Em),Dt(1)))}function yP(t){return Mr(t)||t instanceof To}function YS(t){return new oe(n=>{if(t.aborted){n.next(),n.complete();return}let e=()=>{n.next(),n.complete()};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function KS(t){return we(YS(t))}function _P(t){return Gt(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?Q(re(x({},n),{guardsResult:!0})):xP(o,e,i).pipe(Gt(a=>a&&fP(a)?wP(e,r,t):Q(a)),ae(a=>re(x({},n),{guardsResult:a})))})}function xP(t,n,e){return et(t).pipe(Gt(i=>MP(i.component,i.route,e,n)),Di(i=>i!==!0,!0))}function wP(t,n,e){return et(n).pipe(oa(i=>cr(SP(i.route.parent,e),CP(i.route,e),EP(t,i.path),DP(t,i.route))),Di(i=>i!==!0,!0))}function CP(t,n){return t!==null&&n&&n(new Wm(t)),Q(!0)}function SP(t,n){return t!==null&&n&&n(new Um(t)),Q(!0)}function DP(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return Q(!0);let i=e.map(r=>Yr(()=>{let o=n._environmentInjector,a=qa(r,o),s=hP(a)?a.canActivate(n,t):Ct(o,()=>a(n,t));return Ro(s).pipe(Di())}));return Q(i).pipe(Wa())}function EP(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>dP(o)).filter(o=>o!==null).map(o=>Yr(()=>{let a=o.guards.map(s=>{let l=o.node._environmentInjector,c=qa(s,l),d=gP(c)?c.canActivateChild(e,t):Ct(l,()=>c(e,t));return Ro(d).pipe(Di())});return Q(a).pipe(Wa())}));return Q(r).pipe(Wa())}function MP(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return Q(!0);let o=r.map(a=>{let s=n._environmentInjector,l=qa(a,s),c=bP(l)?l.canDeactivate(t,n,e,i):Ct(s,()=>l(t,n,e,i));return Ro(c).pipe(Di())});return Q(o).pipe(Wa())}function IP(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return Q(!0);let a=o.map(s=>{let l=qa(s,t),c=pP(l)?l.canLoad(n,e):Ct(t,()=>l(n,e)),d=Ro(c);return r?d.pipe(KS(r)):d});return Q(a).pipe(Wa(),ZS(i))}function ZS(t){return dd(Mt(n=>{if(typeof n!="boolean")throw ec(t,n)}),ae(n=>n===!0))}function kP(t,n,e,i,r,o){let a=n.canMatch;if(!a||a.length===0)return Q(!0);let s=a.map(l=>{let c=qa(l,t),d=vP(c)?c.canMatch(n,e,r):Ct(t,()=>c(n,e,r));return Ro(d).pipe(KS(o))});return Q(s).pipe(Wa(),ZS(i))}var fi=class t extends Error{name="NoMatch";segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}},cc=class t extends Error{urlTree;name="AbsoluteRedirect";constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function NP(t){throw new M(4e3,!1)}function TP(t){throw WS(!1,Ot.GuardRejected)}var xv=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[ge])throw NP(`${n.redirectTo}`);r=r.children[ge]}}async applyRedirectCommands(n,e,i,r,o){let a=await RP(e,r,o);if(a instanceof pn)throw new cc(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);if(a[0]==="/")throw new cc(s);return s}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new pn(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=e[s]}else i[r]=o}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),a=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{a[s]=this.createSegmentGroup(n,l,i,r)}),new Oe(o,a)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new M(4001,!1);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++}return n}};function RP(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return Nm(Ro(Ct(e,()=>i(n))))}function AP(t,n){return t.providers&&!t._injector&&(t._injector=Al(t.providers,n,`Route: ${t.path}`)),t._injector??n}function Kn(t){return t.outlet||ge}function OP(t,n){let e=t.filter(i=>Kn(i)===n);return e.push(...t.filter(i=>Kn(i)!==n)),e}var wv={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function XS(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function PP(t,n,e,i,r,o,a){let s=QS(t,n,e);if(!s.matched)return Q(s);let l=XS(o(s));return i=AP(n,i),kP(i,n,e,r,l,a).pipe(ae(c=>c===!0?s:x({},wv)))}function QS(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?x({},wv):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||wS)(e,t,n);if(!r)return x({},wv);let o={};Object.entries(r.posParams??{}).forEach(([s,l])=>{o[s]=l.path});let a=r.consumed.length>0?x(x({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function _S(t,n,e,i,r){return e.length>0&&VP(t,e,i,r)?{segmentGroup:new Oe(n,LP(i,new Oe(e,t.children))),slicedSegments:[]}:e.length===0&&jP(t,e,i)?{segmentGroup:new Oe(t.segments,FP(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new Oe(t.segments,t.children),slicedSegments:e}}function FP(t,n,e,i){let r={};for(let o of e)if(Zm(t,n,o)&&!i[Kn(o)]){let a=new Oe([],{});r[Kn(o)]=a}return x(x({},i),r)}function LP(t,n){let e={};e[ge]=n;for(let i of t)if(i.path===""&&Kn(i)!==ge){let r=new Oe([],{});e[Kn(i)]=r}return e}function VP(t,n,e,i){return e.some(r=>!Zm(t,n,r)||!(Kn(r)!==ge)?!1:!(i!==void 0&&Kn(r)===i))}function jP(t,n,e){return e.some(i=>Zm(t,n,i))}function Zm(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch==="full"?!1:e.path===""}function BP(t,n,e){return n.length===0&&!t.hasChildren()}var Cv=class{};async function HP(t,n,e,i,r,o,a,s){return new Sv(t,n,e,i,r,a,o,s).recognize()}var zP=31,Sv=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,e,i,r,o,a,s,l){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new xv(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(x({},this.urlTree.queryParams))}noMatchError(n){return new M(4002,`'${n.segmentGroup}'`)}async recognize(){let n=_S(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=await this.match(n),r=new Kt(i,e),o=new rc("",r),a=OS(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let e=new za([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),ge,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,ge,e),rootSnapshot:e}}catch(i){if(i instanceof cc)return this.absoluteRedirectCount++,this.absoluteRedirectCount>zP&&(this.allowRedirects=!1),this.urlTree=i.urlTree,this.queryParams=Object.freeze(x({},this.urlTree.queryParams)),this.match(i.urlTree.root);throw i instanceof fi?this.noMatchError(i):i}}async processSegmentGroup(n,e,i,r,o){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let a=await this.processSegment(n,e,i,i.segments,r,!0,o);return a instanceof Kt?[a]:[]}async processChildren(n,e,i,r){let o=[];for(let l of Object.keys(i.children))l==="primary"?o.unshift(l):o.push(l);let a=[];for(let l of o){let c=i.children[l],d=OP(e,l),m=await this.processSegment(n,d,c,c.segments,l,!0,r);m instanceof Kt&&a.push(m)}let s=JS(a);return UP(s),s}async processSegment(n,e,i,r,o,a,s){for(let l of e)try{return await this.processSegmentAgainstRoute(l._injector??n,e,l,i,r,o,a,s)}catch(c){if(c instanceof fi||qS(c))continue;throw c}if(BP(i,r))return new Cv;throw new fi(i)}async processSegmentAgainstRoute(n,e,i,r,o,a,s,l){if(Kn(i)!==a&&(a===ge||!Zm(r,o,i)||!i.children?.length&&!i.loadChildren||o.length===0&&!r.hasChildren()))throw new fi(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,a,l);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,a,l);throw new fi(r)}async expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,a,s){let{matched:l,parameters:c,consumedSegments:d,positionalParamSegments:m,remainingSegments:p}=QS(e,r,o);if(!l)throw new fi(e);let f=this.createSnapshot(n,r,o,c,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let v=await this.applyRedirects.applyRedirectCommands(d,r.redirectTo,m,XS(f),n),C=await this.applyRedirects.lineralizeSegments(r,v);return this.processSegment(n,i,e,C.concat(p),a,!1,s)}createSnapshot(n,e,i,r,o){let a=new za(i,r,this.queryParams,this.urlTree.fragment,GP(e),Kn(e),e.component??e._loadedComponent??null,e,qP(e),n),s=Ev(a,o,this.paramsInheritanceStrategy);return a.params=s.params,a.data=s.data,a}async matchSegmentAgainstRoute(n,e,i,r,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=Je=>this.createSnapshot(n,i,Je.consumedSegments,Je.parameters,a),l=await Nm(PP(e,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(e.children={}),!l?.matched)throw new fi(e);n=i._injector??n;let{routes:c}=await this.getChildConfig(n,i,r),d=i._loadedInjector??n,{parameters:m,consumedSegments:p,remainingSegments:f}=l,v=this.createSnapshot(n,i,p,m,a),{segmentGroup:C,slicedSegments:E}=_S(e,p,f,c,o),T=Kn(i)===o;if(T&&E.length===0&&C.hasChildren()){let Je=await this.processChildren(d,c,C,v);return new Kt(v,Je)}if(T&&c.length===0&&E.length===0)return new Kt(v,[]);let Z=await this.processSegment(d,c,C,E,T?ge:o,!0,v);if(!T&&!(Z instanceof Kt))throw new fi(e);return new Kt(v,Z instanceof Kt?[Z]:[])}async getChildConfig(n,e,i){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Nm(IP(n,e,i,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw TP(e)}return{routes:[],injector:n}}};function UP(t){t.sort((n,e)=>n.value.outlet===ge?-1:e.value.outlet===ge?1:n.value.outlet.localeCompare(e.value.outlet))}function $P(t){let n=t.value.routeConfig;return n&&n.path===""}function JS(t){let n=[],e=new Set;for(let r of t){if(!$P(r)){n.push(r);continue}let o=n.find(a=>r.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...r.children),e.add(o)):n.push(r)}for(let r of e){let o=JS(r.children);n.push(new Kt(r.value,o))}let i=n.filter(r=>!e.has(r));return WP(i),i}function WP(t){let n=Object.create(null);t.forEach(e=>{let i=n[e.value.outlet];if(i){let r=i.url.map(a=>a.toString()).join("/"),o=e.value.url.map(a=>a.toString()).join("/");throw new M(4006,!1)}n[e.value.outlet]=e.value})}function GP(t){return t.data||{}}function qP(t){return t.resolve||{}}function YP(t,n,e,i,r,o,a){return Gt(async s=>{let{state:l,tree:c}=await HP(t,n,e,i,s.extractedUrl,r,o,a);return re(x({},s),{targetSnapshot:l,urlAfterRedirects:c})})}function KP(t){return Gt(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return Q(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let l of eD(s))o.add(l);let a=0;return et(o).pipe(oa(s=>r.has(s)?ZP(s,e,t):(s.data=Ev(s,s.parent,t).resolve,Q(void 0))),Mt(()=>a++),Vd(1),Gt(s=>a===o.size?Q(n):it))})}function eD(t){let n=t.children.map(e=>eD(e)).flat();return[t,...n]}function ZP(t,n,e){let i=t.routeConfig,r=t._resolve;return i?.title!==void 0&&!HS(i)&&(r[dc]=i.title),Yr(()=>(t.data=Ev(t,t.parent,e).resolve,XP(r,t,n).pipe(ae(o=>(t._resolvedData=o,t.data=x(x({},t.data),o),null)))))}function XP(t,n,e){let i=uv(t);if(i.length===0)return Q({});let r={};return et(i).pipe(Gt(o=>QP(t[o],n,e).pipe(Di(),Mt(a=>{if(a instanceof To)throw ec(new Er,a);r[o]=a}))),Vd(1),ae(()=>r),Kr(o=>qS(o)?it:$s(o)))}function QP(t,n,e){let i=n._environmentInjector,r=qa(t,i),o=r.resolve?r.resolve(n,e):Ct(i,()=>r(n,e));return Ro(o)}var tD=new _("");function Dv(t){return vt(n=>{let e=t(n);return e?et(e).pipe(ae(()=>n)):Q(n)})}var Nv=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===ge);return i}getResolvedTitleForRoute(e){return e.data[dc]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>u(nD)})}return t})(),nD=(()=>{class t extends Nv{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||t)(z(fS))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Ya=new _("",{factory:()=>({})}),fc=new _(""),iD=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(Eb);async loadComponent(e,i){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await SS(Ct(e,()=>i.loadComponent())),a=await oD(Fb(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}})();return this.componentLoaders.set(i,r),r}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await rD(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}})();return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();async function rD(t,n,e,i){let r=await SS(Ct(e,()=>t.loadChildren())),o=await oD(Fb(r)),a;o instanceof Xu||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),i&&i(t);let s,l,c=!1,d;return Array.isArray(a)?(l=a,c=!0):(s=a.create(e).injector,d=a,l=s.get(fc,[],{optional:!0,self:!0}).flat()),{routes:l.map(kv),injector:s,factory:d}}async function oD(t){return t}var Xm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>u(JP)})}return t})(),JP=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),aD=new _("");var eF=()=>{},sD=new _(""),lD=(()=>{class t{currentNavigation=R(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=R(null);events=new D;transitionAbortWithErrorSubject=new D;configLoader=u(iD);environmentInjector=u(ze);destroyRef=u(pt);urlSerializer=u(Ga);rootContexts=u(Io);location=u(Sr);inputBindingEnabled=u(Km,{optional:!0})!==null;titleStrategy=u(Nv);options=u(Ya,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||iP;urlHandlingStrategy=u(Xm);createViewTransition=u(aD,{optional:!0});navigationErrorHandler=u(sD,{optional:!0});routerResourcesFeature=u(tD,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Q(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new Hm(r)),i=r=>this.events.next(new zm(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;ve(()=>{this.transitions?.next(re(x({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Ye(null),this.transitions.pipe(Se(i=>i!==null),vt(i=>{let r=!0,o=!1,a=new AbortController,s=()=>!o&&this.currentTransition?.id===i.id;return Q(i).pipe(vt(l=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",Ot.SupersededByNewNavigation),it;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl=="string"?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:c?re(x({},c),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!=="reload")return this.events.next(new $i(l.id,this.urlSerializer.serialize(l.rawUrl),"",oc.IgnoredSameUrlNavigation)),l.resolve(!1),it;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return Q(l).pipe(vt(p=>(this.events.next(new ko(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?it:Promise.resolve(p))),YP(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),Mt(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(f=>(f.finalUrl=p.urlAfterRedirects,f)),this.events.next(new sc)}),vt(p=>et(i.routesRecognizeHandler.deferredHandle??Q(void 0)).pipe(ae(()=>p))),Mt(()=>{let p=new ac(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:p,extractedUrl:f,source:v,restoredState:C,extras:E}=l,T=new ko(p,this.urlSerializer.serialize(f),v,C);this.events.next(T);let Z=jS(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=re(x({},l),{targetSnapshot:Z,urlAfterRedirects:f,extras:re(x({},E),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(Je=>(Je.finalUrl=f,Je)),Q(i)}else return this.events.next(new $i(l.id,this.urlSerializer.serialize(l.extractedUrl),"",oc.IgnoredByUrlHandlingStrategy)),l.resolve(!1),it}),ae(l=>{let c=new Lm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(c),this.currentTransition=i=re(x({},l),{guards:cP(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),i}),_P(l=>this.events.next(l)),vt(l=>{if(i.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!="boolean")throw ec(this.urlSerializer,l.guardsResult);let c=new Vm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(c),!s())return it;if(!l.guardsResult)return this.cancelNavigationTransition(l,"",Ot.GuardRejected),it;if(l.guards.canActivateChecks.length===0)return Q(l);let d=new jm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(d),!s())return it;let m=!1;return Q(l).pipe(KP(this.paramsInheritanceStrategy),Mt({next:()=>{m=!0;let p=new Bm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)},complete:()=>{m||this.cancelNavigationTransition(l,"",Ot.NoDataFromResolver)}}))}),Dv(l=>{let c=m=>{let p=[];if(m.routeConfig?._loadedComponent)m.component=m.routeConfig?._loadedComponent;else if(m.routeConfig?.loadComponent){let f=m._environmentInjector;p.push(this.configLoader.loadComponent(f,m.routeConfig).then(v=>{m.component=v}))}for(let f of m.children)p.push(...c(f));return p},d=c(l.targetSnapshot.root);return d.length===0?Q(l):et(Promise.all(d).then(()=>l))}),vt(l=>{let{newlyCreatedRoutes:c,state:d}=oP(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=i=l=re(x({},l),{targetRouterState:d,newlyCreatedRoutes:c}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),Q(l)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(l=>l),Dv(()=>this.afterPreactivation()),vt(()=>{let{currentSnapshot:l,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,l.root,c.root,i.hasUAVisualTransition);return d?et(d).pipe(ae(()=>i)):Q(i)}),Dt(1),vt(l=>{r=!1,this.events.next(new Ua);let c=i.beforeActivateHandler.deferredHandle;return c?et(c.then(()=>l)):Q(l)}),Mt(l=>{new _v(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s()&&(cD(l.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=eF,c)),this.lastSuccessfulNavigation.set(ve(this.currentNavigation)),this.events.next(new hi(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),we(YS(a.signal).pipe(Se(()=>!o&&r),Mt(()=>{this.cancelNavigationTransition(i,a.signal.reason+"",Ot.Aborted)}))),Mt({complete:()=>{o=!0}}),we(this.transitionAbortWithErrorSubject.pipe(Mt(l=>{throw l}))),ri(()=>{a.abort(),o||this.cancelNavigationTransition(i,"",Ot.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Kr(l=>{if(o=!0,xS(i),this.destroyed)return i.resolve(!1),it;if(l instanceof To&&(l=ec(this.urlSerializer,l)),GS(l))this.events.next(new En(i.id,this.urlSerializer.serialize(i.extractedUrl),l.message,l.cancellationCode)),lP(l)?this.events.next(new $a(l.url,l.navigationBehaviorOptions)):i.resolve(!1);else{let c=new No(i.id,this.urlSerializer.serialize(i.extractedUrl),l,i.targetSnapshot??void 0);try{let d=Ct(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof To){let{message:m,cancellationCode:p}=ec(this.urlSerializer,d);this.events.next(new En(i.id,this.urlSerializer.serialize(i.extractedUrl),m,p)),this.events.next(new $a(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(c),l}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return it}))}))}cancelNavigationTransition(e,i,r){xS(e);let o=new En(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=ve(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function tF(t){return t!==Jl}function xS(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;cD(t.targetRouterState)}function cD(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var dD=new _("");var uD=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>u(nF)})}return t})(),Ym=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}},nF=(()=>{class t extends Ym{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Qm=(()=>{class t{urlSerializer=u(Ga);options=u(Ya,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(Sr);urlHandlingStrategy=u(Xm);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new pn;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,a=r??o;return a instanceof pn?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=jS(null,u(ze));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>u(iF)})}return t})(),iF=(()=>{class t extends Qm{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0},i.hasUAVisualTransition)})})}handleRouterEvent(e,i){e instanceof ko?this.updateStateMemento():e instanceof $i?this.commitTransition(i):e instanceof ac?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof Ua?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof En?US(e)?e.code===Ot.Redirect&&this.routerState===i.targetRouterState&&this.resetInternalState(i):this.restoreHistory(i):e instanceof No?this.restoreHistory(i,!0):e instanceof hi&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(e)||a){let l=this.browserPageId,c=x(x({},s),this.generateNgRouterState(o,l,i));this.location.replaceState(e,"",c)}else{let l=x(x({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",l)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?x({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):x({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Tv(t,n){t.events.pipe(Se(e=>e instanceof hi||e instanceof En||e instanceof No||e instanceof $i),ae(e=>e instanceof hi||e instanceof $i?0:(e instanceof En?e.code===Ot.Redirect||e.code===Ot.SupersededByNewNavigation:!1)?2:1),Se(e=>e!==2),Dt(1)).subscribe(()=>{n()})}var Ka=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(em);stateManager=u(Qm);options=u(Ya,{optional:!0})||{};pendingTasks=u(Ri);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(lD);urlSerializer=u(Ga);location=u(Sr);urlHandlingStrategy=u(Xm);injector=u(ze);_events=new D;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(uD);injectorCleanup=u(dD,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(fc,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(Km,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new le;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=ve(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof En&&i.code!==Ot.Redirect&&i.code!==Ot.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof hi)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof $a){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),l=x({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||tF(r.source)},a);this.scheduleNavigation(s,Jl,null,l,r.hasUAVisualTransition,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}rP(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),Jl,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o,a)=>{this.navigateToSyncWithBrowser(e,r,i,o,a)})}navigateToSyncWithBrowser(e,i,r,o,a){let s=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=re(x({},o),{browserUrl:e})),r){let d=x({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(o.state=d)}let c=this.parseUrl(l);this.scheduleNavigation(c,i,s,o,a).catch(d=>{this.disposed||this.injector.get(dn)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return ve(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(kv),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:l}=i,c=l?this.currentUrlTree.fragment:a,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=x(x({},this.currentUrlTree.queryParams),o);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=o||null}d!==null&&(d=this.removeEmptyProps(d));let m;try{let p=r?r.snapshot:this.routerState.snapshot.root;m=PS(p)}catch{(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),m=this.currentUrlTree.root}return FS(m,e,d,c??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=Mr(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,Jl,null,i)}navigate(e,i={skipLocationChange:!1}){return rF(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Pn(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=x({},ES):i===!1?r=x({},Tm):r=x(x({},Tm),i),Mr(e))return mv(this.currentUrlTree,e,r);let o=this.parseUrl(e);return mv(this.currentUrlTree,o,r)}removeEmptyProps(e){return Object.entries(e).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(e,i,r,o,a,s){if(this.disposed)return Promise.resolve(!1);let l,c,d;s?(l=s.resolve,c=s.reject,d=s.promise):d=new Promise((p,f)=>{l=p,c=f});let m=this.pendingTasks.add();return Tv(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:l,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function rF(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new M(4008,!1)}var sF=(()=>{class t{router=u(Ka);stateManager=u(Qm);fragment=R("");queryParams=R({});path=R("");serializer=u(Ga);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof hi&&this.updateState()})}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new pn(i)))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Jm=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=u(new Sn("href"),{optional:!0});reactiveHref=sm(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i==="preserve"||i==="merge";return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return ve(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return ve(this._target)}_target=R(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return ve(this._queryParams)}_queryParams=R(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return ve(this._fragment)}_fragment=R(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return ve(this._queryParamsHandling)}_queryParamsHandling=R(void 0);set state(e){this._state.set(e)}get state(){return ve(this._state)}_state=R(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return ve(this._info)}_info=R(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return ve(this._relativeTo)}_relativeTo=R(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return ve(this._preserveFragment)}_preserveFragment=R(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return ve(this._skipLocationChange)}_skipLocationChange=R(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return ve(this._replaceUrl)}_replaceUrl=R(!1);browserUrl=en(void 0);isAnchorElement;onChanges=new D;applicationErrorHandler=u(dn);options=u(Ya,{optional:!0});reactiveRouterState=u(sF);constructor(e,i,r,o,a,s){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let l=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=l==="a"||l==="area"||!!(typeof customElements=="object"&&customElements.get(l)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=R(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Mr(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(e,i,r,o,a){let s=this.urlTree;if(s===null||this.isAnchorElement&&(e!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let l=this.browserUrl(),c=x({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},l!==void 0&&{browserUrl:l});return this.router.navigateByUrl(s,c)?.catch(d=>{this.applicationErrorHandler(d)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:Mr(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return ve(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(q(Ka),q(Ui),Dl("tabindex"),q(Ae),q(A),q(Oa))};static \u0275dir=w({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&J("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&_e("href",r.reactiveHref(),Kg)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",O],skipLocationChange:[2,"skipLocationChange","skipLocationChange",O],replaceUrl:[2,"replaceUrl","replaceUrl",O],browserUrl:[1,"browserUrl"],routerLink:"routerLink"},features:[Ie]})}return t})();var lF=new _("");function Rv(t,...n){return Fn([{provide:fc,multi:!0,useValue:t},{provide:Ui,useFactory:cF},{provide:Ol,multi:!0,useFactory:dF},n.map(e=>e.\u0275providers)])}function cF(){return u(Ka).routerState.root}function dF(){let t=u(se);return n=>{let e=t.get(Jt);if(n!==e.components[0])return;let i=t.get(Ka),r=t.get(uF);t.get(mF)===1&&i.initialNavigation(),t.get(fF,null,{optional:!0})?.setUpPreloading(),t.get(lF,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var uF=new _("",{factory:()=>new D}),mF=new _("",{factory:()=>1});var fF=new _("");function Ao(t){return t.buttons===0||t.detail===0}function Oo(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Av;function mD(){if(Av==null){let t=typeof document<"u"?document.head:null;Av=!!(t&&(t.createShadowRoot||t.attachShadow))}return Av}function Ov(t){if(mD()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Pt(t){if(t.composedPath)try{return t.composedPath()[0]}catch{}return t.target}var Pv;try{Pv=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Pv=!1}var De=(()=>{class t{_platformId=u(fo);isBrowser=this._platformId?$C(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Pv)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var pc;function fD(){if(pc==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>pc=!0}))}finally{pc=pc||!1}return pc}function Za(t){return fD()?t:!!t.capture}function gi(t,n=0){return ef(t)?Number(t):arguments.length===2?n:0}function ef(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function Zt(t){return t instanceof A?t.nativeElement:t}var pD=new _("cdk-input-modality-detector-options"),hD={ignoreKeys:[18,17,224,91,16]},gD=650,Fv={passive:!0,capture:!0},bD=(()=>{class t{_platform=u(De);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Ye(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Pt(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<gD||(this._modality.next(Ao(e)?"keyboard":"mouse"),this._mostRecentTarget=Pt(e))};_onTouchstart=e=>{if(Oo(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Pt(e)};constructor(){let e=u(B),i=u($),r=u(pD,{optional:!0});if(this._options=x(x({},hD),r),this.modalityDetected=this._modality.pipe(qs(1)),this.modalityChanged=this.modalityDetected.pipe(Ld()),this._platform.isBrowser){let o=u(xt).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Fv),o.listen(i,"mousedown",this._onMousedown,Fv),o.listen(i,"touchstart",this._onTouchstart,Fv)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),hc=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(hc||{}),vD=new _("cdk-focus-monitor-default-options"),tf=Za({passive:!0,capture:!0}),Mn=(()=>{class t{_ngZone=u(B);_platform=u(De);_inputModalityDetector=u(bD);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=u($);_stopInputModalityDetector=new D;constructor(){let e=u(vD,{optional:!0});this._detectionMode=e?.detectionMode||hc.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=Pt(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=Zt(e);if(!this._platform.isBrowser||r.nodeType!==1)return Q();let o=Ov(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new D,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=Zt(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let o=Zt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,i,l)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===hc.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===hc.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?gD:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),o=Pt(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,tf),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,tf)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(we(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,tf),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,tf),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var nf=new WeakMap,dt=(()=>{class t{_appRef;_injector=u(se);_environmentInjector=u(ze);load(e){let i=this._appRef=this._appRef||this._injector.get(Jt),r=nf.get(i);r||(r={loaders:new Set,refs:[]},nf.set(i,r),i.onDestroy(()=>{nf.get(i)?.refs.forEach(o=>o.destroy()),nf.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(dm(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var gc=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return t})(),rf;function pF(){if(rf===void 0&&(rf=null,typeof window<"u")){let t=window;if(t.trustedTypes!==void 0)try{rf=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return rf}function Po(t){return pF()?.createHTML(t)||t}function yD(t,n,e){let i=e.sanitize(Te.HTML,n);t.innerHTML=Po(i||"")}function Xa(t){return Array.isArray(t)?t:[t]}var _D=new Set,Fo,Qa=(()=>{class t{_platform=u(De);_nonce=u(vr,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):gF}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&hF(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function hF(t,n){if(!_D.has(t))try{Fo||(Fo=document.createElement("style"),n&&Fo.setAttribute("nonce",n),Fo.setAttribute("type","text/css"),document.head.appendChild(Fo)),Fo.sheet&&(Fo.sheet.insertRule(`@media ${t.replace(/[{}]/g,"")} {body{ }}`,0),_D.add(t))}catch(e){console.error(e)}}function gF(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var Lv=(()=>{class t{_mediaMatcher=u(Qa);_zone=u(B);_queries=new Map;_destroySubject=new D;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return xD(Xa(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=xD(Xa(e)).map(a=>this._registerQuery(a).observable),o=an(r);return o=cr(o.pipe(Dt(1)),o.pipe(qs(1),Zr(0))),o.pipe(ae(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let i=this._mediaMatcher.matchMedia(e),o={observable:new oe(a=>{let s=l=>this._zone.run(()=>a.next(l));return i.addListener(s),()=>{i.removeListener(s)}}).pipe(Et(i),ae(({matches:a})=>({query:e,matches:a})),we(this._destroySubject)),mql:i};return this._queries.set(e,o),o}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function xD(t){return t.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}function bF(t){if(t.type==="characterData"&&t.target instanceof Comment)return!0;if(t.type==="childList"){for(let n=0;n<t.addedNodes.length;n++)if(!(t.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<t.removedNodes.length;n++)if(!(t.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var wD=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),CD=(()=>{class t{_mutationObserverFactory=u(wD);_observedElements=new Map;_ngZone=u(B);ngOnDestroy(){this._observedElements.forEach((e,i)=>this._cleanupObserver(i))}observe(e){let i=Zt(e);return new oe(r=>{let a=this._observeElement(i).pipe(ae(s=>s.filter(l=>!bF(l))),Se(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(i)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let i=new D,r=this._mutationObserverFactory.create(o=>i.next(o));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:i,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:i,stream:r}=this._observedElements.get(e);i&&i.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),SD=(()=>{class t{_contentObserver=u(CD);_elementRef=u(A);event=new U;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=gi(e),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(Zr(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",O],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return t})(),Ja=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({providers:[wD]})}return t})();var MD=new _("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),ID=new _("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),vF=0,jv=(()=>{class t{_ngZone=u(B);_defaultOptions=u(ID,{optional:!0});_liveElement;_document=u($);_sanitizer=u(Kl);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=u(MD,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...i){let r=this._defaultOptions,o,a;return i.length===1&&typeof i[0]=="number"?a=i[0]:[o,a]=i,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:"polite"),a==null&&r&&(a=r.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:yD(this._liveElement,e,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",i=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let o=0;o<i.length;o++)i[o].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${vF++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let o=i[r],a=o.getAttribute("aria-owns");a?a.indexOf(e)===-1&&o.setAttribute("aria-owns",a+" "+e):o.setAttribute("aria-owns",e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var Ir=(function(t){return t[t.NONE=0]="NONE",t[t.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",t[t.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",t})(Ir||{}),DD="cdk-high-contrast-black-on-white",ED="cdk-high-contrast-white-on-black",Vv="cdk-high-contrast-active",kD=(()=>{class t{_platform=u(De);_hasCheckedHighContrastMode=!1;_document=u($);_breakpointSubscription;constructor(){this._breakpointSubscription=u(Lv).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return Ir.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let i=this._document.defaultView||window,r=i&&i.getComputedStyle?i.getComputedStyle(e):null,o=(r&&r.backgroundColor||"").replace(/ /g,"");switch(e.remove(),o){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return Ir.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return Ir.BLACK_ON_WHITE}return Ir.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(Vv,DD,ED),this._hasCheckedHighContrastMode=!0;let i=this.getHighContrastMode();i===Ir.BLACK_ON_WHITE?e.add(Vv,DD):i===Ir.WHITE_ON_BLACK&&e.add(Vv,ED)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Bv=(()=>{class t{constructor(){u(kD)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[Ja]})}return t})();var yF=200,of=class{_letterKeyStream=new D;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new D;selectedItem=this._selectedItem;constructor(n,e){let i=typeof e?.debounceInterval=="number"?e.debounceInterval:yF;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(i)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(Mt(e=>this._pressedLetters.push(e)),Zr(n),Se(()=>this._pressedLetters.length>0),ae(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let i=1;i<this._items.length+1;i++){let r=(this._selectedItemIndex+i)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function $t(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var es=class{_items;_activeItemIndex=R(-1);_activeItem=R(null);_wrap=!1;_typeaheadSubscription=le.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof zn?this._itemChangesSubscription=n.changes.subscribe(i=>this._itemsChanged(i.toArray())):Bt(n)&&(this._effectRef=un(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new D;change=new D;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new of(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:i=>this._skipPredicateFn(i)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(i=>{this.setActiveItem(i)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(r||$t(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),i=typeof n=="number"?n:e.indexOf(n),r=e[i];this._activeItem.set(r??null),this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let i=1;i<=e.length;i++){let r=(this._activeItemIndex()+n*i+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let i=this._getItemsArray();if(i[n]){for(;this._skipPredicateFn(i[n]);)if(n+=e,!i[n])return;this.setActiveItem(n)}}_getItemsArray(){return Bt(this._items)?this._items():this._items instanceof zn?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let i=n.indexOf(e);i>-1&&i!==this._activeItemIndex()&&(this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i))}}};var xc=class extends es{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var Lo=class extends es{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var TD=new Map,ut=class t{_appId=u(Ai);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let i=TD.get(n);return i===void 0?i=0:i++,TD.set(n,i),`${n}${e?t._infix+"-":""}${i}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})};var AD=" ";function _F(t,n,e){let i=sf(t,n);e=e.trim(),!i.some(r=>r.trim()===e)&&(i.push(e),t.setAttribute(n,i.join(AD)))}function xF(t,n,e){let i=sf(t,n);e=e.trim();let r=i.filter(o=>o!==e);r.length?t.setAttribute(n,r.join(AD)):t.removeAttribute(n)}function sf(t,n){return t.getAttribute(n)?.match(/\S+/g)??[]}var OD="cdk-describedby-message",af="cdk-describedby-host",zv=0,lf=(()=>{class t{_platform=u(De);_document=u($);_messageRegistry=new Map;_messagesContainer=null;_id=`${zv++}`;constructor(){u(dt).load(gc),this._id=u(Ai)+"-"+zv++}describe(e,i,r){if(!this._canBeDescribed(e,i))return;let o=Hv(i,r);typeof i!="string"?(RD(i,this._id),this._messageRegistry.set(o,{messageElement:i,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(i,r),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,i,r){if(!i||!this._isElementNode(e))return;let o=Hv(i,r);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof i=="string"){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${af}="${this._id}"]`);for(let i=0;i<e.length;i++)this._removeCdkDescribedByReferenceIds(e[i]),e[i].removeAttribute(af);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,i){let r=this._document.createElement("div");RD(r,this._id),r.textContent=e,i&&r.setAttribute("role",i),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(Hv(e,i),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",i=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<i.length;o++)i[o].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let i=sf(e,"aria-describedby").filter(r=>r.indexOf(OD)!=0);e.setAttribute("aria-describedby",i.join(" "))}_addMessageReference(e,i){let r=this._messageRegistry.get(i);_F(e,"aria-describedby",r.messageElement.id),e.setAttribute(af,this._id),r.referenceCount++}_removeMessageReference(e,i){let r=this._messageRegistry.get(i);r.referenceCount--,xF(e,"aria-describedby",r.messageElement.id),e.removeAttribute(af)}_isElementDescribedByMessage(e,i){let r=sf(e,"aria-describedby"),o=this._messageRegistry.get(i),a=o&&o.messageElement.id;return!!a&&r.indexOf(a)!=-1}_canBeDescribed(e,i){if(!this._isElementNode(e))return!1;if(i&&typeof i=="object")return!0;let r=i==null?"":`${i}`.trim(),o=e.getAttribute("aria-label");return r?!o||o.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Hv(t,n){return typeof t=="string"?`${n||""}/${t}`:t}function RD(t,n){t.id||(t.id=`${OD}-${n}-${zv++}`)}var Vo;function PD(){if(Vo==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Vo=!1,Vo;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Vo=!0;else{let t=Element.prototype.scrollTo;t?Vo=!/\{\s*\[native code\]\s*\}/.test(t.toString()):Vo=!1}}return Vo}function Uv(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var ts,FD=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function $v(){if(ts)return ts;if(typeof document!="object"||!document)return ts=new Set(FD),ts;let t=document.createElement("input");return ts=new Set(FD.filter(n=>(t.setAttribute("type",n),t.type===n))),ts}var CF=new _("MATERIAL_ANIMATIONS"),LD=null;function SF(){return u(CF,{optional:!0})?.animationsDisabled||u(ml,{optional:!0})==="NoopAnimations"?"di-disabled":(LD??=u(Qa).matchMedia("(prefers-reduced-motion)").matches,LD?"reduced-motion":"enabled")}function nt(){return SF()!=="enabled"}function gt(t){return t==null?"":typeof t=="string"?t:`${t}px`}function Xt(t){return t!=null&&`${t}`!="false"}var In=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(In||{}),Wv=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=In.HIDDEN;constructor(n,e,i,r=!1){this._renderer=n,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},VD=Za({passive:!0,capture:!0}),Gv=class{_events=new Map;addHandler(n,e,i,r){let o=this._events.get(e);if(o){let a=o.get(i);a?a.add(r):o.set(i,new Set([r]))}else this._events.set(e,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,VD)})}removeHandler(n,e,i){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,VD)))}_delegateEventHandler=n=>{let e=Pt(n);e&&this._events.get(n.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(n))})}},wc={enterDuration:225,exitDuration:150},DF=800,jD=Za({passive:!0,capture:!0}),BD=["mousedown","touchstart"],HD=["mouseup","mouseleave","touchend","touchcancel"],EF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return t})(),jo=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Gv;constructor(n,e,i,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=Zt(i)),o&&o.get(dt).load(EF)}fadeInRipple(n,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=x(x({},wc),i.animation);i.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let a=i.radius||MF(n,e,r),s=n-r.left,l=e-r.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let m=window.getComputedStyle(d),p=m.transitionProperty,f=m.transitionDuration,v=p==="none"||f==="0s"||f==="0s, 0s"||r.width===0&&r.height===0,C=new Wv(this,d,i,v);d.style.transform="scale3d(1, 1, 1)",C.state=In.FADING_IN,i.persistent||(this._mostRecentTransientRipple=C);let E=null;return!v&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let T=()=>{E&&(E.fallbackTimer=null),clearTimeout(Je),this._finishRippleTransition(C)},Z=()=>this._destroyRipple(C),Je=setTimeout(Z,c+100);d.addEventListener("transitionend",T),d.addEventListener("transitioncancel",Z),E={onTransitionEnd:T,onTransitionCancel:Z,fallbackTimer:Je}}),this._activeRipples.set(C,E),(v||!c)&&this._finishRippleTransition(C),C}fadeOutRipple(n){if(n.state===In.FADING_OUT||n.state===In.HIDDEN)return;let e=n.element,i=x(x({},wc),n.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",n.state=In.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=Zt(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,BD.forEach(i=>{t._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{HD.forEach(e=>{this._triggerElement.addEventListener(e,this,jD)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===In.FADING_IN?this._startFadeOutTransition(n):n.state===In.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=In.VISIBLE,!i&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=In.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Ao(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+DF;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Oo(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===In.VISIBLE||n.config.terminateOnPointerUp&&n.state===In.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(BD.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(HD.forEach(e=>n.removeEventListener(e,this,jD)),this._pointerUpEventsRegistered=!1))}};function MF(t,n,e){let i=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(i*i+r*r)}var Cc=new _("mat-ripple-global-options"),cf=(()=>{class t{_elementRef=u(A);_animationsDisabled=nt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=u(B),i=u(De),r=u(Cc,{optional:!0}),o=u(se);this._globalOptions=r||{},this._rippleRenderer=new jo(this,e,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:x(x(x({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,x(x({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,x(x({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&Y("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var IF={capture:!0},kF=["focus","mousedown","mouseenter","touchstart"],qv="mat-ripple-loader-uninitialized",Yv="mat-ripple-loader-class-name",zD="mat-ripple-loader-centered",df="mat-ripple-loader-disabled",UD=(()=>{class t{_document=u($);_animationsDisabled=nt();_globalRippleOptions=u(Cc,{optional:!0});_platform=u(De);_ngZone=u(B);_injector=u(se);_eventCleanups;_hosts=new Map;constructor(){let e=u(xt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>kF.map(i=>e.listen(this._document,i,this._onInteraction,IF)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(qv,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(Yv))&&e.setAttribute(Yv,i.className||""),i.centered&&e.setAttribute(zD,""),i.disabled&&e.setAttribute(df,"")}setDisabled(e,i){let r=this._hosts.get(e);r?(r.target.rippleDisabled=i,!i&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):i?e.setAttribute(df,""):e.removeAttribute(df)}_onInteraction=e=>{let i=Pt(e);if(i instanceof HTMLElement){let r=i.closest(`[${qv}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(Yv)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??wc.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??wc.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(df),rippleConfig:{centered:e.hasAttribute(zD),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new jo(s,this._ngZone,i,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(qv)}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var kn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return t})();var NF=new _("MAT_BUTTON_CONFIG");function $D(t){return t==null?void 0:wo(t)}var Kv=(()=>{class t{_elementRef=u(A);_ngZone=u(B);_animationsDisabled=nt();_config=u(NF,{optional:!0});_focusMonitor=u(Mn);_cleanupClick;_renderer=u(Ae);_rippleLoader=u(UD);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=en(!1,{transform:O});constructor(){u(dt).load(kn);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(_e("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),fn(r.color?"mat-"+r.color:""),Y("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",O],disabled:[2,"disabled","disabled",O],ariaDisabled:[2,"aria-disabled","ariaDisabled",O],disabledInteractive:[2,"disabledInteractive","disabledInteractive",O],tabIndex:[2,"tabIndex","tabIndex",$D],_tabindex:[2,"tabindex","_tabindex",$D],showProgress:[1,"showProgress"]}})}return t})();var TF=new _("cdk-dir-doc",{providedIn:"root",factory:()=>u($)}),RF=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function WD(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?RF.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var tn=(()=>{class t{get value(){return this.valueSignal()}valueSignal=R("ltr");change=new U;constructor(){let e=u(TF,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(WD(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var xe=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})();var kr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var GD=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),bi=(()=>{class t extends Kv{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=AF(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?GD.get(this._appearance):null,o=GD.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(We(0,"div",2),V(1,3),qe())}return N({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[ie],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Ee(e),Ht(0,"span",0),V(1),We(2,"span",1),V(3,1),qe(),V(4,2),I(5,r,2,0,"div",2),Ht(6,"span",3)(7,"span",4)),a&2&&(Y("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),b(5),k(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();function AF(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var OF=new _("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>Zv}),Zv={color:"accent"},uf=(()=>{class t extends Kv{_options=u(OF,{optional:!0});_isFab=!0;extended=!1;constructor(){super(),this._options=this._options||Zv,this.color=this._options.color||Zv.color}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(We(0,"div",2),V(1,3),qe())}return N({type:t,selectors:[["button","mat-fab",""],["a","mat-fab",""],["button","matFab",""],["a","matFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mat-mdc-fab"],hostVars:4,hostBindings:function(a,s){a&2&&Y("mdc-fab--extended",s.extended)("mat-mdc-extended-fab",s.extended)},inputs:{extended:[2,"extended","extended",O]},exportAs:["matButton","matAnchor"],features:[ie],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Ee(e),Ht(0,"span",0),V(1),We(2,"span",1),V(3,1),qe(),V(4,2),I(5,r,2,0,"div",2),Ht(6,"span",3)(7,"span",4)),a&2&&(Y("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),b(5),k(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon,
.mat-mdc-fab-base .material-icons,
.mat-mdc-fab-base .material-symbols-outlined,
.mat-mdc-fab-base .material-symbols-rounded,
.mat-mdc-fab-base .material-symbols-sharp {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
  border-radius: calc(var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--%NS%mat-fab-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large));
  color: var(--%NS%mat-fab-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--%NS%mat-fab-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--%NS%mat-fab-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-touch-target-size, 48px);
  display: var(--%NS%mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--%NS%mat-fab-small-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium));
  color: var(--%NS%mat-fab-small-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-small-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--%NS%mat-fab-small-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--%NS%mat-fab-small-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-small-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab .mat-focus-indicator::before {
  border-radius: calc(var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-small-touch-target-size, 48px);
  display: var(--%NS%mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--%NS%mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-small-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--%NS%mat-fab-extended-container-elevation-shadow, var(--%NS%mat-sys-level3));
  height: var(--%NS%mat-fab-extended-container-height, 56px);
  border-radius: var(--%NS%mat-fab-extended-container-shape, var(--%NS%mat-sys-corner-large));
  font-family: var(--%NS%mat-fab-extended-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-fab-extended-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-fab-extended-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-fab-extended-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--%NS%mat-fab-extended-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--%NS%mat-fab-extended-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-extended-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons,
.mat-mdc-extended-fab > .material-symbols-outlined,
.mat-mdc-extended-fab > .material-symbols-rounded,
.mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  margin-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`],encapsulation:2})})()}return t})();var nn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[kr,xe]})}return t})();var PF=new _("MAT_CARD_CONFIG"),vi=(()=>{class t{appearance;constructor(){let e=u(PF,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return N({type:t,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(r,o){r&2&&Y("mat-mdc-card-outlined",o.appearance==="outlined")("mdc-card--outlined",o.appearance==="outlined")("mat-mdc-card-filled",o.appearance==="filled")("mdc-card--filled",o.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Ee(),V(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return t})(),yi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return t})();var Nr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return t})();var qD=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-footer"]],hostAttrs:[1,"mat-mdc-card-footer"]})}return t})();var Nn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();function YD(t){return Error(`Unable to find icon with the name "${t}"`)}function FF(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function KD(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function ZD(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var Wi=class{url;svgText;options;svgElement=null;constructor(n,e,i){this.url=n,this.svgText=e,this.options=i}},QD=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new Wi(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let a=this._sanitizer.sanitize(Te.HTML,r);if(!a)throw ZD(r);let s=Po(a);return this._addSvgIconConfig(e,i,new Wi("",s,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new Wi(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(Te.HTML,i);if(!o)throw ZD(i);let a=Po(o);return this._addSvgIconSetConfig(e,new Wi("",a,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=VF(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(Te.RESOURCE_URL,e);if(!i)throw KD(e);let r=this._cachedIconsByUrl.get(i);return r?Q(mf(r)):this._loadSvgIconFromConfig(new Wi(e,null)).pipe(Mt(o=>this._cachedIconsByUrl.set(i,o)),ae(o=>mf(o)))}getNamedSvgIcon(e,i=""){let r=XD(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(e,a):$s(YD(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Q(mf(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(ae(i=>mf(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return Q(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(Kr(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Te.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),Q(null)})));return Ws(o).pipe(ae(()=>{let a=this._extractIconWithNameFromAnySet(e,i);if(!a)throw YD(e);return a}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Mt(i=>e.svgText=i),ae(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Q(null):this._fetchIcon(e).pipe(Mt(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(Po("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(Po("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],l=a.toLowerCase();l!=="id"&&!l.startsWith("on")&&i.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw FF();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(Te.RESOURCE_URL,i);if(!a)throw KD(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(ae(c=>Po(c)),ri(()=>this._inProgressUrlFetches.delete(a)),Gs());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(XD(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return LF(o)?new Wi(o.url,null,o.options):new Wi(o,null)}}static \u0275fac=function(i){return new(i||t)(z(mi,8),z(Kl),z($,8),z(Lt))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function mf(t){return t.cloneNode(!0)}function XD(t,n){return t+":"+n}function LF(t){return!!(t.url&&t.options)}function VF(t){let n=null,e=!1;return t.fonts&&typeof t.fonts.forEach=="function"&&t.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,"").trim().toLowerCase();(r==="material icons"||r.startsWith("material icons "))&&(e=!0),r.startsWith("material symbols rounded")?n="rounded":r.startsWith("material symbols sharp")?n="sharp":r.startsWith("material symbols")&&(n="outlined")}),[n&&!e?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var jF=new _("MAT_ICON_DEFAULT_OPTIONS"),BF=new _("mat-icon-location",{providedIn:"root",factory:()=>{let t=u($),n=t?t.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),JD=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],HF=JD.map(t=>`[${t}]`).join(", "),zF=/^url\(['"]?#(.*?)['"]?\)$/,ns=(()=>{class t{_elementRef=u(A);_iconRegistry=u(QD);_location=u(BF);_errorHandler=u(Lt);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=le.EMPTY;constructor(){let e=u(new Sn("aria-hidden"),{optional:!0}),i=u(jF,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let i=e.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith("//")?`/.${e}`:e;i&&i.forEach((o,a)=>{o.forEach(s=>{a.setAttribute(s.name,`url('${r}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(HF),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)JD.forEach(a=>{let s=i[o],l=s.getAttribute(a),c=l?l.match(zF):null;if(c){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(Dt(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return N({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,o){r&2&&(_e("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),fn(o.color?"mat-"+o.color:""),Y("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",O],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Ee(),V(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return t})(),is=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var Dc=class{};function Ec(t){return t&&typeof t.connect=="function"&&!(t instanceof js)}var Zn=(function(t){return t[t.REPLACED=0]="REPLACED",t[t.INSERTED=1]="INSERTED",t[t.MOVED=2]="MOVED",t[t.REMOVED=3]="REMOVED",t})(Zn||{}),ff=class{viewCacheSize=20;_viewCache=[];applyChanges(n,e,i,r,o){n.forEachOperation((a,s,l)=>{let c,d;if(a.previousIndex==null){let m=()=>i(a,s,l);c=this._insertView(m,l,e,r(a)),d=c?Zn.INSERTED:Zn.REPLACED}else l==null?(this._detachAndCacheView(s,e),d=Zn.REMOVED):(c=this._moveView(s,l,e,r(a)),d=Zn.MOVED);o&&o({context:c?.context,operation:d,record:a})})}detach(){for(let n of this._viewCache)n.destroy();this._viewCache=[]}_insertView(n,e,i,r){let o=this._insertViewFromCache(e,i);if(o){o.context.$implicit=r;return}let a=n();return i.createEmbeddedView(a.templateRef,a.context,a.index)}_detachAndCacheView(n,e){let i=e.detach(n);this._maybeCacheView(i,e)}_moveView(n,e,i,r){let o=i.get(n);return i.move(o,e),o.context.$implicit=r,o}_maybeCacheView(n,e){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(n);else{let i=e.indexOf(n);i===-1?n.destroy():e.remove(i)}}_insertViewFromCache(n,e){let i=this._viewCache.pop();return i&&e.insert(i,n),i||null}};var Mc=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new D;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,i=!0,r){this._multiple=n,this._emitChanges=i,this.compareWith=r,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,i=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!i.has(this._getConcreteValue(o,i))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(n,i))return i;return n}else return n}};var Ic=(()=>{class t{_listeners=[];notify(e,i){for(let r of this._listeners)r(e,i)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(i=>e!==i)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var pf=class{applyChanges(n,e,i,r,o){n.forEachOperation((a,s,l)=>{let c,d;if(a.previousIndex==null){let m=i(a,s,l);c=e.createEmbeddedView(m.templateRef,m.context,m.index),d=Zn.INSERTED}else l==null?(e.remove(s),d=Zn.REMOVED):(c=e.get(s),e.move(c,l),d=Zn.MOVED);o&&o({context:c?.context,operation:d,record:a})})}detach(){}};var sE=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||t)(q(Ae),q(A))};static \u0275dir=w({type:t})}return t})(),lE=(()=>{class t extends sE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,features:[ie]})}return t})(),Df=new _("");var UF={provide:Df,useExisting:Vt(()=>Ar),multi:!0};function $F(){let t=Dn()?Dn().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var WF=new _(""),Ar=(()=>{class t extends sE{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!$F())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||t)(q(Ae),q(A),q(WF,8))};static \u0275dir=w({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&J("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[he([UF]),ie]})}return t})();function ty(t){return t==null||ny(t)===0}function ny(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var ss=new _(""),Ef=new _(""),GF=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Ne=class{static min(n){return cE(n)}static max(n){return qF(n)}static required(n){return dE(n)}static requiredTrue(n){return YF(n)}static email(n){return KF(n)}static minLength(n){return ZF(n)}static maxLength(n){return XF(n)}static pattern(n){return QF(n)}static nullValidator(n){return gf()}static compose(n){return gE(n)}static composeAsync(n){return bE(n)}};function cE(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function qF(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function dE(t){return ty(t.value)?{required:!0}:null}function YF(t){return t.value===!0?null:{required:!0}}function KF(t){return ty(t.value)||GF.test(t.value)?null:{email:!0}}function ZF(t){return n=>{let e=n.value?.length??ny(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function XF(t){return n=>{let e=n.value?.length??ny(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function QF(t){if(!t)return gf;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(ty(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function gf(t){return null}function uE(t){return t!=null}function mE(t){return ji(t)?et(t):t}function fE(t){let n={};return t.forEach(e=>{n=e!=null?x(x({},n),e):n}),Object.keys(n).length===0?null:n}function pE(t,n){return n.map(e=>e(t))}function JF(t){return!t.validate}function hE(t){return t.map(n=>JF(n)?n:e=>n.validate(e))}function gE(t){if(!t)return null;let n=t.filter(uE);return n.length==0?null:function(e){return fE(pE(e,n))}}function iy(t){return t!=null?gE(hE(t)):null}function bE(t){if(!t)return null;let n=t.filter(uE);return n.length==0?null:function(e){let i=pE(e,n).map(mE);return Ws(i).pipe(ae(fE))}}function ry(t){return t!=null?bE(hE(t)):null}function eE(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function vE(t){return t._rawValidators}function yE(t){return t._rawAsyncValidators}function Qv(t){return t?Array.isArray(t)?t:[t]:[]}function bf(t,n){return Array.isArray(t)?t.includes(n):t===n}function tE(t,n){let e=Qv(n);return Qv(t).forEach(r=>{bf(e,r)||e.push(r)}),e}function nE(t,n){return Qv(n).filter(e=>!bf(t,e))}var vf=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=iy(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=ry(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Gi=class extends vf{name;get formDirective(){return null}get path(){return null}};var kc="VALID",hf="INVALID",rs="PENDING",Nc="DISABLED",Tr=class{},yf=class extends Tr{value;source;constructor(n,e){super(),this.value=n,this.source=e}},Rc=class extends Tr{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},Ac=class extends Tr{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},os=class extends Tr{status;source;constructor(n,e){super(),this.status=n,this.source=e}},_f=class extends Tr{source;constructor(n){super(),this.source=n}},as=class extends Tr{source;constructor(n){super(),this.source=n}};function _E(t){return(Mf(t)?t.validators:t)||null}function eL(t){return Array.isArray(t)?iy(t):t||null}function xE(t,n){return(Mf(n)?n.asyncValidators:t)||null}function tL(t){return Array.isArray(t)?ry(t):t||null}function Mf(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function nL(t,n,e){let i=t.controls;if(!(n?Object.keys(i):i).length)throw new M(1e3,"");if(!wE(i,e))throw new M(1001,"")}function iL(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new M(-1002,"")})}var xf=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=R(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return ve(this.statusReactive)}set status(n){ve(()=>this.statusReactive.set(n))}_status=Yt(()=>this.statusReactive());statusReactive=R(void 0);get valid(){return this.status===kc}get invalid(){return this.status===hf}get pending(){return this.status===rs}get disabled(){return this.status===Nc}get enabled(){return this.status!==Nc}errors;get pristine(){return ve(this.pristineReactive)}set pristine(n){ve(()=>this.pristineReactive.set(n))}_pristine=Yt(()=>this.pristineReactive());pristineReactive=R(!0);get dirty(){return!this.pristine}get touched(){return ve(this.touchedReactive)}set touched(n){ve(()=>this.touchedReactive.set(n))}_touched=Yt(()=>this.touchedReactive());touchedReactive=R(!1);get untouched(){return!this.touched}_events=new D;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(tE(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(tE(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(nE(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(nE(n,this._rawAsyncValidators))}hasValidator(n){return bf(this._rawValidators,n)}hasAsyncValidator(n){return bf(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(re(x({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new Ac(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==!1&&this._events.next(new Ac(!1,i))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(re(x({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new Rc(!1,i))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==!1&&this._events.next(new Rc(!0,i))}markAsPending(n={}){this.status=rs;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new os(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(re(x({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Nc,this.errors=null,this._forEachChild(r=>{r.disable(re(x({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new yf(this.value,i)),this._events.next(new os(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(re(x({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=kc,this._forEachChild(i=>{i.enable(re(x({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(re(x({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===kc||this.status===rs)&&this._runAsyncValidator(i,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new yf(this.value,e)),this._events.next(new os(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(re(x({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Nc:kc}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=rs,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let i=mE(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new os(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i)}_initObservables(){this.valueChanges=new U,this.statusChanges=new U}_calculateStatus(){return this._allControlsDisabled()?Nc:this.errors?hf:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(rs)?rs:this._anyControlsHaveStatus(hf)?hf:kc}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new Rc(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Ac(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){Mf(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=eL(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=tL(this._rawAsyncValidators)}_updateHasRequiredValidator(){ve(()=>this._hasRequired.set(this.hasValidator(Ne.required)))}};function wE(t,n){return Object.hasOwn(t,n)}function rL(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function oL(t,n,e,i){switch(e){case"name":t.setAttribute(n,e,i);break;case"disabled":case"readonly":case"required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var Jv=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i}};function aL(t){return typeof t=="number"?t:parseFloat(t)}var CE=(()=>{class t{_validator=gf;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(i),this._validator=this._enabled?this.createValidator(i):gf,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,features:[Ie]})}return t})();var sL={provide:ss,useExisting:Vt(()=>Oc),multi:!0},Oc=(()=>{class t extends CE{min;inputName="min";normalizeInput=e=>aL(e);createValidator=e=>cE(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&_e("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[he([sL]),ie]})}return t})(),lL={provide:ss,useExisting:Vt(()=>ls),multi:!0};var ls=(()=>{class t extends CE{required;inputName="required";normalizeInput=O;createValidator=e=>dE;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&_e("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[he([lL]),ie]})}return t})();var cL=new _(""),Pc=new _("",{factory:()=>If}),If="always";function SE(t,n){return[...n.path,t]}function ey(t,n,e=If){oy(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),uL(t,n),fL(t,n),mL(t,n),dL(t,n)}function iE(t,n,e=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),Cf(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function wf(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function dL(t,n){if(n.valueAccessor.setDisabledState){let e=i=>{n.valueAccessor.setDisabledState(i)};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e)})}}function oy(t,n){let e=vE(t);n.validator!==null?t.setValidators(eE(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=yE(t);n.asyncValidator!==null?t.setAsyncValidators(eE(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();wf(n._rawValidators,r),wf(n._rawAsyncValidators,r)}function Cf(t,n){let e=!1;if(t!==null){if(n.validator!==null){let r=vE(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let r=yE(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(e=!0,t.setAsyncValidators(o))}}}let i=()=>{};return wf(n._rawValidators,i),wf(n._rawAsyncValidators,i),e}function uL(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&DE(t,n)})}function mL(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&DE(t,n),t.updateOn!=="submit"&&t.markAsTouched()})}function DE(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function fL(t,n){let e=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i)};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e)})}function EE(t,n){t==null,oy(t,n)}function pL(t,n){return Cf(t,n)}function ME(t,n){if(!Object.hasOwn(t,"model"))return!1;let e=t.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function hL(t){return Object.getPrototypeOf(t.constructor)===lE}function IE(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function gL(t,n){if(!n)return null;Array.isArray(n);let e,i,r;return n.forEach(o=>{o.constructor===Ar?e=o:hL(o)?i=o:r=o}),r||i||e||null}function bL(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}var kE={provide:cL,useFactory:()=>{let t=u(Tn,{self:!0});return{setParseErrors:n=>{t.setParseErrorSource(n)},set onReset(n){t.onReset=n}}}},Tn=class extends vf{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof as&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=gL(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(n,e,i){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(pt)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.injector?.get(He);if(!this.control||!n)return;let e=n.markForCheck.bind(n);this.subscription=new le,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(i=>{i instanceof as&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,n.listenToCustomControlModel(r=>{this.control?.markAsDirty(),this.control?.setValue(r,{emitModelToViewChange:!1}),this.viewToModelUpdate(r)}),n.listenToCustomControlOutput("touch",()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=rL(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof ls))}ngControlUpdate(n,e){if(!this.isCustomControlBased)return;let i=this.control,r=this.customControlBindings;Object.is(r.value,i.value)||(r.value=i.value,n.setCustomControlModelInput(i.value)),this.bindControlProperty(n,r,"touched",i.touched),this.bindControlProperty(n,r,"dirty",i.dirty),this.bindControlProperty(n,r,"valid",i.valid),this.bindControlProperty(n,r,"invalid",i.invalid),this.bindControlProperty(n,r,"pending",i.pending),this.bindControlProperty(n,r,"disabled",i.disabled),this.shouldBindRequired&&this.bindControlProperty(n,r,"required",this.isRequired);let o=i.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&oL(this.renderer,n.nativeElement,i,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([i,r])=>new Jv({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=Yt(()=>{let r=n();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),un(()=>{e=i(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},Sf=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var cs=(()=>{class t extends Sf{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(q(Tn,2))};static \u0275dir=w({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&Y("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[ie]})}return t})(),kf=(()=>{class t extends Sf{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(q(Gi,10))};static \u0275dir=w({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(i,r){i&2&&Y("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[ie]})}return t})(),Rr=class extends xf{constructor(n,e,i){super(_E(e),xE(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let i=this._find(n);return i||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,i={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){ve(()=>{iL(this,!0,n),Object.keys(n).forEach(i=>{nL(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this._find(i);r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,re(x({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new as(this))}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return wE(this.controls,n)?this.controls[n]:null}};var vL={provide:Gi,useExisting:Vt(()=>Fc)},Tc=Promise.resolve(),Fc=(()=>{class t extends Gi{callSetDisabledState;get submitted(){return ve(this.submittedReactive)}_submitted=Yt(()=>this.submittedReactive());submittedReactive=R(!1);_directives=new Set;form;ngSubmit=new U;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new Rr({},iy(e),ry(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Tc.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Tc.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Tc.then(()=>{let i=this._findContainer(e.path),r=new Rr({});EE(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Tc.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){Tc.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),IE(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new _f(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(q(ss,10),q(Ef,10),q(Pc,8))};static \u0275dir=w({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&J("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[he([vL]),ie]})}return t})();function rE(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function oE(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var mt=class extends xf{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,i){super(_E(e),xE(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Mf(e)&&(e.nonNullable||e.initialValueIsDefault)&&(oE(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){ve(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new as(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){rE(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){rE(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){oE(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var yL=t=>t instanceof mt;var _L=(()=>{class t extends Gi{callSetDisabledState;get submitted(){return ve(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Yt(()=>this._submittedReactive());_submittedReactive=R(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new M(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Cf(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){iE(e.control||null,e,!1),bL(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,IE(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new _f(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(iE(i||null,e),yL(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);EE(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&pL(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){oy(this.form,this),this._oldForm&&Cf(this._oldForm,this)}static \u0275fac=function(i){return new(i||t)(q(ss,10),q(Ef,10),q(Pc,8))};static \u0275dir=w({type:t,features:[ie,Ie]})}return t})(),xL={provide:Gi,useExisting:Vt(()=>qi)},qi=(()=>{class t extends _L{form=null;ngSubmit=new U;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&J("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[he([xL]),ie]})}return t})(),wL={provide:Tn,useExisting:Vt(()=>ay)},aE=Promise.resolve(),ay=(()=>{class t extends Tn{_changeDetectorRef;callSetDisabledState;control=new mt;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new U;constructor(e,i,r,o,a,s,l,c){super(l,c,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),ME(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,ey(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,ey(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){aE.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&O(i);aE.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?SE(e,this._parent):[e]}static \u0275fac=function(i){return new(i||t)(q(Gi,9),q(ss,10),q(Ef,10),q(Df,10),q(He,8),q(Pc,8),q(se,8),q(Ae,8))};static \u0275dir=w({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[he([wL,kE]),ie,Ie,Qu(null)]})}return t})();var Nf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return t})(),CL={provide:Df,useExisting:Vt(()=>Lc),multi:!0},Lc=(()=>{class t extends lE{writeValue(e){let i=e??"";this.setProperty("value",i)}registerOnChange(e){this.onChange=i=>{e(i==""?null:parseFloat(i))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&J("input",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[he([CL]),ie]})}return t})();var NE=new _("");var SL={provide:Tn,useExisting:Vt(()=>Vc)},Vc=(()=>{class t extends Tn{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new U;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,i,r,o,a,s,l){super(l,s,o),this._ngModelWarningConfig=a,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}_setupWithForm(e,i){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,ey(e,this,i))}ngOnChanges(e){this._added||this._setUpControl(),ME(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return SE(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(e,!0))}static \u0275fac=function(i){return new(i||t)(q(Gi,13),q(ss,10),q(Ef,10),q(Df,10),q(NE,8),q(Ae,8),q(se,8))};static \u0275dir=w({type:t,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[he([SL,kE]),ie,Ie,Qu(null)]})}return t})();var TE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})();var RE=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:Pc,useValue:e.callSetDisabledState??If}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[TE]})}return t})(),Tf=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:NE,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:Pc,useValue:e.callSetDisabledState??If}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[TE]})}return t})();var AE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var OE=(()=>{class t{_animationsDisabled=nt();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&Y("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return t})();var Rf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var DL=new _("ListOption"),EL=(()=>{class t{_elementRef=u(A);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return t})(),ML=(()=>{class t{_elementRef=u(A);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return t})(),IL=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return t})(),PE=(()=>{class t{_listOption=u(DL,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostVars:4,hostBindings:function(i,r){i&2&&Y("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return t})(),kL=(()=>{class t extends PE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[ie]})}return t})(),NL=(()=>{class t extends PE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[ie]})}return t})(),TL=new _("MAT_LIST_CONFIG"),ly=(()=>{class t{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=Xt(e)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(Xt(e))}_disabled=R(!1);_defaultOptions=u(TL,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostVars:1,hostBindings:function(i,r){i&2&&_e("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return t})(),RL=(()=>{class t{_elementRef=u(A);_ngZone=u(B);_listBase=u(ly,{optional:!0});_platform=u(De);_hostElement;_isButtonElement;_noopAnimations=nt();_avatars;_icons;set lines(e){this._explicitLines=gi(e,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(e){this._disableRipple=Xt(e)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(e){this._disabled.set(Xt(e))}_disabled=R(!1);_subscriptions=new le;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){u(dt).load(kn);let e=u(Cc,{optional:!0});this.rippleConfig=e||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new jo(this,this._ngZone,this._hostElement,this._platform,u(se)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(bt(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(e){if(!this._lines||!this._titles||!this._unscopedContent)return;e&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let o=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",o),r.classList.toggle("mdc-list-item__secondary-text",!o)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let e=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(e+=1),e}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(e=>e.nodeType!==e.COMMENT_NODE).some(e=>!!(e.textContent&&e.textContent.trim()))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,contentQueries:function(i,r,o){if(i&1&&wt(o,kL,4)(o,NL,4),i&2){let a;W(a=G())&&(r._avatars=a),W(a=G())&&(r._icons=a)}},hostVars:4,hostBindings:function(i,r){i&2&&(_e("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),Y("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return t})();var FE=(()=>{class t extends ly{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return N({type:t,selectors:[["mat-list"]],hostAttrs:[1,"mat-mdc-list","mat-mdc-list-base","mdc-list"],exportAs:["matList"],features:[he([{provide:ly,useExisting:t}]),ie],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(Ee(),V(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return t})(),LE=(()=>{class t extends RL{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(e){this._activated=Xt(e)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=(function(){let e=["unscopedContent"],i=["text"],r=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return N({type:t,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(s,l,c){if(s&1&&wt(c,ML,5)(c,EL,5)(c,IL,5),s&2){let d;W(d=G())&&(l._lines=d),W(d=G())&&(l._titles=d),W(d=G())&&(l._meta=d)}},viewQuery:function(s,l){if(s&1&&ht(e,5)(i,5),s&2){let c;W(c=G())&&(l._unscopedContent=c.first),W(c=G())&&(l._itemText=c.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(s,l){s&2&&(_e("aria-current",l._getAriaCurrent()),Y("mdc-list-item--activated",l.activated)("mdc-list-item--with-leading-avatar",l._avatars.length!==0)("mdc-list-item--with-leading-icon",l._icons.length!==0)("mdc-list-item--with-trailing-meta",l._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",l._hasBothLeadingAndTrailing())("_mat-animation-noopable",l._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[ie],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(s,l){s&1&&(Ee(r),V(0),g(1,"span",1),V(2,1),V(3,2),g(4,"span",2,0),J("cdkObserveContent",function(){return l._updateItemLines(!0)}),V(6,3),h()(),V(7,4),V(8,5),ue(9,"div",3))},dependencies:[SD],encapsulation:2})})()}return t})();var Af=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[Ja,kr,Rf,xe,AE]})}return t})();var OL=20,Ho=(()=>{class t{_ngZone=u(B);_platform=u(De);_renderer=u(xt).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new D;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=OL){return this._platform.isBrowser?new oe(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(ra(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Q()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(Se(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,o)=>{this._targetContainsElement(o,e)&&i.push(o)}),i}_targetContainsElement(e,i){let r=Zt(i),o=e.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var PL=20,Xn=(()=>{class t{_platform=u(De);_listeners;_viewportSize=null;_change=new D;_document=u($);constructor(){let e=u(B),i=u(xt).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-o.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(e=PL){return e>0?this._change.pipe(ra(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var VE=new _("CDK_VIRTUAL_SCROLL_VIEWPORT");var Yi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})(),jc=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe,Yi,xe,Yi]})}return t})();var Bc=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},Hc=class extends Bc{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,i,r,o,a){super(),this.component=n,this.viewContainerRef=e,this.injector=i,this.projectableNodes=r,this.bindings=o||null,this.directives=a||null}},Ki=class extends Bc{templateRef;viewContainerRef;context;injector;constructor(n,e,i,r){super(),this.templateRef=n,this.viewContainerRef=e,this.context=i,this.injector=r}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},cy=class extends Bc{element;constructor(n){super(),this.element=n instanceof A?n.nativeElement:n}},Of=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof Hc)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Ki)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof cy)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},zc=class extends Of{outletElement;_appRef;_defaultInjector;constructor(n,e,i){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=i}attachComponentPortal(n){let e;if(n.viewContainerRef){let i=n.injector||n.viewContainerRef.injector,r=i.get(ui,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:i,ngModuleRef:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let i=this._appRef,r=n.injector||this._defaultInjector||se.NULL,o=r.get(ze,i.injector);e=dm(n.component,{elementInjector:r,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),i.attachView(e.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,i=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return i.rootNodes.forEach(r=>this.outletElement.appendChild(r)),i.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(i);r!==-1&&e.remove(r)}),this._attachedPortal=n,i}attachDomPortal=n=>{let e=n.element;e.parentNode;let i=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(i,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var jE=(()=>{class t extends Of{_moduleRef=u(ui,{optional:!0});_document=u($);_viewContainerRef=u(Xe);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new U;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let i=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=i.createComponent(e.component,{index:i.length,injector:e.injector||i.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return i!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=e=>{let i=e.element;i.parentNode;let r=this._document.createComment("dom-portal");e.setAttachedHost(this),i.parentNode.insertBefore(r,i),this._getRootNode().appendChild(i),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(i,r)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[ie]})}return t})(),Pf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})();var BE=PD();function qE(t){return new Ff(t.get(Xn),t.get($))}var Ff=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,e){this._viewportRuler=n,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=gt(-this._previousScrollPosition.left),n.style.top=gt(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,i=n.style,r=e.style,o=i.scrollBehavior||"",a=r.scrollBehavior||"";this._isEnabled=!1,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),BE&&(i.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),BE&&(i.scrollBehavior=o,r.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,i=this._viewportRuler.getViewportSize();return e.scrollHeight>i.height||e.scrollWidth>i.width}};function YE(t,n){return new Lf(t.get(Ho),t.get(B),t.get(Xn),n)}var Lf=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,i,r){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(Se(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var Uc=class{enable(){}disable(){}attach(){}};function uy(t,n){return n.some(e=>{let i=t.bottom<e.top,r=t.top>e.bottom,o=t.right<e.left,a=t.left>e.right;return i||r||o||a})}function HE(t,n){return n.some(e=>{let i=t.top<e.top,r=t.bottom>e.bottom,o=t.left<e.left,a=t.right>e.right;return i||r||o||a})}function Zi(t,n){return new Vf(t.get(Ho),t.get(Xn),t.get(B),n)}var Vf=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,i,r){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:r}=this._viewportRuler.getViewportSize();uy(e,[{width:i,height:r,bottom:r,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},KE=(()=>{class t{_injector=u(se);noop=()=>new Uc;close=e=>YE(this._injector,e);block=()=>qE(this._injector);reposition=e=>Zi(this._injector,e);static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Uo=class{positionStrategy;scrollStrategy=new Uc;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let i of e)n[i]!==void 0&&(this[i]=n[i])}}};var jf=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e}};var ZE=(()=>{class t{_attachedOverlays=[];_document=u($);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let i=this._attachedOverlays.indexOf(e);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,i,r){return r.observers.length<1?!1:e.eventPredicate?e.eventPredicate(i):!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),XE=(()=>{class t extends ZE{_ngZone=u(B);_renderer=u(xt).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let i=this._attachedOverlays;for(let r=i.length-1;r>-1;r--){let o=i[r];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),QE=(()=>{class t extends ZE{_platform=u(De);_ngZone=u(B);_renderer=u(xt).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let i=this._document.body,r={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(i,"pointerdown",this._pointerDownListener,r),o.listen(i,"click",this._clickListener,r),o.listen(i,"auxclick",this._clickListener,r),o.listen(i,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=Pt(e)};_clickListener=e=>{let i=Pt(e),r=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if(zE(s.overlayElement,i)||zE(s.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function zE(t,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,i=n;for(;i;){if(i===t)return!0;i=e&&i instanceof ShadowRoot?i.host:i.parentNode}return!1}var JE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return t})(),eM=(()=>{class t{_platform=u(De);_containerElement;_document=u($);_styleLoader=u(dt);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||Uv()){let r=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<r.length;o++)r[o].remove()}let i=this._document.createElement("div");i.classList.add(e),Uv()?i.setAttribute("platform","test"):this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._containerElement=i}_loadStyles(){this._styleLoader.load(JE)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),my=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,i,r){this._renderer=e,this._ngZone=i,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",r)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function fy(t){return t&&t.nodeType===1}var dy=R([]),Bf=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new D;_attachments=new D;_detachments=new D;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new D;_outsidePointerEvents=new D;_afterNextRenderRef;constructor(n,e,i,r,o,a,s,l,c,d=!1,m,p){this._portalOutlet=n,this._host=e,this._pane=i,this._config=r,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=m,this._renderer=p,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),ve(()=>{dy.update(i=>i.includes(this)?i:[...i,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=St(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let i=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>i.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),ve(()=>{dy.update(e=>e.filter(i=>i!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,ve(()=>{dy.update(e=>e.filter(i=>i!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=x(x({},this._config),n),this._updateElementSize()}setDirection(n){this._config=re(x({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=gt(this._config.width),n.height=gt(this._config.height),n.minWidth=gt(this._config.minWidth),n.minHeight=gt(this._config.minHeight),n.maxWidth=gt(this._config.maxWidth),n.maxHeight=gt(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;fy(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new my(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,e,i){let r=Xa(e||[]).filter(o=>!!o);r.length&&(i?n.classList.add(...r):n.classList.remove(...r))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=St(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(e){if(n)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},UE="cdk-overlay-connected-position-bounding-box",FL=/([A-Za-z%]+)$/;function $o(t,n){return new Hf(n,t.get(Xn),t.get($),t.get(De),t.get(eM))}var Hf=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new D;_resizeSubscription=le.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,i,r,o){this._viewportRuler=e,this._document=i,this._platform=r,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(UE),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,i=this._viewportRect,r=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(n,r,s),c=this._getOverlayPoint(l,e,s),d=this._getOverlayFit(c,e,i,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(d,c,i)){o.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:c,originPoint:l,position:s,overlayRect:e})}if(o.length){let s=null,l=-1;for(let c of o){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&zo(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(UE),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof A?this._origin.nativeElement:fy(this._origin)?this._origin:null}_getOriginPoint(n,e,i){let r;if(i.originX=="center")r=n.left+n.width/2;else{let a=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;r=i.originX=="start"?a:s}e.left<0&&(r-=e.left);let o;return i.originY=="center"?o=n.top+n.height/2:o=i.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:r,y:o}}_getOverlayPoint(n,e,i){let r;i.overlayX=="center"?r=-e.width/2:i.overlayX==="start"?r=this._isRtl()?-e.width:0:r=this._isRtl()?0:-e.width;let o;return i.overlayY=="center"?o=-e.height/2:o=i.overlayY=="top"?0:-e.height,{x:n.x+r,y:n.y+o}}_getOverlayFit(n,e,i,r){let o=WE(e),{x:a,y:s}=n,l=this._getOffset(r,"x"),c=this._getOffset(r,"y");l&&(a+=l),c&&(s+=c);let d=0-a,m=a+o.width-i.width,p=0-s,f=s+o.height-i.height,v=this._subtractOverflows(o.width,d,m),C=this._subtractOverflows(o.height,p,f),E=v*C;return{visibleArea:E,isCompletelyWithinViewport:o.width*o.height===E,fitsInViewportVertically:C===o.height,fitsInViewportHorizontally:v==o.width}}_canFitWithFlexibleDimensions(n,e,i){if(this._hasFlexibleDimensions){let r=i.bottom-e.y,o=i.right-e.x,a=$E(this._overlayRef.getConfig().minHeight),s=$E(this._overlayRef.getConfig().minWidth),l=n.fitsInViewportVertically||a!=null&&a<=r,c=n.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(n,e,i){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let r=WE(e),o=this._viewportRect,a=Math.max(n.x+r.width-o.width,0),s=Math.max(n.y+r.height-o.height,0),l=Math.max(o.top-i.top-n.y,0),c=Math.max(o.left-i.left-n.x,0),d=0,m=0;return r.width<=o.width?d=c||-a:d=n.x<this._getViewportMarginStart()?o.left-i.left-n.x:0,r.height<=o.height?m=l||-s:m=n.y<this._getViewportMarginTop()?o.top-i.top-n.y:0,this._previousPushAmount={x:d,y:m},{x:n.x+d,y:n.y+m}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!LL(this._lastScrollVisibility,i)){let r=new jf(n,i);this._positionChanges.next(r)}this._lastScrollVisibility=i}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,r=n.overlayY;n.overlayX==="center"?i="center":this._isRtl()?i=n.overlayX==="start"?"right":"left":i=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${i} ${r}`}_calculateBoundingBoxRect(n,e){let i=this._viewportRect,r=this._isRtl(),o,a,s;if(e.overlayY==="top")a=n.y,o=i.height-a+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=i.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=i.height-s+this._getViewportMarginTop();else{let f=Math.min(i.bottom-n.y+i.top,n.y),v=this._lastBoundingBoxSize.height;o=f*2,a=n.y-f,o>v&&!this._isInitialRender&&!this._growAfterOpen&&(a=n.y-v/2)}let l=e.overlayX==="start"&&!r||e.overlayX==="end"&&r,c=e.overlayX==="end"&&!r||e.overlayX==="start"&&r,d,m,p;if(c)p=i.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=n.x-this._getViewportMarginStart();else if(l)m=n.x,d=i.right-n.x-this._getViewportMarginEnd();else{let f=Math.min(i.right-n.x+i.left,n.x),v=this._lastBoundingBoxSize.width;d=f*2,m=n.x-f,d>v&&!this._isInitialRender&&!this._growAfterOpen&&(m=n.x-v/2)}return{top:a,left:m,bottom:s,right:p,width:d,height:o}}_setBoundingBoxStyles(n,e){let i=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;r.width=gt(i.width),r.height=gt(i.height),r.top=gt(i.top)||"auto",r.bottom=gt(i.bottom)||"auto",r.left=gt(i.left)||"auto",r.right=gt(i.right)||"auto",e.overlayX==="center"?r.alignItems="center":r.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?r.justifyContent="center":r.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(r.maxHeight=gt(o)),a&&(r.maxWidth=gt(a))}this._lastBoundingBoxSize=i,zo(this._boundingBox.style,r)}_resetBoundingBoxStyles(){zo(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){zo(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,e){let i={},r=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(r){let d=this._viewportRuler.getViewportScrollPosition();zo(i,this._getExactOverlayY(e,n,d)),zo(i,this._getExactOverlayX(e,n,d))}else i.position="static";let s="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),i.transform=s.trim(),a.maxHeight&&(r?i.maxHeight=gt(a.maxHeight):o&&(i.maxHeight="")),a.maxWidth&&(r?i.maxWidth=gt(a.maxWidth):o&&(i.maxWidth="")),zo(this._pane.style,i)}_getExactOverlayY(n,e,i){let r={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i)),n.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;r.bottom=`${a-(o.y+this._overlayRect.height)}px`}else r.top=gt(o.y);return r}_getExactOverlayX(n,e,i){let r={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i));let a;if(this._isRtl()?a=n.overlayX==="end"?"left":"right":a=n.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;r.right=`${s-(o.x+this._overlayRect.width)}px`}else r.left=gt(o.x);return r}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),i=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:HE(n,i),isOriginOutsideView:uy(n,i),isOverlayClipped:HE(e,i),isOverlayOutsideView:uy(e,i)}}_subtractOverflows(n,...e){return e.reduce((i,r)=>i-Math.max(r,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return{top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+n-this._getViewportMarginEnd(),bottom:i.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&Xa(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof A)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,i=n.height||0;return{top:n.y,bottom:n.y+i,left:n.x,right:n.x+e,height:i,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let i=e.getBoundingClientRect();return n&&(e.style.display=""),i}};function zo(t,n){for(let e in n)Object.hasOwn(n,e)&&(t[e]=n[e]);return t}function $E(t){if(typeof t!="number"&&t!=null){let[n,e]=t.split(FL);return!e||e==="px"?parseFloat(n):null}return t||null}function WE(t){return{top:Math.floor(t.top),right:Math.floor(t.right),bottom:Math.floor(t.bottom),left:Math.floor(t.left),width:Math.floor(t.width),height:Math.floor(t.height)}}function LL(t,n){return t===n?!0:t.isOriginClipped===n.isOriginClipped&&t.isOriginOutsideView===n.isOriginOutsideView&&t.isOverlayClipped===n.isOverlayClipped&&t.isOverlayOutsideView===n.isOverlayOutsideView}var GE="cdk-global-overlay-wrapper";function tM(t){return new zf}var zf=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(GE),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,i=this._overlayRef.getConfig(),{width:r,height:o,maxWidth:a,maxHeight:s}=i,l=(r==="100%"||r==="100vw")&&(!a||a==="100%"||a==="100vw"),c=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),d=this._xPosition,m=this._xOffset,p=this._overlayRef.getConfig().direction==="rtl",f="",v="",C="";l?C="flex-start":d==="center"?(C="center",p?v=m:f=m):p?d==="left"||d==="end"?(C="flex-end",f=m):(d==="right"||d==="start")&&(C="flex-start",v=m):d==="left"||d==="start"?(C="flex-start",f=m):(d==="right"||d==="end")&&(C="flex-end",v=m),n.position=this._cssPosition,n.marginLeft=l?"0":f,n.marginTop=c?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=l?"0":v,e.justifyContent=C,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,i=e.style;e.classList.remove(GE),i.justifyContent=i.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},nM=(()=>{class t{_injector=u(se);global(){return tM()}flexibleConnectedTo(e){return $o(this._injector,e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),$c=new _("OVERLAY_DEFAULT_CONFIG");function Wo(t,n){t.get(dt).load(JE);let e=t.get(eM),i=t.get($),r=t.get(ut),o=t.get(Jt),a=t.get(tn),s=t.get(Ae,null,{optional:!0})||t.get(xt).createRenderer(null,null),l=new Uo(n),c=t.get($c,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!i.body||!("showPopover"in i.body)?l.usePopover=!1:l.usePopover=n?.usePopover??c;let d=i.createElement("div"),m=i.createElement("div");d.id=r.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),m.appendChild(d),l.usePopover&&(m.setAttribute("popover","manual"),m.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return fy(p)?p.after(m):p?.type==="parent"?p.element.appendChild(m):e.getContainerElement().appendChild(m),new Bf(new zc(d,o,t),m,d,l,t.get(B),t.get(XE),i,t.get(Sr),t.get(QE),n?.disableAnimations??t.get(ml,null,{optional:!0})==="NoopAnimations",t.get(ze),s)}var iM=(()=>{class t{scrollStrategies=u(KE);_positionBuilder=u(nM);_injector=u(se);create(e){return Wo(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),VL=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],jL=new _("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(se);return()=>Zi(t)}}),ds=(()=>{class t{elementRef=u(A);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return t})(),rM=new _("cdk-connected-overlay-default-config"),Uf=(()=>{class t{_dir=u(tn,{optional:!0});_injector=u(se);_overlayRef;_templatePortal;_backdropSubscription=le.EMPTY;_attachSubscription=le.EMPTY;_detachSubscription=le.EMPTY;_positionSubscription=le.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=u(jL);_ngZone=u(B);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new U;positionChange=new U;attach=new U;detach=new U;overlayKeydown=new U;overlayOutsideClick=new U;constructor(){let e=u(_t),i=u(Xe),r=u(rM,{optional:!0}),o=u($c,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new Ki(e,i),this.scrollStrategy=this._scrollStrategyFactory(),r&&this._assignConfig(r)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=VL);let e=this._overlayRef=Wo(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(i=>{this.overlayKeydown.next(i),i.keyCode===27&&!this.disableClose&&!$t(i)&&(i.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(i=>{let r=this._getOriginElement(),o=Pt(i);(!r||r!==o&&!r.contains(o))&&this.overlayOutsideClick.next(i)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),i=new Uo({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(i.height=this.height),(this.minWidth||this.minWidth===0)&&(i.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(i.minHeight=this.minHeight),this.backdropClass&&(i.backdropClass=this.backdropClass),this.panelClass&&(i.panelClass=this.panelClass),i}_updatePositionStrategy(e){let i=this.positions.map(r=>({originX:r.originX,originY:r.originY,overlayX:r.overlayX,overlayY:r.overlayY,offsetX:r.offsetX||this.offsetX,offsetY:r.offsetY||this.offsetY,panelClass:r.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(i).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=$o(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof ds?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof ds?this.origin.elementRef.nativeElement:this.origin instanceof A?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(i=>this.backdropClick.emit(i)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(jp(()=>this.positionChange.observers.length>0)).subscribe(i=>{this._ngZone.run(()=>this.positionChange.emit(i)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",O],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",O],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",O],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",O],push:[2,"cdkConnectedOverlayPush","push",O],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",e=>e==="url-change"||e==="pop-state"?e:O(e)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",O],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Ie]})}return t})(),Go=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({providers:[iM],imports:[xe,Pf,jc,jc]})}return t})();var BL=20;var HL=new _("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(se);return()=>Zi(t,{scrollThrottle:BL})}}),zL=new _("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var oM="tooltip-panel",UL={passive:!0},$L=8,WL=8,GL=24,qL=200,Wc=(()=>{class t{_elementRef=u(A);_ngZone=u(B);_platform=u(De);_ariaDescriber=u(lf);_focusMonitor=u(Mn);_dir=u(tn);_injector=u(se);_viewContainerRef=u(Xe);_mediaMatcher=u(Qa);_document=u($);_renderer=u(Ae);_animationsDisabled=nt();_defaultOptions=u(zL,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=aM;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Xt(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let i=Xt(e);this._disabled!==i&&(this._disabled=i,i?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=gi(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=gi(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let i=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(i)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new D;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=$L}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(we(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(i=>i()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,i){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(i);this._detach(),this._portal=this._portal||new Hc(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=r.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(we(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let i=this._tooltipInstance;i&&(i.isVisible()?i.hide(e):(i._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&a._origin instanceof A)return this._overlayRef;this._detach()}let i=this._injector.get(Ho).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${oM}`,o=$o(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(i).withPopoverLocation("global");return o.positionChanges.pipe(we(this._destroyed)).subscribe(a=>{this._updateCurrentPositionClass(a.connectionPair),this._tooltipInstance&&a.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Wo(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(HL)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(we(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(we(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(we(this._destroyed)).subscribe(a=>{a.preventDefault(),a.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(we(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let i=e.getConfig().positionStrategy,r=this._getOrigin(),o=this._getOverlayPosition();i.withPositions([this._addOffset(x(x({},r.main),o.main)),this._addOffset(x(x({},r.fallback),o.fallback))])}_addOffset(e){let i=WL,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-i:e.originY==="bottom"?e.offsetY=i:e.originX==="start"?e.offsetX=r?-i:i:e.originX==="end"&&(e.offsetX=r?i:-i),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"||i=="below"?r={originX:"center",originY:i=="above"?"top":"bottom"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={originX:"start",originY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:o,y:a}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:o,originY:a}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"?r={overlayX:"center",overlayY:"bottom"}:i=="below"?r={overlayX:"center",overlayY:"top"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:o,y:a}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:o,overlayY:a}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),St(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,i){return this.position==="above"||this.position==="below"?i==="top"?i="bottom":i==="bottom"&&(i="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:i}}_updateCurrentPositionClass(e){let{overlayY:i,originX:r,originY:o}=e,a;if(i==="center"?this._dir&&this._dir.value==="rtl"?a=r==="end"?"left":"right":a=r==="start"?"left":"right":a=i==="bottom"&&o==="top"?"above":"below",a!==this._currentPosition){let s=this._overlayRef;if(s){let l=`${this._cssClassPrefix}-${oM}-`;s.removePanelClass(l+this._currentPosition),s.addPanelClass(l+a)}this._currentPosition=a}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let i=e.targetTouches?.[0],r=i?{x:i.clientX,y:i.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let i;e.x!==void 0&&e.y!==void 0&&(i=e),this.show(void 0,i)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let i=e.relatedTarget;(!i||!this._overlayRef?.overlayElement.contains(i))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let i=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;i!==r&&!r.contains(i)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,i){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,i,UL))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let i=this._elementRef.nativeElement,r=i.style;(e==="on"||i.nodeName!=="INPUT"&&i.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!i.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||St({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!$t(e):!0;static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(i,r){i&2&&Y("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return t})(),aM=(()=>{class t{_changeDetectorRef=u(He);_elementRef=u(A);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=nt();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new D;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>GL&&e.width>=qL}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let i=this._tooltip.nativeElement,r=this._showAnimation,o=this._hideAnimation;if(i.classList.remove(e?o:r),i.classList.add(e?r:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let a=getComputedStyle(i);(a.getPropertyValue("animation-duration")==="0s"||a.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(i.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["tooltip"];return N({type:t,selectors:[["mat-tooltip-component"]],viewQuery:function(r,o){if(r&1&&ht(e,7),r&2){let a;W(a=G())&&(o._tooltip=a.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(r,o){r&1&&J("mouseleave",function(s){return o._handleMouseLeave(s)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(r,o){r&1&&(We(0,"div",1,0),ka("animationend",function(s){return o._handleAnimationEnd(s)}),We(2,"div",2),y(3),qe()()),r&2&&(fn(o.tooltipClass),Y("mdc-tooltip--multiline",o._isMultiline),b(3),Be(o.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return t})();var $f=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[Bv,Go,xe,Yi]})}return t})();var cM=Symbol("FIELD_TREE");var dM=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),lM=class{reducer;create;brand;[dM];constructor(n,e){this.reducer=n,this.create=e}};function Gc(t){return typeof t=="function"&&t[cM]===!0}var Wf=new _("");var py=class{_box;_destroyed=new D;_resizeSubject=new D;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new oe(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(Se(e=>e.some(i=>i.target===n)),Bd({bufferSize:1,refCount:!0}),we(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},uM=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=u(B);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new py(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var Qn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-label"]]})}return t})(),vM=new _("MatError"),qc=(()=>{class t{id=u(ut).getId("mat-mdc-error-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(i,r){i&2&&qn("id",r.id)},inputs:{id:"id"},features:[he([{provide:vM,useExisting:t}])]})}return t})(),hy=(()=>{class t{align="start";id=u(ut).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(qn("id",r.id),_e("align",null),Y("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),YL=new _("MatPrefix");var KL=new _("MatSuffix");var yM=new _("FloatingLabelParent"),mM=(()=>{class t{_elementRef=u(A);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(uM);_ngZone=u(B);_parent=u(yM);_resizeSubscription=new le;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return ZL(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&Y("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function ZL(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var fM="mdc-line-ripple--active",Gf="mdc-line-ripple--deactivating",pM=(()=>{class t{_elementRef=u(A);_cleanupTransitionEnd;constructor(){let e=u(B),i=u(Ae);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Gf),e.add(fM)}deactivate(){this._elementRef.nativeElement.classList.add(Gf)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(Gf);e.propertyName==="opacity"&&r&&i.remove(fM,Gf)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),hM=(()=>{class t{_elementRef=u(A);_ngZone=u(B);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["notch"];return N({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&ht(e,5),o&2){let s;W(s=G())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&Y("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(Ee(),Ht(0,"div",1),We(1,"div",2,0),V(3),qe(),Ht(4,"div",3))},encapsulation:2})})()}return t})(),Yc=(()=>{class t{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t})}return t})();var Kc=new _("MatFormField"),XL=new _("MAT_FORM_FIELD_DEFAULT_OPTIONS"),gM="fill",QL="auto",bM="fixed",JL="translateY(-50%)",_i=(()=>{class t{_elementRef=u(A);_changeDetectorRef=u(He);_platform=u(De);_idGenerator=u(ut);_ngZone=u(B);_defaults=u(XL,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Bt(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Bl("iconPrefixContainer");_textPrefixContainerSignal=Bl("textPrefixContainer");_iconSuffixContainerSignal=Bl("iconSuffixContainer");_textSuffixContainerSignal=Bl("textSuffixContainer");_prefixSuffixContainers=Yt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=kC(Qn);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Xt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||QL}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||gM;this._appearanceSignal.set(i)}_appearanceSignal=R(gM);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||bM}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||bM}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new D;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=nt();constructor(){let e=this._defaults,i=u(tn);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),un(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=Gc(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!Gc(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Yt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(Et([void 0,void 0]),ae(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),jd(),Se(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!Gc(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(we(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),bt(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Lb({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Yt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(Gc(i)){let r=i();return e==="valid"?r.valid():e==="dirty"?r.dirty():e==="touched"?r.touched():e==="pending"?r.pending():e==="untouched"?!r.touched():e==="pristine"?!r.dirty():e==="invalid"?!r.valid():!1}else{let r=i;return e==="valid"?r.valid:e==="dirty"?r.dirty:e==="touched"?r.touched:e==="pending"?r.pending:e==="untouched"?r.untouched:e==="pristine"?r.pristine:e==="invalid"?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",m=`${a+s}px`,f=`calc(${d} * (${m} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,v=`var(--mat-mdc-form-field-label-transform, ${JL} translateX(${f}))`,C=a+s+l+c;return[v,C]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],i=["textPrefixContainer"],r=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(fe,Re){fe&1&&ue(0,"span",21)}function d(fe,Re){if(fe&1&&(g(0,"label",20),V(1,1),I(2,c,1,0,"span",21),h()),fe&2){let S=F(2);K("floating",S._shouldLabelFloat())("monitorResize",S._hasOutline())("id",S._labelId),_e("for",S._control.disableAutomaticLabeling?null:S._control.id),b(2),k(!S.hideRequiredMarker&&S._unwrapMaybeSignal(S._control.required)?2:-1)}}function m(fe,Re){if(fe&1&&I(0,d,3,5,"label",20),fe&2){let S=F();k(S._hasFloatingLabel()?0:-1)}}function p(fe,Re){fe&1&&ue(0,"div",7)}function f(fe,Re){}function v(fe,Re){if(fe&1&&ke(0,f,0,0,"ng-template",13),fe&2){F(2);let S=Bi(1);K("ngTemplateOutlet",S)}}function C(fe,Re){if(fe&1&&(g(0,"div",9),I(1,v,1,1,null,13),h()),fe&2){let S=F();K("matFormFieldNotchedOutlineOpen",S._shouldLabelFloat()),b(),k(S._forceDisplayInfixLabel()?-1:1)}}function E(fe,Re){fe&1&&(g(0,"div",10,2),V(2,2),h())}function T(fe,Re){fe&1&&(g(0,"div",11,3),V(2,3),h())}function Z(fe,Re){}function Je(fe,Re){if(fe&1&&ke(0,Z,0,0,"ng-template",13),fe&2){F();let S=Bi(1);K("ngTemplateOutlet",S)}}function Rn(fe,Re){fe&1&&(g(0,"div",14,4),V(2,4),h())}function rn(fe,Re){fe&1&&(g(0,"div",15,5),V(2,5),h())}function An(fe,Re){fe&1&&ue(0,"div",16)}function Lr(fe,Re){fe&1&&(g(0,"div",18),V(1,6),h())}function tr(fe,Re){if(fe&1&&(g(0,"mat-hint",22),y(1),h()),fe&2){let S=F(2);K("id",S._hintLabelId),b(),Be(S.hintLabel)}}function ti(fe,Re){if(fe&1&&(g(0,"div",19),I(1,tr,2,2,"mat-hint",22),V(2,7),ue(3,"div",23),V(4,8),h()),fe&2){let S=F();b(),k(S.hintLabel?1:-1)}}return N({type:t,selectors:[["mat-form-field"]],contentQueries:function(Re,S,Pe){if(Re&1&&(tm(Pe,S._labelChild,Qn,5),wt(Pe,Yc,5)(Pe,YL,5)(Pe,KL,5)(Pe,vM,5)(Pe,hy,5)),Re&2){im();let Wt;W(Wt=G())&&(S._formFieldControl=Wt.first),W(Wt=G())&&(S._prefixChildren=Wt),W(Wt=G())&&(S._suffixChildren=Wt),W(Wt=G())&&(S._errorChildren=Wt),W(Wt=G())&&(S._hintChildren=Wt)}},viewQuery:function(Re,S){if(Re&1&&(nm(S._iconPrefixContainerSignal,e,5)(S._textPrefixContainerSignal,i,5)(S._iconSuffixContainerSignal,r,5)(S._textSuffixContainerSignal,o,5),ht(a,5)(e,5)(i,5)(r,5)(o,5)(mM,5)(hM,5)(pM,5)),Re&2){im(4);let Pe;W(Pe=G())&&(S._textField=Pe.first),W(Pe=G())&&(S._iconPrefixContainer=Pe.first),W(Pe=G())&&(S._textPrefixContainer=Pe.first),W(Pe=G())&&(S._iconSuffixContainer=Pe.first),W(Pe=G())&&(S._textSuffixContainer=Pe.first),W(Pe=G())&&(S._floatingLabel=Pe.first),W(Pe=G())&&(S._notchedOutline=Pe.first),W(Pe=G())&&(S._lineRipple=Pe.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(Re,S){Re&2&&Y("mat-mdc-form-field-label-always-float",S._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",S._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",S._hasIconSuffix)("mat-form-field-invalid",S._unwrapMaybeSignal(S._control.errorState))("mat-form-field-disabled",S._unwrapMaybeSignal(S._control.disabled))("mat-form-field-autofilled",S._unwrapMaybeSignal(S._control.autofilled))("mat-form-field-appearance-fill",S.appearance=="fill")("mat-form-field-appearance-outline",S.appearance=="outline")("mat-form-field-hide-placeholder",S._hasFloatingLabel()&&!S._shouldLabelFloat())("mat-primary",S.color!=="accent"&&S.color!=="warn")("mat-accent",S.color==="accent")("mat-warn",S.color==="warn")("ng-untouched",S._shouldForward("untouched"))("ng-touched",S._shouldForward("touched"))("ng-pristine",S._shouldForward("pristine"))("ng-dirty",S._shouldForward("dirty"))("ng-valid",S._shouldForward("valid"))("ng-invalid",S._shouldForward("invalid"))("ng-pending",S._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[he([{provide:Kc,useExisting:t},{provide:yM,useExisting:t}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(Re,S){if(Re&1&&(Ee(s),ke(0,m,1,1,"ng-template",null,0,om),g(2,"div",6,1),J("click",function(Wt){return S._control.onContainerClick(Wt)}),I(4,p,1,0,"div",7),g(5,"div",8),I(6,C,2,2,"div",9),I(7,E,3,0,"div",10),I(8,T,3,0,"div",11),g(9,"div",12),I(10,Je,1,1,null,13),V(11),h(),I(12,Rn,3,0,"div",14),I(13,rn,3,0,"div",15),h(),I(14,An,1,0,"div",16),h(),g(15,"div",17),I(16,Lr,2,0,"div",18)(17,ti,5,1,"div",19),h()),Re&2){let Pe,Wt=S._unwrapMaybeSignal(S._control.disabled);b(2),Y("mdc-text-field--filled",!S._hasOutline())("mdc-text-field--outlined",S._hasOutline())("mdc-text-field--no-label",!S._hasFloatingLabel())("mdc-text-field--disabled",Wt)("mdc-text-field--invalid",S._unwrapMaybeSignal(S._control.errorState)),b(2),k(!S._hasOutline()&&!Wt?4:-1),b(2),k(S._hasOutline()?6:-1),b(),k(S._hasIconPrefix?7:-1),b(),k(S._hasTextPrefix?8:-1),b(2),k(!S._hasOutline()||S._forceDisplayInfixLabel()?10:-1),b(2),k(S._hasTextSuffix?12:-1),b(),k(S._hasIconSuffix?13:-1),b(),k(S._hasOutline()?-1:14),b(),Y("mat-mdc-form-field-subscript-dynamic-size",S.subscriptSizing==="dynamic");let XM=S._getSubscriptMessageType();b(),k((Pe=XM)==="error"?16:Pe==="hint"?17:-1)}},dependencies:[mM,hM,zb,pM,hy],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return t})();var gn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[Ja,_i,xe]})}return t})();var e2=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})(),t2={passive:!0},_M=(()=>{class t{_platform=u(De);_ngZone=u(B);_renderer=u(xt).createRenderer(null,null);_styleLoader=u(dt);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return it;this._styleLoader.load(e2);let i=Zt(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new D,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",s,t2)));return this._monitoredElements.set(i,{subject:o,unlisten:l}),o}stopMonitoring(e){let i=Zt(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var xM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})();var wM=new _("MAT_INPUT_VALUE_ACCESSOR");var Yf=(()=>{class t{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var ms=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,i,r,o){this._defaultMatcher=n,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?Bt(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return n?.isErrorState(i,e)??!1}};var n2=["button","checkbox","file","hidden","image","radio","range","reset","submit"],i2=new _("MAT_INPUT_CONFIG"),fs=(()=>{class t{_elementRef=u(A);_platform=u(De);ngControl=u(Tn,{optional:!0,self:!0});_autofillMonitor=u(_M);_ngZone=u(B);_formField=u(Kc,{optional:!0});_renderer=u(Ae);_uid=u(ut).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=u(i2,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new D;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Xt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Ne.required)??!1}set required(e){this._required=Xt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&$v().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Xt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>$v().has(e));constructor(){let e=u(Fc,{optional:!0}),i=u(qi,{optional:!0}),r=u(Yf),o=u(wM,{optional:!0,self:!0}),a=u(Wf,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?Bt(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new ms(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&un(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){n2.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&J("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),i&2&&(qn("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),_e("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),Y("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",O]},exportAs:["matInput"],features:[he([{provide:Yc,useExisting:t}]),Ie]})}return t})(),ps=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[gn,gn,xM,xe]})}return t})();var hs={id:0,name:"",address:"",city:"",province:"",postalCode:"",phone:"",type:"",email:""},gs={id:"",vendorId:0,name:"",cost:0,msrp:0,rop:0,eoq:0,qoh:0,qoo:0};var r2=/^[(]{0,1}[0-9]{3}[)\.\- ]{0,1}[0-9]{3}[\.\- ]{0,1}[0-9]{4}$/;function CM(t){return r2.test(t.value)?null:{invalidPhone:!0}}function o2(t,n){t&1&&(g(0,"mat-error"),y(1,"Name is required"),h())}function a2(t,n){t&1&&(g(0,"mat-error"),y(1,"Address is required"),h())}function s2(t,n){t&1&&(g(0,"mat-error"),y(1,"City is required"),h())}function l2(t,n){t&1&&(g(0,"mat-error"),y(1,"Province is required"),h())}function c2(t,n){t&1&&(g(0,"mat-error"),y(1,"Postal code is required"),h())}function d2(t,n){t&1&&(g(0,"mat-error"),y(1,"Phone is required"),h())}function u2(t,n){t&1&&(g(0,"mat-error"),y(1,"Format: ###-###-####"),h())}function m2(t,n){t&1&&(g(0,"mat-error"),y(1,"Type is required"),h())}function f2(t,n){t&1&&(g(0,"mat-error"),y(1,"Email is required"),h())}function p2(t,n){t&1&&(g(0,"mat-error"),y(1,"Format: a@b.c"),h())}function h2(t,n){if(t&1){let e=ct();g(0,"button",16),J("click",function(){Le(e);let r=F();return Ve(r.deleted.emit(r.vendor().id))}),y(1,"Delete"),h(),ue(2,"span",14)}}var Kf=class t{vendor=en(hs);saved=wr();closed=wr();deleted=wr();vendorForm=new Rr({id:new mt(0,{nonNullable:!0}),name:new mt("",{nonNullable:!0,validators:[Ne.required]}),address:new mt("",{nonNullable:!0,validators:[Ne.required]}),city:new mt("",{nonNullable:!0,validators:[Ne.required]}),province:new mt("",{nonNullable:!0,validators:[Ne.required]}),postalCode:new mt("",{nonNullable:!0,validators:[Ne.required]}),phone:new mt("",{nonNullable:!0,validators:[Ne.required,CM]}),type:new mt("",{nonNullable:!0,validators:[Ne.required]}),email:new mt("",{nonNullable:!0,validators:[Ne.required,Ne.email]})});ngOnInit(){this.vendorForm.setValue(this.vendor())}save(){this.saved.emit(this.vendorForm.getRawValue())}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=N({type:t,selectors:[["app-vendor-details"]],inputs:{vendor:[1,"vendor"]},outputs:{saved:"saved",closed:"closed",deleted:"deleted"},decls:59,vars:13,consts:[[3,"formGroup"],["type","hidden","formControlName","id"],[2,"display","flex"],[2,"width","90%","margin","auto"],["matInput","","type","text","required","","formControlName","name"],["matInput","","type","text","required","","formControlName","address"],["matInput","","type","text","required","","formControlName","city"],["matInput","","type","text","required","","formControlName","province"],["matInput","","type","text","required","","formControlName","postalCode"],["matInput","","type","text","required","","formControlName","phone"],["matInput","","type","text","required","","formControlName","type"],["matInput","","type","email","required","","formControlName","email"],[2,"display","flex","width","90%","margin","auto","margin-top","1em"],["mat-raised-button","","type","button",2,"color","green",3,"click","disabled"],[2,"flex","1 1 auto"],["mat-raised-button","","type","button",2,"color","maroon",3,"click"],["mat-raised-button","","type","button",2,"color","red",3,"click"]],template:function(e,i){e&1&&(g(0,"form",0)(1,"input",1),Ke(),h(),g(2,"div",2)(3,"mat-form-field",3)(4,"mat-label"),y(5,"Name"),h(),g(6,"input",4),Ke(),h(),I(7,o2,2,0,"mat-error"),h()(),g(8,"div",2)(9,"mat-form-field",3)(10,"mat-label"),y(11,"Address"),h(),g(12,"input",5),Ke(),h(),I(13,a2,2,0,"mat-error"),h()(),g(14,"div",2)(15,"mat-form-field",3)(16,"mat-label"),y(17,"City"),h(),g(18,"input",6),Ke(),h(),I(19,s2,2,0,"mat-error"),h()(),g(20,"div",2)(21,"mat-form-field",3)(22,"mat-label"),y(23,"Province"),h(),g(24,"input",7),Ke(),h(),I(25,l2,2,0,"mat-error"),h()(),g(26,"div",2)(27,"mat-form-field",3)(28,"mat-label"),y(29,"Postal Code"),h(),g(30,"input",8),Ke(),h(),I(31,c2,2,0,"mat-error"),h()(),g(32,"div",2)(33,"mat-form-field",3)(34,"mat-label"),y(35,"Phone"),h(),g(36,"input",9),Ke(),h(),I(37,d2,2,0,"mat-error"),I(38,u2,2,0,"mat-error"),h()(),g(39,"div",2)(40,"mat-form-field",3)(41,"mat-label"),y(42,"Type"),h(),g(43,"input",10),Ke(),h(),I(44,m2,2,0,"mat-error"),h()(),g(45,"div",2)(46,"mat-form-field",3)(47,"mat-label"),y(48,"Email"),h(),g(49,"input",11),Ke(),h(),I(50,f2,2,0,"mat-error"),I(51,p2,2,0,"mat-error"),h()(),g(52,"div",12)(53,"button",13),J("click",function(){return i.save()}),y(54,"Save"),h(),ue(55,"span",14),I(56,h2,3,0),g(57,"button",15),J("click",function(){return i.closed.emit()}),y(58,"Close"),h()()()),e&2&&(K("formGroup",i.vendorForm),b(),Ze(),b(5),Ze(),b(),k(i.vendorForm.get("name")?.hasError("required")?7:-1),b(5),Ze(),b(),k(i.vendorForm.get("address")?.hasError("required")?13:-1),b(5),Ze(),b(),k(i.vendorForm.get("city")?.hasError("required")?19:-1),b(5),Ze(),b(),k(i.vendorForm.get("province")?.hasError("required")?25:-1),b(5),Ze(),b(),k(i.vendorForm.get("postalCode")?.hasError("required")?31:-1),b(5),Ze(),b(),k(i.vendorForm.get("phone")?.hasError("required")?37:-1),b(),k(i.vendorForm.get("phone")?.hasError("invalidPhone")?38:-1),b(5),Ze(),b(),k(i.vendorForm.get("type")?.hasError("required")?44:-1),b(5),Ze(),b(),k(i.vendorForm.get("email")?.hasError("required")?50:-1),b(),k(i.vendorForm.get("email")?.hasError("email")?51:-1),b(2),K("disabled",!i.vendorForm.valid),b(3),k(i.vendor().id>0?56:-1))},dependencies:[Tf,Nf,Ar,cs,kf,ls,qi,Vc,nn,bi,qc,gn,_i,Qn,ps,fs],styles:["mat-error[_ngcontent-%COMP%]{text-align:right}"]})};var Or=class{constructor(n,e){this.http=n;this.endPoint=e}http;endPoint;apiURL(){return window.location.hostname==="localhost"?"http://localhost:8080/api":"/api"}getAll(){return this.http.get(`${this.apiURL()}/${this.endPoint}`)}getAllBy(n,e){return this.http.get(`${this.apiURL()}/${this.endPoint}/${n}/${e}`)}getAllById(n){return this.http.get(`${this.apiURL()}/${this.endPoint}/${n}`)}getById(n){return this.http.get(`${this.apiURL()}/${this.endPoint}/${n}`)}create(n){return this.http.post(`${this.apiURL()}/${this.endPoint}`,n)}update(n){return this.http.put(`${this.apiURL()}/${this.endPoint}`,n)}delete(n){return this.http.delete(`${this.apiURL()}/${this.endPoint}/${n}`)}};var xi=class t extends Or{constructor(n){super(n,"vendors")}static \u0275fac=function(e){return new(e||t)(z(mi))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};var g2=(t,n)=>n.id;function b2(t,n){if(t&1){let e=ct();g(0,"mat-card-title",1),y(1),h(),g(2,"app-vendor-details",2),J("saved",function(r){Le(e);let o=F();return Ve(o.saveVendor(r))})("deleted",function(r){Le(e);let o=F();return Ve(o.deleteVendor(r))})("closed",function(){Le(e);let r=F();return Ve(r.refresh())}),h()}if(t&2){let e=F();b(),Qe(" ",e.newVendor()?"New Vendor":"Vendor Details"," "),b(),K("vendor",e.vendorInDetail())}}function v2(t,n){if(t&1){let e=ct();g(0,"mat-list-item",3),J("click",function(){let r=Le(e).$implicit,o=F(2);return Ve(o.selectVendor(r))}),y(1),h()}if(t&2){let e=n.$implicit;b(),rm(" ",e.id," - ",e.name,", ",e.city," (",e.type,") ")}}function y2(t,n){if(t&1&&(g(0,"mat-card-title",1),y(1,"Vendors"),h(),g(2,"mat-list"),Wn(3,v2,2,4,"mat-list-item",null,g2),h()),t&2){let e=F();b(3),Gn(e.vendors())}}function _2(t,n){if(t&1){let e=ct();g(0,"button",4),J("click",function(){Le(e);let r=F();return Ve(r.addNewVendor())}),g(1,"mat-icon"),y(2,"control_point"),h()()}}var Xf=class t{constructor(n){this.vendorService=n}vendorService;vendors=R([]);vendorInDetail=R(hs);newVendor=R(!1);ngOnInit(){this.refresh()}refresh(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>console.error(n),complete:()=>this.selectVendor(hs)})}selectVendor(n){this.vendorInDetail.set(n),this.newVendor.set(!1)}hasVendorSelected(){return this.vendorInDetail().id>0||this.newVendor()}addNewVendor(){this.vendorInDetail.set(hs),this.newVendor.set(!0)}saveVendor(n){this.newVendor()?this.createVendor(n):this.updateVendor(n)}updateVendor(n){this.vendorService.update(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}createVendor(n){this.vendorService.create(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}deleteVendor(n){this.vendorService.delete(n.toString()).subscribe({next:e=>console.log(`${e} deleted`),error:e=>console.error(e),complete:()=>this.refresh()})}static \u0275fac=function(e){return new(e||t)(q(xi))};static \u0275cmp=N({type:t,selectors:[["app-vendor-home"]],decls:5,vars:2,consts:[["mat-fab","","matTooltip","Add New Vendor","color","primary",1,"addicon","add-vendor-btn"],["align","center",2,"margin","1rem"],[3,"saved","deleted","closed","vendor"],[3,"click"],["mat-fab","","matTooltip","Add New Vendor","color","primary",1,"addicon","add-vendor-btn",3,"click"]],template:function(e,i){e&1&&(g(0,"mat-card")(1,"mat-card-content"),I(2,b2,3,2)(3,y2,5,0),h()(),I(4,_2,3,0,"button",0)),e&2&&(b(2),k(i.hasVendorSelected()?2:3),b(2),k(i.hasVendorSelected()?-1:4))},dependencies:[nn,uf,Nn,vi,Nr,yi,is,ns,Af,FE,LE,$f,Wc,Kf],styles:["mat-list-item[_ngcontent-%COMP%]:nth-child(odd){background-color:#fff}mat-list-item[_ngcontent-%COMP%]:nth-child(2n){background-color:#eee}mat-list-item[_ngcontent-%COMP%]{border-radius:10px}.addicon[_ngcontent-%COMP%]{position:fixed;bottom:1rem;right:1rem;z-index:1000}"]})};var Qf=class t{static \u0275fac=function(e){return new(e||t)};static \u0275cmp=N({type:t,selectors:[["app-home"]],decls:9,vars:0,consts:[["align","center"],[2,"margin","2rem"],[2,"font-size","small"],["align","end"],[2,"padding-right","1em"]],template:function(e,i){e&1&&(g(0,"mat-card",0)(1,"mat-card-title",1)(2,"div"),y(3,"Exercises"),h(),g(4,"div",2),y(5,"v1.0"),h()(),g(6,"mat-card-footer",3)(7,"span",4),y(8,"\xA9INFO 5153 - 2025"),h()()())},dependencies:[Nn,vi,qD,yi],encapsulation:2})};var Jn=new _("CDK_TABLE");var ep=(()=>{class t{template=u(_t);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkCellDef",""]]})}return t})(),tp=(()=>{class t{template=u(_t);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkHeaderCellDef",""]]})}return t})(),np=(()=>{class t{template=u(_t);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkFooterCellDef",""]]})}return t})(),Qi=(()=>{class t{_table=u(Jn,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,"-"),this._updateColumnCssClassName())}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkColumnDef",""]],contentQueries:function(i,r,o){if(i&1&&wt(o,ep,5)(o,tp,5)(o,np,5),i&2){let a;W(a=G())&&(r.cell=a.first),W(a=G())&&(r.headerCell=a.first),W(a=G())&&(r.footerCell=a.first)}},inputs:{name:[0,"cdkColumnDef","name"],sticky:[2,"sticky","sticky",O],stickyEnd:[2,"stickyEnd","stickyEnd",O]}})}return t})(),Xc=class{constructor(n,e){e.nativeElement.classList.add(...n._columnCssClassName)}},MM=(()=>{class t extends Xc{constructor(){super(u(Qi),u(A))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-header-cell"],["th","cdk-header-cell",""]],hostAttrs:["role","columnheader",1,"cdk-header-cell"],features:[ie]})}return t})(),IM=(()=>{class t extends Xc{constructor(){let e=u(Qi),i=u(A);super(e,i);let r=e._table?._getCellRole();r&&i.nativeElement.setAttribute("role",r)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-footer-cell"],["td","cdk-footer-cell",""]],hostAttrs:[1,"cdk-footer-cell"],features:[ie]})}return t})(),kM=(()=>{class t extends Xc{constructor(){let e=u(Qi),i=u(A);super(e,i);let r=e._table?._getCellRole();r&&i.nativeElement.setAttribute("role",r)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-cell"],["td","cdk-cell",""]],hostAttrs:[1,"cdk-cell"],features:[ie]})}return t})();var vy=(()=>{class t{template=u(_t);_differs=u(Ra);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let i=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(i).create(),this._columnsDiffer.diff(i)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Qc?e.headerCell.template:this instanceof Jc?e.footerCell.template:e.cell.template}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,features:[Ie]})}return t})(),Qc=(()=>{class t extends vy{_table=u(Jn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkHeaderRowDef",""]],inputs:{columns:[0,"cdkHeaderRowDef","columns"],sticky:[2,"cdkHeaderRowDefSticky","sticky",O]},features:[ie,Ie]})}return t})(),Jc=(()=>{class t extends vy{_table=u(Jn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkFooterRowDef",""]],inputs:{columns:[0,"cdkFooterRowDef","columns"],sticky:[2,"cdkFooterRowDefSticky","sticky",O]},features:[ie,Ie]})}return t})(),ip=(()=>{class t extends vy{_table=u(Jn,{optional:!0});when;static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkRowDef",""]],inputs:{columns:[0,"cdkRowDefColumns","columns"],when:[0,"cdkRowDefWhen","when"]},features:[ie]})}return t})(),Xi=(()=>{class t{_viewContainer=u(Xe);cells;context;static mostRecentCellOutlet=null;constructor(){t.mostRecentCellOutlet=this}ngOnDestroy(){t.mostRecentCellOutlet===this&&(t.mostRecentCellOutlet=null)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkCellOutlet",""]]})}return t})(),yy=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["cdk-header-row"],["tr","cdk-header-row",""]],hostAttrs:["role","row",1,"cdk-header-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})(),_y=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["cdk-footer-row"],["tr","cdk-footer-row",""]],hostAttrs:["role","row",1,"cdk-footer-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})(),xy=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=N({type:t,selectors:[["cdk-row"],["tr","cdk-row",""]],hostAttrs:["role","row",1,"cdk-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})(),NM=(()=>{class t{templateRef=u(_t);_contentClassNames=["cdk-no-data-row","cdk-row"];_cellClassNames=["cdk-cell","cdk-no-data-cell"];_cellSelector="td, cdk-cell, [cdk-cell], .cdk-cell";static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["ng-template","cdkNoDataRow",""]]})}return t})(),SM=["top","bottom","left","right"],by=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(n=>this._updateCachedSizes(n)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(n,e,i=!0,r=!0,o,a,s){this._isNativeHtmlTable=n,this._stickCellCss=e,this._isBrowser=i,this._needsPositionStickyOnElement=r,this.direction=o,this._positionListener=a,this._tableInjector=s,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(n,e){(e.includes("left")||e.includes("right"))&&this._removeFromStickyColumnReplayQueue(n);let i=[];for(let r of n)r.nodeType===r.ELEMENT_NODE&&i.push(r,...Array.from(r.children));St({write:()=>{for(let r of i)this._removeStickyStyle(r,e)}},{injector:this._tableInjector})}updateStickyColumns(n,e,i,r=!0,o=!0){if(!n.length||!this._isBrowser||!(e.some(E=>E)||i.some(E=>E))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let a=n[0],s=a.children.length,l=this.direction==="rtl",c=l?"right":"left",d=l?"left":"right",m=e.lastIndexOf(!0),p=i.indexOf(!0),f,v,C;o&&this._updateStickyColumnReplayQueue({rows:[...n],stickyStartStates:[...e],stickyEndStates:[...i]}),St({earlyRead:()=>{f=this._getCellWidths(a,r),v=this._getStickyStartColumnPositions(f,e),C=this._getStickyEndColumnPositions(f,i)},write:()=>{for(let E of n)for(let T=0;T<s;T++){let Z=E.children[T];e[T]&&this._addStickyStyle(Z,c,v[T],T===m),i[T]&&this._addStickyStyle(Z,d,C[T],T===p)}this._positionListener&&f.some(E=>!!E)&&(this._positionListener.stickyColumnsUpdated({sizes:m===-1?[]:f.slice(0,m+1).map((E,T)=>e[T]?E:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:p===-1?[]:f.slice(p).map((E,T)=>i[T+p]?E:null).reverse()}))}},{injector:this._tableInjector})}stickRows(n,e,i){if(!this._isBrowser)return;let r=i==="bottom"?n.slice().reverse():n,o=i==="bottom"?e.slice().reverse():e,a=[],s=[],l=[];St({earlyRead:()=>{for(let c=0,d=0;c<r.length;c++){if(!o[c])continue;a[c]=d;let m=r[c];l[c]=this._isNativeHtmlTable?Array.from(m.children):[m];let p=this._retrieveElementSize(m).height;d+=p,s[c]=p}},write:()=>{let c=o.lastIndexOf(!0);for(let d=0;d<r.length;d++){if(!o[d])continue;let m=a[d],p=d===c;for(let f of l[d])this._addStickyStyle(f,i,m,p)}i==="top"?this._positionListener?.stickyHeaderRowsUpdated({sizes:s,offsets:a,elements:l}):this._positionListener?.stickyFooterRowsUpdated({sizes:s,offsets:a,elements:l})}},{injector:this._tableInjector})}updateStickyFooterContainer(n,e){this._isNativeHtmlTable&&St({write:()=>{let i=n.querySelector("tfoot");i&&(e.some(r=>!r)?this._removeStickyStyle(i,["bottom"]):this._addStickyStyle(i,"bottom",0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(n,e){if(!n.classList.contains(this._stickCellCss))return;for(let r of e)n.style[r]="",n.classList.remove(this._borderCellCss[r]);SM.some(r=>e.indexOf(r)===-1&&n.style[r])?n.style.zIndex=this._getCalculatedZIndex(n):(n.style.zIndex="",this._needsPositionStickyOnElement&&(n.style.position=""),n.classList.remove(this._stickCellCss))}_addStickyStyle(n,e,i,r){n.classList.add(this._stickCellCss),r&&n.classList.add(this._borderCellCss[e]),n.style[e]=`${i}px`,n.style.zIndex=this._getCalculatedZIndex(n),this._needsPositionStickyOnElement&&(n.style.cssText+="position: -webkit-sticky; position: sticky; ")}_getCalculatedZIndex(n){let e={top:100,bottom:10,left:1,right:1},i=0;for(let r of SM)n.style[r]&&(i+=e[r]);return i?`${i}`:""}_getCellWidths(n,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let i=[],r=n.children;for(let o=0;o<r.length;o++){let a=r[o];i.push(this._retrieveElementSize(a).width)}return this._cachedCellWidths=i,i}_getStickyStartColumnPositions(n,e){let i=[],r=0;for(let o=0;o<n.length;o++)e[o]&&(i[o]=r,r+=n[o]);return i}_getStickyEndColumnPositions(n,e){let i=[],r=0;for(let o=n.length;o>0;o--)e[o]&&(i[o]=r,r+=n[o]);return i}_retrieveElementSize(n){let e=this._elemSizeCache.get(n);if(e)return e;let i=n.getBoundingClientRect(),r={width:i.width,height:i.height};return this._resizeObserver&&(this._elemSizeCache.set(n,r),this._resizeObserver.observe(n,{box:"border-box"})),r}_updateStickyColumnReplayQueue(n){this._removeFromStickyColumnReplayQueue(n.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(n)}_removeFromStickyColumnReplayQueue(n){let e=new Set(n);for(let i of this._updatedStickyColumnsParamsToReplay)i.rows=i.rows.filter(r=>!e.has(r));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(i=>!!i.rows.length)}_updateCachedSizes(n){let e=!1;for(let i of n){let r=i.borderBoxSize?.length?{width:i.borderBoxSize[0].inlineSize,height:i.borderBoxSize[0].blockSize}:{width:i.contentRect.width,height:i.contentRect.height};r.width!==this._elemSizeCache.get(i.target)?.width&&x2(i.target)&&(e=!0),this._elemSizeCache.set(i.target,r)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let i of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(i.rows,i.stickyStartStates,i.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function x2(t){return["cdk-cell","cdk-header-cell","cdk-footer-cell"].some(n=>t.classList.contains(n))}function DM(t){return Error(`Could not find column with id "${t}".`)}var Zc=new _("STICKY_POSITIONING_LISTENER");var wy=(()=>{class t{viewContainer=u(Xe);elementRef=u(A);constructor(){let e=u(Jn);e._rowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","rowOutlet",""]]})}return t})(),Cy=(()=>{class t{viewContainer=u(Xe);elementRef=u(A);constructor(){let e=u(Jn);e._headerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","headerRowOutlet",""]]})}return t})(),Sy=(()=>{class t{viewContainer=u(Xe);elementRef=u(A);constructor(){let e=u(Jn);e._footerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","footerRowOutlet",""]]})}return t})(),Dy=(()=>{class t{viewContainer=u(Xe);elementRef=u(A);constructor(){let e=u(Jn);e._noDataRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","noDataRowOutlet",""]]})}return t})(),Ey=(()=>{class t{_differs=u(Ra);_changeDetectorRef=u(He);_elementRef=u(A);_dir=u(tn,{optional:!0});_platform=u(De);_viewRepeater;_viewportRuler=u(Xn);_injector=u(se);_virtualScrollViewport=u(VE,{optional:!0,host:!0});_positionListener=u(Zc,{optional:!0})||u(Zc,{optional:!0,skipSelf:!0});_document=u($);_data;_renderedRange;_onDestroy=new D;_renderRows;_renderChangeSubscription=null;_columnDefsByName=new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=new Set;_customRowDefs=new Set;_customHeaderRowDefs=new Set;_customFooterRowDefs=new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=new Map;_rowDefsByView=new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass="cdk-table-sticky";needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new D;_footerRowStickyUpdates=new D;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute("role");return e==="grid"||e==="treegrid"?"gridcell":"cell"}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new D;_dataStream=new D;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new U;viewChange=new Ye({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){u(new Sn("role"),{optional:!0})||this._elementRef.nativeElement.setAttribute("role","table"),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName==="TABLE",this._dataDiffer=this._differs.find([]).create((i,r)=>this.trackBy?this.trackBy(r.dataIndex,r.data):r)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(we(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new ff:new pf,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),Ec(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let i=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,i,(r,o,a)=>this._getEmbeddedViewArgs(r.item,a),r=>r.item.data,r=>{if(r.operation===Zn.INSERTED&&r.context){this._renderCellTemplateForItem(r.record.item.rowDef,r.context);let o=i.get(r.record.currentIndex);this._rowDefsByView.set(o,r.record.item.rowDef)}}),e.forEachIdentityChange(r=>{let o=r.currentIndex,a=i.get(o);if(this._rowDefsByView.get(a)!==r.item.rowDef){i.remove(o);let s=this._renderRow(this._rowOutlet,r.item.rowDef,o,{$implicit:r.item.data});this._rowDefsByView.set(s,r.item.rowDef)}else a.context.$implicit=r.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let r=EM(this._headerRowOutlet,"thead");r&&(r.style.display=e.length?"":"none")}let i=this._headerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["top"]),this._stickyStyler.stickRows(e,i,"top"),this._headerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let r=EM(this._footerRowOutlet,"tfoot");r&&(r.style.display=e.length?"":"none")}let i=this._footerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["bottom"]),this._stickyStyler.stickRows(e,i,"bottom"),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,i),this._footerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),i=this._getRenderedRows(this._rowOutlet),r=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...i,...r],["left","right"]),this._stickyColumnStylesNeedReset=!1),e.forEach((o,a)=>{this._addStickyColumnStyles([o],this._headerRowDefs[a])}),this._rowDefs.forEach(o=>{let a=[];for(let s=0;s<i.length;s++)this._renderRows[s].rowDef===o&&a.push(i[s]);this._addStickyColumnStyles(a,o)}),r.forEach((o,a)=>{this._addStickyColumnStyles([o],this._footerRowDefs[a])}),Array.from(this._columnDefsByName.values()).forEach(o=>o.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let i=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||i,this._forceRecalculateCellWidths=i,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],i=Math.min(this._data.length,this._renderedRange.end),r=this._cachedRenderRowsMap;this._cachedRenderRowsMap=new Map;for(let o=this._renderedRange.start;o<i;o++){let a=this._data[o],s=this._getRenderRowsForData(a,o,r.get(a));this._cachedRenderRowsMap.has(a)||this._cachedRenderRowsMap.set(a,new WeakMap);for(let l=0;l<s.length;l++){let c=s[l],d=this._cachedRenderRowsMap.get(c.data);d.has(c.rowDef)?d.get(c.rowDef).push(c):d.set(c.rowDef,[c]),e.push(c)}}return e}_getRenderRowsForData(e,i,r){return this._getRowDefs(e,i).map(a=>{let s=r&&r.has(a)?r.get(a):[];if(s.length){let l=s.shift();return l.dataIndex=i,l}else return{data:e,rowDef:a,dataIndex:i}})}_cacheColumnDefs(){this._columnDefsByName.clear(),Jf(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(i=>{this._columnDefsByName.has(i.name),this._columnDefsByName.set(i.name,i)})}_cacheRowDefs(){this._headerRowDefs=Jf(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=Jf(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=Jf(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(i=>!i.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(a,s)=>{let l=!!s.getColumnsDiff();return a||l},i=this._rowDefs.reduce(e,!1);i&&this._forceRenderDataRows();let r=this._headerRowDefs.reduce(e,!1);r&&this._forceRenderHeaderRows();let o=this._footerRowDefs.reduce(e,!1);return o&&this._forceRenderFooterRows(),i||r||o}_switchDataSource(e){this._data=[],Ec(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;Ec(this.dataSource)?e=this.dataSource.connect(this):Gr(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=Q(this.dataSource)),this._renderChangeSubscription=an([e,this.viewChange]).pipe(we(this._onDestroy)).subscribe(([i,r])=>{this._data=i||[],this._renderedRange=r,this._dataStream.next(i),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,i)=>this._renderRow(this._headerRowOutlet,e,i)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,i)=>this._renderRow(this._footerRowOutlet,e,i)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,i){let r=Array.from(i?.columns||[]).map(s=>{let l=this._columnDefsByName.get(s);if(!l)throw DM(s);return l}),o=r.map(s=>s.sticky),a=r.map(s=>s.stickyEnd);this._stickyStyler.updateStickyColumns(e,o,a,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let i=[];for(let r=0;r<e.viewContainer.length;r++){let o=e.viewContainer.get(r);i.push(o.rootNodes[0])}return i}_getRowDefs(e,i){if(this._rowDefs.length===1)return[this._rowDefs[0]];let r=[];if(this.multiTemplateDataRows)r=this._rowDefs.filter(o=>!o.when||o.when(i,e));else{let o=this._rowDefs.find(a=>a.when&&a.when(i,e))||this._defaultRowDef;o&&r.push(o)}return r.length,r}_getEmbeddedViewArgs(e,i){let r=e.rowDef,o={$implicit:e.data};return{templateRef:r.template,context:o,index:i}}_renderRow(e,i,r,o={}){let a=e.viewContainer.createEmbeddedView(i.template,o,r);return this._renderCellTemplateForItem(i,o),a}_renderCellTemplateForItem(e,i){for(let r of this._getCellTemplates(e))Xi.mostRecentCellOutlet&&Xi.mostRecentCellOutlet._viewContainer.createEmbeddedView(r,i);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let i=0,r=e.length;i<r;i++){let a=e.get(i).context;a.count=r,a.first=i===0,a.last=i===r-1,a.even=i%2===0,a.odd=!a.even,this.multiTemplateDataRows?(a.dataIndex=this._renderRows[i].dataIndex,a.renderIndex=i):a.index=this._renderRows[i].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,i=>{let r=this._columnDefsByName.get(i);if(!r)throw DM(i);return e.extractCellTemplate(r)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(i,r)=>i||r.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:"ltr",i=this._injector;this._stickyStyler=new by(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,i),(this._dir?this._dir.change:Q()).pipe(we(this._onDestroy)).subscribe(r=>{this._stickyStyler.direction=r,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let i=typeof requestAnimationFrame<"u"?vd:hd;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(ra(0,i),we(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(r,o)=>this._measureRangeSize(r,o)}),an([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(we(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s){let l=o.offsets[a],c=r!==0?Math.max(r-l,l):-l;for(let d of s)d.style.top=`${-c}px`}}}),an([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(we(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s)for(let l of s)l.style.bottom=`${r+o.offsets[a]}px`}})}_getOwnDefs(e){return e.filter(i=>!i._table||i._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let i=this._rowOutlet.viewContainer.length===0;if(i===this._isShowingNoDataRow)return;let r=this._noDataRowOutlet.viewContainer;if(i){let o=r.createEmbeddedView(e.templateRef),a=o.rootNodes[0];if(o.rootNodes.length===1&&a?.nodeType===this._document.ELEMENT_NODE){a.setAttribute("role","row"),a.classList.add(...e._contentClassNames);let s=a.querySelectorAll(e._cellSelector);for(let l=0;l<s.length;l++)s[l].classList.add(...e._cellClassNames)}}else r.clear();this._isShowingNoDataRow=i,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,i){if(e.start>=e.end||i!=="vertical")return 0;let r=this.viewChange.value,o=this._rowOutlet.viewContainer;e.start<r.start||e.end>r.end;let a=e.start-r.start,s=e.end-e.start,l,c;for(let p=0;p<s;p++){let f=o.get(p+a);if(f&&f.rootNodes.length){l=c=f.rootNodes[0];break}}for(let p=s-1;p>-1;p--){let f=o.get(p+a);if(f&&f.rootNodes.length){c=f.rootNodes[f.rootNodes.length-1];break}}let d=l?.getBoundingClientRect?.(),m=c?.getBoundingClientRect?.();return d&&m?m.bottom-d.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],i=["caption","colgroup, col","*"];function r(s,l){s&1&&V(0,2)}function o(s,l){s&1&&(g(0,"thead",0),It(1,1),h(),g(2,"tbody",0),It(3,2)(4,3),h(),g(5,"tfoot",0),It(6,4),h())}function a(s,l){s&1&&It(0,1)(1,2)(2,3)(3,4)}return N({type:t,selectors:[["cdk-table"],["table","cdk-table",""]],contentQueries:function(l,c,d){if(l&1&&wt(d,NM,5)(d,Qi,5)(d,ip,5)(d,Qc,5)(d,Jc,5),l&2){let m;W(m=G())&&(c._noDataRow=m.first),W(m=G())&&(c._contentColumnDefs=m),W(m=G())&&(c._contentRowDefs=m),W(m=G())&&(c._contentHeaderRowDefs=m),W(m=G())&&(c._contentFooterRowDefs=m)}},hostAttrs:[1,"cdk-table"],hostVars:2,hostBindings:function(l,c){l&2&&Y("cdk-table-fixed-layout",c.fixedLayout)},inputs:{trackBy:"trackBy",dataSource:"dataSource",multiTemplateDataRows:[2,"multiTemplateDataRows","multiTemplateDataRows",O],fixedLayout:[2,"fixedLayout","fixedLayout",O],recycleRows:[2,"recycleRows","recycleRows",O]},outputs:{contentChanged:"contentChanged"},exportAs:["cdkTable"],features:[he([{provide:Jn,useExisting:t},{provide:Zc,useValue:null}])],ngContentSelectors:i,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(l,c){l&1&&(Ee(e),V(0),V(1,1),I(2,r,1,0),I(3,o,7,0)(4,a,4,0)),l&2&&(b(2),k(c._isServer?2:-1),b(),k(c._isNativeHtmlTable?3:4))},dependencies:[Cy,wy,Dy,Sy],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return t})();function Jf(t,n){return t.concat(Array.from(n))}function EM(t,n){let e=n.toUpperCase(),i=t.viewContainer.element.nativeElement;for(;i;){let r=i.nodeType===1?i.nodeName:null;if(r===e)return i;if(r==="TABLE")break;i=i.parentNode}return null}var TM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[jc]})}return t})();var vs=(()=>{class t extends Ey{stickyCssClass="mat-mdc-table-sticky";needsPositionStickyOnElement=!1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],i=["caption","colgroup, col","*"];function r(s,l){s&1&&V(0,2)}function o(s,l){s&1&&(g(0,"thead",0),It(1,1),h(),g(2,"tbody",2),It(3,3)(4,4),h(),g(5,"tfoot",0),It(6,5),h())}function a(s,l){s&1&&It(0,1)(1,3)(2,4)(3,5)}return N({type:t,selectors:[["mat-table"],["table","mat-table",""]],hostAttrs:[1,"mat-mdc-table","mdc-data-table__table"],hostVars:2,hostBindings:function(l,c){l&2&&Y("mat-table-fixed-layout",c.fixedLayout)},exportAs:["matTable"],features:[he([{provide:Ey,useExisting:t},{provide:Jn,useExisting:t},{provide:Zc,useValue:null}]),ie],ngContentSelectors:i,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["role","rowgroup",1,"mdc-data-table__content"],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(l,c){l&1&&(Ee(e),V(0),V(1,1),I(2,r,1,0),I(3,o,7,0)(4,a,4,0)),l&2&&(b(2),k(c._isServer?2:-1),b(),k(c._isNativeHtmlTable?3:4))},dependencies:[Cy,wy,Dy,Sy],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return t})(),ys=(()=>{class t extends ep{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matCellDef",""]],features:[he([{provide:ep,useExisting:t}]),ie]})}return t})(),_s=(()=>{class t extends tp{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matHeaderCellDef",""]],features:[he([{provide:tp,useExisting:t}]),ie]})}return t})(),rp=(()=>{class t extends np{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matFooterCellDef",""]],features:[he([{provide:np,useExisting:t}]),ie]})}return t})(),xs=(()=>{class t extends Qi{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matColumnDef",""]],inputs:{name:[0,"matColumnDef","name"]},features:[he([{provide:Qi,useExisting:t}]),ie]})}return t})(),ws=(()=>{class t extends MM{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-header-cell"],["th","mat-header-cell",""]],hostAttrs:["role","columnheader",1,"mat-mdc-header-cell","mdc-data-table__header-cell"],features:[ie]})}return t})(),op=(()=>{class t extends IM{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-footer-cell"],["td","mat-footer-cell",""]],hostAttrs:[1,"mat-mdc-footer-cell","mdc-data-table__cell"],features:[ie]})}return t})(),Cs=(()=>{class t extends kM{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-cell"],["td","mat-cell",""]],hostAttrs:[1,"mat-mdc-cell","mdc-data-table__cell"],features:[ie]})}return t})();var Ss=(()=>{class t extends Qc{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matHeaderRowDef",""]],inputs:{columns:[0,"matHeaderRowDef","columns"],sticky:[2,"matHeaderRowDefSticky","sticky",O]},features:[he([{provide:Qc,useExisting:t}]),ie]})}return t})(),ap=(()=>{class t extends Jc{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matFooterRowDef",""]],inputs:{columns:[0,"matFooterRowDef","columns"],sticky:[2,"matFooterRowDefSticky","sticky",O]},features:[he([{provide:Jc,useExisting:t}]),ie]})}return t})(),Ds=(()=>{class t extends ip{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matRowDef",""]],inputs:{columns:[0,"matRowDefColumns","columns"],when:[0,"matRowDefWhen","when"]},features:[he([{provide:ip,useExisting:t}]),ie]})}return t})(),Es=(()=>{class t extends yy{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=N({type:t,selectors:[["mat-header-row"],["tr","mat-header-row",""]],hostAttrs:["role","row",1,"mat-mdc-header-row","mdc-data-table__header-row"],exportAs:["matHeaderRow"],features:[he([{provide:yy,useExisting:t}]),ie],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})(),sp=(()=>{class t extends _y{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=N({type:t,selectors:[["mat-footer-row"],["tr","mat-footer-row",""]],hostAttrs:["role","row",1,"mat-mdc-footer-row","mdc-data-table__row"],exportAs:["matFooterRow"],features:[he([{provide:_y,useExisting:t}]),ie],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})(),Ms=(()=>{class t extends xy{static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275cmp=N({type:t,selectors:[["mat-row"],["tr","mat-row",""]],hostAttrs:["role","row",1,"mat-mdc-row","mdc-data-table__row"],exportAs:["matRow"],features:[he([{provide:xy,useExisting:t}]),ie],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&It(0,0)},dependencies:[Xi],encapsulation:2,changeDetection:1})}return t})();var Is=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[TM,xe]})}return t})(),w2=9007199254740991,bs=class extends Dc{_data;_renderData=new Ye([]);_filter=new Ye("");_internalPageChanges=new D;_renderChangesSubscription=null;filteredData;get data(){return this._data.value}set data(n){n=Array.isArray(n)?n:[],this._data.next(n),this._renderChangesSubscription||this._filterData(n)}get filter(){return this._filter.value}set filter(n){this._filter.next(n),this._renderChangesSubscription||this._filterData(this.data)}get sort(){return this._sort}set sort(n){this._sort=n,this._updateChangeSubscription()}_sort;get paginator(){return this._paginator}set paginator(n){this._paginator=n,this._updateChangeSubscription()}_paginator;sortingDataAccessor=(n,e)=>{let i=n[e];if(ef(i)){let r=Number(i);return r<w2?r:i}return i};sortData=(n,e)=>{let i=e.active,r=e.direction;return!i||r==""?n:n.sort((o,a)=>{let s=this.sortingDataAccessor(o,i),l=this.sortingDataAccessor(a,i),c=typeof s,d=typeof l;c!==d&&(c==="number"&&(s+=""),d==="number"&&(l+=""));let m=0;return s!=null&&l!=null?s>l?m=1:s<l&&(m=-1):s!=null?m=1:l!=null&&(m=-1),m*(r=="asc"?1:-1)})};filterPredicate=(n,e)=>{let i=e.trim().toLowerCase();return Object.values(n).some(r=>`${r}`.toLowerCase().includes(i))};constructor(n=[]){super(),this._data=new Ye(n),this._updateChangeSubscription()}_updateChangeSubscription(){let n=this._sort?bt(this._sort.sortChange,this._sort.initialized):Q(null),e=this._paginator?bt(this._paginator.page,this._internalPageChanges,this._paginator.initialized):Q(null),i=this._data,r=an([i,this._filter]).pipe(ae(([s])=>this._filterData(s))),o=an([r,n]).pipe(ae(([s])=>this._orderData(s))),a=an([o,e]).pipe(ae(([s])=>this._pageData(s)));this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=a.subscribe(s=>this._renderData.next(s))}_filterData(n){return this.filteredData=this.filter==null||this.filter===""?n:n.filter(e=>this.filterPredicate(e,this.filter)),this.paginator&&this._updatePaginator(this.filteredData.length),this.filteredData}_orderData(n){return this.sort?this.sortData(n.slice(),this.sort):n}_pageData(n){if(!this.paginator)return n;let e=this.paginator.pageIndex*this.paginator.pageSize;return n.slice(e,e+this.paginator.pageSize)}_updatePaginator(n){Promise.resolve().then(()=>{let e=this.paginator;if(e&&(e.length=n,e.pageIndex>0)){let i=Math.ceil(e.length/e.pageSize)-1||0,r=Math.min(e.pageIndex,i);r!==e.pageIndex&&(e.pageIndex=r,this._internalPageChanges.next())}})}connect(){return this._renderChangesSubscription||this._updateChangeSubscription(),this._renderData}disconnect(){this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=null}};var RM=new _("MAT_SORT_DEFAULT_OPTIONS"),ed=(()=>{class t{_defaultOptions;_initializedStream=new $r(1);sortables=new Map;_stateChanges=new D;active;start="asc";get direction(){return this._direction}set direction(e){this._direction=e}_direction="";disableClear;disabled=!1;sortChange=new U;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return"";let i=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,r=C2(e.start||this.start,i),o=r.indexOf(this.direction)+1;return o>=r.length&&(o=0),r[o]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static \u0275fac=function(i){return new(i||t)(q(RM,8))};static \u0275dir=w({type:t,selectors:[["","matSort",""]],hostAttrs:[1,"mat-sort"],inputs:{active:[0,"matSortActive","active"],start:[0,"matSortStart","start"],direction:[0,"matSortDirection","direction"],disableClear:[2,"matSortDisableClear","disableClear",O],disabled:[2,"matSortDisabled","disabled",O]},outputs:{sortChange:"matSortChange"},exportAs:["matSort"],features:[Ie]})}return t})();function C2(t,n){let e=["asc","desc"];return t=="desc"&&e.reverse(),n||e.push(""),e}var AM=(()=>{class t{_sort=u(ed,{optional:!0});_columnDef=u(Qi,{optional:!0});_changeDetectorRef=u(He);_focusMonitor=u(Mn);_elementRef=u(A);_ariaDescriber=u(lf,{optional:!0});_renderChanges;_animationsDisabled=nt();_recentlyCleared=R(null);_sortButton;id;arrowPosition="after";start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription="Sort";disableClear;constructor(){u(dt).load(kn);let e=u(RM,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=bt(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(".mat-sort-header-container"),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),i=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?i:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction==="asc"||this._sort.direction==="desc")}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction=="asc"?"ascending":"descending":"none"}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["","matSortHeaderIcon",""]]],i=["*","[matSortHeaderIcon]"];function r(a,s){a&1&&(jn(),We(0,"svg",3),Ht(1,"path",4),qe())}function o(a,s){a&1&&(We(0,"div",2),V(1,1,null,r,2,0),qe())}return N({type:t,selectors:[["","mat-sort-header",""]],hostAttrs:[1,"mat-sort-header"],hostVars:3,hostBindings:function(s,l){s&1&&J("click",function(){return l._toggleOnInteraction()})("keydown",function(d){return l._handleKeydown(d)})("mouseleave",function(){return l._recentlyCleared.set(null)}),s&2&&(_e("aria-sort",l._getAriaSortAttribute()),Y("mat-sort-header-disabled",l._isDisabled()))},inputs:{id:[0,"mat-sort-header","id"],arrowPosition:"arrowPosition",start:"start",disabled:[2,"disabled","disabled",O],sortActionDescription:"sortActionDescription",disableClear:[2,"disableClear","disableClear",O]},exportAs:["matSortHeader"],ngContentSelectors:i,decls:4,vars:17,consts:[[1,"mat-sort-header-container","mat-focus-indicator"],[1,"mat-sort-header-content"],[1,"mat-sort-header-arrow"],["viewBox","0 -960 960 960","focusable","false","aria-hidden","true"],["d","M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z"]],template:function(s,l){s&1&&(Ee(e),We(0,"div",0)(1,"div",1),V(2),qe(),I(3,o,3,0,"div",2),qe()),s&2&&(Y("mat-sort-header-sorted",l._isSorted())("mat-sort-header-position-before",l.arrowPosition==="before")("mat-sort-header-descending",l._sort.direction==="desc")("mat-sort-header-ascending",l._sort.direction==="asc")("mat-sort-header-recently-cleared-ascending",l._recentlyCleared()==="asc")("mat-sort-header-recently-cleared-descending",l._recentlyCleared()==="desc")("mat-sort-header-animations-disabled",l._animationsDisabled),_e("tabindex",l._isDisabled()?null:0)("role",l._isDisabled()?null:"button"),b(3),k(l._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return t})(),OM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var Iy=new _("CdkAccordion"),PM=(()=>{class t{_stateChanges=new D;_openCloseAllActions=new D;id=u(ut).getId("cdk-accordion-");multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",O]},exportAs:["cdkAccordion"],features:[he([{provide:Iy,useExisting:t}]),Ie]})}return t})(),FM=(()=>{class t{accordion=u(Iy,{optional:!0,skipSelf:!0});_changeDetectorRef=u(He);_expansionDispatcher=u(Ic);_openCloseAllSubscription=le.EMPTY;closed=new U;opened=new U;destroyed=new U;expandedChange=new U;id=u(ut).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let i=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,i)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=R(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,i)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===i&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",O],disabled:[2,"disabled","disabled",O]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[he([{provide:Iy,useValue:void 0}])]})}return t})(),LM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({})}return t})();var ky=new _("MAT_ACCORDION"),VM=new _("MAT_EXPANSION_PANEL"),D2=(()=>{class t{_template=u(_t);_expansionPanel=u(VM,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["ng-template","matExpansionPanelContent",""]]})}return t})(),jM=new _("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),Ny=(()=>{class t extends FM{_viewContainerRef=u(Xe);_animationsDisabled=nt();_document=u($);_ngZone=u(B);_elementRef=u(A);_renderer=u(Ae);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new U;afterCollapse=new U;_inputChanges=new D;accordion=u(ky,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=u(ut).getId("mat-expansion-panel-header-");constructor(){super();let e=u(jM,{optional:!0});this._expansionDispatcher=u(Ic),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(Et(null),Se(()=>this.expanded&&!this._portal),Dt(1)).subscribe(()=>{this._portal=new Ki(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,i=this._body.nativeElement;return e===i||i.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:i})=>{e===this._bodyWrapper?.nativeElement&&i==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled")},200)})}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["body"],i=["bodyWrapper"],r=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],o=["mat-expansion-panel-header","*","mat-action-row"];function a(s,l){}return N({type:t,selectors:[["mat-expansion-panel"]],contentQueries:function(l,c,d){if(l&1&&wt(d,D2,5),l&2){let m;W(m=G())&&(c._lazyContent=m.first)}},viewQuery:function(l,c){if(l&1&&ht(e,5)(i,5),l&2){let d;W(d=G())&&(c._body=d.first),W(d=G())&&(c._bodyWrapper=d.first)}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(l,c){l&2&&Y("mat-expanded",c.expanded)("mat-expansion-panel-spacing",c._hasSpacing())},inputs:{hideToggle:[2,"hideToggle","hideToggle",O],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[he([{provide:ky,useValue:void 0},{provide:VM,useExisting:t}]),ie,Ie],ngContentSelectors:o,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(l,c){l&1&&(Ee(r),V(0),g(1,"div",2,0)(3,"div",3,1)(5,"div",4),V(6,1),ke(7,a,0,0,"ng-template",5),h(),V(8,2),h()()),l&2&&(b(),_e("inert",c.expanded?null:""),b(2),K("id",c.id),_e("aria-labelledby",c._headerId),b(4),K("cdkPortalOutlet",c._portal))},dependencies:[jE],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-expansion-container-text-color, var(--%NS%mat-sys-on-surface));
  border-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--%NS%mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--%NS%mat-expansion-container-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-expansion-container-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-expansion-container-text-weight, var(--%NS%mat-sys-body-large-weight));
  line-height: var(--%NS%mat-expansion-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  letter-spacing: var(--%NS%mat-expansion-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--%NS%mat-expansion-actions-divider-color, var(--%NS%mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})})()}return t})();var Ty=(()=>{class t{panel=u(Ny,{host:!0});_element=u(A);_focusMonitor=u(Mn);_changeDetectorRef=u(He);_parentChangeSubscription=le.EMPTY;constructor(){u(dt).load(kn);let e=this.panel,i=u(jM,{optional:!0}),r=u(new Sn("tabindex"),{optional:!0}),o=e.accordion?e.accordion._stateChanges.pipe(Se(a=>!!(a.hideToggle||a.togglePosition))):it;this.tabIndex=parseInt(r||"")||0,this._parentChangeSubscription=bt(e.opened,e.closed,o,e._inputChanges.pipe(Se(a=>!!(a.hideToggle||a.disabled||a.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(Se(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),i&&(this.expandedHeight=i.expandedHeight,this.collapsedHeight=i.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:$t(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,i){e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],i=["mat-panel-title","mat-panel-description","*"];function r(o,a){o&1&&(We(0,"span",1),jn(),We(1,"svg",2),Ht(2,"path",3),qe()())}return N({type:t,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(a,s){a&1&&J("click",function(){return s._toggle()})("keydown",function(c){return s._keydown(c)}),a&2&&(_e("id",s.panel._headerId)("tabindex",s.disabled?-1:s.tabIndex)("aria-controls",s._getPanelId())("aria-expanded",s._isExpanded())("aria-disabled",s.panel.disabled),_o("height",s._getHeaderHeight()),Y("mat-expanded",s._isExpanded())("mat-expansion-toggle-indicator-after",s._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",s._getTogglePosition()==="before"))},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",o=>o==null?0:wo(o)]},ngContentSelectors:i,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(a,s){a&1&&(Ee(e),We(0,"span",0),V(1),V(2,1),V(3,2),qe(),I(4,r,3,0,"span",1)),a&2&&(Y("mat-content-hide-toggle",!s._showToggle()),b(4),k(s._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
  outline: 0;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--%NS%mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--%NS%mat-expansion-header-text-font, var(--%NS%mat-sys-title-medium-font));
  font-size: var(--%NS%mat-expansion-header-text-size, var(--%NS%mat-sys-title-medium-size));
  font-weight: var(--%NS%mat-expansion-header-text-weight, var(--%NS%mat-sys-title-medium-weight));
  line-height: var(--%NS%mat-expansion-header-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  letter-spacing: var(--%NS%mat-expansion-header-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--%NS%mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--%NS%mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--%NS%mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--%NS%mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--%NS%mat-expansion-header-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--%NS%mat-expansion-header-description-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})})()}return t})();var BM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-panel-title"]],hostAttrs:[1,"mat-expansion-panel-header-title"]})}return t})(),HM=(()=>{class t extends PM{_keyManager;_ownHeaders=new zn;_headers;hideToggle=!1;displayMode="default";togglePosition="after";ngAfterContentInit(){this._headers.changes.pipe(Et(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(i=>i.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new Lo(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static \u0275fac=(()=>{let e;return function(r){return(e||(e=Ce(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-accordion"]],contentQueries:function(i,r,o){if(i&1&&wt(o,Ty,5),i&2){let a;W(a=G())&&(r._headers=a)}},hostAttrs:[1,"mat-accordion"],hostVars:2,hostBindings:function(i,r){i&2&&Y("mat-accordion-multi",r.multi)},inputs:{hideToggle:[2,"hideToggle","hideToggle",O],displayMode:"displayMode",togglePosition:"togglePosition"},exportAs:["matAccordion"],features:[he([{provide:ky,useExisting:t}]),ie]})}return t})(),zM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[LM,Pf,xe]})}return t})();var cp=new _("MAT_OPTION_PARENT_COMPONENT"),dp=new _("MatOptgroup");var lp=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}},ei=(()=>{class t{_element=u(A);_changeDetectorRef=u(He);_parent=u(cp,{optional:!0});group=u(dp,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=u(ut).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=R(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new U;_text;_stateChanges=new D;constructor(){let e=u(dt);e.load(kn),e.load(gc),this._signalDisableRipple=!!this._parent&&Bt(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,i){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!$t(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new lp(this,e))}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["text"],i=[[["mat-icon"]],"*"],r=["mat-icon","*"];function o(l,c){if(l&1&&ue(0,"mat-pseudo-checkbox",1),l&2){let d=F();K("disabled",d.disabled)("state",d.selected?"checked":"unchecked")}}function a(l,c){if(l&1&&ue(0,"mat-pseudo-checkbox",3),l&2){let d=F();K("disabled",d.disabled)}}function s(l,c){if(l&1&&(g(0,"span",4),y(1),h()),l&2){let d=F();b(),Qe("(",d.group.label,")")}}return N({type:t,selectors:[["mat-option"]],viewQuery:function(c,d){if(c&1&&ht(e,7),c&2){let m;W(m=G())&&(d._text=m.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,d){c&1&&J("click",function(){return d._selectViaInteraction()})("keydown",function(p){return d._handleKeydown(p)}),c&2&&(qn("id",d.id),_e("aria-selected",d.selected)("aria-disabled",d.disabled.toString()),Y("mdc-list-item--selected",d.selected)("mat-mdc-option-multiple",d.multiple)("mat-mdc-option-active",d.active)("mdc-list-item--disabled",d.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",O]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:r,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,d){c&1&&(Ee(i),I(0,o,1,2,"mat-pseudo-checkbox",1),V(1),g(2,"span",2,0),V(4,1),h(),I(5,a,1,1,"mat-pseudo-checkbox",3),I(6,s,2,1,"span",4),ue(7,"div",5)),c&2&&(k(d.multiple?0:-1),b(5),k(!d.multiple&&d.selected&&!d.hideSingleSelectionIndicator?5:-1),b(),k(d.group&&d.group._inert?6:-1),b(),K("matRippleTrigger",d._getHostElement())("matRippleDisabled",d.disabled||d.disableRipple))},dependencies:[OE,cf],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return t})();function Ry(t,n,e){if(e.length){let i=n.toArray(),r=e.toArray(),o=0;for(let a=0;a<t+1;a++)i[a].group&&i[a].group===r[o]&&o++;return o}return 0}function Ay(t,n,e,i){return t<e?t:t+n>e+i?Math.max(0,t-i+n):e}var Pr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[kr,Rf,ei,xe]})}return t})();var M2=new _("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(se);return()=>Zi(t)}}),I2=new _("MAT_SELECT_CONFIG"),k2=new _("MatSelectTrigger"),Py=class{source;value;constructor(n,e){this.source=n,this.value=e}},ks=(()=>{class t{_viewportRuler=u(Xn);_changeDetectorRef=u(He);_elementRef=u(A);_dir=u(tn,{optional:!0});_idGenerator=u(ut);_renderer=u(Ae);_parentFormField=u(Kc,{optional:!0});ngControl=u(Tn,{self:!0,optional:!0});_liveAnnouncer=u(jv);_defaultOptions=u(I2,{optional:!0});_animationsDisabled=nt();_popoverLocation;_initialized=new D;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let i=this.options.toArray()[e];if(i){let r=this.panel.nativeElement,o=Ry(e,this.options,this.optionGroups),a=i._getHostElement();e===0&&o===1?r.scrollTop=0:r.scrollTop=Ay(a.offsetTop,a.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Py(this,e)}_scrollStrategyFactory=u(M2);_panelOpen=!1;_compareWith=(e,i)=>e===i;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new D;_errorStateTracker;stateChanges=new D;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=R(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Ne.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Yr(()=>{let e=this.options;return e?e.changes.pipe(Et(e),vt(()=>bt(...e.map(i=>i.onSelectionChange)))):this._initialized.pipe(vt(()=>this.optionSelectionChanges))});openedChange=new U;_openedStream=this.openedChange.pipe(Se(e=>e),ae(()=>{}));_closedStream=this.openedChange.pipe(Se(e=>!e),ae(()=>{}));selectionChange=new U;valueChange=new U;constructor(){let e=u(Yf),i=u(Fc,{optional:!0}),r=u(qi,{optional:!0}),o=u(new Sn("tabindex"),{optional:!0}),a=u($c,{optional:!0}),s=u(Wf,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ms(e,s||this.ngControl,r,i,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Mc(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(we(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(we(this._destroy)).subscribe(e=>{e.added.forEach(i=>i.select()),e.removed.forEach(i=>i.deselect())}),this.options.changes.pipe(Et(null),we(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),i=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute("aria-labelledby",e):r.removeAttribute("aria-labelledby")}i&&(this._previousControl!==i.control&&(this._previousControl!==void 0&&i.disabled!==null&&i.disabled!==this.disabled&&(this.disabled=i.disabled),this._previousControl=i.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Dt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{i(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,i=this._renderer.listen(e,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(i=>i.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let i=e.keyCode,r=i===40||i===38||i===37||i===39,o=i===13||i===32,a=this._keyManager;if(!a.isTyping()&&o&&!$t(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let i=this._keyManager,r=e.keyCode,o=r===40||r===38,a=i.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!a&&(r===13||r===32)&&i.activeItem&&!$t(e))e.preventDefault(),i.activeItem._selectViaInteraction();else if(!a&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=i.activeItemIndex;i.onKeydown(e),this._multiple&&o&&e.shiftKey&&i.activeItem&&i.activeItemIndex!==s&&i.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!$t(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(i=>i.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(i=>this._selectOptionByValue(i)),this._sortValues();else{let i=this._selectOptionByValue(e);i?this._keyManager.updateActiveItem(i):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let i=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch{return!1}});return i&&this._selectionModel.select(i),i}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof ds?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new xc(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=bt(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(we(e)).subscribe(i=>{this._onSelect(i.source,i.isUserInput),i.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),bt(...this.options.map(i=>i._stateChanges)).pipe(we(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,i){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),i&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),i&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((i,r)=>this.sortComparator?this.sortComparator(i,r,e):e.indexOf(i)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let i;this.multiple?i=this.selected.map(r=>r.value):i=this.selected?this.selected.value:e,this._value=i,this.valueChange.emit(i),this._onChange(i),this.selectionChange.emit(this._getChangeEvent(i)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let i=0;i<this.options.length;i++)if(!this.options.get(i).disabled){e=i;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,i=e?e+" ":"";return this.ariaLabelledby?i+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(e){let i=Pt(e);i&&(i.tagName==="MAT-OPTION"||i.classList.contains("cdk-overlay-backdrop")||i.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["trigger"],i=["panel"],r=[[["mat-select-trigger"]],"*"],o=["mat-select-trigger","*"];function a(m,p){if(m&1&&(g(0,"span",4),y(1),h()),m&2){let f=F();b(),Be(f.placeholder)}}function s(m,p){m&1&&V(0)}function l(m,p){if(m&1&&(g(0,"span",11),y(1),h()),m&2){let f=F(2);b(),Be(f.triggerValue)}}function c(m,p){if(m&1&&(g(0,"span",5),I(1,s,1,0)(2,l,2,1,"span",11),h()),m&2){let f=F();b(),k(f.customTrigger?1:2)}}function d(m,p){if(m&1){let f=ct();g(0,"div",12,1),J("keydown",function(C){Le(f);let E=F();return Ve(E._handleKeydown(C))}),V(2,1),h()}if(m&2){let f=F();fn(f.panelClass),Y("mat-select-panel-animations-enabled",!f._animationsDisabled)("mat-primary",f._parentFormField?.color==="primary")("mat-accent",f._parentFormField?.color==="accent")("mat-warn",f._parentFormField?.color==="warn")("mat-undefined",!f._parentFormField?.color),_e("id",f.id+"-panel")("aria-multiselectable",f.multiple)("aria-label",f.ariaLabel||null)("aria-labelledby",f._getPanelAriaLabelledby())}}return N({type:t,selectors:[["mat-select"]],contentQueries:function(p,f,v){if(p&1&&wt(v,k2,5)(v,ei,5)(v,dp,5),p&2){let C;W(C=G())&&(f.customTrigger=C.first),W(C=G())&&(f.options=C),W(C=G())&&(f.optionGroups=C)}},viewQuery:function(p,f){if(p&1&&ht(e,5)(i,5)(Uf,5),p&2){let v;W(v=G())&&(f.trigger=v.first),W(v=G())&&(f.panel=v.first),W(v=G())&&(f._overlayDir=v.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(p,f){p&1&&J("keydown",function(C){return f._handleKeydown(C)})("focus",function(){return f._onFocus()})("blur",function(){return f._onBlur()}),p&2&&(_e("id",f.id)("tabindex",f.disabled?-1:f.tabIndex)("aria-controls",f.panelOpen?f.id+"-panel":null)("aria-expanded",f.panelOpen)("aria-label",f.ariaLabel||null)("aria-required",f.required.toString())("aria-disabled",f.disabled.toString())("aria-invalid",f.errorState)("aria-activedescendant",f._getAriaActiveDescendant()),Y("mat-mdc-select-disabled",f.disabled)("mat-mdc-select-invalid",f.errorState)("mat-mdc-select-required",f.required)("mat-mdc-select-empty",f.empty)("mat-mdc-select-multiple",f.multiple)("mat-select-open",f.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",O],disableRipple:[2,"disableRipple","disableRipple",O],tabIndex:[2,"tabIndex","tabIndex",m=>m==null?0:wo(m)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",O],placeholder:"placeholder",required:[2,"required","required",O],multiple:[2,"multiple","multiple",O],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",O],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",wo],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",O]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[he([{provide:Yc,useExisting:t},{provide:cp,useExisting:t}]),Ie],ngContentSelectors:o,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(p,f){if(p&1&&(Ee(r),g(0,"div",2,0),J("click",function(){return f.open()}),g(3,"div",3),I(4,a,2,1,"span",4)(5,c,3,1,"span",5),h(),g(6,"div",6)(7,"div",7),jn(),g(8,"svg",8),ue(9,"path",9),h()()()(),ke(10,d,3,16,"ng-template",10),J("detach",function(){return f.close()})("backdropClick",function(){return f.close()})("overlayKeydown",function(C){return f._handleOverlayKeydown(C)})),p&2){let v=Bi(1);b(3),_e("id",f._valueId),b(),k(f.empty?4:5),b(6),K("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",f._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",f._scrollStrategy)("cdkConnectedOverlayOrigin",f._preferredOverlayOrigin||v)("cdkConnectedOverlayPositions",f._positions)("cdkConnectedOverlayWidth",f._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",f._popoverLocation)}},dependencies:[ds,Uf],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return t})();var Ns=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[Go,Pr,xe,Yi,gn,Pr]})}return t})();var N2=(t,n)=>n.id;function T2(t,n){t&1&&(g(0,"mat-error"),y(1,"ID is required"),h())}function R2(t,n){t&1&&(g(0,"mat-error"),y(1,"This product ID is already in use"),h())}function A2(t,n){if(t&1&&(g(0,"mat-option",6),y(1),h()),t&2){let e=n.$implicit;K("value",e.id),b(),Be(e.name)}}function O2(t,n){t&1&&(g(0,"mat-error"),y(1,"Vendor is required"),h())}function P2(t,n){t&1&&(g(0,"mat-error"),y(1,"Name is required"),h())}function F2(t,n){t&1&&(g(0,"mat-error"),y(1,"Cost is required"),h())}function L2(t,n){t&1&&(g(0,"mat-error"),y(1,"Cost cannot be negative"),h())}function V2(t,n){t&1&&(g(0,"mat-error"),y(1,"MSRP is required"),h())}function j2(t,n){t&1&&(g(0,"mat-error"),y(1,"MSRP cannot be negative"),h())}function B2(t,n){t&1&&(g(0,"mat-error"),y(1,"Re-order point is required"),h())}function H2(t,n){t&1&&(g(0,"mat-error"),y(1,"Re-order point cannot be negative"),h())}function z2(t,n){t&1&&(g(0,"mat-error"),y(1,"Economic order quantity is required"),h())}function U2(t,n){t&1&&(g(0,"mat-error"),y(1,"Economic order quantity cannot be negative"),h())}function $2(t,n){t&1&&(g(0,"mat-error"),y(1,"Quantity on hand is required"),h())}function W2(t,n){t&1&&(g(0,"mat-error"),y(1,"Quantity on hand cannot be negative"),h())}function G2(t,n){t&1&&(g(0,"mat-error"),y(1,"Quantity on order is required"),h())}function q2(t,n){t&1&&(g(0,"mat-error"),y(1,"Quantity on order cannot be negative"),h())}function Y2(t,n){if(t&1){let e=ct();g(0,"button",18),J("click",function(){Le(e);let r=F();return Ve(r.deleted.emit(r.product().id))}),y(1," Delete "),h(),ue(2,"span",16)}}var up=class t{product=en(gs);vendors=en([]);existingProducts=en([]);isNew=en(!1);saved=wr();deleted=wr();closed=wr();productForm=new Rr({id:new mt("",{nonNullable:!0,validators:[Ne.required,n=>this.validateUniqueId(n)]}),vendorId:new mt(0,{nonNullable:!0,validators:[Ne.min(1)]}),name:new mt("",{nonNullable:!0,validators:[Ne.required]}),cost:new mt(null,{validators:[Ne.required,Ne.min(0)]}),msrp:new mt(null,{validators:[Ne.required,Ne.min(0)]}),rop:new mt(null,{validators:[Ne.required,Ne.min(0)]}),eoq:new mt(null,{validators:[Ne.required,Ne.min(0)]}),qoh:new mt(null,{validators:[Ne.required,Ne.min(0)]}),qoo:new mt(null,{validators:[Ne.required,Ne.min(0)]})});ngOnChanges(n){(n.product||n.isNew)&&(this.productForm.setValue({id:this.product().id,vendorId:this.product().vendorId,name:this.product().name,cost:this.product().id?this.product().cost:null,msrp:this.product().id?this.product().msrp:null,rop:this.product().id?this.product().rop:null,eoq:this.product().id?this.product().eoq:null,qoh:this.product().id?this.product().qoh:null,qoo:this.product().id?this.product().qoo:null}),this.productForm.markAsPristine(),this.productForm.markAsUntouched()),n.existingProducts&&this.productForm.controls.id.updateValueAndValidity({emitEvent:!1})}save(){let n=this.productForm.getRawValue();n.cost===null||n.msrp===null||n.rop===null||n.eoq===null||n.qoh===null||n.qoo===null||this.saved.emit({id:n.id,vendorId:n.vendorId,name:n.name,cost:n.cost,msrp:n.msrp,rop:n.rop,eoq:n.eoq,qoh:n.qoh,qoo:n.qoo})}validateUniqueId(n){return this.isNew()&&this.existingProducts().some(i=>i.id===n.value)?{duplicate:!0}:null}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=N({type:t,selectors:[["app-product-details"]],inputs:{product:[1,"product"],vendors:[1,"vendors"],existingProducts:[1,"existingProducts"],isNew:[1,"isNew"]},outputs:{saved:"saved",deleted:"deleted",closed:"closed"},features:[Ie],decls:80,vars:20,consts:[[3,"formGroup"],["expanded",""],[2,"display","flex"],["floatLabel","always",2,"width","90%","margin","auto"],["matInput","","type","text","required","","formControlName","id",3,"readonly"],["required","","formControlName","vendorId"],[3,"value"],["matInput","","type","text","required","","formControlName","name"],["matInput","","type","number","min","0","step","0.01","required","","formControlName","cost"],["matInput","","type","number","min","0","step","0.01","required","","formControlName","msrp"],["matInput","","type","number","min","0","step","1","required","","formControlName","rop"],["matInput","","type","number","min","0","step","1","required","","formControlName","eoq"],["matInput","","type","number","min","0","step","1","required","","formControlName","qoh"],["matInput","","type","number","min","0","step","1","required","","formControlName","qoo"],[2,"display","flex","width","90%","margin","auto","margin-top","1em"],["mat-raised-button","","type","button",2,"color","green",3,"click","disabled"],[2,"flex","1 1 auto"],["mat-raised-button","","type","button",2,"color","maroon",3,"click"],["mat-raised-button","","type","button",2,"color","red",3,"click"]],template:function(e,i){e&1&&(g(0,"form",0)(1,"mat-accordion")(2,"mat-expansion-panel",1)(3,"mat-expansion-panel-header")(4,"mat-panel-title"),y(5,"Product Information"),h()(),g(6,"div",2)(7,"mat-form-field",3)(8,"mat-label"),y(9,"ID"),h(),g(10,"input",4),Ke(),h(),I(11,T2,2,0,"mat-error"),I(12,R2,2,0,"mat-error"),h()(),g(13,"div",2)(14,"mat-form-field",3)(15,"mat-label"),y(16,"Vendor"),h(),g(17,"mat-select",5),Ke(),Wn(18,A2,2,2,"mat-option",6,N2),h(),I(20,O2,2,0,"mat-error"),h()(),g(21,"div",2)(22,"mat-form-field",3)(23,"mat-label"),y(24,"Name"),h(),g(25,"input",7),Ke(),h(),I(26,P2,2,0,"mat-error"),h()(),g(27,"div",2)(28,"mat-form-field",3)(29,"mat-label"),y(30,"Cost"),h(),g(31,"input",8),Ke(),h(),I(32,F2,2,0,"mat-error"),I(33,L2,2,0,"mat-error"),h()(),g(34,"div",2)(35,"mat-form-field",3)(36,"mat-label"),y(37,"MSRP"),h(),g(38,"input",9),Ke(),h(),I(39,V2,2,0,"mat-error"),I(40,j2,2,0,"mat-error"),h()()(),g(41,"mat-expansion-panel")(42,"mat-expansion-panel-header")(43,"mat-panel-title"),y(44,"Inventory Information"),h()(),g(45,"div",2)(46,"mat-form-field",3)(47,"mat-label"),y(48,"Re-order Point"),h(),g(49,"input",10),Ke(),h(),I(50,B2,2,0,"mat-error"),I(51,H2,2,0,"mat-error"),h()(),g(52,"div",2)(53,"mat-form-field",3)(54,"mat-label"),y(55,"Economic Order Quantity"),h(),g(56,"input",11),Ke(),h(),I(57,z2,2,0,"mat-error"),I(58,U2,2,0,"mat-error"),h()(),g(59,"div",2)(60,"mat-form-field",3)(61,"mat-label"),y(62,"Quantity on Hand"),h(),g(63,"input",12),Ke(),h(),I(64,$2,2,0,"mat-error"),I(65,W2,2,0,"mat-error"),h()(),g(66,"div",2)(67,"mat-form-field",3)(68,"mat-label"),y(69,"Quantity on Order"),h(),g(70,"input",13),Ke(),h(),I(71,G2,2,0,"mat-error"),I(72,q2,2,0,"mat-error"),h()()()(),g(73,"div",14)(74,"button",15),J("click",function(){return i.save()}),y(75," Save "),h(),ue(76,"span",16),I(77,Y2,3,0),g(78,"button",17),J("click",function(){return i.closed.emit()}),y(79,"Close"),h()()()),e&2&&(K("formGroup",i.productForm),b(10),K("readonly",!i.isNew()),Ze(),b(),k(i.productForm.get("id")?.hasError("required")?11:-1),b(),k(i.productForm.get("id")?.hasError("duplicate")?12:-1),b(5),Ze(),b(),Gn(i.vendors()),b(2),k(i.productForm.get("vendorId")?.hasError("min")?20:-1),b(5),Ze(),b(),k(i.productForm.get("name")?.hasError("required")?26:-1),b(5),Ze(),b(),k(i.productForm.get("cost")?.hasError("required")?32:-1),b(),k(i.productForm.get("cost")?.hasError("min")?33:-1),b(5),Ze(),b(),k(i.productForm.get("msrp")?.hasError("required")?39:-1),b(),k(i.productForm.get("msrp")?.hasError("min")?40:-1),b(9),Ze(),b(),k(i.productForm.get("rop")?.hasError("required")?50:-1),b(),k(i.productForm.get("rop")?.hasError("min")?51:-1),b(5),Ze(),b(),k(i.productForm.get("eoq")?.hasError("required")?57:-1),b(),k(i.productForm.get("eoq")?.hasError("min")?58:-1),b(5),Ze(),b(),k(i.productForm.get("qoh")?.hasError("required")?64:-1),b(),k(i.productForm.get("qoh")?.hasError("min")?65:-1),b(5),Ze(),b(),k(i.productForm.get("qoo")?.hasError("required")?71:-1),b(),k(i.productForm.get("qoo")?.hasError("min")?72:-1),b(2),K("disabled",!i.productForm.valid),b(3),k(i.isNew()?-1:77))},dependencies:[Tf,Nf,Ar,Lc,cs,kf,ls,Oc,qi,Vc,nn,bi,qc,zM,HM,Ny,Ty,BM,gn,_i,Qn,ps,fs,Pr,ei,Ns,ks],styles:["mat-error[_ngcontent-%COMP%]{text-align:right}"]})};var Fr=class t extends Or{constructor(n){super(n,"products")}getByVendorId(n){return this.getAllBy("vendor",n)}static \u0275fac=function(e){return new(e||t)(z(mi))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};function K2(t,n){if(t&1){let e=ct();g(0,"mat-card-title",1),y(1),h(),g(2,"mat-card-content")(3,"app-product-details",2),J("saved",function(r){Le(e);let o=F();return Ve(o.saveProduct(r))})("deleted",function(r){Le(e);let o=F();return Ve(o.deleteProduct(r))})("closed",function(){Le(e);let r=F();return Ve(r.refresh())}),h()()}if(t&2){let e=F();b(),Qe(" ",e.newProduct()?"New Product":"Product Details"," "),b(2),K("product",e.productInDetail())("vendors",e.vendors())("existingProducts",e.products())("isNew",e.newProduct())}}function Z2(t,n){t&1&&(g(0,"th",15),y(1,"ID"),h())}function X2(t,n){if(t&1&&(g(0,"td",16),y(1),h()),t&2){let e=n.$implicit;b(),Be(e.id)}}function Q2(t,n){t&1&&(g(0,"th",17),y(1,"Vendor"),h())}function J2(t,n){if(t&1&&(g(0,"td",16),y(1),h()),t&2){let e=n.$implicit,i=F(2);b(),Qe(" ",i.vendorOfId(e.vendorId)?.name??"N/A"," ")}}function eV(t,n){t&1&&(g(0,"th",17),y(1,"Name"),h())}function tV(t,n){if(t&1&&(g(0,"td",16),y(1),h()),t&2){let e=n.$implicit;b(),Be(e.name)}}function nV(t,n){t&1&&(g(0,"th",17),y(1,"Cost"),h())}function iV(t,n){if(t&1&&(g(0,"td",16),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit;b(),Be(Ut(2,1,e.cost))}}function rV(t,n){t&1&&(g(0,"th",17),y(1,"MSRP"),h())}function oV(t,n){if(t&1&&(g(0,"td",16),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit;b(),Be(Ut(2,1,e.msrp))}}function aV(t,n){t&1&&(g(0,"th",17),y(1,"QOH"),h())}function sV(t,n){if(t&1&&(g(0,"td",16),y(1),h()),t&2){let e=n.$implicit;b(),Be(e.qoh)}}function lV(t,n){t&1&&ue(0,"tr",18)}function cV(t,n){if(t&1){let e=ct();g(0,"tr",19),J("click",function(){let r=Le(e).$implicit,o=F(2);return Ve(o.selectProduct(r))}),h()}}function dV(t,n){if(t&1&&(g(0,"mat-card-title",1),y(1,"Products"),h(),g(2,"mat-card-content")(3,"table",3),st(4,4),ke(5,Z2,2,0,"th",5)(6,X2,2,1,"td",6),lt(),st(7,7),ke(8,Q2,2,0,"th",8)(9,J2,2,1,"td",6),lt(),st(10,9),ke(11,eV,2,0,"th",8)(12,tV,2,1,"td",6),lt(),st(13,10),ke(14,nV,2,0,"th",8)(15,iV,3,3,"td",6),lt(),st(16,11),ke(17,rV,2,0,"th",8)(18,oV,3,3,"td",6),lt(),st(19,12),ke(20,aV,2,0,"th",8)(21,sV,2,1,"td",6),lt(),ke(22,lV,1,0,"tr",13)(23,cV,1,0,"tr",14),h()()),t&2){let e=F();b(3),K("dataSource",e.productsTable),b(19),K("matHeaderRowDef",e.tableColumns)("matHeaderRowDefSticky",!0),b(),K("matRowDefColumns",e.tableColumns)}}function uV(t,n){if(t&1){let e=ct();g(0,"button",20),J("click",function(){Le(e);let r=F();return Ve(r.addNewProduct())}),g(1,"mat-icon"),y(2,"control_point"),h()()}}var mp=class t{constructor(n,e){this.productService=n;this.vendorService=e}productService;vendorService;tableColumns=["id","vendor","name","cost","msrp","qoh"];productsTable=new bs;sort;products=R([]);vendors=R([]);productInDetail=R(gs);newProduct=R(!1);ngOnInit(){this.refresh()}ngAfterViewInit(){this.productsTable.sort=this.sort}refresh(){this.loadProducts(),this.loadVendors(),this.productInDetail.set(gs),this.newProduct.set(!1)}loadProducts(){this.productService.getAll().subscribe({next:n=>{this.products.set(n),this.productsTable.data=n},error:n=>console.error(n)})}loadVendors(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>console.error(n)})}vendorOfId(n){return this.vendors().find(e=>e.id===n)}selectProduct(n){this.productInDetail.set(n),this.newProduct.set(!1)}hasSelectedProduct(){return this.productInDetail().id!==""||this.newProduct()}addNewProduct(){this.productInDetail.set(gs),this.newProduct.set(!0)}saveProduct(n){this.newProduct()?this.createProduct(n):this.updateProduct(n)}createProduct(n){this.productService.create(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}updateProduct(n){this.productService.update(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}deleteProduct(n){this.productService.delete(n).subscribe({next:e=>console.log(`${e} deleted`),error:e=>console.error(e),complete:()=>this.refresh()})}static \u0275fac=function(e){return new(e||t)(q(Fr),q(xi))};static \u0275cmp=N({type:t,selectors:[["app-product-home"]],viewQuery:function(e,i){if(e&1&&ht(ed,5),e&2){let r;W(r=G())&&(i.sort=r.first)}},decls:4,vars:2,consts:[["mat-fab","","matTooltip","Add New Product","color","primary",1,"addicon","add-product-btn"],["align","center",2,"margin","1rem"],[3,"saved","deleted","closed","product","vendors","existingProducts","isNew"],["mat-table","","matSort","","matSortActive","id","matSortDirection","asc",3,"dataSource"],["matColumnDef","id"],["mat-header-cell","","mat-sort-header","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","vendor"],["mat-header-cell","",4,"matHeaderCellDef"],["matColumnDef","name"],["matColumnDef","cost"],["matColumnDef","msrp"],["matColumnDef","qoh"],["mat-header-row","",4,"matHeaderRowDef","matHeaderRowDefSticky"],["mat-row","",3,"click",4,"matRowDef","matRowDefColumns"],["mat-header-cell","","mat-sort-header",""],["mat-cell",""],["mat-header-cell",""],["mat-header-row",""],["mat-row","",3,"click"],["mat-fab","","matTooltip","Add New Product","color","primary",1,"addicon","add-product-btn",3,"click"]],template:function(e,i){e&1&&(g(0,"mat-card"),I(1,K2,4,5)(2,dV,24,4),h(),I(3,uV,3,0,"button",0)),e&2&&(b(),k(i.hasSelectedProduct()?1:2),b(2),k(i.hasSelectedProduct()?-1:3))},dependencies:[nn,uf,Nn,vi,Nr,yi,is,ns,OM,ed,AM,Is,vs,_s,Ss,xs,ys,Ds,ws,Cs,Es,Ms,$f,Wc,up,Co],styles:[".mat-mdc-row[_ngcontent-%COMP%]:nth-child(odd){background-color:#fff}.mat-mdc-row[_ngcontent-%COMP%]{cursor:pointer}.addicon[_ngcontent-%COMP%]{position:fixed;bottom:1rem;right:1rem;z-index:1000}"]})};var Ts=class t extends Or{constructor(n){super(n,"purchase-orders")}getAllByVendorId(n){return this.getAllById(n)}static \u0275fac=function(e){return new(e||t)(z(mi))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};var $M=(t,n)=>n.id;function mV(t,n){if(t&1&&(g(0,"mat-option",4),y(1),h()),t&2){let e=n.$implicit;K("value",e.id),b(),Be(e.name)}}function fV(t,n){if(t&1&&(g(0,"mat-option",4),y(1),h()),t&2){let e=n.$implicit;K("value",e.id),b(),_r("",e.id," - ",e.name)}}function pV(t,n){t&1&&(g(0,"p"),y(1,"Loading products\u2026"),h())}function hV(t,n){if(t&1&&(g(0,"p",9),y(1),h()),t&2){let e=F();b(),Be(e.errorMessage)}}function gV(t,n){if(t&1){let e=ct();g(0,"section",10)(1,"h2"),y(2),h(),g(3,"p")(4,"strong"),y(5,"PO ID:"),h(),y(6),h(),g(7,"p")(8,"strong"),y(9,"Creation date:"),h(),y(10),h(),g(11,"button",8),J("click",function(){Le(e);let r=F();return Ve(r.viewPDF())}),y(12," View PDF "),h()()}if(t&2){let e=F();b(2),Be(e.successMessage),b(4),Qe(" ",e.createdOrderId),b(4),Qe(" ",e.createdOrderDate)}}function bV(t,n){t&1&&(g(0,"th",27),y(1,"Product"),h())}function vV(t,n){if(t&1&&(g(0,"td",28),y(1),h()),t&2){let e=n.$implicit,i=F();b(),_r(" ",e.productId," - ",i.productFor(e.productId)?.name," ")}}function yV(t,n){t&1&&ue(0,"td",29)}function _V(t,n){t&1&&(g(0,"th",27),y(1,"Quantity"),h())}function xV(t,n){if(t&1&&(g(0,"td",28),y(1),h()),t&2){let e=n.$implicit;b(),Be(e.quantity)}}function wV(t,n){t&1&&ue(0,"td",29)}function CV(t,n){t&1&&(g(0,"th",27),y(1,"Cost"),h())}function SV(t,n){if(t&1&&(g(0,"td",30),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit,i=F();b(),Qe(" ",Ut(2,1,i.productFor(e.productId)?.cost)," ")}}function DV(t,n){t&1&&ue(0,"td",31)}function EV(t,n){t&1&&(g(0,"th",27),y(1,"Line Total"),h())}function MV(t,n){if(t&1&&(g(0,"td",30),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit,i=F();b(),Qe(" ",Ut(2,1,(i.productFor(e.productId)?.cost??0)*e.quantity)," ")}}function IV(t,n){if(t&1&&(g(0,"td",31)(1,"div"),y(2),zt(3,"currency"),h(),g(4,"div"),y(5),zt(6,"currency"),h(),g(7,"div")(8,"strong"),y(9),zt(10,"currency"),h()()()),t&2){let e=F();b(2),Qe("Subtotal: ",Ut(3,3,e.subtotal())),b(3),Qe("Tax (13%): ",Ut(6,5,e.tax())),b(4),Qe("Total: ",Ut(10,7,e.total()))}}function kV(t,n){t&1&&ue(0,"tr",32)}function NV(t,n){t&1&&ue(0,"tr",33)}function TV(t,n){t&1&&ue(0,"tr",34)}var RV=.13,fp=class t{constructor(n,e,i){this.vendorService=n;this.productService=e;this.purchaseOrderService=i}vendorService;productService;purchaseOrderService;vendors=R([]);vendorProducts=R([]);purchaseOrderTable=new bs;tableColumns=["product","quantity","cost","lineTotal"];selectedVendorId=null;selectedProductId="";quantity=1;productsLoading=!1;submitting=!1;errorMessage="";successMessage="";createdOrderId=null;createdOrderDate="";productsRequest;ngOnInit(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>{this.errorMessage=`Unable to load vendors: ${n.message}`}})}onVendorChange(n){this.selectedVendorId=n,this.vendorProducts.set([]),this.purchaseOrderTable.data=[],this.productsRequest?.unsubscribe(),this.productsLoading=!1,this.selectedProductId="",this.quantity=1,this.successMessage="",this.createdOrderId=null,this.createdOrderDate="",this.errorMessage="",n!==null&&(this.productsLoading=!0,this.productsRequest=this.productService.getByVendorId(n).pipe(ri(()=>this.productsLoading=!1)).subscribe({next:e=>this.vendorProducts.set(e),error:e=>{this.errorMessage=`Unable to load this vendor's products: ${e.message}`}}))}updateLineItem(){if(this.errorMessage="",this.successMessage="",this.selectedVendorId===null){this.errorMessage="Select a vendor before adding products.";return}let n=this.vendorProducts().find(i=>i.id===this.selectedProductId);if(!n){this.errorMessage="Select a product from the selected vendor.";return}if(!Number.isInteger(this.quantity)||this.quantity<0){this.errorMessage="Quantity must be a whole number greater than or equal to 0.";return}let e=this.purchaseOrderTable.data.filter(i=>i.productId!==n.id);this.quantity>0&&e.push({id:0,poId:0,productId:n.id,quantity:this.quantity}),this.purchaseOrderTable.data=e,this.selectedProductId="",this.quantity=1}productFor(n){return this.vendorProducts().find(e=>e.id===n)}subtotal(){return this.purchaseOrderTable.data.reduce((n,e)=>n+(this.productFor(e.productId)?.cost??0)*e.quantity,0)}tax(){return this.subtotal()*RV}total(){return this.subtotal()+this.tax()}completePurchaseOrder(){if(this.selectedVendorId===null||this.purchaseOrderTable.data.length===0){this.errorMessage="Select a vendor and add at least one product.";return}this.errorMessage="",this.successMessage="",this.createdOrderId=null,this.createdOrderDate="",this.submitting=!0;let n={id:0,vendorId:this.selectedVendorId,items:this.purchaseOrderTable.data.map(e=>re(x({},e),{id:0,poId:0})),date:this.currentDate()};this.purchaseOrderService.create(n).subscribe({next:e=>{let i=e.id??e.ID;if(i==null||!e.date){this.errorMessage="The server created the purchase order but did not return its ID and creation date.";return}this.createdOrderId=i,this.createdOrderDate=this.displayDate(e.date),this.successMessage="Purchase order created successfully.",this.clearPurchaseOrder()},error:e=>{this.errorMessage=`Unable to create the purchase order: ${e.message}`,this.submitting=!1},complete:()=>{this.submitting=!1}})}clearPurchaseOrder(){this.selectedVendorId=null,this.selectedProductId="",this.quantity=1,this.vendorProducts.set([]),this.purchaseOrderTable.data=[]}viewPDF(){this.createdOrderId!==null&&window.open(`${this.purchaseOrderService.apiURL()}/purchase-orders/pdf/${this.createdOrderId}`,"_blank")}currentDate(){let n=new Date,e=i=>String(i).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}@${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}displayDate(n){return new Date(n.replace("@","T")).toLocaleString()}static \u0275fac=function(e){return new(e||t)(q(xi),q(Fr),q(Ts))};static \u0275cmp=N({type:t,selectors:[["app-purchase-order-home"]],decls:50,vars:13,consts:[["align","center",2,"margin","1rem"],[1,"selection-row"],["appearance","outline"],["aria-label","Vendor",3,"ngModelChange","ngModel"],[3,"value"],["aria-label","Product",3,"ngModelChange","ngModel","disabled"],["appearance","outline",1,"quantity-field"],["matInput","","type","number","min","0","step","1","aria-label","Quantity",3,"ngModelChange","ngModel"],["mat-raised-button","","color","primary","type","button",3,"click"],["role","alert",1,"message","error"],["role","status","aria-live","polite",1,"message","success"],[1,"table-container"],["mat-table","",3,"dataSource"],["matColumnDef","product"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["mat-footer-cell","",4,"matFooterCellDef"],["matColumnDef","quantity"],["matColumnDef","cost"],["mat-cell","","class","currency",4,"matCellDef"],["mat-footer-cell","","class","currency",4,"matFooterCellDef"],["matColumnDef","lineTotal"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["mat-footer-row","",4,"matFooterRowDef"],[1,"complete-row"],["mat-raised-button","","color","primary","type","button",3,"click","disabled"],["mat-header-cell",""],["mat-cell",""],["mat-footer-cell",""],["mat-cell","",1,"currency"],["mat-footer-cell","",1,"currency"],["mat-header-row",""],["mat-row",""],["mat-footer-row",""]],template:function(e,i){e&1&&(g(0,"mat-card")(1,"mat-card-title",0),y(2,"Purchase Order Generator"),h(),g(3,"mat-card-content")(4,"div",1)(5,"mat-form-field",2)(6,"mat-label"),y(7,"Vendor"),h(),g(8,"mat-select",3),Ke(),Ta("ngModelChange",function(o){return Ll(i.selectedVendorId,o)||(i.selectedVendorId=o),o}),J("ngModelChange",function(o){return i.onVendorChange(o)}),Wn(9,mV,2,2,"mat-option",4,$M),h()(),g(11,"mat-form-field",2)(12,"mat-label"),y(13,"Product"),h(),g(14,"mat-select",5),Ke(),Ta("ngModelChange",function(o){return Ll(i.selectedProductId,o)||(i.selectedProductId=o),o}),Wn(15,fV,2,3,"mat-option",4,$M),h()(),g(17,"mat-form-field",6)(18,"mat-label"),y(19,"Quantity"),h(),g(20,"input",7),Ke(),Ta("ngModelChange",function(o){return Ll(i.quantity,o)||(i.quantity=o),o}),h()(),g(21,"button",8),J("click",function(){return i.updateLineItem()}),y(22," Update Purchase Order "),h()(),I(23,pV,2,0,"p"),I(24,hV,2,1,"p",9),I(25,gV,13,3,"section",10),g(26,"div",11)(27,"table",12),st(28,13),ke(29,bV,2,0,"th",14)(30,vV,2,2,"td",15)(31,yV,1,0,"td",16),lt(),st(32,17),ke(33,_V,2,0,"th",14)(34,xV,2,1,"td",15)(35,wV,1,0,"td",16),lt(),st(36,18),ke(37,CV,2,0,"th",14)(38,SV,3,3,"td",19)(39,DV,1,0,"td",20),lt(),st(40,21),ke(41,EV,2,0,"th",14)(42,MV,3,3,"td",19)(43,IV,11,9,"td",20),lt(),ke(44,kV,1,0,"tr",22)(45,NV,1,0,"tr",23)(46,TV,1,0,"tr",24),h()(),g(47,"div",25)(48,"button",26),J("click",function(){return i.completePurchaseOrder()}),y(49),h()()()()),e&2&&(b(8),Na("ngModel",i.selectedVendorId),Ze(),b(),Gn(i.vendors()),b(5),Na("ngModel",i.selectedProductId),K("disabled",i.productsLoading||!i.selectedVendorId),Ze(),b(),Gn(i.vendorProducts()),b(5),Na("ngModel",i.quantity),Ze(),b(3),k(i.productsLoading?23:-1),b(),k(i.errorMessage?24:-1),b(),k(i.successMessage?25:-1),b(2),K("dataSource",i.purchaseOrderTable),b(17),K("matHeaderRowDef",i.tableColumns),b(),K("matRowDefColumns",i.tableColumns),b(),K("matFooterRowDef",i.tableColumns),b(2),K("disabled",i.submitting||i.selectedVendorId===null||i.purchaseOrderTable.data.length===0),b(),Qe(" ",i.submitting?"Creating\u2026":"Complete Purchase Order"," "))},dependencies:[RE,Ar,Lc,cs,Oc,ay,nn,bi,Nn,vi,Nr,yi,gn,_i,Qn,ps,fs,Ns,ks,ei,Is,vs,_s,Ss,xs,ys,Ds,rp,ap,ws,Cs,op,Es,Ms,sp,Co],styles:[".selection-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:1rem}.selection-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1 1 12rem}.selection-row[_ngcontent-%COMP%]   .quantity-field[_ngcontent-%COMP%]{flex:0 1 8rem}.table-container[_ngcontent-%COMP%]{overflow-x:auto}table[_ngcontent-%COMP%]{width:100%}.currency[_ngcontent-%COMP%]{text-align:right;white-space:nowrap}mat-footer-cell[_ngcontent-%COMP%], td[mat-footer-cell][_ngcontent-%COMP%]{line-height:1.8}.complete-row[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:1rem}.message[_ngcontent-%COMP%]{padding:.75rem}.error[_ngcontent-%COMP%]{color:#b3261e}.success[_ngcontent-%COMP%]{color:#176b2c}"]})};var AV=(t,n)=>n.id;function OV(t,n){return this.orderId(n)}function PV(t,n){if(t&1&&(g(0,"mat-option",4),y(1),h()),t&2){let e=n.$implicit;K("value",e.id),b(),_r("",e.name," (",e.type,")")}}function FV(t,n){if(t&1&&(g(0,"mat-option",4),y(1),h()),t&2){let e=n.$implicit,i=F(2);K("value",i.orderId(e)),b(),Qe(" ","[#"+i.orderId(e)+"] "+i.displayDate(e.date)," ")}}function LV(t,n){if(t&1){let e=ct();g(0,"mat-form-field",2)(1,"mat-label"),y(2,"Purchase Order"),h(),g(3,"mat-select",6),J("selectionChange",function(r){Le(e);let o=F();return Ve(o.onOrderChange(r))}),Wn(4,FV,2,2,"mat-option",4,OV,!0),h()()}if(t&2){let e=F();b(4),Gn(e.purchaseOrders())}}function VV(t,n){t&1&&(g(0,"p"),y(1,"No Purchase Orders"),h())}function jV(t,n){if(t&1&&(g(0,"p",5),y(1),h()),t&2){let e=F();b(),Be(e.errorMessage)}}function BV(t,n){t&1&&(g(0,"th",23),y(1,"Product"),h())}function HV(t,n){if(t&1&&(g(0,"td",24),y(1),h()),t&2){let e=n.$implicit,i=F(2);b(),_r(" ",e.productId," - ",i.productFor(e.productId)?.name," ")}}function zV(t,n){t&1&&ue(0,"td",25)}function UV(t,n){t&1&&(g(0,"th",23),y(1,"Quantity"),h())}function $V(t,n){if(t&1&&(g(0,"td",24),y(1),h()),t&2){let e=n.$implicit;b(),Be(e.quantity)}}function WV(t,n){t&1&&ue(0,"td",25)}function GV(t,n){t&1&&(g(0,"th",23),y(1,"Cost"),h())}function qV(t,n){if(t&1&&(g(0,"td",26),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit,i=F(2);b(),Qe(" ",Ut(2,1,i.productFor(e.productId)?.cost)," ")}}function YV(t,n){t&1&&ue(0,"td",25)}function KV(t,n){t&1&&(g(0,"th",23),y(1,"Line Total"),h())}function ZV(t,n){if(t&1&&(g(0,"td",26),y(1),zt(2,"currency"),h()),t&2){let e=n.$implicit,i=F(2);b(),Be(Ut(2,1,i.lineTotal(e)))}}function XV(t,n){if(t&1&&(g(0,"td",27)(1,"div"),y(2),zt(3,"currency"),h(),g(4,"div"),y(5),zt(6,"currency"),h(),g(7,"div")(8,"strong"),y(9),zt(10,"currency"),h()()()),t&2){let e=F(2);b(2),Be(Ut(3,3,e.subtotal())),b(3),Be(Ut(6,5,e.tax())),b(4),Be(Ut(10,7,e.total()))}}function QV(t,n){t&1&&ue(0,"tr",28)}function JV(t,n){t&1&&ue(0,"tr",29)}function ej(t,n){t&1&&ue(0,"tr",30)}function tj(t,n){if(t&1){let e=ct();g(0,"section",7)(1,"h2"),y(2),h(),g(3,"p"),y(4),h(),g(5,"button",8),J("click",function(){Le(e);let r=F();return Ve(r.viewPDF())}),y(6," View PDF "),h()(),g(7,"div",9)(8,"table",10),st(9,11),ke(10,BV,2,0,"th",12)(11,HV,2,2,"td",13)(12,zV,1,0,"td",14),lt(),st(13,15),ke(14,UV,2,0,"th",12)(15,$V,2,1,"td",13)(16,WV,1,0,"td",14),lt(),st(17,16),ke(18,GV,2,0,"th",12)(19,qV,3,3,"td",17)(20,YV,1,0,"td",14),lt(),st(21,18),ke(22,KV,2,0,"th",12)(23,ZV,3,3,"td",17)(24,XV,11,9,"td",19),lt(),ke(25,QV,1,0,"tr",20)(26,JV,1,0,"tr",21)(27,ej,1,0,"tr",22),h()()}if(t&2){let e=n,i=F();b(2),Qe("PO # ",i.orderId(e)),b(2),Be(i.displayDate(e.date)),b(4),K("dataSource",e.items),b(17),K("matHeaderRowDef",i.tableColumns),b(),K("matRowDefColumns",i.tableColumns),b(),K("matFooterRowDef",i.tableColumns)}}var nj=.13,pp=class t{constructor(n,e,i){this.vendorService=n;this.productService=e;this.purchaseOrderService=i}vendorService;productService;purchaseOrderService;vendors=R([]);purchaseOrders=R([]);products=R([]);selectedOrder=R(null);tableColumns=["product","quantity","cost","lineTotal"];errorMessage="";ngOnInit(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>{this.errorMessage=`Unable to load vendors: ${n.message}`}}),this.productService.getAll().subscribe({next:n=>this.products.set(n),error:n=>{this.errorMessage=`Unable to load products: ${n.message}`}})}onVendorChange(n){let e=Number(n.value);this.purchaseOrders.set([]),this.selectedOrder.set(null),this.errorMessage="",!(!Number.isInteger(e)||e<=0)&&this.purchaseOrderService.getAllByVendorId(e).subscribe({next:i=>this.purchaseOrders.set(i),error:i=>{this.errorMessage=`Unable to load this vendor's purchase orders: ${i.message}`}})}onOrderChange(n){let e=Number(n.value),i=this.purchaseOrders().find(r=>(r.id??r.ID)===e);this.selectedOrder.set(i??null)}productFor(n){return this.products().find(e=>e.id===n)}lineTotal(n){return(this.productFor(n.productId)?.cost??0)*n.quantity}subtotal(){return this.selectedOrder()?.items.reduce((n,e)=>n+this.lineTotal(e),0)??0}tax(){return this.subtotal()*nj}total(){return this.subtotal()+this.tax()}displayDate(n){return new Date(n.replace("@","T")).toLocaleString()}orderId(n){return n.id??n.ID??0}viewPDF(){let n=this.selectedOrder();n&&window.open(`${this.purchaseOrderService.apiURL()}/purchase-orders/pdf/${this.orderId(n)}`,"_blank")}static \u0275fac=function(e){return new(e||t)(q(xi),q(Fr),q(Ts))};static \u0275cmp=N({type:t,selectors:[["app-purchase-order-viewer"]],decls:15,vars:3,consts:[["align","center",2,"margin","1rem"],[1,"selection-row"],["appearance","outline"],["aria-label","Vendor",3,"selectionChange"],[3,"value"],["role","alert",1,"error"],["aria-label","Purchase Order",3,"selectionChange"],[1,"order-summary"],["mat-raised-button","","color","primary","type","button",3,"click"],[1,"table-container"],["mat-table","",3,"dataSource"],["matColumnDef","product"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["mat-footer-cell","",4,"matFooterCellDef"],["matColumnDef","quantity"],["matColumnDef","cost"],["mat-cell","","class","currency",4,"matCellDef"],["matColumnDef","lineTotal"],["mat-footer-cell","","class","currency",4,"matFooterCellDef"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["mat-footer-row","",4,"matFooterRowDef"],["mat-header-cell",""],["mat-cell",""],["mat-footer-cell",""],["mat-cell","",1,"currency"],["mat-footer-cell","",1,"currency"],["mat-header-row",""],["mat-row",""],["mat-footer-row",""]],template:function(e,i){if(e&1&&(g(0,"mat-card")(1,"mat-card-title",0),y(2,"Purchase Order Viewer"),h(),g(3,"mat-card-content")(4,"div",1)(5,"mat-form-field",2)(6,"mat-label"),y(7,"Vendor"),h(),g(8,"mat-select",3),J("selectionChange",function(o){return i.onVendorChange(o)}),Wn(9,PV,2,3,"mat-option",4,AV),h()(),I(11,LV,6,0,"mat-form-field",2)(12,VV,2,0,"p"),h(),I(13,jV,2,1,"p",5),I(14,tj,28,6),h()()),e&2){let r;b(9),Gn(i.vendors()),b(2),k(i.purchaseOrders().length>0?11:12),b(2),k(i.errorMessage?13:-1),b(),k((r=i.selectedOrder())?14:-1,r)}},dependencies:[nn,bi,Nn,vi,Nr,yi,gn,_i,Qn,Pr,ei,Ns,ks,Is,vs,_s,Ss,xs,ys,Ds,rp,ap,ws,Cs,op,Es,Ms,sp,Co],styles:[".selection-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:1rem}.selection-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1 1 12rem}.table-container[_ngcontent-%COMP%]{overflow-x:auto}table[_ngcontent-%COMP%]{width:100%}.currency[_ngcontent-%COMP%]{text-align:right;white-space:nowrap}td[mat-footer-cell][_ngcontent-%COMP%]{line-height:1.8}.order-summary[_ngcontent-%COMP%]{text-align:center}.error[_ngcontent-%COMP%]{color:#b3261e}"]})};var WM=[{path:"",component:Qf},{path:"vendors",component:Xf},{path:"products",component:mp},{path:"generator",component:fp},{path:"viewer",component:pp},{path:"purchase-orders",redirectTo:"generator"}];var GM={providers:[Uh(),Rv(WM),iv(rv())]};var jy=new _("MAT_MENU_PANEL"),td=(()=>{class t{_isAnchor;_elementRef=u(A);_document=u($);_focusMonitor=u(Mn);_parentMenu=u(jy,{optional:!0});_changeDetectorRef=u(He);role="menuitem";disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new D;_focused=new D;_highlighted=!1;_triggersSubmenu=!1;constructor(){u(dt).load(kn),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName==="A"}focus(e,i){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,i):this._getHostElement().focus(i),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?"-1":"0"}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),i=e.querySelectorAll("mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp");for(let r=0;r<i.length;r++)i[r].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],i=["mat-icon, [matMenuItemIcon]","*"];function r(o,a){o&1&&(jn(),g(0,"svg",2),ue(1,"polygon",3),h())}return N({type:t,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:12,hostBindings:function(a,s){a&1&&J("click",function(c){return s._checkDisabled(c)})("mouseenter",function(){return s._handleMouseEnter()}),a&2&&(_e("role",s.role)("tabindex",s._getTabIndex())("aria-disabled",s._getAriaDisabled())("disabled",s._getDisabled()),Y("mat-mdc-menu-item-highlighted",s._highlighted)("mat-mdc-menu-item-submenu-trigger",s._triggersSubmenu)("mat-mdc-menu-item-disabled",s.disabled)("mat-mdc-menu-item-disabled-interactive",s.disabledInteractive))},inputs:{role:"role",disabled:[2,"disabled","disabled",O],disabledInteractive:[2,"disabledInteractive","disabledInteractive",O],disableRipple:[2,"disableRipple","disableRipple",O]},exportAs:["matMenuItem"],ngContentSelectors:i,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(a,s){a&1&&(Ee(e),V(0),g(1,"span",0),V(2,1),h(),ue(3,"div",1),I(4,r,2,0,"svg",2)),a&2&&(b(3),K("matRippleDisabled",s.disableRipple||s.disabled)("matRippleTrigger",s._getHostElement()),b(),k(s._triggersSubmenu?4:-1))},dependencies:[cf],encapsulation:2})})()}return t})();var ij=new _("MatMenuContent");var rj=new _("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),Vy="_mat-menu-enter",hp="_mat-menu-exit",As=(()=>{class t{_elementRef=u(A);_changeDetectorRef=u(He);_injector=u(se);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=nt();_allItems;_directDescendantItems=new zn;_classList={};_panelAnimationState="void";_animationDone=new D;_isAnimating=R(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let i=this._previousPanelClass,r=x({},this._classList);i&&i.length&&i.split(" ").forEach(o=>{r[o]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(o=>{r[o]=!0}),this._elementRef.nativeElement.className=""),this._classList=r}_previousPanelClass="";get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new U;close=this.closed;panelId=u(ut).getId("mat-menu-panel-");constructor(){let e=u(rj);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Lo(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(Et(this._directDescendantItems),vt(e=>bt(...e.map(i=>i._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let i=this._keyManager;if(this._panelAnimationState==="enter"&&i.activeItem?._hasFocus()){let r=e.toArray(),o=Math.max(0,Math.min(r.length-1,i.activeItemIndex||0));r[o]&&!r[o].disabled?i.setActiveItem(o):i.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Et(this._directDescendantItems),vt(i=>bt(...i.map(r=>r._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let i=e.keyCode,r=this._keyManager;switch(i){case 27:$t(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(i===38||i===40)&&r.setFocusOrigin("keyboard"),r.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=St(()=>{let i=this._resolvePanel();if(!i||!i.contains(document.activeElement)){let r=this._keyManager;r.setFocusOrigin(e).setFirstItemActive(),!r.activeItem&&i&&i.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,i=this.yPosition){this._classList=re(x({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":i==="above","mat-menu-below":i==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let i=e===hp;(i||e===Vy)&&(i&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(i?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===Vy||e===hp)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let i=this._resolvePanel();i&&(i.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(hp),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?Vy:hp)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Et(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(i=>i._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*"];function i(r,o){if(r&1){let a=ct();We(0,"div",0),ka("click",function(){Le(a);let l=F();return Ve(l.closed.emit("click"))})("animationstart",function(l){Le(a);let c=F();return Ve(c._onAnimationStart(l.animationName))})("animationend",function(l){Le(a);let c=F();return Ve(c._onAnimationDone(l.animationName))})("animationcancel",function(l){Le(a);let c=F();return Ve(c._onAnimationDone(l.animationName))}),We(1,"div",1),V(2),qe()()}if(r&2){let a=F();fn(a._classList),Y("mat-menu-panel-animations-disabled",a._animationsDisabled)("mat-menu-panel-exit-animation",a._panelAnimationState==="void")("mat-menu-panel-animating",a._isAnimating()),qn("id",a.panelId),_e("aria-label",a.ariaLabel||null)("aria-labelledby",a.ariaLabelledby||null)("aria-describedby",a.ariaDescribedby||null)}}return N({type:t,selectors:[["mat-menu"]],contentQueries:function(o,a,s){if(o&1&&wt(s,ij,5)(s,td,5)(s,td,4),o&2){let l;W(l=G())&&(a.lazyContent=l.first),W(l=G())&&(a._allItems=l),W(l=G())&&(a.items=l)}},viewQuery:function(o,a){if(o&1&&ht(_t,5),o&2){let s;W(s=G())&&(a.templateRef=s.first)}},hostVars:3,hostBindings:function(o,a){o&2&&_e("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",O],hasBackdrop:[2,"hasBackdrop","hasBackdrop",r=>r==null?null:O(r)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[he([{provide:jy,useExisting:t}])],ngContentSelectors:e,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(o,a){o&1&&(Ee(),Ju(0,i,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return t})(),oj=new _("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(se);return()=>Zi(t)}});var Rs=new WeakMap,aj=(()=>{class t{_canHaveBackdrop;_element=u(A);_viewContainerRef=u(Xe);_menuItemInstance=u(td,{optional:!0,self:!0});_dir=u(tn,{optional:!0});_focusMonitor=u(Mn);_ngZone=u(B);_injector=u(se);_scrollStrategy=u(oj);_changeDetectorRef=u(He);_animationsDisabled=nt();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=le.EMPTY;_menuCloseSubscription=le.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(i=>{this._destroyMenu(i),(i==="click"||i==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(i)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let i=u(jy,{optional:!0});this._parentMaterialMenu=i instanceof As?i:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&Rs.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let i=this._menu;if(this._menuOpen||!i)return;this._pendingRemoval?.unsubscribe();let r=Rs.get(i);Rs.set(i,this),r&&r!==this&&r._closeMenu();let o=this._createOverlay(i),a=o.getConfig(),s=a.positionStrategy;this._setPosition(i,s),this._canHaveBackdrop?a.hasBackdrop=i.hasBackdrop==null?!this._triggersSubmenu():i.hasBackdrop:a.hasBackdrop=i.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(i)),i.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),i.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,i.direction=this.dir,e&&i.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),i instanceof As&&(i._setIsOpen(!0),i._directDescendantItems.changes.pipe(we(i.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,i){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i)}_destroyMenu(e){let i=this._overlayRef,r=this._menu;!i||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),r instanceof As&&this._ownsMenu(r)?(this._pendingRemoval=r._animationDone.pipe(Dt(1)).subscribe(()=>{i.detach(),Rs.has(r)||r.lazyContent?.detach()}),r._setIsOpen(!1)):(i.detach(),r?.lazyContent?.detach()),r&&this._ownsMenu(r)&&Rs.delete(r),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let i=this._getOverlayConfig(e);this._subscribeToPositions(e,i.positionStrategy),this._overlayRef=Wo(this._injector,i),this._overlayRef.keydownEvents().subscribe(r=>{this._menu instanceof As&&this._menu._handleKeydown(r)})}return this._overlayRef}_getOverlayConfig(e){return new Uo({positionStrategy:$o(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,i){e.setPositionClasses&&i.positionChanges.subscribe(r=>{this._ngZone.run(()=>{let o=r.connectionPair.overlayX==="start"?"after":"before",a=r.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(o,a)})})}_setPosition(e,i){let[r,o]=e.xPosition==="before"?["end","start"]:["start","end"],[a,s]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[l,c]=[a,s],[d,m]=[r,o],p=0;if(this._triggersSubmenu()){if(m=r=e.xPosition==="before"?"start":"end",o=d=r==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let f=this._parentMaterialMenu.items.first;this._parentInnerPadding=f?f._getHostElement().offsetTop:0}p=a==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=a==="top"?"bottom":"top",c=s==="top"?"bottom":"top");i.withPositions([{originX:r,originY:l,overlayX:d,overlayY:a,offsetY:p},{originX:o,originY:l,overlayX:m,overlayY:a,offsetY:p},{originX:r,originY:c,overlayX:d,overlayY:s,offsetY:-p},{originX:o,originY:c,overlayX:m,overlayY:s,offsetY:-p}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),i=this._overlayRef.detachments(),r=this._parentMaterialMenu?this._parentMaterialMenu.closed:Q(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Se(a=>this._menuOpen&&a!==this._menuItemInstance)):Q();return bt(e,r,o,i)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new Ki(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return Rs.get(e)===this}_triggerIsAriaDisabled(){return O(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(i){Rl()};static \u0275dir=w({type:t})}return t})(),qM=(()=>{class t extends aj{_cleanupTouchstart;_hoverSubscription=le.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new U;onMenuOpen=this.menuOpened;menuClosed=new U;onMenuClose=this.menuClosed;constructor(){super(!0);let e=u(Ae);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",i=>{Oo(i)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Ao(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let i=e.keyCode;(i===13||i===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(i===39&&this.dir==="ltr"||i===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(i,r){i&1&&J("click",function(a){return r._handleClick(a)})("mousedown",function(a){return r._handleMousedown(a)})("keydown",function(a){return r._handleKeydown(a)}),i&2&&_e("aria-haspopup",r.menu?"menu":null)("aria-expanded",r.menuOpen)("aria-controls",r.menuOpen?r.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[ie]})}return t})();var YM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[kr,Go,xe,Yi]})}return t})();var lj=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),KM=(()=>{class t{_elementRef=u(A);_platform=u(De);_document=u($);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["mat-toolbar-row"]]];return N({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,a,s){if(o&1&&wt(s,lj,5),o&2){let l;W(l=G())&&(a._toolbarRows=l)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,a){o&2&&(fn(a.color?"mat-"+a.color:""),Y("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(o,a){o&1&&(Ee(e),V(0),V(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return t})();var ZM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=H({type:t});static \u0275inj=j({imports:[xe]})}return t})();var dj=()=>[""],uj=()=>["vendors"],mj=()=>["products"],fj=()=>["generator"],pj=()=>["viewer"],gp=class t{title=R("Hello World!");static \u0275fac=function(e){return new(e||t)};static \u0275cmp=N({type:t,selectors:[["app-root"]],decls:22,vars:11,consts:[["appMenu","matMenu"],["src","/assets/logo.png","height","80%","alt","Case Study hummingbird logo"],[2,"flex","1 1 auto"],["mat-button","",3,"matMenuTriggerFor"],["xPosition","after"],["mat-menu-item","",3,"routerLink"]],template:function(e,i){if(e&1&&(g(0,"mat-toolbar"),ue(1,"img",1)(2,"span",2),g(3,"span"),y(4,"INFO 5153"),h(),ue(5,"span",2),g(6,"button",3)(7,"mat-icon"),y(8,"menu"),h()()(),g(9,"mat-menu",4,0)(11,"a",5),y(12,"Home"),h(),g(13,"a",5),y(14,"Vendors"),h(),g(15,"a",5),y(16,"Products"),h(),g(17,"a",5),y(18,"Generator"),h(),g(19,"a",5),y(20,"Viewer"),h()(),ue(21,"router-outlet")),e&2){let r=Bi(10);b(6),K("matMenuTriggerFor",r),b(5),K("routerLink",xo(6,dj)),b(2),K("routerLink",xo(7,uj)),b(2),K("routerLink",xo(8,mj)),b(2),K("routerLink",xo(9,fj)),b(2),K("routerLink",xo(10,pj))}},dependencies:[nn,bi,YM,As,td,qM,Nn,ZM,KM,is,ns,Af,Jm,uc],encapsulation:2})};Xb(gp,GM).catch(t=>console.error(t));
