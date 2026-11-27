var ZM=Object.defineProperty,XM=Object.defineProperties;var QM=Object.getOwnPropertyDescriptors;var Ty=Object.getOwnPropertySymbols;var JM=Object.prototype.hasOwnProperty,eI=Object.prototype.propertyIsEnumerable;var Ry=(t,n,e)=>n in t?ZM(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,_=(t,n)=>{for(var e in n||={})JM.call(n,e)&&Ry(t,e,n[e]);if(Ty)for(var e of Ty(n))eI.call(n,e)&&Ry(t,e,n[e]);return t},ne=(t,n)=>XM(t,QM(n));var vs=[null],Bc=[!1],Ar=1,tI=null,it=Symbol("SIGNAL");function Y(t){let n=vs[0];return vs[0]=t,n}function Hc(){return vs[0]}var Ki={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function fi(t){if(Bc[0])throw new Error("");let n=vs[0];if(n===null)return;n.consumerOnSignalRead(t);let e=n.producersTail;if(e!==void 0&&e.producer===t)return;let i,r=n.recomputing;if(r&&(i=e!==void 0?e.nextProducer:n.producers,i!==void 0&&i.producer===t)){n.producersTail=i,i.lastReadVersion=t.version,i.knownValidAtEpoch=Ar;return}let o=t.consumersTail;if(o!==void 0&&o.consumer===n&&(!r||o.knownValidAtEpoch===Ar))return;let a=zo(n),s={producer:t,consumer:n,nextProducer:i,prevConsumer:void 0,knownValidAtEpoch:Ar,lastReadVersion:t.version,nextConsumer:void 0};n.producersTail=s,e!==void 0?e.nextProducer=s:n.producers=s,a&&Py(t,s)}function Ay(){Ar++}function Zi(t){if(!(zo(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Ar)){if(!t.producerMustRecompute(t)&&!Ho(t)){Bo(t);return}t.producerRecomputeValue(t),Bo(t)}}function cp(t){if(t.consumers===void 0)return;let n=Bc[0];Bc[0]=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||nI(i)}}finally{Bc[0]=n}}function dp(){return vs[0]?.consumerAllowSignalWrites!==!1}function nI(t){t.dirty=!0,cp(t),t.consumerMarkedDirty?.(t)}function Bo(t){t.dirty=!1,t.lastCleanEpoch=Ar}function pi(t){return t&&Oy(t),Y(t)}function Oy(t){if(t.producersTail?.knownValidAtEpoch===Ar){let n=t.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}t.producersTail=void 0,t.recomputing=!0}function Xi(t,n){Y(n),t&&Fy(t)}function Fy(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(zo(t))do e=up(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function Ho(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,i=n.lastReadVersion;if(i!==e.version||(Zi(e),i!==e.version))return!0}return!1}function Qi(t){if(zo(t)){let n=t.producers;for(;n!==void 0;)n=up(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function Py(t,n){let e=t.consumersTail,i=zo(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!i)for(let r=t.producers;r!==void 0;r=r.nextProducer)Py(r.producer,r)}function up(t){let n=t.producer,e=t.nextProducer,i=t.nextConsumer,r=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:n.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(n.consumers=i,!zo(n)){let o=n.producers;for(;o!==void 0;)o=up(o)}return e}function zo(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function ys(t){tI?.(t)}function _s(t,n){return Object.is(t,n)}function xs(t,n){let e=Object.create(iI);e.computation=t,n!==void 0&&(e.equal=n);let i=()=>{if(Zi(e),fi(e),e.value===fn)throw e.error;return e.value};return i[it]=e,ys(e),i}var Or=Symbol("UNSET"),Fr=Symbol("COMPUTING"),fn=Symbol("ERRORED"),iI=ne(_({},Ki),{value:Or,dirty:!0,error:null,equal:_s,kind:"computed",producerMustRecompute(t){return t.value===Or||t.value===Fr},producerRecomputeValue(t){if(t.value===Fr)throw new Error("");let n=t.value;t.value=Fr;let e=pi(t),i,r=!1;try{i=t.computation(),Y(null),r=n!==Or&&n!==fn&&i!==fn&&t.equal(n,i)}catch(o){i=fn,t.error=o}finally{Xi(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function rI(){throw new Error}var Ly=rI;function Vy(t){Ly(t)}function mp(t){Ly=t}var oI=null;function fp(t,n){let e=Object.create(Uo);e.value=t,n!==void 0&&(e.equal=n);let i=()=>jy(e);return i[it]=e,ys(e),[i,a=>Ji(e,a),a=>zc(e,a)]}function jy(t){return fi(t),t.value}function Ji(t,n){dp()||Vy(t),t.equal(t.value,n)||(t.value=n,aI(t))}function zc(t,n){dp()||Vy(t),Ji(t,n(t.value))}var Uo=ne(_({},Ki),{equal:_s,value:void 0,kind:"signal"});function aI(t){t.version++,Ay(),cp(t),oI?.(t)}var pp=ne(_({},Ki),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function hp(t){if(t.dirty=!1,t.version>0&&!Ho(t))return;t.version++;let n=pi(t);try{t.cleanup(),t.fn()}finally{Xi(t,n)}}var gp=[void 0];function Uc(){return gp[0]}function Kn(t){let n=gp[0];return gp[0]=t,n}var By=Symbol("NotFound");function $o(t){return t===By||t?.name==="\u0275NotFound"}function bp(t,n,e){let i=Object.create(sI);i.source=t,i.computation=n,e!=null&&(i.equal=e);let o=()=>{if(Zi(i),fi(i),i.value===fn)throw i.error;return i.value};return o[it]=i,ys(i),o}function vp(t,n){Zi(t),Ji(t,n),Bo(t)}function Hy(t,n){if(Zi(t),t.value===fn)throw t.error;zc(t,n),Bo(t)}var sI=ne(_({},Ki),{value:Or,dirty:!0,error:null,equal:_s,kind:"linkedSignal",producerMustRecompute(t){return t.value===Or||t.value===Fr},producerRecomputeValue(t){if(t.value===Fr)throw new Error("");let n=t.value;t.value=Fr;let e=pi(t),i,r=!1;try{let o=t.source(),a=n!==Or&&n!==fn,s=a?{source:t.sourceValue,value:n}:void 0;i=t.computation(o,s),t.sourceValue=o,Y(null),r=a&&i!==fn&&t.equal(n,i)}catch(o){i=fn,t.error=o}finally{Xi(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function zy(t){let n=Y(null);try{return t()}finally{Y(n)}}function ge(t){return typeof t=="function"}function Wo(t){let e=t(i=>{Error.call(i),i.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var $c=Wo(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function Pr(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var le=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(ge(i))try{i()}catch(o){n=o instanceof $c?o.errors:[o]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let o of r)try{Uy(o)}catch(a){n=n??[],a instanceof $c?n=[...n,...a.errors]:n.push(a)}}if(n)throw new $c(n)}}add(n){var e;if(n&&n!==this)if(this.closed)Uy(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&Pr(e,n)}remove(n){let{_finalizers:e}=this;e&&Pr(e,n),n instanceof t&&n._removeParent(this)}};le.EMPTY=(()=>{let t=new le;return t.closed=!0,t})();var yp=le.EMPTY;function Wc(t){return t instanceof le||t&&"closed"in t&&ge(t.remove)&&ge(t.add)&&ge(t.unsubscribe)}function Uy(t){ge(t)?t():t.unsubscribe()}var Nn={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Go={setTimeout(t,n,...e){let{delegate:i}=Go;return i?.setTimeout?i.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Go;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function Gc(t){Go.setTimeout(()=>{let{onUnhandledError:n}=Nn;if(n)n(t);else throw t})}function ws(){}var $y=_p("C",void 0,void 0);function Wy(t){return _p("E",void 0,t)}function Gy(t){return _p("N",t,void 0)}function _p(t,n,e){return{kind:t,value:n,error:e}}var Lr=null;function qo(t){if(Nn.useDeprecatedSynchronousErrorHandling){let n=!Lr;if(n&&(Lr={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:i}=Lr;if(Lr=null,e)throw i}}else t()}function qy(t){Nn.useDeprecatedSynchronousErrorHandling&&Lr&&(Lr.errorThrown=!0,Lr.error=t)}var Vr=class extends le{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,Wc(n)&&n.add(this)):this.destination=dI}static create(n,e,i){return new hi(n,e,i)}next(n){this.isStopped?wp(Gy(n),this):this._next(n)}error(n){this.isStopped?wp(Wy(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?wp($y,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},lI=Function.prototype.bind;function xp(t,n){return lI.call(t,n)}var Cp=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(i){qc(i)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(i){qc(i)}else qc(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){qc(e)}}},hi=class extends Vr{constructor(n,e,i){super();let r;if(ge(n)||!n)r={next:n??void 0,error:e??void 0,complete:i??void 0};else{let o;this&&Nn.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),r={next:n.next&&xp(n.next,o),error:n.error&&xp(n.error,o),complete:n.complete&&xp(n.complete,o)}):r=n}this.destination=new Cp(r)}};function qc(t){Nn.useDeprecatedSynchronousErrorHandling?qy(t):Gc(t)}function cI(t){throw t}function wp(t,n){let{onStoppedNotification:e}=Nn;e&&Go.setTimeout(()=>e(t,n))}var dI={closed:!0,next:ws,error:cI,complete:ws};var Yo=typeof Symbol=="function"&&Symbol.observable||"@@observable";function tn(t){return t}function Yc(...t){return Sp(t)}function Sp(t){return t.length===0?tn:t.length===1?t[0]:function(e){return t.reduce((i,r)=>r(i),e)}}var re=class t{constructor(n){n&&(this._subscribe=n)}lift(n){let e=new t;return e.source=this,e.operator=n,e}subscribe(n,e,i){let r=mI(n)?n:new hi(n,e,i);return qo(()=>{let{operator:o,source:a}=this;r.add(o?o.call(r,a):a?this._subscribe(r):this._trySubscribe(r))}),r}_trySubscribe(n){try{return this._subscribe(n)}catch(e){n.error(e)}}forEach(n,e){return e=Yy(e),new e((i,r)=>{let o=new hi({next:a=>{try{n(a)}catch(s){r(s),o.unsubscribe()}},error:r,complete:i});this.subscribe(o)})}_subscribe(n){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(n)}[Yo](){return this}pipe(...n){return Sp(n)(this)}toPromise(n){return n=Yy(n),new n((e,i)=>{let r;this.subscribe(o=>r=o,o=>i(o),()=>e(r))})}};re.create=t=>new re(t);function Yy(t){var n;return(n=t??Nn.Promise)!==null&&n!==void 0?n:Promise}function uI(t){return t&&ge(t.next)&&ge(t.error)&&ge(t.complete)}function mI(t){return t&&t instanceof Vr||uI(t)&&Wc(t)}function Dp(t){return ge(t?.lift)}function fe(t){return n=>{if(Dp(n))return n.lift(function(e){try{return t(e,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function ue(t,n,e,i,r){return new Ep(t,n,e,i,r)}var Ep=class extends Vr{constructor(n,e,i,r,o,a){super(n),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=e?function(s){try{e(s)}catch(l){n.error(l)}}:super._next,this._error=r?function(s){try{r(s)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};function Ky(){return fe((t,n)=>{let e=null;t._refCount++;let i=ue(n,void 0,void 0,void 0,()=>{if(!t||t._refCount<=0||0<--t._refCount){e=null;return}let r=t._connection,o=e;e=null,r&&(!o||r===o)&&r.unsubscribe(),n.unsubscribe()});t.subscribe(i),i.closed||(e=t.connect())})}var Cs=class extends re{constructor(n,e){super(),this.source=n,this.subjectFactory=e,this._subject=null,this._refCount=0,this._connection=null,Dp(n)&&(this.lift=n.lift)}_subscribe(n){return this.getSubject().subscribe(n)}getSubject(){let n=this._subject;return(!n||n.isStopped)&&(this._subject=this.subjectFactory()),this._subject}_teardown(){this._refCount=0;let{_connection:n}=this;this._subject=this._connection=null,n?.unsubscribe()}connect(){let n=this._connection;if(!n){n=this._connection=new le;let e=this.getSubject();n.add(this.source.subscribe(ue(e,void 0,()=>{this._teardown(),e.complete()},i=>{this._teardown(),e.error(i)},()=>this._teardown()))),n.closed&&(this._connection=null,n=le.EMPTY)}return n}refCount(){return Ky()(this)}};var Ko={schedule(t){let n=requestAnimationFrame,e=cancelAnimationFrame,{delegate:i}=Ko;i&&(n=i.requestAnimationFrame,e=i.cancelAnimationFrame);let r=n(o=>{e=void 0,t(o)});return new le(()=>e?.(r))},requestAnimationFrame(...t){let{delegate:n}=Ko;return(n?.requestAnimationFrame||requestAnimationFrame)(...t)},cancelAnimationFrame(...t){let{delegate:n}=Ko;return(n?.cancelAnimationFrame||cancelAnimationFrame)(...t)},delegate:void 0};var Zy=Wo(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var D=class extends re{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let e=new Kc(this,this);return e.operator=n,e}_throwIfClosed(){if(this.closed)throw new Zy}next(n){qo(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(n)}})}error(n){qo(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:e}=this;for(;e.length;)e.shift().error(n)}})}complete(){qo(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:e,isStopped:i,observers:r}=this;return e||i?yp:(this.currentObservers=null,r.push(n),new le(()=>{this.currentObservers=null,Pr(r,n)}))}_checkFinalizedStatuses(n){let{hasError:e,thrownError:i,isStopped:r}=this;e?n.error(i):r&&n.complete()}asObservable(){let n=new re;return n.source=this,n}};D.create=(t,n)=>new Kc(t,n);var Kc=class extends D{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,n)}error(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,i;return(i=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&i!==void 0?i:yp}};var We=class extends D{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:i}=this;if(n)throw e;return this._throwIfClosed(),i}next(n){super.next(this._value=n)}};var Ss={now(){return(Ss.delegate||Date).now()},delegate:void 0};var jr=class extends D{constructor(n=1/0,e=1/0,i=Ss){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:o,_windowTime:a}=this;e||(i.push(n),!r&&i.push(o.now()+a)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:i,_buffer:r}=this,o=r.slice();for(let a=0;a<o.length&&!n.closed;a+=i?1:2)n.next(o[a]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,o=(r?1:2)*n;if(n<1/0&&o<i.length&&i.splice(0,i.length-o),!r){let a=e.now(),s=0;for(let l=1;l<i.length&&i[l]<=a;l+=2)s=l;s&&i.splice(0,s+1)}}};var Zc=class extends le{constructor(n,e){super()}schedule(n,e=0){return this}};var Ds={setInterval(t,n,...e){let{delegate:i}=Ds;return i?.setInterval?i.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=Ds;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var er=class extends Zc{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var i;if(this.closed)return this;this.state=n;let r=this.id,o=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(o,r,e)),this.pending=!0,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,i=0){return Ds.setInterval(n.flush.bind(n,this),i)}recycleAsyncId(n,e,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return e;e!=null&&Ds.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(n,e);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let i=!1,r;try{this.work(n)}catch(o){i=!0,r=o||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=!1,Pr(i,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var fI=1,Mp,Ip={};function Xy(t){return t in Ip?(delete Ip[t],!0):!1}var Qy={setImmediate(t){let n=fI++;return Ip[n]=!0,Mp||(Mp=Promise.resolve()),Mp.then(()=>Xy(n)&&t()),n},clearImmediate(t){Xy(t)}};var{setImmediate:pI,clearImmediate:hI}=Qy,Es={setImmediate(...t){let{delegate:n}=Es;return(n?.setImmediate||pI)(...t)},clearImmediate(t){let{delegate:n}=Es;return(n?.clearImmediate||hI)(t)},delegate:void 0};var Xc=class extends er{constructor(n,e){super(n,e),this.scheduler=n,this.work=e}requestAsyncId(n,e,i=0){return i!==null&&i>0?super.requestAsyncId(n,e,i):(n.actions.push(this),n._scheduled||(n._scheduled=Es.setImmediate(n.flush.bind(n,void 0))))}recycleAsyncId(n,e,i=0){var r;if(i!=null?i>0:this.delay>0)return super.recycleAsyncId(n,e,i);let{actions:o}=n;e!=null&&((r=o[o.length-1])===null||r===void 0?void 0:r.id)!==e&&(Es.clearImmediate(e),n._scheduled===e&&(n._scheduled=void 0))}};var Zo=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,i){return new this.schedulerActionCtor(this,n).schedule(i,e)}};Zo.now=Ss.now;var tr=class extends Zo{constructor(n,e=Zo.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let i;this._active=!0;do if(i=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,i){for(;n=e.shift();)n.unsubscribe();throw i}}};var Qc=class extends tr{flush(n){this._active=!0;let e=this._scheduled;this._scheduled=void 0;let{actions:i}=this,r;n=n||i.shift();do if(r=n.execute(n.state,n.delay))break;while((n=i[0])&&n.id===e&&i.shift());if(this._active=!1,r){for(;(n=i[0])&&n.id===e&&i.shift();)n.unsubscribe();throw r}}};var Jc=new Qc(Xc);var Ms=new tr(er),Jy=Ms;var ed=class extends er{constructor(n,e){super(n,e),this.scheduler=n,this.work=e}requestAsyncId(n,e,i=0){return i!==null&&i>0?super.requestAsyncId(n,e,i):(n.actions.push(this),n._scheduled||(n._scheduled=Ko.requestAnimationFrame(()=>n.flush(void 0))))}recycleAsyncId(n,e,i=0){var r;if(i!=null?i>0:this.delay>0)return super.recycleAsyncId(n,e,i);let{actions:o}=n;e!=null&&e===n._scheduled&&((r=o[o.length-1])===null||r===void 0?void 0:r.id)!==e&&(Ko.cancelAnimationFrame(e),n._scheduled=void 0)}};var td=class extends tr{flush(n){this._active=!0;let e;n?e=n.id:(e=this._scheduled,this._scheduled=void 0);let{actions:i}=this,r;n=n||i.shift();do if(r=n.execute(n.state,n.delay))break;while((n=i[0])&&n.id===e&&i.shift());if(this._active=!1,r){for(;(n=i[0])&&n.id===e&&i.shift();)n.unsubscribe();throw r}}};var nd=new td(ed);var nt=new re(t=>t.complete());function id(t){return t&&ge(t.schedule)}function kp(t){return t[t.length-1]}function rd(t){return ge(kp(t))?t.pop():void 0}function Zn(t){return id(kp(t))?t.pop():void 0}function e_(t,n){return typeof kp(t)=="number"?t.pop():n}function n_(t,n,e,i){function r(o){return o instanceof e?o:new e(function(a){a(o)})}return new(e||(e=Promise))(function(o,a){function s(d){try{c(i.next(d))}catch(m){a(m)}}function l(d){try{c(i.throw(d))}catch(m){a(m)}}function c(d){d.done?o(d.value):r(d.value).then(s,l)}c((i=i.apply(t,n||[])).next())})}function t_(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],i=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function Br(t){return this instanceof Br?(this.v=t,this):new Br(t)}function i_(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(t,n||[]),r,o=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),r[Symbol.asyncIterator]=function(){return this},r;function a(f){return function(b){return Promise.resolve(b).then(f,m)}}function s(f,b){i[f]&&(r[f]=function(C){return new Promise(function(E,N){o.push([f,C,E,N])>1||l(f,C)})},b&&(r[f]=b(r[f])))}function l(f,b){try{c(i[f](b))}catch(C){p(o[0][3],C)}}function c(f){f.value instanceof Br?Promise.resolve(f.value.v).then(d,m):p(o[0][2],f)}function d(f){l("next",f)}function m(f){l("throw",f)}function p(f,b){f(b),o.shift(),o.length&&l(o[0][0],o[0][1])}}function r_(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof t_=="function"?t_(t):t[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(o){e[o]=t[o]&&function(a){return new Promise(function(s,l){a=t[o](a),r(s,l,a.done,a.value)})}}function r(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var od=(t=>t&&typeof t.length=="number"&&typeof t!="function");function ad(t){return ge(t?.then)}function sd(t){return ge(t[Yo])}function ld(t){return Symbol.asyncIterator&&ge(t?.[Symbol.asyncIterator])}function cd(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function gI(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var dd=gI();function ud(t){return ge(t?.[dd])}function md(t){return i_(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:i,done:r}=yield Br(e.read());if(r)return yield Br(void 0);yield yield Br(i)}}finally{e.releaseLock()}})}function fd(t){return ge(t?.getReader)}function He(t){if(t instanceof re)return t;if(t!=null){if(sd(t))return bI(t);if(od(t))return vI(t);if(ad(t))return yI(t);if(ld(t))return o_(t);if(ud(t))return _I(t);if(fd(t))return xI(t)}throw cd(t)}function bI(t){return new re(n=>{let e=t[Yo]();if(ge(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function vI(t){return new re(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function yI(t){return new re(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,Gc)})}function _I(t){return new re(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function o_(t){return new re(n=>{wI(t,n).catch(e=>n.error(e))})}function xI(t){return o_(md(t))}function wI(t,n){var e,i,r,o;return n_(this,void 0,void 0,function*(){try{for(e=r_(t);i=yield e.next(),!i.done;){let a=i.value;if(n.next(a),n.closed)return}}catch(a){r={error:a}}finally{try{i&&!i.done&&(o=e.return)&&(yield o.call(e))}finally{if(r)throw r.error}}n.complete()})}function Zt(t,n,e,i=0,r=!1){let o=n.schedule(function(){e(),r?t.add(this.schedule(null,i)):this.unsubscribe()},i);if(t.add(o),!r)return o}function pd(t,n=0){return fe((e,i)=>{e.subscribe(ue(i,r=>Zt(i,t,()=>i.next(r),n),()=>Zt(i,t,()=>i.complete(),n),r=>Zt(i,t,()=>i.error(r),n)))})}function hd(t,n=0){return fe((e,i)=>{i.add(t.schedule(()=>e.subscribe(i),n))})}function a_(t,n){return He(t).pipe(hd(n),pd(n))}function s_(t,n){return He(t).pipe(hd(n),pd(n))}function l_(t,n){return new re(e=>{let i=0;return n.schedule(function(){i===t.length?e.complete():(e.next(t[i++]),e.closed||this.schedule())})})}function c_(t,n){return new re(e=>{let i;return Zt(e,n,()=>{i=t[dd](),Zt(e,n,()=>{let r,o;try{({value:r,done:o}=i.next())}catch(a){e.error(a);return}o?e.complete():e.next(r)},0,!0)}),()=>ge(i?.return)&&i.return()})}function gd(t,n){if(!t)throw new Error("Iterable cannot be null");return new re(e=>{Zt(e,n,()=>{let i=t[Symbol.asyncIterator]();Zt(e,n,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value)})},0,!0)})})}function d_(t,n){return gd(md(t),n)}function u_(t,n){if(t!=null){if(sd(t))return a_(t,n);if(od(t))return l_(t,n);if(ad(t))return s_(t,n);if(ld(t))return gd(t,n);if(ud(t))return c_(t,n);if(fd(t))return d_(t,n)}throw cd(t)}function Je(t,n){return n?u_(t,n):He(t)}function K(...t){let n=Zn(t);return Je(t,n)}function Is(t,n){let e=ge(t)?t:()=>t,i=r=>r.error(e());return new re(n?r=>n.schedule(i,0,r):i)}function Hr(t){return!!t&&(t instanceof re||ge(t.lift)&&ge(t.subscribe))}var zr=Wo(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence"});function m_(t){return t instanceof Date&&!isNaN(t)}function oe(t,n){return fe((e,i)=>{let r=0;e.subscribe(ue(i,o=>{i.next(t.call(n,o,r++))}))})}var{isArray:CI}=Array;function SI(t,n){return CI(n)?t(...n):t(n)}function bd(t){return oe(n=>SI(t,n))}var{isArray:DI}=Array,{getPrototypeOf:EI,prototype:MI,keys:II}=Object;function vd(t){if(t.length===1){let n=t[0];if(DI(n))return{args:n,keys:null};if(kI(n)){let e=II(n);return{args:e.map(i=>n[i]),keys:e}}}return{args:t,keys:null}}function kI(t){return t&&typeof t=="object"&&EI(t)===MI}function yd(t,n){return t.reduce((e,i,r)=>(e[i]=n[r],e),{})}function nn(...t){let n=Zn(t),e=rd(t),{args:i,keys:r}=vd(t);if(i.length===0)return Je([],n);let o=new re(NI(i,n,r?a=>yd(r,a):tn));return e?o.pipe(bd(e)):o}function NI(t,n,e=tn){return i=>{f_(n,()=>{let{length:r}=t,o=new Array(r),a=r,s=r;for(let l=0;l<r;l++)f_(n,()=>{let c=Je(t[l],n),d=!1;c.subscribe(ue(i,m=>{o[l]=m,d||(d=!0,s--),s||i.next(e(o.slice()))},()=>{--a||i.complete()}))},i)},i)}}function f_(t,n,e){t?Zt(e,t,n):n()}function p_(t,n,e,i,r,o,a,s){let l=[],c=0,d=0,m=!1,p=()=>{m&&!l.length&&!c&&n.complete()},f=C=>c<i?b(C):l.push(C),b=C=>{o&&n.next(C),c++;let E=!1;He(e(C,d++)).subscribe(ue(n,N=>{r?.(N),o?f(N):n.next(N)},()=>{E=!0},void 0,()=>{if(E)try{for(c--;l.length&&c<i;){let N=l.shift();a?Zt(n,a,()=>b(N)):b(N)}p()}catch(N){n.error(N)}}))};return t.subscribe(ue(n,f,()=>{m=!0,p()})),()=>{s?.()}}function $t(t,n,e=1/0){return ge(n)?$t((i,r)=>oe((o,a)=>n(i,o,r,a))(He(t(i,r))),e):(typeof n=="number"&&(e=n),fe((i,r)=>p_(i,r,t,e)))}function _d(t=1/0){return $t(tn,t)}function h_(){return _d(1)}function nr(...t){return h_()(Je(t,Zn(t)))}function Ur(t){return new re(n=>{He(t()).subscribe(n)})}function ks(...t){let n=rd(t),{args:e,keys:i}=vd(t),r=new re(o=>{let{length:a}=e;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let m=!1;He(e[d]).subscribe(ue(o,p=>{m||(m=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!m)&&(c||o.next(i?yd(i,s):s),o.complete())}))}});return n?r.pipe(bd(n)):r}function g_(t=0,n,e=Jy){let i=-1;return n!=null&&(id(n)?e=n:i=n),new re(r=>{let o=m_(t)?+t-e.now():t;o<0&&(o=0);let a=0;return e.schedule(function(){r.closed||(r.next(a++),0<=i?this.schedule(void 0,i):r.complete())},o)})}function ft(...t){let n=Zn(t),e=e_(t,1/0),i=t;return i.length?i.length===1?He(i[0]):_d(e)(Je(i,n)):nt}function Se(t,n){return fe((e,i)=>{let r=0;e.subscribe(ue(i,o=>t.call(n,o,r++)&&i.next(o)))})}function b_(t){return fe((n,e)=>{let i=!1,r=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,i){i=!1;let c=r;r=null,e.next(c)}a&&e.complete()},l=()=>{o=null,a&&e.complete()};n.subscribe(ue(e,c=>{i=!0,r=c,o||He(t(c)).subscribe(o=ue(e,s,l))},()=>{a=!0,(!i||!o||o.closed)&&e.complete()}))})}function Xo(t,n=Ms){return b_(()=>g_(t,n))}function $r(t){return fe((n,e)=>{let i=null,r=!1,o;i=n.subscribe(ue(e,void 0,void 0,a=>{o=He(t(a,$r(t)(n))),i?(i.unsubscribe(),i=null,o.subscribe(e)):r=!0})),r&&(i.unsubscribe(),i=null,o.subscribe(e))})}function Qo(t,n){return ge(n)?$t(t,n,1):$t(t,1)}function Wr(t,n=Ms){return fe((e,i)=>{let r=null,o=null,a=null,s=()=>{if(r){r.unsubscribe(),r=null;let c=o;o=null,i.next(c)}};function l(){let c=a+t,d=n.now();if(d<c){r=this.schedule(void 0,c-d),i.add(r);return}s()}e.subscribe(ue(i,c=>{o=c,a=n.now(),r||(r=n.schedule(l,t),i.add(r))},()=>{s(),i.complete()},void 0,()=>{o=r=null}))})}function v_(t){return fe((n,e)=>{let i=!1;n.subscribe(ue(e,r=>{i=!0,e.next(r)},()=>{i||e.next(t),e.complete()}))})}function xt(t){return t<=0?()=>nt:fe((n,e)=>{let i=0;n.subscribe(ue(e,r=>{++i<=t&&(e.next(r),t<=i&&e.complete())}))})}function xd(t,n=tn){return t=t??TI,fe((e,i)=>{let r,o=!0;e.subscribe(ue(i,a=>{let s=n(a);(o||!t(r,s))&&(o=!1,r=s,i.next(a))}))})}function TI(t,n){return t===n}function y_(t=RI){return fe((n,e)=>{let i=!1;n.subscribe(ue(e,r=>{i=!0,e.next(r)},()=>i?e.complete():e.error(t())))})}function RI(){return new zr}function Xn(t){return fe((n,e)=>{try{n.subscribe(e)}finally{e.add(t)}})}function gi(t,n){let e=arguments.length>=2;return i=>i.pipe(t?Se((r,o)=>t(r,o,i)):tn,xt(1),e?v_(n):y_(()=>new zr))}function wd(t){return t<=0?()=>nt:fe((n,e)=>{let i=[];n.subscribe(ue(e,r=>{i.push(r),t<i.length&&i.shift()},()=>{for(let r of i)e.next(r);e.complete()},void 0,()=>{i=null}))})}function Cd(){return fe((t,n)=>{let e,i=!1;t.subscribe(ue(n,r=>{let o=e;e=r,i&&n.next([o,r]),i=!0}))})}function Ns(t={}){let{connector:n=()=>new D,resetOnError:e=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=t;return o=>{let a,s,l,c=0,d=!1,m=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=l=void 0,d=m=!1},b=()=>{let C=a;f(),C?.unsubscribe()};return fe((C,E)=>{c++,!m&&!d&&p();let N=l=l??n();E.add(()=>{c--,c===0&&!m&&!d&&(s=Np(b,r))}),N.subscribe(E),!a&&c>0&&(a=new hi({next:q=>N.next(q),error:q=>{m=!0,p(),s=Np(f,e,q),N.error(q)},complete:()=>{d=!0,p(),s=Np(f,i),N.complete()}}),He(C).subscribe(a))})(o)}}function Np(t,n,...e){if(n===!0){t();return}if(n===!1)return;let i=new hi({next:()=>{i.unsubscribe(),t()}});return He(n(...e)).subscribe(i)}function Sd(t,n,e){let i,r=!1;return t&&typeof t=="object"?{bufferSize:i=1/0,windowTime:n=1/0,refCount:r=!1,scheduler:e}=t:i=t??1/0,Ns({connector:()=>new jr(i,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function Ts(t){return Se((n,e)=>t<=e)}function wt(...t){let n=Zn(t);return fe((e,i)=>{(n?nr(t,e,n):nr(t,e)).subscribe(i)})}function pt(t,n){return fe((e,i)=>{let r=null,o=0,a=!1,s=()=>a&&!r&&i.complete();e.subscribe(ue(i,l=>{r?.unsubscribe();let c=0,d=o++;He(t(l,d)).subscribe(r=ue(i,m=>i.next(n?n(l,m,d,c++):m),()=>{r=null,s()}))},()=>{a=!0,s()}))})}function xe(t){return fe((n,e)=>{He(t).subscribe(ue(e,()=>e.complete(),ws)),!e.closed&&n.subscribe(e)})}function Tp(t,n=!1){return fe((e,i)=>{let r=0;e.subscribe(ue(i,o=>{let a=t(o,r++);(a||n)&&i.next(o),!a&&i.complete()}))})}function Ct(t,n,e){let i=ge(t)||n||e?{next:t,error:n,complete:e}:t;return i?fe((r,o)=>{var a;(a=i.subscribe)===null||a===void 0||a.call(i);let s=!0;r.subscribe(ue(o,l=>{var c;(c=i.next)===null||c===void 0||c.call(i,l),o.next(l)},()=>{var l;s=!1,(l=i.complete)===null||l===void 0||l.call(i),o.complete()},l=>{var c;s=!1,(c=i.error)===null||c===void 0||c.call(i,l),o.error(l)},()=>{var l,c;s&&((l=i.unsubscribe)===null||l===void 0||l.call(i)),(c=i.finalize)===null||c===void 0||c.call(i)}))}):tn}var qp="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",M=class extends Error{code;constructor(n,e){super(Tn(n,e)),this.code=n}};function AI(t){return`NG0${Math.abs(t)}`}function Tn(t,n){return`${AI(t)}${n?": "+n:""}`}function Oe(t){for(let n in t)if(t[n]===Oe)return n;throw Error("")}function D_(t,n){for(let e in n)Object.hasOwn(n,e)&&!Object.hasOwn(t,e)&&(t[e]=n[e])}function Vs(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(Vs).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function Td(t,n){return t?n?`${t} ${n}`:t:n||""}var OI=Oe({__forward_ref__:Oe});function Vt(t){return t.__forward_ref__=Vt,t}function Mt(t){return Yp(t)?t():t}function Yp(t){return typeof t=="function"&&Object.hasOwn(t,OI)&&t.__forward_ref__===Vt}function de(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function V(t){return{providers:t.providers||[],imports:t.imports||[]}}function js(t){return FI(t,Rd)}function Kp(t){return js(t)!==null}function FI(t,n){return Object.hasOwn(t,n)&&t[n]||null}function PI(t){let n=t?.[Rd]??null;return n||null}function Ap(t){return t&&Object.hasOwn(t,Ed)?t[Ed]:null}var Rd=Oe({\u0275prov:Oe}),Ed=Oe({\u0275inj:Oe}),y=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=de({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Zp(t){return t&&!!t.\u0275providers}var Bs=Oe({\u0275cmp:Oe}),Hs=Oe({\u0275dir:Oe}),Xp=Oe({\u0275pipe:Oe}),Qp=Oe({\u0275mod:Oe}),Os=Oe({\u0275fac:Oe}),Xr=Oe({__NG_ELEMENT_ID__:Oe}),__=Oe({__NG_ENV_ID__:Oe});function E_(t){return Od(t,"@NgModule"),t[Qp]||null}function or(t){return Od(t,"@Component"),t[Bs]||null}function Ad(t){return Od(t,"@Directive"),t[Hs]||null}function M_(t){return Od(t,"@Pipe"),t[Xp]||null}function Od(t,n){if(t==null)throw new M(-919,!1)}function Jn(t){return typeof t=="string"?t:t==null?"":String(t)}var I_=Oe({ngErrorCode:Oe}),LI=Oe({ngErrorMessage:Oe}),VI=Oe({ngTokenPath:Oe});function Jp(t,n){return k_("",-200,n)}function Fd(t,n){throw new M(-201,!1)}function k_(t,n,e){let i=new M(n,t);return i[I_]=n,i[LI]=t,e&&(i[VI]=e),i}function jI(t){return t[I_]}var Op;function N_(){return Op}function Wt(t){let n=Op;return Op=t,n}function eh(t,n,e){let i=js(t);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(n!==void 0)return n;Fd(t,"")}var pn=globalThis;var BI={},Gr=BI,HI="__NG_DI_FLAG__",Fp=class{injector;constructor(n){this.injector=n}retrieve(n,e){let i=qr(e)||0;try{return this.injector.get(n,i&8?null:Gr,i)}catch(r){if($o(r))return r;throw r}}};function zI(t,n=0){let e=Uc();if(e===void 0)throw new M(-203,!1);if(e===null)return eh(t,void 0,n);{let i=UI(n),r=e.retrieve(t,i);if($o(r)){if(i.optional)return null;throw r}return r}}function H(t,n=0){return(N_()||zI)(Mt(t),n)}function u(t,n){return H(t,qr(n))}function qr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function UI(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Pp(t){let n=[];for(let e=0;e<t.length;e++){let i=Mt(t[e]);if(Array.isArray(i)){if(i.length===0)throw new M(900,!1);let r,o=0;for(let a=0;a<i.length;a++){let s=i[a],l=$I(s);typeof l=="number"?l===-1?r=s.token:o|=l:r=s}n.push(H(r,o))}else n.push(H(i))}return n}function $I(t){return t[HI]}function rr(t,n){let e=Object.hasOwn(t,Os);return e?t[Os]:null}function T_(t,n,e){if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(e&&(r=e(r),o=e(o)),o!==r)return!1}return!0}function R_(t){return t.flat(Number.POSITIVE_INFINITY)}function Pd(t,n){t.forEach(e=>Array.isArray(e)?Pd(e,n):n(e))}function th(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function zs(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function A_(t,n){let e=[];for(let i=0;i<t;i++)e.push(n);return e}function O_(t,n,e,i){let r=t.length;if(r==n)t.push(e,i);else if(r===1)t.push(i,t[0]),t[0]=e;else{for(r--,t.push(t[r-1],t[r]);r>n;){let o=r-2;t[r]=t[o],r--}t[n]=e,t[n+1]=i}}function Ld(t,n,e){let i=ta(t,n);return i>=0?t[i|1]=e:(i=~i,O_(t,i,n,e)),i}function Vd(t,n){let e=ta(t,n);if(e>=0)return t[e|1]}function ta(t,n){return WI(t,n,1)}function WI(t,n,e){let i=0,r=t.length>>e;for(;r!==i;){let o=i+(r-i>>1),a=t[o<<e];if(n===a)return o<<e;a>n?r=o:i=o+1}return~(r<<e)}var ar={},Pt=[],Qr=new y(""),nh=new y("",-1),ih=new y(""),ea=class{get(n,e=Gr){if(e===Gr){let r=k_("",-201);throw r.name="\u0275NotFound",r}return e}};function Rn(t){return{\u0275providers:t}}function F_(t){return Rn([{provide:Qr,multi:!0,useValue:t}])}function P_(...t){return{\u0275providers:rh(!0,t),\u0275fromNgModule:!0}}function rh(t,...n){let e=[],i=new Set,r,o=a=>{e.push(a)};return Pd(n,a=>{let s=a;Md(s,o,[],i)&&(r||=[],r.push(s))}),r!==void 0&&L_(r,o),e}function L_(t,n){for(let e=0;e<t.length;e++){let{ngModule:i,providers:r}=t[e];oh(r,o=>{n(o,i)})}}function Md(t,n,e,i){if(t=Mt(t),!t)return!1;let r=null,o=Ap(t),a=!o&&or(t);if(!o&&!a){let l=t.ngModule;if(o=Ap(l),o)r=l;else return!1}else{if(a&&!a.standalone)return!1;r=t}let s=i.has(r);if(a){if(s)return!1;if(i.add(r),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)Md(c,n,e,i)}}else if(o){if(o.imports!=null&&!s){i.add(r);let c;Pd(o.imports,d=>{Md(d,n,e,i)&&(c||=[],c.push(d))}),c!==void 0&&L_(c,n)}if(!s){let c=rr(r)||(()=>new r);n({provide:r,useFactory:c,deps:Pt},r),n({provide:ih,useValue:r,multi:!0},r),n({provide:Qr,useValue:()=>H(r),multi:!0},r)}let l=o.providers;if(l!=null&&!s){let c=t;oh(l,d=>{n(d,c)})}}else return!1;return r!==t&&t.providers!==void 0}function oh(t,n){for(let e of t)Zp(e)&&(e=e.\u0275providers),Array.isArray(e)?oh(e,n):n(e)}var GI=Oe({provide:String,useValue:Oe});function V_(t){return t!==null&&typeof t=="object"&&GI in t}function qI(t){return!!(t&&t.useExisting)}function YI(t){return!!(t&&t.useFactory)}function Yr(t){return typeof t=="function"}function j_(t){return!!t.useClass}var Us=new y(""),Dd={},x_={},Rp;function na(){return Rp===void 0&&(Rp=new ea),Rp}var Le=class{},Kr=class extends Le{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,Vp(n,a=>this.processProvider(a)),this.records.set(nh,Jo(void 0,this)),r.has("environment")&&this.records.set(Le,Jo(void 0,this));let o=this.records.get(Us);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(ih,Pt,{self:!0}))}retrieve(n,e){let i=qr(e)||0;try{return this.get(n,Gr,i)}catch(r){if($o(r))return r;throw r}}destroy(){Rs(this),this._destroyed=!0;let n=Y(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Y(n)}}onDestroy(n){return Rs(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){Rs(this);let e=Kn(this),i=Wt(void 0),r;try{return n()}finally{Kn(e),Wt(i)}}get(n,e=Gr,i){if(Rs(this),Object.hasOwn(n,__))return n[__](this);let r=qr(i),o,a=Kn(this),s=Wt(void 0);try{if(!(r&4)){let c=this.records.get(n);if(c===void 0){let d=JI(n)&&js(n);d&&this.injectableDefInScope(d)?c=Jo(Lp(n),Dd):c=null,this.records.set(n,c)}if(c!=null)return this.hydrate(n,c,r)}let l=r&2?na():this.parent;return e=r&8&&e===Gr?null:e,l.get(n,e)}catch(l){let c=jI(l);throw c===-200||c===-201?new M(c,null):l}finally{Wt(s),Kn(a)}}resolveInjectorInitializers(){let n=Y(null),e=Kn(this),i=Wt(void 0),r;try{let o=this.get(Qr,Pt,{self:!0});for(let a of o)a()}finally{Kn(e),Wt(i),Y(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=Mt(n);let e=Yr(n)?n:Mt(n&&n.provide),i=ZI(n);if(!Yr(n)&&n.multi===!0){let r=this.records.get(e);r||(r=Jo(void 0,Dd,!0),r.factory=()=>Pp(r.multi),this.records.set(e,r)),e=n,r.multi.push(n)}this.records.set(e,i)}hydrate(n,e,i){let r=Y(null);try{if(e.value===x_)throw Jp("");return e.value===Dd&&(e.value=x_,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&QI(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{Y(r)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=Mt(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function Lp(t){let n=js(t),e=n!==null?n.factory:rr(t);if(e!==null)return e;if(t instanceof y)throw new M(-204,!1);if(t instanceof Function)return KI(t);throw new M(-204,!1)}function KI(t){if(t.length>0)throw new M(-204,!1);let e=PI(t);return e!==null?()=>e.factory(t):()=>new t}function ZI(t){if(V_(t))return Jo(void 0,t.useValue);{let n=ah(t);return Jo(n,Dd)}}function ah(t,n,e){let i;if(Yr(t)){let r=Mt(t);return rr(r)||Lp(r)}else if(V_(t))i=()=>Mt(t.useValue);else if(YI(t))i=()=>t.useFactory(...Pp(t.deps||[]));else if(qI(t))i=(r,o)=>H(Mt(t.useExisting),o!==void 0&&o&8?8:void 0);else{let r=Mt(t&&(t.useClass||t.provide));if(XI(t))i=()=>new r(...Pp(t.deps));else return rr(r)||Lp(r)}return i}function Rs(t){if(t.destroyed)throw new M(-205,!1)}function Jo(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function XI(t){return!!t.deps}function QI(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function JI(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function Vp(t,n){for(let e of t)Array.isArray(e)?Vp(e,n):e&&Zp(e)?Vp(e.\u0275providers,n):n(e)}function yt(t,n){let e;t instanceof Kr?(Rs(t),e=t):e=new Fp(t);let i,r=Kn(e),o=Wt(void 0);try{return n()}finally{Kn(r),Wt(o)}}function B_(){return N_()!==void 0||Uc()!=null}var An=0,J=1,ce=2,ct=3,hn=4,It=5,Jr=6,ia=7,rt=8,_i=9,On=10,Ve=11,ra=12,sh=13,sr=14,jt=15,lr=16,eo=17,ei=18,$s=19,lh=20,bi=21,jd=22,vi=23,rn=24,to=25,H_=26,oa=27,et=28,z_=1,ch=6,no=7,Ws=8,io=9,ot=10;function xi(t){return Array.isArray(t)&&typeof t[z_]=="object"}function gn(t){return Array.isArray(t)&&t[z_]===!0}function dh(t){return(t.flags&4)!==0}function wi(t){return t.componentOffset>-1}function aa(t){return(t.flags&1)===1}function ti(t){return!!t.template}function sa(t){return(t[ce]&512)!==0}function ro(t){return(t[ce]&256)===256}var Ie=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",t})(Ie||{}),As,Zr="svg",Bd="math",jp="",w_="*",Bp=()=>Object.create(null);function ek(){return As||(As=Bp(),ir(Ie.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),ir(Ie.STYLE,void 0,[["*",["style"]]]),ir(Ie.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),ir(Ie.URL,Bd,[["*",["href","xlink:href"]]]),ir(Ie.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),ir(Ie.URL,Zr,[["a",["href","xlink:href"]]]),ir(Ie.ATTRIBUTE_NO_BINDING,Zr,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),ir(Ie.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),As)}function ir(t,n,e){let i=n??jp;for(let[r,o]of e){let a=r.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=As[l]??=Bp(),d=c[i]??=Bp();d[a]=t}}}function U_(t,n,e){let r=ek()[n.toLowerCase()];if(!r)return Ie.NONE;let o=t.toLowerCase(),a;if(e){let s=r[e];s&&(a=s[o]??s[w_])}if(a===void 0){let s=r[jp];s&&(a=s[o]??s[w_])}if(a===void 0&&(!e||e===jp)){let s=r[Zr];s&&(a=s[o])}return a??Ie.NONE}function kt(t){for(;Array.isArray(t);)t=t[An];return t}function uh(t,n){return kt(n[t])}function on(t,n){return kt(n[t.index])}function Hd(t,n){return t.data[n]}function mh(t,n){return t[n]}function fh(t,n,e,i){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=i}function bn(t,n){let e=n[t];return xi(e)?e:e[An]}function $_(t){return(t[ce]&4)===4}function zd(t){return(t[ce]&128)===128}function W_(t){return gn(t[ct])}function an(t,n){return n==null?null:t[n]}function ph(t){t[eo]=0}function hh(t){t[ce]&1024||(t[ce]|=1024,zd(t)&&oo(t))}function G_(t,n){for(;t>0;)n=n[sr],t--;return n}function Gs(t){return!!(t[ce]&9216||t[rn]?.dirty)}function Ud(t){t[On].changeDetectionScheduler?.notify(8),t[ce]&64&&(t[ce]|=1024),Gs(t)&&oo(t)}function oo(t){t[On].changeDetectionScheduler?.notify(0);let n=yi(t);for(;n!==null&&!(n[ce]&8192||(n[ce]|=8192,!zd(n)));)n=yi(n)}function $d(t,n){if(ro(t))throw new M(911,!1);t[bi]===null&&(t[bi]=[]),t[bi].push(n)}function q_(t,n){if(t[bi]===null)return;let e=t[bi].indexOf(n);e!==-1&&t[bi].splice(e,1)}function yi(t){let n=t[ct];return gn(n)?n[ct]:n}function gh(t){return t[ia]??=[]}function bh(t){return t.cleanup??=[]}function Y_(t,n,e,i){let r=gh(n);r.push(e),t.firstCreatePass&&bh(t).push(i,r.length-1)}var ve={lFrame:ox(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Hp=!1;function K_(){return ve.lFrame.elementDepthCount}function Z_(){ve.lFrame.elementDepthCount++}function vh(){ve.lFrame.elementDepthCount--}function Wd(){return ve.bindingsEnabled}function yh(){return ve.skipHydrationRootTNode!==null}function _h(t){return ve.skipHydrationRootTNode===t}function xh(){ve.skipHydrationRootTNode=null}function ee(){return ve.lFrame.lView}function je(){return ve.lFrame.tView}function Ge(t){return ve.lFrame.contextLView=t,t[rt]}function qe(t){return ve.lFrame.contextLView=null,t}function ht(){let t=wh();for(;t!==null&&t.type===64;)t=t.parent;return t}function wh(){return ve.lFrame.currentTNode}function X_(){let t=ve.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function la(t,n){let e=ve.lFrame;e.currentTNode=t,e.isParent=n}function Ch(){return ve.lFrame.isParent}function Sh(){ve.lFrame.isParent=!1}function Q_(){return ve.lFrame.contextLView}function Dh(){return Hp}function Fs(t){let n=Hp;return Hp=t,n}function Eh(){let t=ve.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function Mh(){return ve.lFrame.bindingIndex}function J_(t){return ve.lFrame.bindingIndex=t}function cr(){return ve.lFrame.bindingIndex++}function qs(t){let n=ve.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function ex(){return ve.lFrame.inI18n}function tx(t,n){let e=ve.lFrame;e.bindingIndex=e.bindingRootIndex=t,Gd(n)}function nx(){return ve.lFrame.currentDirectiveIndex}function Gd(t){ve.lFrame.currentDirectiveIndex=t}function ix(t){let n=ve.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function qd(){return ve.lFrame.currentQueryIndex}function Ys(t){ve.lFrame.currentQueryIndex=t}function tk(t){let n=t[J];return n.type===2?n.declTNode:n.type===1?t[It]:null}function Ih(t,n,e){if(e&4){let r=n,o=t;for(;r=r.parent,r===null&&!(e&1);)if(r=tk(o),r===null||(o=o[sr],r.type&10))break;if(r===null)return!1;n=r,t=o}let i=ve.lFrame=rx();return i.currentTNode=n,i.lView=t,!0}function Yd(t){let n=rx(),e=t[J];ve.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function rx(){let t=ve.lFrame,n=t===null?null:t.child;return n===null?ox(t):n}function ox(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function ax(){let t=ve.lFrame;return ve.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var kh=ax;function Kd(){let t=ax();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function sx(t){return(ve.lFrame.contextLView=G_(t,ve.lFrame.contextLView))[rt]}function vn(){return ve.lFrame.selectedIndex}function dr(t){ve.lFrame.selectedIndex=t}function ao(){let t=ve.lFrame;return Hd(t.tView,t.selectedIndex)}function Fn(){ve.lFrame.currentNamespace=Zr}function Nh(){return ve.lFrame.currentNamespace}var lx=!0;function Zd(){return lx}function Ks(t){lx=t}function zp(t,n=null,e=null,i){let r=Th(t,n,e,i);return r.resolveInjectorInitializers(),r}function Th(t,n=null,e=null,i,r=new Set){let o=[e||Pt,P_(t)],a;return new Kr(o,n||na(),a||null,r)}var ae=class t{static THROW_IF_NOT_FOUND=Gr;static NULL=new ea;static create(n,e){if(Array.isArray(n))return zp({name:""},e,n,"");{let i=n.name??"";return zp({name:i},n.parent,n.providers,i)}}static \u0275prov=de({token:t,providedIn:"any",factory:()=>H(nh)});static __NG_ELEMENT_ID__=-1},U=new y(""),dt=class{static __NG_ELEMENT_ID__=nk;static __NG_ENV_ID__=n=>n},Id=class extends dt{_lView;constructor(n){super(),this._lView=n}get destroyed(){return ro(this._lView)}onDestroy(n){let e=this._lView;return $d(e,n),()=>q_(e,n)}};function nk(){return new Id(ee())}var cx=!1,dx=new y(""),Ci=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new We(!1);debugTaskTracker=u(dx,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new re(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),Up=class extends D{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,B_()&&(this.destroyRef=u(dt,{optional:!0})??void 0,this.pendingTasks=u(Ci,{optional:!0})??void 0)}emit(n){let e=Y(null);try{super.next(n)}finally{Y(e)}}subscribe(n,e,i){let r=n,o=e||(()=>null),a=i;if(n&&typeof n=="object"){let l=n;r=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),r&&(r=this.wrapInTimeout(r)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:r,error:o,complete:a});return n instanceof le&&n.add(s),s}wrapInTimeout(n){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},z=Up;function kd(...t){}function Rh(t){let n,e;function i(){t=kd;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch{}}return n=setTimeout(()=>{t(),i()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),i()})),()=>i()}function ux(t){return queueMicrotask(()=>t()),()=>{t=kd}}var Ah="isAngularZone",Ps=Ah+"_ID",ik=0,j=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new z(!1);onMicrotaskEmpty=new z(!1);onStable=new z(!1);onError=new z(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:o=cx}=n;if(typeof Zone>"u")throw new M(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!r&&i,a.shouldCoalesceRunChangeDetection=r,a.callbackScheduled=!1,a.scheduleInRootZone=o,ak(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Ah)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new M(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new M(909,!1)}run(n,e,i){return this._inner.run(n,e,i)}runTask(n,e,i,r){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+r,n,rk,kd,kd);try{return o.runTask(a,e,i)}finally{o.cancelTask(a)}}runGuarded(n,e,i){return this._inner.runGuarded(n,e,i)}runOutsideAngular(n){return this._outer.run(n)}},rk={};function Oh(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function ok(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){Rh(()=>{t.callbackScheduled=!1,$p(t),t.isCheckStableRunning=!0,Oh(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),$p(t)}function ak(t){let n=()=>{ok(t)},e=ik++;t._inner=t._inner.fork({name:"angular",properties:{[Ah]:!0,[Ps]:e,[Ps+e]:!0},onInvokeTask:(i,r,o,a,s,l)=>{if(sk(l))return i.invokeTask(o,a,s,l);try{return C_(t),i.invokeTask(o,a,s,l)}finally{(t.shouldCoalesceEventChangeDetection&&a.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),S_(t)}},onInvoke:(i,r,o,a,s,l,c)=>{try{return C_(t),i.invoke(o,a,s,l,c)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!lk(l)&&n(),S_(t)}},onHasTask:(i,r,o,a)=>{i.hasTask(o,a),r===o&&(a.change=="microTask"?(t._hasPendingMicrotasks=a.microTask,$p(t),Oh(t)):a.change=="macroTask"&&(t.hasPendingMacrotasks=a.macroTask))},onHandleError:(i,r,o,a)=>(i.handleError(o,a),t.runOutsideAngular(()=>t.onError.emit(a)),!1)})}function $p(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function C_(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function S_(t){t._nesting--,Oh(t)}var Ls=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new z;onMicrotaskEmpty=new z;onStable=new z;onError=new z;run(n,e,i){return n.apply(e,i)}runGuarded(n,e,i){return n.apply(e,i)}runOutsideAngular(n){return n()}runTask(n,e,i,r){return n.apply(e,i)}};function sk(t){return mx(t,"__ignore_ng_zone__")}function lk(t){return mx(t,"__scheduler_tick__")}function mx(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var Lt=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function fx(t){return px(t)?t:new Wp(t)}function px(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Wp=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},sn=new y("",{factory:()=>{let t=u(j),n=u(Le),e;return i=>{t.runOutsideAngular(()=>{n.destroyed&&!e?setTimeout(()=>{throw i}):(e??=n.get(Lt),e.handleError(i))})}}}),hx={provide:Qr,useValue:()=>{let t=u(Lt,{optional:!0})},multi:!0},ck=new y("",{factory:()=>{let t=u(U).defaultView;if(!t)return;let n=u(sn),e=o=>{n(o.reason),o.preventDefault()},i=o=>{o.error?n(o.error):n(new Error(o.message,{cause:o})),o.preventDefault()},r=()=>{t.addEventListener("unhandledrejection",e),t.addEventListener("error",i)};typeof Zone<"u"?Zone.root.run(r):r(),u(dt).onDestroy(()=>{t.removeEventListener("error",i),t.removeEventListener("unhandledrejection",e)})}});function Fh(){return Rn([F_(()=>{u(ck)})])}function F(t,n){let[e,i,r]=fp(t,n?.equal),o=e,a=o[it];return o.set=i,o.update=r,o.asReadonly=Xd.bind(o),o}function Xd(){let t=this[it];if(t.readonlyFn===void 0){let n=()=>this();n[it]=t,t.readonlyFn=n}return t.readonlyFn}var Si=new y("",{factory:()=>dk}),dk="ng";var Qd=new y(""),so=new y("",{providedIn:"platform",factory:()=>"unknown"}),Zs=new y(""),ur=new y("",{factory:()=>u(U).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var ca=(()=>{class t{view;node;constructor(e,i){this.view=e,this.node=i}static __NG_ELEMENT_ID__=uk}return t})();function uk(){return new ca(ee(),ht())}var Qn=class{},Xs=new y("",{factory:()=>!0});var Ph=new y(""),Jd=(()=>{class t{static \u0275prov=de({token:t,providedIn:"root",factory:()=>new Gp})}return t})(),Gp=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,i=this.queues.get(e);i.has(n)&&(i.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(n)||i.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,i]of this.queues)e===null?n||=this.flushQueue(i):n||=e.run(()=>this.flushQueue(i));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let i of n)i.dirty&&(this.dirtyEffectCount--,e=!0,i.run());return e}},Nd=class{[it];constructor(n){this[it]=n}destroy(){this[it].destroy()}};function ln(t,n){let e=n?.injector??u(ae),i=n?.manualCleanup!==!0?e.get(dt):null,r,o=e.get(ca,null,{optional:!0}),a=e.get(Qn);return o!==null?(r=bx(o.view,a,t),i instanceof Id&&i._lView===o.view&&(i=null)):r=pk(t,e.get(Jd),a),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new Nd(r)}var gx=ne(_({},pp),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=Fs(!1);try{hp(this)}finally{Fs(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=Y(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],Y(t)}}}),mk=ne(_({},gx),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Qi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),fk=ne(_({},gx),{consumerMarkedDirty(){this.view[ce]|=8192,oo(this.view),this.notifier.notify(13)},destroy(){if(Qi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[vi]?.delete(this)}});function bx(t,n,e){let i=Object.create(fk);return i.view=t,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=n,i.userFn=e,i.fn=vx(i,e),t[vi]??=new Set,t[vi].add(i),i.consumerMarkedDirty(i),i}function pk(t,n,e){let i=Object.create(mk);return i.userFn=t,i.fn=vx(i,t),i.scheduler=n,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function vx(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function Bt(t){return typeof t=="function"&&t[it]!==void 0}function eu(t){return Bt(t)&&typeof t.set=="function"}var Qs=(()=>{class t{internalPendingTasks=u(Ci);scheduler=u(Qn);errorHandler=u(sn);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let i=this.add();try{e().catch(this.errorHandler).finally(i)}catch(r){this.errorHandler(r),i()}}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})();var Eu=Symbol("InputSignalNode#UNSET"),aw=ne(_({},Uo),{transformFn:void 0,applyValueToInputSignal(t,n){Ji(t,n)}});function ll(t){return{toString:t}.toString()}var Me=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(Me||{}),cu=class{previousValue;currentValue;firstChange;constructor(n,e,i){this.previousValue=n,this.currentValue=e,this.firstChange=i}isFirstChange(){return this.firstChange}};function sw(t,n,e,i){n!==null?n.applyValueToInputSignal(n,i):t[e]=i}var lw=null,Te=(()=>{lw=yx;let t=()=>yx;return t.ngInherit=!0,t})();function Ck(){return lw}function yx(t){return t.type.prototype.ngOnChanges&&(t.setInput=Dk),Sk}function Sk(){let t=cw(this),n=t?.current;if(n){let e=t.previous;if(e===ar)t.previous=n;else for(let i in n)e[i]=n[i];t.current=null,this.ngOnChanges(n)}}function Dk(t,n,e,i,r){let o=this.declaredInputs[i],a=cw(t)||Ek(t,{previous:ar,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new cu(c&&c.currentValue,e,l===ar),sw(t,n,r,e)}var Yh="__ngSimpleChanges__";function cw(t){return Object.hasOwn(t,Yh)&&t[Yh]||null}function Ek(t,n){return t[Yh]=n}var _x=[];var Fe=function(t,n=null,e){for(let i=0;i<_x.length;i++){let r=_x[i];r(t,n,e)}};function Mk(t,n,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:o}=n.type.prototype;if(i){let a=Ck()(n);(e.preOrderHooks??=[]).push(t,a),(e.preOrderCheckHooks??=[]).push(t,a)}r&&(e.preOrderHooks??=[]).push(0-t,r),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function dw(t,n){for(let e=n.directiveStart,i=n.directiveEnd;e<i;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(t.contentHooks??=[]).push(-e,a),s&&((t.contentHooks??=[]).push(e,s),(t.contentCheckHooks??=[]).push(e,s)),l&&(t.viewHooks??=[]).push(-e,l),c&&((t.viewHooks??=[]).push(e,c),(t.viewCheckHooks??=[]).push(e,c)),d!=null&&(t.destroyHooks??=[]).push(e,d)}}function ou(t,n,e){uw(t,n,3,e)}function au(t,n,e,i){(t[ce]&3)===e&&uw(t,n,e,i)}function Lh(t,n){let e=t[ce];(e&3)===n&&(e&=16383,e+=1,t[ce]=e)}function uw(t,n,e,i){let r=i!==void 0?t[eo]&65535:0,o=i??-1,a=n.length-1,s=0;for(let l=r;l<a;l++)if(typeof n[l+1]=="number"){if(s=n[l],i!=null&&s>=i)break}else n[l]<0&&(t[eo]+=65536),(s<o||o==-1)&&(Ik(t,e,n,l),t[eo]=(t[eo]&4294901760)+l+2),l++}function xx(t,n){Fe(Me.LifecycleHookStart,t,n);let e=Y(null);try{n.call(t)}finally{Y(e),Fe(Me.LifecycleHookEnd,t,n)}}function Ik(t,n,e,i){let r=e[i]<0,o=e[i+1],a=r?-e[i]:e[i],s=t[a];r?t[ce]>>14<t[eo]>>16&&(t[ce]&3)===n&&(t[ce]+=16384,xx(s,o)):xx(s,o)}var ma=-1,co=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,i,r){this.factory=n,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i}};function kk(t){return(t.flags&8)!==0}function Nk(t){return(t.flags&16)!==0}function Tk(t,n,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let o=e[i++],a=e[i++],s=e[i++];t.setAttribute(n,a,s,o)}else{let o=r,a=e[++i];Rk(o)?t.setProperty(n,o,a):t.setAttribute(n,o,a),i++}}return i}function mw(t){return t===3||t===4||t===6}function Rk(t){return t.charCodeAt(0)===64}function pa(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let i=0;i<n.length;i++){let r=n[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?wx(t,e,r,null,n[++i]):wx(t,e,r,null,null))}}return t}function wx(t,n,e,i,r){let o=0,a=t.length;if(n===-1)a=-1;else for(;o<t.length;){let s=t[o++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=o-1;break}}}for(;o<t.length;){let s=t[o];if(typeof s=="number")break;if(s===e){r!==null&&(t[o+1]=r);return}o++,r!==null&&o++}a!==-1&&(t.splice(a,0,n),o=a+1),t.splice(o++,0,e),r!==null&&t.splice(o++,0,r)}function fw(t){return t!==ma}function du(t){return t&32767}function Ak(t){return t>>16}function uu(t,n){let e=Ak(t),i=n;for(;e>0;)i=i[sr],e--;return i}var Kh=!0;function mu(t){let n=Kh;return Kh=t,n}var Ok=256,pw=Ok-1,hw=5,Fk=0,ni={};function Pk(t,n,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:Object.hasOwn(e,Xr)&&(i=e[Xr]),i==null&&(i=e[Xr]=Fk++);let r=i&pw,o=1<<r;n.data[t+(r>>hw)]|=o}function fu(t,n){let e=gw(t,n);if(e!==-1)return e;let i=n[J];i.firstCreatePass&&(t.injectorIndex=n.length,Vh(i.data,t),Vh(n,null),Vh(i.blueprint,null));let r=Tg(t,n),o=t.injectorIndex;if(fw(r)){let a=du(r),s=uu(r,n),l=s[J].data;for(let c=0;c<8;c++)n[o+c]=s[a+c]|l[a+c]}return n[o+8]=r,o}function Vh(t,n){t.push(0,0,0,0,0,0,0,0,n)}function gw(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function Tg(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,i=null,r=n;for(;r!==null;){if(i=xw(r),i===null)return ma;if(e++,r=r[sr],i.injectorIndex!==-1)return i.injectorIndex|e<<16}return ma}function Zh(t,n,e){Pk(t,n,e)}function Lk(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let i=e.length,r=0;for(;r<i;){let o=e[r];if(mw(o))break;if(o===0)r=r+2;else if(typeof o=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else{if(o===n)return e[r+1];r=r+2}}}return null}function bw(t,n,e){if(e&8||t!==void 0)return t;Fd(n,"NodeInjector")}function vw(t,n,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=t[_i],o=Wt(void 0);try{return r?r.get(n,i,e&8):eh(n,i,e&8)}finally{Wt(o)}}return bw(i,n,e)}function yw(t,n,e,i=0,r){if(t!==null){if(n[ce]&2048&&!(i&2)){let a=Hk(t,n,e,i,ni);if(a!==ni)return a}let o=_w(t,n,e,i,ni);if(o!==ni)return o}return vw(n,e,i,r)}function _w(t,n,e,i,r){let o=jk(e);if(typeof o=="function"){if(!Ih(n,t,i))return i&1?bw(r,e,i):vw(n,e,i,r);try{let a;if(a=o(i),a==null&&!(i&8))Fd(e);else return a}finally{kh()}}else if(typeof o=="number"){let a=null,s=gw(t,n),l=ma,c=i&1?n[jt][It]:null;for((s===-1||i&4)&&(l=s===-1?Tg(t,n):n[s+8],l===ma||!Sx(i,!1)?s=-1:(a=n[J],s=du(l),n=uu(l,n)));s!==-1;){let d=n[J];if(Cx(o,s,d.data)){let m=Vk(s,n,e,a,i,c);if(m!==ni)return m}l=n[s+8],l!==ma&&Sx(i,n[J].data[s+8]===c)&&Cx(o,s,n)?(a=d,s=du(l),n=uu(l,n)):s=-1}}return r}function Vk(t,n,e,i,r,o){let a=n[J],s=a.data[t+8],l=i==null?wi(s)&&Kh:i!=a&&(s.type&3)!==0,c=r&1&&o===s,d=su(s,a,e,l,c);return d!==null?nl(n,a,d,s,r):ni}function su(t,n,e,i,r){let o=t.providerIndexes,a=n.data,s=o&1048575,l=t.directiveStart,c=t.directiveEnd,d=o>>20,m=i?s:s+d,p=r?s+d:c;for(let f=m;f<p;f++){let b=a[f];if(f<l&&e===b||f>=l&&b.type===e)return f}if(r){let f=a[l];if(f&&ti(f)&&f.type===e)return l}return null}function nl(t,n,e,i,r){let o=t[e],a=n.data;if(o instanceof co){let s=o;if(s.resolving)throw Jp("");let l=mu(s.canSeeViewProviders);s.resolving=!0;let c=a[e].type||a[e],d,m=s.injectImpl?Wt(s.injectImpl):null,p=Ih(t,i,0);try{o=t[e]=s.factory(void 0,r,a,t,i),n.firstCreatePass&&e>=i.directiveStart&&Mk(e,a[e],n)}finally{m!==null&&Wt(m),mu(l),s.resolving=!1,kh()}}return o}function jk(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=Object.hasOwn(t,Xr)?t[Xr]:void 0;return typeof n=="number"?n>=0?n&pw:Bk:n}function Cx(t,n,e){let i=1<<t;return!!(e[n+(t>>hw)]&i)}function Sx(t,n){return!(t&2)&&!(t&1&&n)}var Di=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,i){return yw(this._tNode,this._lView,n,qr(i),e)}};function Bk(){return new Di(ht(),ee())}function we(t){return ll(()=>{let n=t.prototype.constructor,e=n[Os]||Xh(n),i=Object.prototype,r=Object.getPrototypeOf(t.prototype).constructor;for(;r&&r!==i;){let o=r[Os]||Xh(r);if(o&&o!==e)return o;r=Object.getPrototypeOf(r)}return o=>new o})}function Xh(t){return Yp(t)?()=>{let n=Xh(Mt(t));return n&&n()}:rr(t)}function Hk(t,n,e,i,r){let o=t,a=n;for(;o!==null&&a!==null&&a[ce]&2048&&!sa(a);){let s=_w(o,a,e,i|2,ni);if(s!==ni)return s;i&=-5;let l=o.parent;if(!l){let c=a[lh];if(c){let d=c.get(e,ni,i);if(d!==ni)return d}l=xw(a),a=a[sr]}o=l}return r}function xw(t){let n=t[J],e=n.type;return e===2?n.declTNode:e===1?t[It]:null}function cl(t){return Lk(ht(),t)}function O(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}function zk(){return _a(ht(),ee())}function _a(t,n){return new T(on(t,n))}var T=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=zk}return t})();function ww(t){return t instanceof T?t.nativeElement:t}function Uk(){return this._results[Symbol.iterator]()}var Vn=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new D}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let i=R_(n);(this._changesDetected=!T_(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Uk};function Cw(t){return(t.flags&128)===128}var Rg=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(Rg||{}),Sw=new Map,$k=0;function Wk(){return $k++}function Gk(t){Sw.set(t[$s],t)}function Qh(t){Sw.delete(t[$s])}var Dx="__ngContext__";function ha(t,n){xi(n)?(t[Dx]=n[$s],Gk(n)):t[Dx]=n}function Dw(t){return Mw(t[ra])}function Ew(t){return Mw(t[hn])}function Mw(t){for(;t!==null&&!gn(t);)t=t[hn];return t}var Jh;function Ag(t){Jh=t}function Iw(){if(Jh!==void 0)return Jh;if(typeof document<"u")return document;throw new M(210,!1)}var kw="r";var Nw="di";var Tw=!1,Rw=new y("",{factory:()=>Tw});var Ex=new WeakMap;function qk(t,n){if(t==null||typeof t!="object")return;let e=Ex.get(t);e||(e=new WeakSet,Ex.set(t,e)),e.add(n)}var Yk=(t,n,e,i)=>{};function Kk(t,n,e,i){Yk(t,n,e,i)}function Mu(t){return(t.flags&32)===32}var Zk=()=>null;function Aw(t,n,e=!1){return Zk(t,n,e)}function Ow(t,n){let e=t.contentQueries;if(e!==null){let i=Y(null);try{for(let r=0;r<e.length;r+=2){let o=e[r],a=e[r+1];if(a!==-1){let s=t.data[a];Ys(o),s.contentQueries(2,n[a],a)}}}finally{Y(i)}}}function eg(t,n,e){Ys(0);let i=Y(null);try{n(t,e)}finally{Y(i)}}function Og(t,n,e){if(dh(n)){let i=Y(null);try{let r=n.directiveStart,o=n.directiveEnd;for(let a=r;a<o;a++){let s=t.data[a];if(s.contentQueries){let l=e[a];s.contentQueries(1,l,a)}}}finally{Y(i)}}}var jn=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(jn||{}),Ei=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},tg=class extends Ei{getTypeName(){return"HTML"}},ng=class extends Ei{getTypeName(){return"Style"}},ig=class extends Ei{getTypeName(){return"Script"}},rg=class extends Ei{getTypeName(){return"URL"}},og=class extends Ei{getTypeName(){return"ResourceURL"}};function cn(t){return t instanceof Ei?t.changingThisBreaksApplicationSecurity:t}function Mi(t,n){let e=Fw(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${e} (see ${qp})`)}return e===n}function Fw(t){return t instanceof Ei&&t.getTypeName()||null}function Fg(t){return new tg(t)}function Pg(t){return new ng(t)}function Lg(t){return new ig(t)}function Vg(t){return new rg(t)}function jg(t){return new og(t)}var Xk={"http://www.w3.org/2000/svg":Zr,"http://www.w3.org/1998/Math/MathML":Bd},tu;function Qk(){if(tu===void 0&&(tu=null,pn.trustedTypes))try{tu=pn.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return tu}function Iu(t){return Qk()?.createHTML(t)||t}var nu;function Jk(){if(nu===void 0&&(nu=null,pn.trustedTypes))try{nu=pn.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return nu}function Mx(t){return Jk()?.createScriptURL(t)||t}function eN(t){let n=new sg(t);return tN()?new ag(n):n}var ag=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString(Iu(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch{return null}}},sg=class{defaultDoc;inertDocument;constructor(n){this.defaultDoc=n,this.inertDocument=this.defaultDoc.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=Iu(n),e}};function tN(){try{return!!new window.DOMParser().parseFromString(Iu(""),"text/html")}catch{return!1}}var nN=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function dl(t){return t=String(t),t.match(nN)?t:"unsafe:"+t}function Ii(t){let n=Object.create(null);for(let e of t.split(","))n[e]=!0;return n}function ul(...t){let n=Object.create(null);for(let e of t)for(let i in e)Object.hasOwn(e,i)&&(n[i]=!0);return n}var Pw=Ii("area,br,col,hr,img,wbr"),Lw=Ii("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),Vw=Ii("rp,rt"),iN=ul(Vw,Lw),rN=ul(Lw,Ii("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),oN=ul(Vw,Ii("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),Ix=ul(Pw,rN,oN,iN),jw=Ii("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),aN=Ii("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),sN=Ii("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),lN=ul(jw,aN,sN),cN=Ii("script,style,template"),lg=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let e=n.firstChild,i=!0,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,i&&e.firstChild){r.push(e),e=mN(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=uN(e);if(o){e=o;break}e=r.pop()}}return this.buf.join("")}startElement(n){let e=kx(n).toLowerCase();if(!Object.hasOwn(Ix,e))return this.sanitizedSomething=!0,!Object.hasOwn(cN,e);this.buf.push("<"),this.buf.push(e);let i=n.attributes;for(let r=0;r<i.length;r++){let o=i.item(r),a=o.name,s=a.toLowerCase();if(!Object.hasOwn(lN,s)){this.sanitizedSomething=!0;continue}let l=o.value;jw[s]&&(l=dl(l)),this.buf.push(" ",a,'="',Nx(l),'"')}return this.buf.push(">"),!0}endElement(n){let e=kx(n).toLowerCase();Object.hasOwn(Ix,e)&&!Object.hasOwn(Pw,e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(n){this.buf.push(Nx(n))}};function dN(t,n){return(t.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY)!==Node.DOCUMENT_POSITION_CONTAINED_BY}function uN(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Bw(n);return n}function mN(t){let n=t.firstChild;if(n&&dN(t,n))throw Bw(n);return n}function kx(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Bw(t){return new Error(`Failed to sanitize html because the element is clobbered: ${t.outerHTML}`)}var fN=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,pN=/([^\#-~ |!])/g;function Nx(t){return t.replace(/&/g,"&amp;").replace(fN,function(n){let e=n.charCodeAt(0),i=n.charCodeAt(1);return"&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(pN,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var iu;function Bg(t,n){let e=null;try{iu=iu||eN(t);let i=n?String(n):"";e=iu.getInertBodyElement(i);let r=5,o=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=o,o=e.innerHTML,e=iu.getInertBodyElement(i)}while(i!==o);let s=new lg().sanitizeChildren(Tx(e)||e);return Iu(s)}finally{if(e){let i=Tx(e)||e;for(;i.firstChild;)i.firstChild.remove()}}}function Tx(t){return"content"in t&&hN(t)?t.content:null}function hN(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}var gN=/^>|^->|<!--|-->|--!>|<!-$/g,bN=/(<|>)/g,vN="\u200B$1\u200B";function yN(t){return t.replace(gN,n=>n.replace(bN,vN))}function _N(t,n){return t.createText(n)}function xN(t,n,e){t.setValue(n,e)}function wN(t,n){return t.createComment(yN(n))}function Hw(t,n,e){return t.createElement(n,e)}function lo(t,n,e,i,r){t.insertBefore(n,e,i,r)}function zw(t,n,e){t.appendChild(n,e)}function Rx(t,n,e,i,r){i!==null?lo(t,n,e,i,r):zw(t,n,e)}function Uw(t,n,e,i){t.removeChild(null,n,e,i)}function CN(t,n,e){t.setAttribute(n,"style",e)}function SN(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function $w(t,n,e){let{mergedAttrs:i,classes:r,styles:o}=e;i!==null&&Tk(t,n,i),r!==null&&SN(t,n,r),o!==null&&CN(t,n,o)}function DN(t,n=!0){if(t[0]!=":")return[null,t];let e=t.indexOf(":",1);if(e===-1){if(n)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,e),t.slice(e+1)]}function Ww(t){let n=qw();return n?n.sanitize(Ie.URL,t)||"":Mi(t,"URL")?cn(t):dl(Jn(t))}function Gw(t){let n=qw();if(n)return Mx(n.sanitize(Ie.RESOURCE_URL,t)||"");if(Mi(t,"ResourceURL"))return Mx(cn(t));throw new M(-904,!1)}function EN(t,n){switch(MN(t,n)){case Ie.RESOURCE_URL:return Gw;case Ie.URL:return Ww;default:return null}}function Hg(t,n,e){return EN(n,e)?.(t)??t}function qw(){let t=ee();return t&&t[On].sanitizer}function MN(t,n){let[e,i]=IN(t);return U_(i,n,e)}function IN(t){t=t.toLowerCase();let n=DN(t,!1);if(n[0])return n;let i=vn()===-1?null:ao(),r=i?.namespace;if(t==="#host"&&i?.type===2){let o=on(i,ee());if(o.tagName&&(t=o.tagName.toLowerCase()),r==null){let a=o.namespaceURI;r=a&&Xk[a]}}return[r,t]}function kN(t){return t instanceof Function?t():t}function NN(t,n,e){let i=t.length;for(;;){let r=t.indexOf(n,e);if(r===-1)return r;if(r===0||t.charCodeAt(r-1)<=32){let o=n.length;if(r+o===i||t.charCodeAt(r+o)<=32)return r}e=r+1}}var Yw="ng-template";function TN(t,n,e,i){let r=0;if(i){for(;r<n.length&&typeof n[r]=="string";r+=2)if(n[r]==="class"&&NN(n[r+1].toLowerCase(),e,0)!==-1)return!0}else if(zg(t))return!1;if(r=n.indexOf(1,r),r>-1){let o;for(;++r<n.length&&typeof(o=n[r])=="string";)if(o.toLowerCase()===e)return!0}return!1}function zg(t){return t.type===4&&t.value!==Yw}function RN(t,n,e){let i=t.type===4&&!e?Yw:t.value;return n===i}function AN(t,n,e){let i=4,r=t.attrs,o=r!==null?PN(r):0,a=!1;for(let s=0;s<n.length;s++){let l=n[s];if(typeof l=="number"){if(!a&&!Pn(i)&&!Pn(l))return!1;if(a&&Pn(l))continue;a=!1,i=l|i&1;continue}if(!a)if(i&4){if(i=2|i&1,l!==""&&!RN(t,l,e)||l===""&&n.length===1){if(Pn(i))return!1;a=!0}}else if(i&8){if(r===null||!TN(t,r,l,e)){if(Pn(i))return!1;a=!0}}else{let c=n[++s],d=ON(l,r,zg(t),e);if(d===-1){if(Pn(i))return!1;a=!0;continue}if(c!==""){let m;if(d>o?m="":m=r[d+1].toLowerCase(),i&2&&c!==m){if(Pn(i))return!1;a=!0}}}}return Pn(i)||a}function Pn(t){return(t&1)===0}function ON(t,n,e,i){if(n===null)return-1;let r=0;if(i||!e){let o=!1;for(;r<n.length;){let a=n[r];if(a===t)return r;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=n[++r];for(;typeof s=="string";)s=n[++r];continue}else{if(a===4)break;if(a===0){r+=4;continue}}r+=o?1:2}return-1}else return LN(n,t)}function Kw(t,n,e=!1){for(let i=0;i<n.length;i++)if(AN(t,n[i],e))return!0;return!1}function FN(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function PN(t){for(let n=0;n<t.length;n++){let e=t[n];if(mw(e))return n}return t.length}function LN(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let i=t[e];if(typeof i=="number")return-1;if(i===n)return e;e++}return-1}function VN(t,n){e:for(let e=0;e<n.length;e++){let i=n[e];if(t.length===i.length){for(let r=0;r<t.length;r++)if(t[r]!==i[r])continue e;return!0}}return!1}function Ax(t,n){return t?":not("+n.trim()+")":n}function jN(t){let n=t[0],e=1,i=2,r="",o=!1;for(;e<t.length;){let a=t[e];if(typeof a=="string")if(i&2){let s=t[++e];r+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else i&8?r+="."+a:i&4&&(r+=" "+a);else r!==""&&!Pn(a)&&(n+=Ax(o,r),r=""),i=a,o=o||!Pn(i);e++}return r!==""&&(n+=Ax(o,r)),n}function BN(t){return t.map(jN).join(",")}function HN(t){let n=[],e=[],i=1,r=2;for(;i<t.length;){let o=t[i];if(typeof o=="string")r===2?o!==""&&n.push(o,t[++i]):r===8&&e.push(o);else{if(!Pn(r))break;r=o}i++}return e.length&&n.push(1,...e),n}var Nt={},ii=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(ii||{}),zN;function Ug(t,n){return zN(t,n)}var $g=new Set;var N4=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var cg=new WeakMap;function Zw(t){return t?t[sr]??t:null}var da=new WeakSet;function UN(t,n,e){let i=cg.get(t);if(!i||i.length===0)return;let r=n.parentNode,o=n.previousSibling,a=Zw(e);for(let s=i.length-1;s>=0;s--){let{el:l,declarationView:c}=i[s],d=l.parentNode;l===n?(i.splice(s,1),da.add(l),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):o&&l===o?(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l)):d&&r&&d!==r&&(a===null||c===null||a===c)&&(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l))}}function $N(t,n,e){let i=Zw(e),r=cg.get(t);r?r.some(o=>o.el===n)||r.push({el:n,declarationView:i}):cg.set(t,[{el:n,declarationView:i}])}var ku=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(ku||{}),Bn=new y(""),Ox=new Set;function ki(t){Ox.has(t)||(Ox.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var Nu=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),Wg=[0,1,2,3],Gg=(()=>{class t{ngZone=u(j);scheduler=u(Qn);errorHandler=u(Lt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){u(Bn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&Fe(Me.AfterRenderHooksStart),this.executing=!0;for(let i of Wg)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[i];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&Fe(Me.AfterRenderHooksEnd)}register(e){let{view:i}=e;i!==void 0?((i[to]??=[]).push(e),oo(i),i[ce]|=8192):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,i){return i?i.run(ku.AFTER_NEXT_RENDER,e):e()}static \u0275prov=de({token:t,providedIn:"root",factory:()=>new t})}return t})(),il=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,i,r,o,a=null){this.impl=n,this.hooks=e,this.view=i,this.once=r,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[to];n&&(this.view[to]=n.filter(e=>e!==this))}};function _t(t,n){let e=n?.injector??u(ae);return ki("NgAfterNextRender"),GN(t,e,n,!0)}function WN(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function GN(t,n,e,i){let r=n.get(Nu);r.impl??=n.get(Gg);let o=n.get(Bn,null,{optional:!0}),a=e?.manualCleanup!==!0?n.get(dt):null,s=n.get(ca,null,{optional:!0}),l=new il(r.impl,WN(t),s?.view,i,a,o?.snapshot(null));return r.impl.register(l),l}var dg=null,Xw=null;function Fx(t,n,e,i){dg?.maybeQueueEnterAnimation(t,n,e,i)}function Px(t,n,e,i){dg===null?i(!1):dg.runLeaveAnimationsWithCallback(t,n,e,i)}function qN(t){Xw?.initViewDetachAnimations(t)}function YN(t){Xw?.clearViewDetachAnimations(t)}function ua(t,n,e,i,r,o,a,s){if(r!=null){let l,c=!1;gn(r)?l=r:xi(r)&&(c=!0,r=r[An]);let d=kt(r);t===0&&i!==null?(Fx(s,i,o,e),a==null?zw(n,i,d):lo(n,i,d,a||null,!0)):t===1&&i!==null?(lo(n,i,d,a||null,!0),UN(o,d,s),da.has(d)||Fx(s,i,o,e)):t===2?(s?.[H_]?.leave?.has(o.index)&&$N(o,d,s),da.delete(d),Px(s,o,e,m=>{if(da.has(d)){da.delete(d);return}Uw(n,d,c,m)})):t===3&&(da.delete(d),Px(s,o,e,()=>{n.destroyNode(d)})),l!=null&&oT(n,t,e,l,o,i,a)}}function KN(t,n){Qw(t,n),n[An]=null,n[It]=null}function ZN(t,n,e,i,r,o){i[An]=r,i[It]=n,Ru(t,i,e,1,r,o)}function Qw(t,n){n[On].changeDetectionScheduler?.notify(9),Ru(t,n,n[Ve],2,null,null)}function XN(t){let n=t[ra];if(!n)return jh(t[J],t);for(;n;){let e=null;if(xi(n))e=n[ra];else{let i=n[ot];i&&(e=i)}if(!e){for(;n&&!n[hn]&&n!==t;)xi(n)&&jh(n[J],n),n=n[ct];n===null&&(n=t),xi(n)&&jh(n[J],n),e=n&&n[hn]}n=e}}function qg(t,n){let e=t[io],i=e.indexOf(n);e.splice(i,1)}function Tu(t,n){if(ro(n))return;let e=n[Ve];e.destroyNode&&Ru(t,n,e,3,null,null),XN(n)}function jh(t,n){if(ro(n))return;let e=Y(null);try{n[ce]&=-129,n[ce]|=256,n[rn]&&Qi(n[rn]),JN(t,n),QN(t,n),n[J].type===1&&n[Ve].destroy();let i=n[lr];if(i!==null&&gn(n[ct])){i!==n[ct]&&qg(i,n);let r=n[ei];r!==null&&r.detachView(t)}Qh(n)}finally{Y(e)}}function QN(t,n){let e=t.cleanup,i=n[ia];if(e!==null)for(let a=0;a<e.length-1;a+=2)if(typeof e[a]=="string"){let s=e[a+3];s>=0?i[s]():i[-s].unsubscribe(),a+=2}else{let s=i[e[a+1]];e[a].call(s)}i!==null&&(n[ia]=null);let r=n[bi];if(r!==null){n[bi]=null;for(let a=0;a<r.length;a++){let s=r[a];s()}}let o=n[vi];if(o!==null){n[vi]=null;for(let a of o)a.destroy()}}function JN(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=n[e[i]];if(!(r instanceof co)){let o=e[i+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=r[o[a]],l=o[a+1];Fe(Me.LifecycleHookStart,s,l);try{l.call(s)}finally{Fe(Me.LifecycleHookEnd,s,l)}}else{Fe(Me.LifecycleHookStart,r,o);try{o.call(r)}finally{Fe(Me.LifecycleHookEnd,r,o)}}}}}function Jw(t,n,e){if(n===null)throw new M(510,!1);return eT(t,n.parent,e)}function eT(t,n,e){let i=n;for(;i!==null&&i.type&168;)n=i,i=n.parent;if(i===null)return e[An];if(wi(i)){let{encapsulation:r}=t.data[i.directiveStart+i.componentOffset];if(r===jn.None||r===jn.Emulated)return null}return on(i,e)}function e0(t,n,e){return nT(t,n,e)}function tT(t,n,e){return t.type&40?on(t,e):null}var nT=tT,Lx;function Yg(t,n,e,i){let r=Jw(t,i,n),o=n[Ve],a=i.parent||n[It],s=e0(a,i,n);if(r!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)Rx(o,r,e[l],s,!1);else Rx(o,r,e,s,!1);Lx!==void 0&&Lx(o,i,n,e,r)}function el(t,n){if(n!==null){let e=n.type;if(e&3)return on(n,t);if(e&4)return ug(-1,t[n.index]);if(e&8){let i=n.child;if(i!==null)return el(t,i);{let r=t[n.index];return gn(r)?ug(-1,r):kt(r)}}else{if(e&128)return el(t,n.next);if(e&32)return Ug(n,t)()||kt(t[n.index]);{let i=t0(t,n);if(i!==null){if(Array.isArray(i))return i[0];let r=yi(t[jt]);return el(r,i)}else return el(t,n.next)}}}return null}function t0(t,n){if(n!==null){let i=t[jt][It],r=n.projection;return i.projection[r]}return null}function ug(t,n){let e=ot+t+1;if(e<n.length){let i=n[e],r=i[J].firstChild;if(r!==null)return el(i,r)}return n[no]}function Kg(t,n,e,i,r,o,a){for(;e!=null;){let s=i[_i];if(e.type===128){e=e.next;continue}let l=i[e.index],c=e.type;if(a&&n===0&&(l&&ha(kt(l),i),e.flags|=2),!Mu(e))if(c&8)Kg(t,n,e.child,i,r,o,!1),ua(n,t,s,r,l,e,o,i);else if(c&32){let d=Ug(e,i),m;for(;m=d();)ua(n,t,s,r,m,e,o,i);ua(n,t,s,r,l,e,o,i)}else c&16?n0(t,n,i,e,r,o):ua(n,t,s,r,l,e,o,i);e=a?e.projectionNext:e.next}}function Ru(t,n,e,i,r,o){t.type===3?iT(e,i,n,r,o):Kg(e,i,t.firstChild,n,r,o,!1)}function iT(t,n,e,i,r){let a=e[J].firstChild,s=a.next,l=kt(e[a.index]),c=kt(e[s.index]),d=s.index+1,m=e[d];if(n===1||n===0)i!==null&&(m&&m.hasChildNodes()?lo(t,i,m,r,!0):(lo(t,i,l,r,!0),lo(t,i,c,r,!0)));else if(n===2){if(m||(m=document.createDocumentFragment(),e[d]=m),l&&l.parentNode===m)return;let p=l;for(;p!==null;){let f=p.nextSibling;if(m.appendChild(p),p===c)break;p=f}}}function rT(t,n,e){let i=n[Ve],r=Jw(t,e,n),o=e.parent||n[It],a=e0(o,e,n);n0(i,0,n,e,r,a)}function n0(t,n,e,i,r,o){let a=e[jt],l=a[It].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];ua(n,t,e[_i],r,d,i,o,e)}else{let c=l,d=a[ct];Cw(i)&&(c.flags|=128),Kg(t,n,c,d,r,o,!0)}}function oT(t,n,e,i,r,o,a){let s=i[no],l=kt(i);if(s!==l&&ua(n,t,e,o,s,r,a),(i[ce]&4)===0)for(let c=ot;c<i.length;c++){let d=i[c];Ru(d[J],d,t,n,o,s)}}function aT(t,n,e,i,r){if(n)r?t.addClass(e,i):t.removeClass(e,i);else{let o=i.indexOf("-")===-1?void 0:ii.DashCase;r==null?t.removeStyle(e,i,o):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),o|=ii.Important),t.setStyle(e,i,r,o))}}function Zg(t,n,e,i,r,o,a,s,l,c,d){let m=et+i,p=m+r,f=sT(m,p),b=typeof c=="function"?c():c;return f[J]={type:t,blueprint:f,template:e,queries:null,viewQuery:s,declTNode:n,data:f.slice().fill(null,m),bindingStartIndex:m,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:b,incompleteFirstPass:!1,ssrId:d}}function sT(t,n){let e=[];for(let i=0;i<n;i++)e.push(i<t?null:Nt);return e}function lT(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=Zg(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function Xg(t,n,e,i,r,o,a,s,l,c,d){let m=n.blueprint.slice();return m[An]=r,m[ce]=i|4|128|8|64|1024,(c!==null||t&&t[ce]&2048)&&(m[ce]|=2048),ph(m),m[ct]=m[sr]=t,m[rt]=e,m[On]=a||t&&t[On],m[Ve]=s||t&&t[Ve],m[_i]=l||t&&t[_i]||null,m[It]=o,m[$s]=Wk(),m[Jr]=d,m[lh]=c,m[jt]=n.type==2?t[jt]:m,m}function cT(t,n,e){let i=on(n,t),r=lT(e),o=t[On].rendererFactory,a=Qg(t,Xg(t,r,null,i0(e),i,n,null,o.createRenderer(i,e),null,null,null));return t[n.index]=a}function i0(t){let n=16;return t.signals?n=4096:t.onPush&&(n=64),n}function r0(t,n,e,i){if(e===0)return-1;let r=n.length;for(let o=0;o<e;o++)n.push(i),t.blueprint.push(i),t.data.push(null);return r}function Qg(t,n){return t[ra]?t[sh][hn]=n:t[ra]=n,t[sh]=n,n}function v(t=1){o0(je(),ee(),vn()+t,!1)}function o0(t,n,e,i){if(!i)if((n[ce]&3)===3){let o=t.preOrderCheckHooks;o!==null&&ou(n,o,e)}else{let o=t.preOrderHooks;o!==null&&au(n,o,0,e)}dr(e)}var ml=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(ml||{});function uo(t,n,e,i){let r=Y(null);try{let[o,a,s]=t.inputs[e],l=null;(a&ml.SignalBased)!==0&&(l=n[o][it]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):s!==null&&(i=s.call(n,i)),t.setInput!==null?t.setInput(n,l,i,e,o):sw(n,l,o,i)}finally{Y(r)}}function a0(t,n,e,i,r){let o=vn(),a=i&2;try{dr(-1),a&&n.length>et&&o0(t,n,et,!1);let s=a?Me.TemplateUpdateStart:Me.TemplateCreateStart;Fe(s,r,e),e(i,r)}finally{dr(o);let s=a?Me.TemplateUpdateEnd:Me.TemplateCreateEnd;Fe(s,r,e)}}function Au(t,n,e){hT(t,n,e),(e.flags&64)===64&&gT(t,n,e)}function fl(t,n,e=on){let i=n.localNames;if(i!==null){let r=n.index+1;for(let o=0;o<i.length;o+=2){let a=i[o+1],s=a===-1?e(n,t):t[a];t[r++]=s}}}function dT(t,n,e,i){let o=i.get(Rw,Tw)||e===jn.ShadowDom||e===jn.ExperimentalIsolatedShadowDom,a=t.selectRootElement(n,o);return uT(a),a}function uT(t){mT(t)}var mT=()=>null;function fT(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function s0(t,n,e,i,r,o){let a=n[J];if(nb(t,a,n,e,i)){wi(t)&&pT(n,t.index);return}t.type&3&&(e=fT(e)),l0(t,n,e,i,r,o)}function l0(t,n,e,i,r,o){if(t.type&3){let a=on(t,n);i=o!=null?o(i,t.value||"",e):i,i=c0(e,a,i),r.setProperty(a,e,i)}else t.type&12}function c0(t,n,e){return t==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?e==null?"":cn(e):e}function pT(t,n){let e=bn(n,t);e[ce]&16||(e[ce]|=64)}function hT(t,n,e){let i=e.directiveStart,r=e.directiveEnd;wi(e)&&cT(n,e,t.data[i+e.componentOffset]),t.firstCreatePass||fu(e,n);let o=e.initialInputs;for(let a=i;a<r;a++){let s=t.data[a],l=nl(n,t,a,e);if(ha(l,n),o!==null&&_T(n,a-i,l,s,e,o),ti(s)){let c=bn(e.index,n);c[rt]=nl(n,t,a,e)}}}function gT(t,n,e){let i=e.directiveStart,r=e.directiveEnd,o=e.index,a=nx();try{dr(o);for(let s=i;s<r;s++){let l=t.data[s],c=n[s];Gd(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&bT(l,c)}}finally{dr(-1),Gd(a)}}function bT(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function Jg(t,n){let e=t.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let o=e[r];Kw(n,o.selectors,!1)&&(i??=[],ti(o)?i.unshift(o):i.push(o))}return i}function vT(t,n,e,i,r,o){let a=on(t,n);i=c0(e,a,i),yT(n[Ve],a,o,t.value,e,i,r)}function yT(t,n,e,i,r,o,a){if(o==null)a?.(o,i||"",r),t.removeAttribute(n,r,e);else{let s=a==null?Jn(o):a(o,i||"",r);t.setAttribute(n,r,s,e)}}function _T(t,n,e,i,r,o){let a=o[n];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];uo(i,e,l,c)}}function eb(t,n,e,i,r){let o=et+e,a=n[J],s=r(a,n,t,i,e);n[o]=s,la(t,!0);let l=t.type===2;return l?($w(n[Ve],s,t),(K_()===0||aa(t))&&ha(s,n),Z_()):ha(s,n),Zd()&&(!l||!Mu(t))&&Yg(a,n,s,t),t}function tb(t){let n=t;return Ch()?Sh():(n=n.parent,la(n,!1)),n}function xT(t,n){let e=t[_i];if(!e)return;let i;try{i=e.get(sn,null)}catch{i=null}i?.(n)}function nb(t,n,e,i,r){let o=t.inputs?.[i],a=t.hostDirectiveInputs?.[i],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],m=n.data[c];uo(m,e[c],d,r),s=!0}if(o)for(let l of o){let c=e[l],d=n.data[l];uo(d,c,i,r),s=!0}return s}function wT(t,n,e,i,r,o){let a=null,s=null,l=null,c=!1,d=t.directiveToIndex.get(i.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,r)){let m=t.hostDirectiveInputs[r];for(let p=0;p<m.length;p+=2){let f=m[p];if(f>=s&&f<=l){let b=n.data[f],C=m[p+1];uo(b,e[f],C,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(i.inputs,r)&&(uo(i,e[a],r,o),c=!0),c}function CT(t,n){let e=bn(n,t),i=e[J];ST(i,e);let r=e[An];r!==null&&e[Jr]===null&&(e[Jr]=Aw(r,e[_i])),Fe(Me.ComponentStart);try{ib(i,e,e[rt])}finally{Fe(Me.ComponentEnd,e[rt])}}function ST(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function ib(t,n,e){Yd(n);try{let i=t.viewQuery;i!==null&&eg(1,i,e);let r=t.template;r!==null&&a0(t,n,r,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[ei]?.finishViewCreation(t),t.staticContentQueries&&Ow(t,n),t.staticViewQueries&&eg(2,t.viewQuery,e);let o=t.components;o!==null&&DT(n,o)}catch(i){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),i}finally{n[ce]&=-5,Kd()}}function DT(t,n){for(let e=0;e<n.length;e++)CT(t,n[e])}function pl(t,n,e,i){let r=Y(null);try{let o=n.tView,s=t[ce]&4096?4096:16,l=Xg(t,o,e,s,null,n,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=t[n.index];l[lr]=c;let d=t[ei];return d!==null&&(l[ei]=d.createEmbeddedView(o)),ib(o,l,e),l}finally{Y(r)}}function ga(t,n){return!n||n.firstChild===null||Cw(t)}function rl(t,n,e,i,r=!1){if(t.type===3){let o=t.firstChild,a=o.next,s=kt(n[o.index]),l=kt(n[a.index]),c=s;for(;c!==null&&(i.push(c),c!==l);)c=c.nextSibling;return i}for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let o=n[e.index];if(o!==null)if(gn(o)){let s=o[no];s!==o[An]&&i.push(kt(o)),o[ce]&4||d0(o,i),i.push(s)}else i.push(kt(o));let a=e.type;if(a&8)rl(t,n,e.child,i);else if(a&32){let s=Ug(e,n),l;for(;l=s();)i.push(l)}else if(a&16){let s=t0(n,e);if(Array.isArray(s))i.push(...s);else{let l=yi(n[jt]);rl(l[J],l,s,i,!0)}}e=r?e.projectionNext:e.next}return i}function d0(t,n){for(let e=ot;e<t.length;e++){let i=t[e],r=i[J].firstChild;r!==null&&rl(i[J],i,r,n)}}function u0(t){if(t[to]!==null){for(let n of t[to])n.impl.addSequence(n);t[to].length=0}}var m0=[];function ET(t){return t[rn]??MT(t)}function MT(t){let n=m0.pop()??Object.create(kT);return n.lView=t,n}function IT(t){t.lView[rn]!==t&&(t.lView=null,m0.push(t))}var kT=ne(_({},Ki),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{oo(t.lView)},consumerOnSignalRead(){this.lView[rn]=this}});function NT(t){let n=t[rn]??Object.create(TT);return n.lView=t,n}var TT=ne(_({},Ki),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=yi(t.lView);for(;n&&!f0(n[J]);)n=yi(n);n&&hh(n)},consumerOnSignalRead(){this.lView[rn]=this}});function f0(t){return t.type!==2}function p0(t){if(t[vi]===null)return;let n=!0;for(;n;){let e=!1;for(let i of t[vi])if(i.dirty&&(e=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()),t[vi]===null))return;n=e&&!!(t[ce]&8192)}}var RT=100;function h0(t,n=0){let i=t[On].rendererFactory,r=!1;r||i.begin?.();try{AT(t,n)}finally{r||i.end?.()}}function AT(t,n){let e=Dh();try{Fs(!0),mg(t,n);let i=0;for(;Gs(t);){if(i===RT)throw new M(103,!1);i++,mg(t,1)}}finally{Fs(e)}}function OT(t,n,e,i){if(ro(n))return;let r=n[ce],o=!1,a=!1;Yd(n);let s=!0,l=null,c=null;o||(f0(t)?(c=ET(n),l=pi(c)):Hc()===null?(s=!1,c=NT(n),l=pi(c)):n[rn]&&(Qi(n[rn]),n[rn]=null));try{ph(n),J_(t.bindingStartIndex),e!==null&&a0(t,n,e,2,i);let d=(r&3)===3;if(!o)if(d){let f=t.preOrderCheckHooks;f!==null&&ou(n,f,null)}else{let f=t.preOrderHooks;f!==null&&au(n,f,0,null),Lh(n,0)}if(a||FT(n),p0(n),g0(n,0),t.contentQueries!==null&&Ow(t,n),!o)if(d){let f=t.contentCheckHooks;f!==null&&ou(n,f)}else{let f=t.contentHooks;f!==null&&au(n,f,1),Lh(n,1)}LT(t,n);let m=t.components;m!==null&&v0(n,m,0);let p=t.viewQuery;if(p!==null&&eg(2,p,i),!o)if(d){let f=t.viewCheckHooks;f!==null&&ou(n,f)}else{let f=t.viewHooks;f!==null&&au(n,f,2),Lh(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[jd]){for(let f of n[jd])f();n[jd]=null}o||(u0(n),n[ce]&=-73)}catch(d){let m=!1,p=d,f=n;for(;f!==null;){if(gn(f)){f=f[ct];continue}let b=f[oa];if(b)try{let C=n[jt][rt],E=C?.constructor,N={declarationInstance:C,declarationType:E,caughtBy:b},q=Y(null);try{b(fx(p),N)}finally{Y(q)}m=!0;break}catch(C){p=C}f=f[ct]}if(!m)throw o||oo(n),p}finally{c!==null&&(Xi(c,l),s&&IT(c)),Kd()}}function g0(t,n){for(let e=Dw(t);e!==null;e=Ew(e))for(let i=ot;i<e.length;i++){let r=e[i];b0(r,n)}}function FT(t){for(let n=Dw(t);n!==null;n=Ew(n)){if(!(n[ce]&2))continue;let e=n[io];for(let i=0;i<e.length;i++){let r=e[i];hh(r)}}}function PT(t,n,e){Fe(Me.ComponentStart);let i=bn(n,t);try{b0(i,e)}finally{Fe(Me.ComponentEnd,i[rt])}}function b0(t,n){zd(t)&&mg(t,n)}function mg(t,n){let i=t[J],r=t[ce],o=t[rn],a=!!(n===0&&r&16);if(a||=!!(r&64&&n===0),a||=!!(r&1024),a||=!!(o?.dirty&&Ho(o)),a||=!1,o&&(o.dirty=!1),t[ce]&=-9217,a)OT(i,t,i.template,t[rt]);else if(r&8192){let s=Y(null);try{p0(t),g0(t,1);let l=i.components;l!==null&&v0(t,l,1),u0(t)}finally{Y(s)}}}function v0(t,n,e){for(let i=0;i<n.length;i++)PT(t,n[i],e)}function LT(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)dr(~r);else{let o=r,a=e[++i],s=e[++i];tx(a,o);let l=n[o];Fe(Me.HostBindingsUpdateStart,l);try{s(2,l)}finally{Fe(Me.HostBindingsUpdateEnd,l)}}}}finally{dr(-1)}}function rb(t,n){let e=Dh()?64:1088;for(t[On].changeDetectionScheduler?.notify(n);t;){t[ce]|=e;let i=yi(t);if(sa(t)&&!i)return t;t=i}return null}function y0(t,n,e,i){return[t,!0,0,n,null,i,null,e,null,null]}function _0(t,n){let e=ot+n;if(e<t.length)return t[e]}function hl(t,n,e,i=!0){let r=n[J];if(VT(r,n,t,e),i){let a=ug(e,t),s=n[Ve],l=s.parentNode(t[no]);l!==null&&ZN(r,t[It],s,n,l,a)}let o=n[Jr];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function x0(t,n){let e=ol(t,n);return e!==void 0&&Tu(e[J],e),e}function ol(t,n){if(t.length<=ot)return;let e=ot+n,i=t[e];if(i){let r=i[lr];r!==null&&r!==t&&qg(r,i),n>0&&(t[e-1][hn]=i[hn]);let o=zs(t,ot+n);KN(i[J],i);let a=o[ei];a!==null&&a.detachView(o[J]),i[ct]=null,i[hn]=null,i[ce]&=-129}return i}function VT(t,n,e,i){let r=ot+i,o=e.length;i>0&&(e[r-1][hn]=n),i<o-ot?(n[hn]=e[r],th(e,ot+i,n)):(e.push(n),n[hn]=null),n[ct]=e;let a=n[lr];a!==null&&e!==a&&w0(a,n);let s=n[ei];s!==null&&s.insertView(t),Ud(n),n[ce]|=128}function w0(t,n){let e=t[io],i=n[ct];if(xi(i))t[ce]|=2;else{let r=i[ct][jt];n[jt]!==r&&(t[ce]|=2)}e===null?t[io]=[n]:e.push(n)}var mr=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[J];return rl(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[rt]}set context(n){this._lView[rt]=n}get destroyed(){return ro(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[ct];if(gn(n)){let e=n[Ws],i=e?e.indexOf(this):-1;i>-1&&(ol(n,i),zs(e,i))}this._attachedToViewContainer=!1}Tu(this._lView[J],this._lView)}onDestroy(n){$d(this._lView,n)}markForCheck(){rb(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[ce]&=-129}reattach(){Ud(this._lView),this._lView[ce]|=128}detectChanges(){this._lView[ce]|=1024,h0(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new M(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=sa(this._lView),e=this._lView[lr];e!==null&&!n&&qg(e,this._lView),Qw(this._lView[J],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new M(902,!1);this._appRef=n;let e=sa(this._lView),i=this._lView[lr];i!==null&&!e&&w0(i,this._lView),Ud(this._lView)}};var gt=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=jT;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let o=pl(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new mr(o)}}return t})();function jT(){return Ou(ht(),ee())}function Ou(t,n){return t.type&4?new gt(n,t,_a(t,n)):null}function xa(t,n,e,i,r){let o=t.data[n];if(o===null)o=BT(t,n,e,i,r),ex()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=i,o.attrs=r;let a=X_();o.injectorIndex=a===null?-1:a.injectorIndex}return la(o,!0),o}function BT(t,n,e,i,r){let o=wh(),a=Ch(),s=a?o:o&&o.parent,l=t.data[n]=zT(t,s,e,n,i,r);return HT(t,l,o,a),l}function HT(t,n,e,i){t.firstChild===null&&(t.firstChild=n),e!==null&&(i?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function zT(t,n,e,i,r,o){let a=n?n.injectorIndex:-1,s=0;return yh()&&(s|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:r,namespace:Nh(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function UT(t){let n=t[ch]??[],i=t[ct][Ve],r=[];for(let o of n)o.data[Nw]!==void 0?r.push(o):$T(o,i);t[ch]=r}function $T(t,n){let e=0,i=t.firstChild;if(i){let r=t.data[kw];for(;e<r;){let o=i.nextSibling;Uw(n,i,!1),i=o,e++}}}var WT=()=>null,GT=()=>null;function pu(t,n){return WT(t,n)}function C0(t,n,e){return GT(t,n,e)}var S0=class{},bt=class{},Ne=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>qT()};function qT(){let t=ee(),n=ht(),e=bn(n.index,t);return(xi(e)?e:t)[Ve]}var D0=(()=>{class t{static \u0275prov=de({token:t,providedIn:"root",factory:()=>null})}return t})();function E0(t){return t.debugInfo?.className||t.type.name||null}var lu={},hu=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,i){let r=this.injector.get(n,lu,i);return r!==lu||e===lu?r:this.parentInjector.get(n,e,i)}};function ob(t){return I0(t)?Array.isArray(t)||!(t instanceof Map)&&Symbol.iterator in t:!1}function M0(t,n){if(Array.isArray(t))for(let e=0;e<t.length;e++)n(t[e]);else{let e=t[Symbol.iterator](),i;for(;!(i=e.next()).done;)n(i.value)}}function I0(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function k0(t,n,e){return t[n]=e}function YT(t,n){return t[n]}function yn(t,n,e){if(e===Nt)return!1;let i=t[n];return Object.is(i,e)?!1:(t[n]=e,!0)}function fg(t,n,e,i){let r=yn(t,n,e);return yn(t,n+1,i)||r}function KT(t,n,e,i,r,o){let a=fg(t,n,e,i);return fg(t,n+2,r,o)||a}function fa(t,n,e){return function i(r){let o=i.__ngNativeEl__;o!==void 0&&qk(r,o);let a=wi(t)?bn(t.index,n):n;rb(a,5);let s=n[rt],l=Vx(n,s,e,r),c=i.__ngNextListenerFn__;for(;c;)l=Vx(n,s,c,r)&&l,c=c.__ngNextListenerFn__;return l}}function Vx(t,n,e,i){let r=Y(null);try{return Fe(Me.OutputStart,n,e),e(i)!==!1}catch(o){return xT(t,o),!1}finally{Fe(Me.OutputEnd,n,e),Y(r)}}function N0(t,n,e,i,r,o,a,s){let l=aa(t),c=!1,d=null;if(!i&&l&&(d=XT(n,e,o,t.index)),d!==null){let m=d.__ngLastListenerFn__||d;m.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let m=on(t,e),p=i?i(m):m;Kk(e,p,o,s),i||(s.__ngNativeEl__=m);let f=r.listen(p,o,s);if(!ZT(o)){let b=i?C=>i(kt(C[t.index])):t.index;T0(b,n,e,o,s,f,!1)}}return c}function ZT(t){return t.startsWith("animation")||t.startsWith("transition")}function XT(t,n,e,i){let r=t.cleanup;if(r!=null)for(let o=0;o<r.length-1;o+=2){let a=r[o];if(a===e&&r[o+1]===i){let s=n[ia],l=r[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function T0(t,n,e,i,r,o,a){let s=n.firstCreatePass?bh(n):null,l=gh(e),c=l.length;l.push(r,o),s&&s.push(i,t,c,(c+1)*(a?-1:1))}function jx(t,n,e,i,r){let o=null,a=null,s=null,l=!1,c=t.directiveToIndex.get(e.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,i)){let d=t.hostDirectiveOutputs[i];for(let m=0;m<d.length;m+=2){let p=d[m];if(p>=a&&p<=s)l=!0,gu(t,n,p,d[m+1],i,r);else if(p>s)break}}return Object.hasOwn(e.outputs,i)&&(l=!0,gu(t,n,o,i,i,r)),l}function gu(t,n,e,i,r,o){let a=n[e],s=n[J],c=s.data[e].outputs[i],m=a[c].subscribe(o);T0(t.index,s,n,r,o,m,!0)}function Ye(){QT()}function QT(){let t=ee(),n=je(),e=ht();if(n.firstCreatePass&&eR(n,e),e.controlDirectiveIndex===-1)return;ki("NgSignalForms");let i=t[e.controlDirectiveIndex];n.data[e.controlDirectiveIndex].controlDef.create(i,new bu(t,n,e))}function Ke(){JT()}function JT(){let t=ee(),n=je(),e=ao();if(e.controlDirectiveIndex===-1)return;let i=n.data[e.controlDirectiveIndex].controlDef,r=t[e.controlDirectiveIndex];i.update(r,new bu(t,n,e))}var bu=class{lView;tView;tNode;hasPassThrough;constructor(n,e,i){this.lView=n,this.tView=e,this.tNode=i,this.hasPassThrough=!!(i.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return on(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,e){let i=this.tView.data[this.tNode.customControlIndex];jx(this.tNode,this.lView,i,n,fa(this.tNode,this.lView,e))}listenToCustomControlModel(n){let e=this.tNode.flags&1024?"valueChange":"checkedChange",i=this.tView.data[this.tNode.customControlIndex];jx(this.tNode,this.lView,i,e,fa(this.tNode,this.lView,n))}setInputOnDirectives(n,e,i){let r=this.tNode.inputs?.[n],o=this.tNode.hostDirectiveInputs?.[n];if(!r&&!o)return!1;let a=!1;if(r)for(let s of r){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!i||i(Hx(l,c,n)))&&(uo(c,l,n,e),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],m=this.tView.data[l];(!i||i(Hx(c,m,n)))&&(uo(m,c,d,e),a=!0)}return a}setCustomControlModelInput(n){let e=this.tView.data[this.tNode.customControlIndex],i=this.tNode.flags&1024?"value":"checked";wT(this.tNode,this.tView,this.lView,e,i,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let e=this.tView.data[this.tNode.customControlIndex];return(e.signalFormsInputPresence??=this._buildCustomControlInputCache(e))[n]===!0}_buildCustomControlInputCache(n){let e={};for(let i in n.inputs)e[i]=!0;if(n.hostDirectives!==null){let i=[...n.hostDirectives];for(;i.length>0;){let r=i.shift();if(typeof r!="function"){for(let a in r.inputs)e[r.inputs[a]]=!0;let o=Bx(r.directive);o!==null&&i.push(...o);continue}for(let o of r()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];e[l]=!0}let a=Bx(o.directive);a!==null&&i.push(...a)}}}return e}};function Bx(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function Hx(t,n,e){if(!n.inputs||!Object.hasOwn(n.inputs,e))return;let[i,r]=n.inputs[e];if((r&ml.SignalBased)!==0){let a=t[i][it];return a.value===Eu?void 0:a.value}return t[i]}function eR(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++)if(t.data[r].controlDef){n.controlDirectiveIndex=r;break}if(n.controlDirectiveIndex===-1)return;let i=t.data[n.controlDirectiveIndex].controlDef;if(i.passThroughInput&&(n.inputs?.[i.passThroughInput]?.length??0)>1){n.flags|=4096;return}tR(t,n)}function tR(t,n){for(let e=n.directiveStart;e<n.directiveEnd;e++){let i=t.data[e];if(!(n.directiveToIndex&&!n.directiveToIndex.has(i.type))){if(zx(i,"value")){n.flags|=1024,n.customControlIndex=e;return}if(zx(i,"checked")){n.flags|=2048,n.customControlIndex=e;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let e=(i,r)=>{let o=n.hostDirectiveInputs[i],a=n.hostDirectiveOutputs[i+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let m of n.directiveToIndex.values()){if(!Array.isArray(m))continue;let[p,f,b]=m;if(l>=f&&l<=b)return n.flags|=r,n.customControlIndex=p,!0}}}return!1};if(e("value",1024)||e("checked",2048))return}}function zx(t,n){return nR(t,n)&&iR(t,n+"Change")}function nR(t,n){return n in t.inputs}function iR(t,n){return n in t.outputs}var pg=Symbol("BINDING");var fo=new y("");function vu(t,n,e){let i=e?t.styles:null,r=e?t.classes:null,o=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")o=s;else if(o==1)r=Td(r,s);else if(o==2){let l=s,c=n[++a];i=Td(i,l+": "+c+";")}}e?t.styles=i:t.stylesWithoutHost=i,e?t.classes=r:t.classesWithoutHost=r}function Q(t,n=0){let e=ee();if(e===null)return H(t,n);let i=ht();return yw(i,e,Mt(t),n)}function gl(){let t="invalid";throw new Error(t)}function R0(t,n,e,i,r){let o=i===null?null:{"":-1},a=r(t,e);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}aR(t,n,e,s,o,l,c)}o!==null&&i!==null&&rR(e,i,o)}function rR(t,n,e){let i=t.localNames=[];for(let r=0;r<n.length;r+=2){let o=e[n[r+1]];if(o==null)throw new M(-301,!1);i.push(n[r],o)}}function oR(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function aR(t,n,e,i,r,o,a){let s=i.length,l=null;for(let p=0;p<s;p++){let f=i[p];l===null&&ti(f)&&(l=f,oR(t,e,p)),Zh(fu(e,n),t,f.type)}mR(e,t.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let f=i[p];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,m=r0(t,n,s,null);s>0&&(e.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=i[p];if(e.mergedAttrs=pa(e.mergedAttrs,f.hostAttrs),lR(t,e,n,m,f),uR(m,f,r),a!==null&&a.has(f)){let[C,E]=a.get(f);e.directiveToIndex.set(f.type,[m,C+e.directiveStart,E+e.directiveStart])}else(o===null||!o.has(f))&&e.directiveToIndex.set(f.type,m);f.contentQueries!==null&&(e.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(e.flags|=64);let b=f.type.prototype;!c&&(b.ngOnChanges||b.ngOnInit||b.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),c=!0),!d&&(b.ngOnChanges||b.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),d=!0),m++}sR(t,e,o)}function sR(t,n,e){for(let i=n.directiveStart;i<n.directiveEnd;i++){let r=t.data[i];if(e===null||!e.has(r))Ux(0,n,r,i),Ux(1,n,r,i),Wx(n,i,!1);else{let o=e.get(r);$x(0,n,o,i),$x(1,n,o,i),Wx(n,i,!0)}}}function Ux(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a;t===0?a=n.inputs??={}:a=n.outputs??={},a[o]??=[],a[o].push(i),A0(n,o)}}function $x(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a=r[o],s;t===0?s=n.hostDirectiveInputs??={}:s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(i,o),A0(n,a)}}function A0(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function Wx(t,n,e){let{attrs:i,inputs:r,hostDirectiveInputs:o}=t;if(i===null||!e&&r===null||e&&o===null||zg(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let a=null,s=0;for(;s<i.length;){let l=i[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(r,l)){let c=r[l];for(let d of c)if(d===n){a??=[],a.push(l,i[s+1]);break}}else if(e&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===n){a??=[],a.push(c[d+1],i[s+1]);break}}s+=2}t.initialInputs??=[],t.initialInputs.push(a)}function lR(t,n,e,i,r){t.data[i]=r;let o=r.factory||(r.factory=rr(r.type,!0)),a=new co(o,ti(r),Q,null);t.blueprint[i]=a,e[i]=a,cR(t,n,i,r0(t,e,r.hostVars,Nt),r)}function cR(t,n,e,i,r){let o=r.hostBindings;if(o){let a=t.hostBindingOpCodes;a===null&&(a=t.hostBindingOpCodes=[]);let s=~n.index;dR(a)!=s&&a.push(s),a.push(e,i,o)}}function dR(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function uR(t,n,e){if(e){if(n.exportAs)for(let i=0;i<n.exportAs.length;i++)e[n.exportAs[i]]=t;ti(n)&&(e[""]=t)}}function mR(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function ab(t,n,e,i,r,o,a,s){let l=n[J],c=l.consts,d=an(c,a),m=xa(l,t,e,i,d);return o&&R0(l,n,m,an(c,s),r),m.mergedAttrs=pa(m.mergedAttrs,m.attrs),m.attrs!==null&&vu(m,m.attrs,!1),m.mergedAttrs!==null&&vu(m,m.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,m),m}function sb(t,n){dw(t,n),dh(n)&&t.queries.elementEnd(n)}function fR(t,n,e,i,r,o){let a=n.consts,s=an(a,r),l=xa(n,t,e,i,s);if(l.mergedAttrs=pa(l.mergedAttrs,l.attrs),o!=null){let c=an(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&vu(l,l.attrs,!1),l.mergedAttrs!==null&&vu(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}var O0=typeof ShadowRoot<"u",pR=typeof Document<"u";function hR(t){return Object.keys(t).map(n=>{let[e,i,r]=t[n],o={propName:e,templateName:n,isSignal:(i&ml.SignalBased)!==0};return r&&(o.transform=r),o})}function gR(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function bR(t,n,e){let i=n instanceof Le?n:n?.injector;return i&&t.getStandaloneInjector!==null&&(i=t.getStandaloneInjector(i)||i),i?new hu(e,i):e}function vR(t){let n=t.get(bt,null);if(n===null)throw new M(407,!1);let e=t.get(D0,null),i=t.get(Qn,null),r=t.get(Bn,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:i,ngReflect:!1,tracingService:r}}function yR(t,n,e){let i=F0(t);return Hw(n,i,i==="svg"?Zr:i==="math"?Bd:e)}function _R(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new M(905,!1)}function F0(t){return(t.selectors[0][0]||"div").toLowerCase()}var ba=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=hR(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=gR(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=BN(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,i,r,o,a,s,l){Fe(Me.DynamicComponentStart);let c=Y(null);try{let d=this.componentDef,m=bR(d,r||this.ngModule,n),p=vR(m),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(E0(d),()=>this.createComponentRef(p,m,e,i,o,a,s,l)):this.createComponentRef(p,m,e,i,o,a,s,l)}finally{Y(c)}}createComponentRef(n,e,i,r,o,a,s,l){let c=this.componentDef,d=xR(r,c,a,o,l),m=n.rendererFactory.createRenderer(null,c),p=r?dT(m,r,c.encapsulation,e):yR(c,m,s??null);_R(p);let f=e.get(fo,null),b=wR(p,()=>e.get(U,null)??Iw());f&&f.addHost(b);let C=a?.some(Gx)||o?.some(q=>typeof q!="function"&&q.bindings.some(Gx)),E=Xg(null,d,null,512|i0(c),null,null,n,m,e,null,Aw(p,e,!0));f&&O0&&b instanceof ShadowRoot&&$d(E,()=>{f.removeHost(b)}),E[et]=p,Yd(E);let N=null;try{let q=ab(et,E,2,"#host",()=>d.directiveRegistry,!0,0);$w(m,p,q),ha(p,E),Au(d,E,q),Og(d,q,E),sb(d,q),i!==void 0&&SR(q,this.ngContentSelectors,i),N=bn(q.index,E),E[rt]=N[rt],ib(d,E,null)}catch(q){throw N!==null&&Qh(N),Qh(E),q}finally{Fe(Me.DynamicComponentEnd),Kd()}return new yu(this.componentType,E,!!C)}};function xR(t,n,e,i,r){let o=t?["ng-version","22.2.3"]:HN(n.selectors[0]),a=null,s=null,l=0;if(e)for(let m of e)l+=m[pg].requiredVars,m.create&&(m.targetIdx=0,(a??=[]).push(m)),m.update&&(m.targetIdx=0,(s??=[]).push(m));if(i)for(let m=0;m<i.length;m++){let p=i[m];if(typeof p!="function")for(let f of p.bindings){l+=f[pg].requiredVars;let b=m+1;f.create&&(f.targetIdx=b,(a??=[]).push(f)),f.update&&(f.targetIdx=b,(s??=[]).push(f))}}let c=[n];if(i)for(let m of i){let p=typeof m=="function"?m:m.type,f=Ad(p);c.push(f)}return Zg(0,null,CR(a,s),1,l,c,null,null,null,[o],null)}function wR(t,n){let e=t.getRootNode?.();return pR&&e instanceof Document?e.head:e&&O0&&e instanceof ShadowRoot?e:n().head}function CR(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let i of t)i.create();if(e&2&&n)for(let i of n)i.update()}}function Gx(t){let n=t[pg].kind;return n==="input"||n==="twoWay"}var yu=class extends S0{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=Hd(e[J],et),this.location=_a(this._tNode,e),this.instance=bn(this._tNode.index,e)[rt],this.hostView=this.changeDetectorRef=new mr(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let r=this._rootLView,o=nb(i,r[J],r,n,e);this.previousInputValues.set(n,e);let a=bn(i.index,r);rb(a,1)}get injector(){return new Di(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function SR(t,n,e){let i=t.projection=[];for(let r=0;r<n.length;r++){let o=e[r];i.push(o!=null&&o.length?Array.from(o):null)}}var Ze=(()=>{class t{static __NG_ELEMENT_ID__=DR}return t})();function DR(){let t=ht();return P0(t,ee())}var hg=class t extends Ze{_lContainer;_hostTNode;_hostLView;constructor(n,e,i){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=i}get element(){return _a(this._hostTNode,this._hostLView)}get injector(){return new Di(this._hostTNode,this._hostLView)}get parentInjector(){let n=Tg(this._hostTNode,this._hostLView);if(fw(n)){let e=uu(n,this._hostLView),i=du(n),r=e[J].data[i+8];return new Di(r,e)}else return new Di(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=qx(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-ot}createEmbeddedView(n,e,i){let r,o,a;typeof i=="number"?r=i:i!=null&&(r=i.index,o=i.injector,a=i.onError);let s=pu(this._lContainer,n.ssrId),l=n.createEmbeddedViewImpl(e||{},o,s);return a&&(l._lView[oa]=a),this.insertImpl(l,r,ga(this._hostTNode,s)),l}createComponent(n,e,i,r,o,a,s){let l,c,d=e||{};l=d.index,i=d.injector,r=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let m=new ba(or(n)),p=i||this.parentInjector;if(!o&&m.ngModule==null){let q=this.parentInjector.get(Le,null);q&&(o=q)}let f=or(m.componentType??{}),b=pu(this._lContainer,f?.id??null),C=b?.firstChild??null,E=m.create(p,r,C,o,a,s,this._getHostElementNamespace());return c&&(E.hostView._lView[oa]=c),this.insertImpl(E.hostView,l,ga(this._hostTNode,b)),E}_getHostElementNamespace(){if(this._hostTNode.type&2){let n=this._hostTNode.parent??this._hostLView[It];return n!==null&&n.type&2&&typeof n.value=="string"&&n.value.toLowerCase()==="foreignobject"?null:n?.namespace??null}return this._hostTNode.namespace}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,i){let r=n._lView;if(W_(r)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let l=r[ct],c=new t(l,l[It],l[ct]);c.detach(c.indexOf(n))}}let o=this._adjustIndex(e),a=this._lContainer;return hl(a,r,o,i),n.attachToViewContainerRef(),th(Bh(a),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=qx(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),i=ol(this._lContainer,e);i&&(zs(Bh(this._lContainer),e),Tu(i[J],i))}detach(n){let e=this._adjustIndex(n,-1),i=ol(this._lContainer,e);return i&&zs(Bh(this._lContainer),e)!=null?new mr(i):null}_adjustIndex(n,e=0){return n??this.length+e}};function qx(t){return t[Ws]}function Bh(t){return t[Ws]||(t[Ws]=[])}function P0(t,n){let e,i=n[t.index];return gn(i)?e=i:(e=y0(i,n,null,t),n[t.index]=e,Qg(n,e)),MR(e,n,t,i),new hg(e,t,n)}function ER(t,n){let e=t[Ve],i=e.createComment(""),r=on(n,t),o=e.parentNode(r);return lo(e,o,i,e.nextSibling(r),!1),i}var MR=NR,IR=()=>!1;function kR(t,n,e){return IR(t,n,e)}function NR(t,n,e,i){if(t[no])return;let r;e.type&8?r=kt(i):r=ER(n,e),t[no]=r}var gg=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},bg=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let i=n.contentQueries!==null?n.contentQueries[0]:e.length,r=[];for(let o=0;o<i;o++){let a=e.getByIndex(o),s=this.queries[a.indexInDeclarationView];r.push(s.clone())}return new t(r)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)cb(n,e).matches!==null&&this.queries[e].setDirty()}},_u=class{flags;read;predicate;constructor(n,e,i=null){this.flags=e,this.read=i,typeof n=="string"?this.predicate=FR(n):this.predicate=n}},vg=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,o=this.getByIndex(i).embeddedTView(n,r);o&&(o.indexInDeclarationView=i,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},yg=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=n.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];this.matchTNodeWithReadOption(n,e,TR(e,o)),this.matchTNodeWithReadOption(n,e,su(e,n,o,!1,!1))}else i===gt?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,su(e,n,i,!1,!1))}matchTNodeWithReadOption(n,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===T||r===Ze||r===ae||r===gt&&e.type&4)this.addMatch(e.index,-2);else{let o=su(e,n,r,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,i)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function TR(t,n){let e=t.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===n)return e[i+1]}return null}function RR(t,n){return t.type&11?_a(t,n):t.type&4?Ou(t,n):null}function AR(t,n,e,i){return e===-1?RR(n,t):e===-2?OR(t,n,i):nl(t,t[J],e,n)}function OR(t,n,e){if(e===T)return _a(n,t);if(e===gt)return Ou(n,t);if(e===Ze)return P0(n,t);if(e===ae)return new Di(n,t)}function L0(t,n,e,i){let r=n[ei].queries[i];if(r.matches===null){let o=t.data,a=e.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(AR(n,d,a[l+1],e.metadata.read))}}r.matches=s}return r.matches}function _g(t,n,e,i){let r=t.queries.getByIndex(e),o=r.matches;if(o!==null){let a=L0(t,n,r,e);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)i.push(a[s/2]);else{let c=o[s+1],d=n[-l];for(let m=ot;m<d.length;m++){let p=d[m];p[lr]===p[ct]&&_g(p[J],p,c,i)}if(d[io]!==null){let m=d[io];for(let p=0;p<m.length;p++){let f=m[p];_g(f[J],f,c,i)}}}}}return i}function lb(t,n){return t[ei].queries[n].queryList}function V0(t,n,e){let i=new Vn((e&4)===4);return Y_(t,n,i,i.destroy),(n[ei]??=new bg).queries.push(new gg(i))-1}function j0(t,n,e){let i=je();return i.firstCreatePass&&(H0(i,new _u(t,n,e),-1),(n&2)===2&&(i.staticViewQueries=!0)),V0(i,ee(),n)}function B0(t,n,e,i){let r=je();if(r.firstCreatePass){let o=ht();H0(r,new _u(n,e,i),o.index),PR(r,t),(e&2)===2&&(r.staticContentQueries=!0)}return V0(r,ee(),e)}function FR(t){return t.split(",").map(n=>n.trim())}function H0(t,n,e){t.queries===null&&(t.queries=new vg),t.queries.track(new yg(n,e))}function PR(t,n){let e=t.contentQueries||(t.contentQueries=[]),i=e.length?e[e.length-1]:-1;n!==i&&e.push(t.queries.length-1,n)}function cb(t,n){return t.queries.getByIndex(n)}function z0(t,n){let e=t[J],i=cb(e,n);return i.crossesNgTemplate?_g(e,t,n,[]):L0(e,t,i,n)}function U0(t,n,e){let i,r=xs(()=>{i._dirtyCounter();let o=LR(i,t);if(n&&o===void 0)throw new M(-951,!1);return o});return i=r[it],i._dirtyCounter=F(0),i._flatValue=void 0,r}function db(t){return U0(!0,!1,t)}function ub(t){return U0(!0,!0,t)}function $0(t,n){let e=t[it];e._lView=ee(),e._queryIndex=n,e._queryList=lb(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1))}function LR(t,n){let e=t._lView,i=t._queryIndex;if(e===void 0||i===void 0||e[ce]&4)return n?void 0:Pt;let r=lb(e,i),o=z0(e,i);return r.reset(o,ww),n?r.first:r._changesDetected||t._flatValue===void 0?t._flatValue=r.toArray():t._flatValue}function Ni(t){return!!t&&typeof t.then=="function"}function mb(t){return!!t&&typeof t.subscribe=="function"}var ri=class{},Fu=class{};var xu=class extends ri{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(n,e,i,r=!0){super(),this.ngModuleType=n,this._parent=e;let o=E_(n);this._bootstrapComponents=kN(o.bootstrap),this._r3Injector=Th(n,e,[{provide:ri,useValue:this},...i],Vs(n),new Set(["environment"])),r&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(n){this.destroyCbs.push(n)}},wu=class extends Fu{moduleType;constructor(n){super(),this.moduleType=n}create(n){return new xu(this.moduleType,n,[])}};var al=class extends ri{injector;instance=null;constructor(n){super();let e=new Kr([...n.providers,{provide:ri,useValue:this}],n.parent||na(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function bl(t,n,e=null){return new al({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var VR=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=rh(!1,e.type),r=i.length>0?bl([i],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=de({token:t,providedIn:"environment",factory:()=>new t(H(Le))})}return t})();function A(t){return ll(()=>{let n=W0(t),e=ne(_({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Rg.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?r=>r.get(VR).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,signals:t.signals??!1,data:t.data||{},encapsulation:t.encapsulation||jn.Emulated,styles:t.styles||Pt,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&ki("NgStandalone"),G0(e);let i=t.dependencies;return e.directiveDefs=Yx(i,jR),e.pipeDefs=Yx(i,M_),e.id=zR(e),e})}function jR(t){return or(t)||Ad(t)}function B(t){return ll(()=>({type:t.type,bootstrap:t.bootstrap||Pt,declarations:t.declarations||Pt,imports:t.imports||Pt,exports:t.exports||Pt,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function BR(t,n){if(t==null)return ar;let e={};for(let i in t)if(Object.hasOwn(t,i)){let r=t[i],o,a,s,l;Array.isArray(r)?(s=r[0],o=r[1],a=r[2]??o,l=r[3]||null):(o=r,a=r,s=ml.None,l=null),e[o]=[i,s,l],n[o]=a}return e}function HR(t){if(t==null)return ar;let n={};for(let e in t)Object.hasOwn(t,e)&&(n[t[e]]=e);return n}function w(t){return ll(()=>{let n=W0(t);return G0(n),n})}function fb(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function W0(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||ar,exportAs:t.exportAs||null,standalone:t.standalone??!0,signals:t.signals===!0,selectors:t.selectors||Pt,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:BR(t.inputs,n),outputs:HR(t.outputs),debugInfo:null}}function G0(t){t.features?.forEach(n=>n(t))}function Yx(t,n){return t?()=>{let e=typeof t=="function"?t():t,i=[];for(let r of e){let o=n(r);o!==null&&i.push(o)}return i}:null}function zR(t){let n=0,e=typeof t.consts=="function"?"":t.consts,i=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.signals,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of i.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var q0=new y("");var pb=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i});appInits=u(q0,{optional:!0})??[];injector=u(ae);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){let o=yt(this.injector,r);if(Ni(o))e.push(o);else if(mb(o)){let a=new Promise((s,l)=>{o.subscribe({complete:s,error:l})});e.push(a)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(e).then(()=>{i()}).catch(r=>{this.reject(r)}),e.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function Pu(t){return n=>{n.controlDef={create:(e,i)=>{e?.\u0275ngControlCreate(i)},update:(e,i)=>{e?.\u0275ngControlUpdate?.(i)},passThroughInput:t}}}function UR(t){return Object.getPrototypeOf(t.prototype).constructor}function te(t){let n=UR(t.type),e=!0,i=[t];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let r,o=Object.hasOwn(n,Bs)?n[Bs]:void 0,a=Object.hasOwn(n,Hs)?n[Hs]:void 0;if(ti(t))r=o??a;else{if(o)throw new M(903,!1);r=a}if(r){if(e){i.push(r);let l=t;l.inputs=Hh(t.inputs),l.declaredInputs=Hh(t.declaredInputs),l.outputs=Hh(t.outputs);let c=r.hostBindings;c&&YR(t,c);let d=r.viewQuery,m=r.contentQueries;if(d&&GR(t,d),m&&qR(t,m),$R(t,r),D_(t.outputs,r.outputs),ti(r)&&r.data.animation){let p=t.data;p.animation=(p.animation||[]).concat(r.data.animation)}}let s=r.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(t),c===te&&(e=!1)}}n=Object.getPrototypeOf(n)}WR(i)}function $R(t,n){for(let e in n.inputs){if(!Object.hasOwn(n.inputs,e)||Object.hasOwn(t.inputs,e))continue;let i=n.inputs[e];i!==void 0&&(t.inputs[e]=i,t.declaredInputs[e]=n.declaredInputs[e])}}function WR(t){let n=0,e=null;for(let i=t.length-1;i>=0;i--){let r=t[i];r.hostVars=n+=r.hostVars,r.hostAttrs=pa(r.hostAttrs,e=pa(e,r.hostAttrs))}}function Hh(t){return t===ar?{}:t===Pt?[]:t}function GR(t,n){let e=t.viewQuery;e?t.viewQuery=(i,r)=>{n(i,r),e(i,r)}:t.viewQuery=n}function qR(t,n){let e=t.contentQueries;e?t.contentQueries=(i,r,o)=>{n(i,r,o),e(i,r,o)}:t.contentQueries=n}function YR(t,n){let e=t.hostBindings;e?t.hostBindings=(i,r)=>{n(i,r),e(i,r)}:t.hostBindings=n}function Y0(t,n,e,i,r,o,a,s){if(e.firstCreatePass){t.mergedAttrs=pa(t.mergedAttrs,t.attrs);let d=t.tView=Zg(2,t,r,o,a,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),d.queries=e.queries.embeddedTView(t))}s&&(t.flags|=s),la(t,!1);let l=ZR(e,n,t,i);Zd()&&Yg(e,n,l,t),ha(l,n);let c=y0(l,n,l,t);n[i+et]=c,Qg(n,c),kR(c,t,n)}function KR(t,n,e,i,r,o,a,s,l,c,d){let m=e+et,p;return n.firstCreatePass?(p=xa(n,m,4,a||null,s||null),Wd()&&R0(n,t,p,an(n.consts,c),Jg),dw(n,p)):p=n.data[m],Y0(p,t,n,e,i,r,o,l),aa(p)&&Au(n,t,p),c!=null&&fl(t,p,d),p}function va(t,n,e,i,r,o,a,s,l,c,d){let m=e+et,p;if(n.firstCreatePass){if(p=xa(n,m,4,a||null,s||null),c!=null){let f=an(n.consts,c);p.localNames=[];for(let b=0;b<f.length;b+=2)p.localNames.push(f[b],-1)}}else p=n.data[m];return Y0(p,t,n,e,i,r,o,l),c!=null&&fl(t,p,d),p}function ze(t,n,e,i,r,o,a,s){let l=ee(),c=je(),d=an(c.consts,o);return KR(l,c,t,n,e,i,r,d,void 0,a,s),ze}function Lu(t,n,e,i,r,o,a,s){let l=ee(),c=je(),d=an(c.consts,o);return va(l,c,t,n,e,i,r,d,void 0,a,s),Lu}var ZR=XR;function XR(t,n,e,i){return Ks(!0),n[Ve].createComment("")}var Vu=(()=>{class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var hb=new y("");var vl=new y("");function K0(){mp(t=>{let n="";throw new M(-600,n)})}var QR=10;var Xt=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=u(sn);afterRenderManager=u(Nu);zonelessEnabled=u(Xs);rootEffectScheduler=u(Jd);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new D;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=u(Ci);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(oe(e=>!e))}constructor(){u(Bn,{optional:!0})}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{e.unsubscribe()})}_injector=u(Le);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=ae.NULL){return this._injector.get(j).run(()=>{if(Fe(Me.BootstrapComponentStart),!this._injector.get(pb).done){let N="";throw new M(405,N)}let s=or(e),l=this._injector.get(ri),c=new ba(s,l);this.componentTypes.push(e);let{hostElement:d,directives:m,bindings:p}=JR(i),f=d||c.selector,b=c.create(r,[],f,l.injector,m,p),C=b.location.nativeElement,E=b.injector.get(hb,null);return E?.registerApplication(C),b.onDestroy(()=>{this.detachView(b.hostView),tl(this.components,b),E?.unregisterApplication(C)}),this._loadComponent(b),Fe(Me.BootstrapComponentEnd,b),b})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Fe(Me.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(ku.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw Fe(Me.ChangeDetectionEnd),new M(101,!1);let e=Y(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Y(e),this.afterTick.next(),Fe(Me.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(bt,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<QR;){Fe(Me.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{Fe(Me.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!Gs(r))continue;let o=i&&!this.zonelessEnabled?0:1;h0(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Gs(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this)}detachView(e){let i=e;tl(this._views,i),i.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(vl,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>tl(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new M(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function JR(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function tl(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function ye(t,n,e,i){let r=ee(),o=cr();if(yn(r,o,n)){let a=je(),s=ao();vT(s,r,t,n,e,i)}return ye}var xg=class{destroy(n){}updateValue(n,e){}swap(n,e){let i=Math.min(n,e),r=Math.max(n,e),o=this.detach(r);if(r-i>1){let a=this.detach(i);this.attach(i,o),this.attach(r,a)}else this.attach(i,o)}move(n,e){this.attach(e,this.detach(n))}};function zh(t,n,e,i,r){return t===e&&Object.is(n,i)?1:Object.is(r(t,n),r(e,i))?-1:0}function eA(t,n,e,i){let r,o,a=0,s=t.length-1,l=void 0;if(Array.isArray(n)){Y(i);let c=n.length-1;for(Y(null);a<=s&&a<=c;){let d=t.at(a),m=n[a],p=zh(a,d,a,m,e);if(p!==0){p<0&&t.updateValue(a,m),a++;continue}let f=t.at(s),b=n[c],C=zh(s,f,c,b,e);if(C!==0){C<0&&t.updateValue(s,b),s--,c--;continue}let E=e(a,d),N=e(s,f),q=e(a,m);if(Object.is(q,N)){let Qe=e(c,b);Object.is(Qe,E)?(t.swap(a,s),t.updateValue(s,b),c--,s--):t.move(s,a),t.updateValue(a,m),a++;continue}if(r??=new Cu,o??=Zx(t,a,s,e),wg(t,r,a,q))t.updateValue(a,m),a++,s++;else if(o.has(q))r.set(E,t.detach(a)),s--;else{let Qe=t.create(a,n[a]);t.attach(a,Qe),a++,s++}}for(;a<=c;)Kx(t,r,e,a,n[a]),a++}else if(n!=null){Y(i);let c=n[Symbol.iterator]();Y(null);let d=c.next();for(;!d.done&&a<=s;){let m=t.at(a),p=d.value,f=zh(a,m,a,p,e);if(f!==0)f<0&&t.updateValue(a,p),a++,d=c.next();else{r??=new Cu,o??=Zx(t,a,s,e);let b=e(a,p);if(wg(t,r,a,b))t.updateValue(a,p),a++,s++,d=c.next();else if(!o.has(b))t.attach(a,t.create(a,p)),a++,s++,d=c.next();else{let C=e(a,m);r.set(C,t.detach(a)),s--}}}for(;!d.done;)Kx(t,r,e,t.length,d.value),d=c.next()}for(;a<=s;)t.destroy(t.detach(s--));r?.forEach(c=>{t.destroy(c)})}function wg(t,n,e,i){return n!==void 0&&n.has(i)?(t.attach(e,n.get(i)),n.delete(i),!0):!1}function Kx(t,n,e,i,r){if(wg(t,n,i,e(i,r)))t.updateValue(i,r);else{let o=t.create(i,r);t.attach(i,o)}}function Zx(t,n,e,i){let r=new Set;for(let o=n;o<=e;o++)r.add(i(o,t.at(o)));return r}var Cu=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let i=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,i]of this.kvMap)if(n(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),n(i,e)}}};function I(t,n,e,i,r,o,a,s){ki("NgControlFlow");let l=ee(),c=je(),d=an(c.consts,o);return va(l,c,t,n,e,i,r,d,256,a,s),gb}function gb(t,n,e,i,r,o,a,s){return ki("NgControlFlow"),tA(t,n,e,i,r,o,a,s),gb}function tA(t,n,e,i,r,o,a,s){let l=ee(),c=je(),d=an(c.consts,o);va(l,c,t,n,e,i,r,d,512,a,s)}function k(t,n){ki("NgControlFlow");let e=ee(),i=cr(),r=e[i]!==Nt?e[i]:-1,o=r!==-1?Su(e,et+r):void 0,a=0;if(yn(e,i,t)){let s=Y(null);try{if(o!==void 0&&x0(o,a),t!==-1){let l=et+t,c=Su(e,l),d=Eg(e[J],l),m=C0(c,d,e),p=pl(e,d,n,{dehydratedView:m});hl(c,p,a,ga(d,m))}}finally{Y(s)}}else if(o!==void 0){let s=_0(o,a);s!==void 0&&(s[rt]=n)}}var Cg=class{lContainer;$implicit;$index;constructor(n,e,i){this.lContainer=n,this.$implicit=e,this.$index=i}get $count(){return this.lContainer.length-ot}};var Sg=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,i){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=i}};function fr(t,n,e,i,r,o,a,s,l,c,d,m,p){ki("NgControlFlow");let f=ee(),b=je(),C=l!==void 0,E=ee(),N=s?a.bind(E[jt][rt]):a,q=new Sg(C,N);E[et+t]=q,va(f,b,t+1,n,e,i,r,an(b.consts,o),256),C&&va(f,b,t+2,l,c,d,m,an(b.consts,p),512)}var Dg=class extends xg{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,i){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=i}get length(){return this.lContainer.length-ot}at(n){return this.getLView(n)[rt].$implicit}attach(n,e){let i=e[Jr];this.needsIndexUpdate||=n!==this.length,hl(this.lContainer,e,n,ga(this.templateTNode,i)),nA(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,iA(this.lContainer,n),rA(this.lContainer,n)}create(n,e){let i=pu(this.lContainer,this.templateTNode.tView.ssrId);return pl(this.hostLView,this.templateTNode,new Cg(this.lContainer,e,n),{dehydratedView:i})}destroy(n){Tu(n[J],n)}updateValue(n,e){this.getLView(n)[rt].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[rt].$index=n}getLView(n){return oA(this.lContainer,n)}};function pr(t){let n=Y(null),e=vn();try{let i=ee(),r=i[J],o=i[e],a=e+1,s=Su(i,a);if(o.liveCollection===void 0){let c=Eg(r,a);o.liveCollection=new Dg(s,i,c)}else o.liveCollection.reset();let l=o.liveCollection;if(eA(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let c=cr(),d=l.length===0;if(yn(i,c,d)){let m=e+2,p=Su(i,m);if(d){let f=Eg(r,m),b=C0(p,f,i),C=pl(i,f,void 0,{dehydratedView:b});hl(p,C,0,ga(f,b))}else r.firstUpdatePass&&UT(p),x0(p,0)}}}finally{Y(n)}}function Su(t,n){return t[n]}function nA(t,n){if(t.length<=ot)return;let e=ot+n,i=t[e];i&&YN(i)}function iA(t,n){if(t.length<=ot)return;let e=ot+n,i=t[e];i&&qN(i)}function rA(t,n){return ol(t,n)}function oA(t,n){return _0(t,n)}function Eg(t,n){return Hd(t,n)}function se(t,n,e){let i=ee(),r=cr();if(yn(i,r,n)){let o=je(),a=ao();s0(a,i,t,n,i[Ve],e)}return se}function Mg(t,n,e,i,r){nb(n,t,e,r?"class":"style",i)}function g(t,n,e,i){let r=ee(),o=r[J],a=t+et,s=o.firstCreatePass?ab(a,r,2,n,Jg,Wd(),e,i):o.data[a];if(wi(s)){let l=r[On].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(E0(c),()=>(Xx(t,n,r,s,i),g))}}return Xx(t,n,r,s,i),g}function Xx(t,n,e,i,r){if(eb(i,e,t,n,Z0),aa(i)){let o=e[J];Au(o,e,i),Og(o,i,e)}r!=null&&fl(e,i)}function h(){let t=je(),n=ht(),e=tb(n);return t.firstCreatePass&&sb(t,e),_h(e)&&xh(),vh(),e.classesWithoutHost!=null&&kk(e)&&Mg(t,e,ee(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&Nk(e)&&Mg(t,e,ee(),e.stylesWithoutHost,!1),h}function Ce(t,n,e,i){return g(t,n,e,i),h(),Ce}function Be(t,n,e,i){let r=ee(),o=r[J],a=t+et,s=o.firstCreatePass?fR(a,o,2,n,e,i):o.data[a];return eb(s,r,t,n,Z0),i!=null&&fl(r,s),Be}function $e(){let t=ht(),n=tb(t);return _h(n)&&xh(),vh(),$e}function Ht(t,n,e,i){return Be(t,n,e,i),$e(),Ht}var Z0=(t,n,e,i,r)=>(Ks(!0),Hw(n[Ve],i,Nh()));function Tt(t,n,e){let i=ee(),r=i[J],o=t+et,a=r.firstCreatePass?ab(o,i,8,"ng-container",Jg,Wd(),n,e):r.data[o];if(eb(a,i,t,"ng-container",aA),aa(a)){let s=i[J];Au(s,i,a),Og(s,a,i)}return e!=null&&fl(i,a),Tt}function Rt(){let t=je(),n=ht(),e=tb(n);return t.firstCreatePass&&sb(t,e),Rt}function St(t,n,e){return Tt(t,n,e),Rt(),St}var aA=(t,n,e,i,r)=>(Ks(!0),wN(n[Ve],""));function At(){return ee()}function Hn(t,n,e){let i=ee(),r=cr();if(yn(i,r,n)){let o=je(),a=ao();l0(a,i,t,n,i[Ve],e)}return Hn}var Js=void 0;function sA(t){let n=Math.floor(Math.abs(t)),e=t.toString().replace(/^[^.]*\.?/,"").length;return n===1&&e===0?1:5}var lA=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],Js,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],Js,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",Js,Js,Js],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",sA],Uh=Object.create(null);function yl(t){let n=cA(t),e=Qx(n);if(e)return e;let i=n.split("-")[0];if(e=Qx(i),e)return e;if(i==="en")return lA;throw new M(701,!1)}function Qx(t){if(!(t in Uh)){let n=pn.ng&&pn.ng.common&&pn.ng.common.locales&&pn.ng.common.locales[t];return n!==void 0&&(Uh[t]=n),n}return Uh[t]}var po={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function cA(t){return t.toLowerCase().replace(/_/g,"-")}var _l="en-US",dA="USD";var uA=_l;function X0(t){typeof t=="string"&&(uA=t.toLowerCase().replace(/_/g,"-"))}function ie(t,n,e){let i=ee(),r=je(),o=ht();return Q0(r,i,i[Ve],o,t,n,e),ie}function wa(t,n,e){let i=ee(),r=je(),o=ht();return(o.type&3||e)&&N0(o,r,i,e,i[Ve],t,n,fa(o,i,n)),wa}function Q0(t,n,e,i,r,o,a){let s=!0,l=null;if((i.type&3||a)&&(l??=fa(i,n,o),N0(i,t,n,a,e,r,o,l)&&(s=!1)),s){let c=i.outputs?.[r],d=i.hostDirectiveOutputs?.[r];if(d&&d.length)for(let m=0;m<d.length;m+=2){let p=d[m],f=d[m+1];l??=fa(i,n,o),gu(i,n,p,f,r,l)}if(c&&c.length)for(let m of c)l??=fa(i,n,o),gu(i,n,m,r,r,l)}}function Z(t=1){return sx(t)}function mA(t,n){let e=null,i=FN(t);for(let r=0;r<n.length;r++){let o=n[r];if(o==="*"){e=r;continue}if(i===null?Kw(t,o,!0):VN(i,o))return r}return e}function Ee(t){let n=ee()[jt][It];if(!n.projection){let e=t?t.length:1,i=n.projection=A_(e,null),r=i.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let a=t?mA(o,t):0;a!==null&&(r[a]?r[a].projectionNext=o:i[a]=o,r[a]=o)}o=o.next}}}function P(t,n=0,e,i,r,o){let a=ee(),s=je(),l=i?t+1:null;l!==null&&va(a,s,l,i,r,o,null,e);let c=xa(s,et+t,16,null,e||null);c.projection===null&&(c.projection=n),Sh();let m=!a[Jr]||yh();a[jt][It].projection[c.projection]===null&&l!==null?fA(a,s,l):m&&!Mu(c)&&rT(s,a,c)}function fA(t,n,e){let i=et+e,r=n.data[i],o=t[i],a=pu(o,r.tView.ssrId),s=pl(t,r,void 0,{dehydratedView:a});hl(o,s,0,ga(r,a))}function vt(t,n,e,i){return B0(t,n,e,i),vt}function ut(t,n,e){return j0(t,n,e),ut}function $(t){let n=ee(),e=je(),i=qd();Ys(i+1);let r=cb(e,i);if(t.dirty&&$_(n)===((r.metadata.flags&2)===2)){if(r.matches===null)t.reset([]);else{let o=z0(n,i);t.reset(o,ww),t.notifyOnChanges()}return!0}return!1}function W(){return lb(ee(),qd())}function ju(t,n,e,i,r){return $0(n,B0(t,e,i,r)),ju}function Bu(t,n,e,i){return $0(t,j0(n,e,i)),Bu}function Hu(t=1){Ys(qd()+t)}function Ti(t){let n=Q_();return mh(n,et+t)}function ru(t,n){return t<<17|n<<2}function mo(t){return t>>17&32767}function pA(t){return(t&2)==2}function hA(t,n){return t&131071|n<<17}function Ig(t){return t|2}function ya(t){return(t&131068)>>2}function $h(t,n){return t&-131069|n<<2}function gA(t){return(t&1)===1}function kg(t){return t|1}function bA(t,n,e,i,r,o){let a=o?n.classBindings:n.styleBindings,s=mo(a),l=ya(a);t[i]=e;let c=!1,d;if(Array.isArray(e)){let m=e;d=m[1],(d===null||ta(m,d)>0)&&(c=!0)}else d=e;if(r)if(l!==0){let p=mo(t[s+1]);t[i+1]=ru(p,s),p!==0&&(t[p+1]=$h(t[p+1],i)),t[s+1]=hA(t[s+1],i)}else t[i+1]=ru(s,0),s!==0&&(t[s+1]=$h(t[s+1],i)),s=i;else t[i+1]=ru(l,0),s===0?s=i:t[l+1]=$h(t[l+1],i),l=i;c&&(t[i+1]=Ig(t[i+1])),Jx(t,d,i,!0),Jx(t,d,i,!1),vA(n,d,t,i,o),a=ru(s,l),o?n.classBindings=a:n.styleBindings=a}function vA(t,n,e,i,r){let o=r?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&ta(o,n)>=0&&(e[i+1]=kg(e[i+1]))}function Jx(t,n,e,i){let r=t[e+1],o=n===null,a=i?mo(r):ya(r),s=!1;for(;a!==0&&(s===!1||o);){let l=t[a],c=t[a+1];yA(l,n)&&(s=!0,t[a+1]=i?kg(c):Ig(c)),a=i?mo(c):ya(c)}s&&(t[e+1]=i?Ig(r):kg(r))}function yA(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?ta(t,n)>=0:!1}var Ln={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function _A(t){return t.substring(Ln.key,Ln.keyEnd)}function xA(t){return wA(t),J0(t,eC(t,0,Ln.textEnd))}function J0(t,n){let e=Ln.textEnd;return e===n?-1:(n=Ln.keyEnd=CA(t,Ln.key=n,e),eC(t,n,e))}function wA(t){Ln.key=0,Ln.keyEnd=0,Ln.value=0,Ln.valueEnd=0,Ln.textEnd=t.length}function eC(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function CA(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function ho(t,n,e){return tC(t,n,e,!1),ho}function G(t,n){return tC(t,n,null,!0),G}function dn(t){DA(TA,SA,t,!0)}function SA(t,n){for(let e=xA(n);e>=0;e=J0(n,e))Ld(t,_A(n),!0)}function tC(t,n,e,i){let r=ee(),o=je(),a=qs(2);if(o.firstUpdatePass&&iC(o,t,a,i),n!==Nt&&yn(r,a,n)){let s=o.data[vn()];rC(o,s,r,r[Ve],t,r[a+1]=AA(n,e),i,a)}}function DA(t,n,e,i){let r=je(),o=qs(2);r.firstUpdatePass&&iC(r,null,o,i);let a=ee();if(e!==Nt&&yn(a,o,e)){let s=r.data[vn()];if(oC(s,i)&&!nC(r,o)){let l=i?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=Td(l,e||"")),Mg(r,s,a,e,i)}else RA(r,s,a,a[Ve],a[o+1],a[o+1]=NA(t,n,e),i,o)}}function nC(t,n){return n>=t.expandoStartIndex}function iC(t,n,e,i){let r=t.data;if(r[e+1]===null){let o=r[vn()],a=nC(t,e);oC(o,i)&&n===null&&!a&&(n=!1),n=EA(r,o,n,i),bA(r,o,n,e,a,i)}}function EA(t,n,e,i){let r=ix(t),o=i?n.residualClasses:n.residualStyles;if(r===null)(i?n.classBindings:n.styleBindings)===0&&(e=Wh(null,t,n,e,i),e=sl(e,n.attrs,i),o=null);else{let a=n.directiveStylingLast;if(a===-1||t[a]!==r)if(e=Wh(r,t,n,e,i),o===null){let l=MA(t,n,i);l!==void 0&&Array.isArray(l)&&(l=Wh(null,t,n,l[1],i),l=sl(l,n.attrs,i),IA(t,n,i,l))}else o=kA(t,n,i)}return o!==void 0&&(i?n.residualClasses=o:n.residualStyles=o),e}function MA(t,n,e){let i=e?n.classBindings:n.styleBindings;if(ya(i)!==0)return t[mo(i)]}function IA(t,n,e,i){let r=e?n.classBindings:n.styleBindings;t[mo(r)]=i}function kA(t,n,e){let i,r=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<r;o++){let a=t[o].hostAttrs;i=sl(i,a,e)}return sl(i,n.attrs,e)}function Wh(t,n,e,i,r){let o=null,a=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<a&&(o=n[s],i=sl(i,o.hostAttrs,r),o!==t);)s++;return t!==null&&(e.directiveStylingLast=s),i}function sl(t,n,e){let i=e?1:2,r=-1;if(n!==null)for(let o=0;o<n.length;o++){let a=n[o];typeof a=="number"?r=a:r===i&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Ld(t,a,e?!0:n[++o]))}return t===void 0?null:t}function NA(t,n,e){if(e==null||e==="")return Pt;let i=[],r=cn(e);if(Array.isArray(r))for(let o=0;o<r.length;o++)t(i,r[o],!0);else if(r instanceof Set)for(let o of r)t(i,o,!0);else if(typeof r=="object")for(let o in r)Object.hasOwn(r,o)&&t(i,o,r[o]);else typeof r=="string"&&n(i,r);return i}function TA(t,n,e){let i=String(n);i!==""&&!i.includes(" ")&&Ld(t,i,e)}function RA(t,n,e,i,r,o,a,s){r===Nt&&(r=Pt);let l=0,c=0,d=0<r.length?r[0]:null,m=0<o.length?o[0]:null;for(;d!==null||m!==null;){let p=l<r.length?r[l+1]:void 0,f=c<o.length?o[c+1]:void 0,b=null,C;d===m?(l+=2,c+=2,p!==f&&(b=m,C=f)):m===null||d!==null&&d<m?(l+=2,b=d):(c+=2,b=m,C=f),b!==null&&rC(t,n,e,i,b,C,a,s),d=l<r.length?r[l]:null,m=c<o.length?o[c]:null}}function rC(t,n,e,i,r,o,a,s){if(!(n.type&3))return;let l=t.data,c=l[s+1],d=gA(c)?ew(l,n,e,r,ya(c),a):void 0;if(!Du(d)){Du(o)||pA(c)&&(o=ew(l,null,e,r,s,a));let m=uh(vn(),e);aT(i,a,m,r,o)}}function ew(t,n,e,i,r,o){let a=n===null,s;for(;r>0;){let l=t[r],c=Array.isArray(l),d=c?l[1]:l,m=d===null,p=e[r+1];p===Nt&&(p=m?Pt:void 0);let f=m?Vd(p,i):d===i?p:void 0;if(c&&!Du(f)&&(f=Vd(l,i)),Du(f)&&(s=f,a))return s;let b=t[r+1];r=a?mo(b):ya(b)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(s=Vd(l,i))}return s}function Du(t){return t!==void 0}function AA(t,n){return t==null||t===""||(typeof n=="string"?t=cn(t)+n:typeof t=="object"&&(t=Vs(cn(t)))),t}function oC(t,n){return(t.flags&(n?8:16))!==0}function x(t,n=""){let e=ee(),i=je(),r=t+et,o=i.firstCreatePass?xa(i,r,1,n,null):i.data[r],a=OA(i,e,o,n);e[r]=a,Zd()&&Yg(i,e,a,o),la(o,!1)}var OA=(t,n,e,i)=>(Ks(!0),_N(n[Ve],i));function FA(t,n,e,i=""){return yn(t,cr(),e)?n+Jn(e)+i:Nt}function PA(t,n,e,i,r,o=""){let a=Mh(),s=fg(t,a,e,r);return qs(2),s?n+Jn(e)+i+Jn(r)+o:Nt}function LA(t,n,e,i,r,o,a,s,l,c=""){let d=Mh(),m=KT(t,d,e,r,a,l);return qs(4),m?n+Jn(e)+i+Jn(r)+o+Jn(a)+s+Jn(l)+c:Nt}function Xe(t){return Dt("",t),Xe}function Dt(t,n,e){let i=ee(),r=FA(i,t,n,e);return r!==Nt&&bb(i,vn(),r),Dt}function xl(t,n,e,i,r){let o=ee(),a=PA(o,t,n,e,i,r);return a!==Nt&&bb(o,vn(),a),xl}function zu(t,n,e,i,r,o,a,s,l){let c=ee(),d=LA(c,t,n,e,i,r,o,a,s,l);return d!==Nt&&bb(c,vn(),d),zu}function bb(t,n,e){let i=uh(n,t);xN(t[Ve],i,e)}function Ca(t,n,e){eu(n)&&(n=n());let i=ee(),r=cr();if(yn(i,r,n)){let o=je(),a=ao();s0(a,i,t,n,i[Ve],e)}return Ca}function wl(t,n){let e=eu(t);return e&&t.set(n),e}function Sa(t,n){let e=ee(),i=je(),r=ht();return Q0(i,e,e[Ve],r,t,n),Sa}function tw(t,n,e){let i=je();i.firstCreatePass&&aC(n,i.data,i.blueprint,ti(t),e)}function aC(t,n,e,i,r){if(t=Mt(t),Array.isArray(t))for(let o=0;o<t.length;o++)aC(t[o],n,e,i,r);else{let o=je(),a=ee(),s=ht(),l=Yr(t)?t:Mt(t.provide),c=ah(t),d=s.providerIndexes&1048575,m=s.directiveStart,p=s.providerIndexes>>20;if(Yr(t)||!t.multi){let f=new co(c,r,Q,null),b=qh(l,n,r?d:d+p,m);b===-1?(Zh(fu(s,a),o,l),Gh(o,t,n.length),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(f),a.push(f)):(e[b]=f,a[b]=f)}else{let f=qh(l,n,d+p,m),b=qh(l,n,d,d+p),C=f>=0&&e[f],E=b>=0&&e[b];if(r&&!E||!r&&!C){Zh(fu(s,a),o,l);let N=BA(r?jA:VA,e.length,r,i,c,t);!r&&E&&(e[b].providerFactory=N),Gh(o,t,n.length,0),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(N),a.push(N)}else{let N=sC(e[r?b:f],c,!r&&i);Gh(o,t,f>-1?f:b,N)}!r&&i&&E&&e[b].componentProviders++}}}function Gh(t,n,e,i){let r=Yr(n),o=j_(n);if(r||o){let l=(o?Mt(n.useClass):n).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!r&&n.multi){let d=c.indexOf(e);d===-1?c.push(e,[i,l]):c[d+1].push(i,l)}else c.push(e,l)}}}function sC(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function qh(t,n,e,i){for(let r=e;r<i;r++)if(n[r]===t)return r;return-1}function VA(t,n,e,i,r){return Ng(this.multi,[])}function jA(t,n,e,i,r){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=nl(i,i[J],this.providerFactory.index,r);a=l.slice(0,s),Ng(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],Ng(o,a);return a}function Ng(t,n){for(let e=0;e<t.length;e++){let i=t[e];n.push(i())}return n}function BA(t,n,e,i,r,o){let a=new co(t,e,Q,null);return a.multi=[],a.index=n,a.componentProviders=0,sC(a,r,i&&!e),a}function pe(t,n){return e=>{e.providersResolver=(i,r)=>tw(i,r?r(t):t,!1),n&&(e.viewProvidersResolver=(i,r)=>tw(i,r?r(n):n,!0))}}function Da(t,n){let e=Eh()+t,i=ee();return i[e]===Nt?k0(i,e,n()):YT(i,e)}function HA(t,n){let e=t[n];return e===Nt?void 0:e}function zA(t,n,e,i,r,o){let a=n+e;return yn(t,a,r)?k0(t,a+1,o?i.call(o,r):i(r)):HA(t,a+1)}function oi(t,n){let e=je(),i,r=t+et;e.firstCreatePass?(i=UA(n,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let o=i.factory||(i.factory=rr(i.type,!0)),a,s=Wt(Q);try{let l=mu(!1),c=o();return mu(l),fh(e,ee(),r,c),c}finally{Wt(s)}}function UA(t,n){if(n)for(let e=n.length-1;e>=0;e--){let i=n[e];if(t===i.name)return i}}function ai(t,n,e){let i=t+et,r=ee(),o=mh(r,i);return $A(r,i)?zA(r,Eh(),n,o.transform,e,o):o.transform(e)}function $A(t,n){return t[J].data[n].pure}function Uu(t,n){return Ou(t,n)}var lC=(()=>{class t{applicationErrorHandler=u(sn);appRef=u(Xt);taskService=u(Ci);ngZone=u(j);zonelessEnabled=u(Xs);tracing=u(Bn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new le;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Ps):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(u(Ph,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?ux:Rh;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Ps+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.applicationErrorHandler(i)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function cC(){return[{provide:Qn,useExisting:lC},{provide:j,useClass:Ls},{provide:Xs,useValue:!0}]}var vb=(()=>{class t{compileModuleSync(e){return new wu(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function WA(){return typeof $localize<"u"&&$localize.locale||_l}var Cl=new y("",{factory:()=>u(Cl,{optional:!0,skipSelf:!0})||WA()}),yb=new y("",{factory:()=>dA});var $u=class{destroyed=!1;listeners=null;errorHandler=u(Lt,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=u(dt);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(n){if(this.destroyed)throw new M(953,!1);return(this.listeners??=[]).push(n),{unsubscribe:()=>{let e=this.listeners?this.listeners.indexOf(n):-1;e>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[e]=null):this.listeners.splice(e,1))}}}emit(n){if(this.destroyed){console.warn(Tn(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let e=Y(null);try{for(let i of this.listeners)try{i!==null&&i(n)}catch(r){this.errorHandler?.handleError(r)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&GA(this.listeners)),Y(e),this.isEmitting=!1}}};function GA(t){let n=t.length-1;for(;n>-1;)t[n]===null&&t.splice(n,1),n--}function Gt(t,n){return xs(t,n?.equal)}function be(t){return zy(t)}var dC=class t extends Error{_brand;constructor(n){super(n)}static IDLE=new t("IDLE");static LOADING=new t("LOADING")},qA=t=>t;function Wu(t,n){if(typeof t=="function"){let e=bp(t,qA,n?.equal);return uC(e,n?.debugName,n?.set)}else{let e=bp(t.source,t.computation,t.equal);return uC(e,t.debugName,t.set)}}function uC(t,n,e){let i=t[it],r=t;if(e!==void 0){let o=a=>vp(i,a);r.set=a=>e(a,o),r.update=a=>e(a(be(t)),o)}else r.set=o=>vp(i,o),r.update=o=>Hy(i,o);return r.asReadonly=Xd.bind(t),r}function yC(t,n){let e=Object.create(aw);e.value=t,e.transformFn=n?.transform;function i(){if(fi(e),e.value===Eu){let r=null;throw new M(-950,r)}return e.value}return i[it]=e,i}var _n=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>cl(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Ib(t){return aO(t)?t.default:t}function aO(t){return t&&typeof t=="object"&&"default"in t}function hr(t){return new $u}function mC(t,n){return yC(t,n)}function sO(t){return yC(Eu,t)}var Qt=(mC.required=sO,mC);function fC(t,n){return db(n)}function lO(t,n){return ub(n)}var Dl=(fC.required=lO,fC);function pC(t,n){return db(n)}function cO(t,n){return ub(n)}var _C=(pC.required=cO,pC);var dO=1e4;var k9=dO-1e3;var xb=class{supports(n){return ob(n)}create(n){return new wb(n)}},uO=(t,n)=>n,wb=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(n){this._trackByFn=n||uO}forEachItem(n){let e;for(e=this._itHead;e!==null;e=e._next)n(e)}forEachOperation(n){let e=this._itHead,i=this._removalsHead,r=0,o=null;for(;e||i;){let a=!i||e&&e.currentIndex<hC(i,r,o)?e:i,s=hC(a,r,o),l=a.currentIndex;if(a===i)r--,i=i._nextRemoved;else if(e=e._next,a.previousIndex==null)r++;else{o||(o=[]);let c=s-r,d=l-r;if(c!=d){for(let p=0;p<c;p++){let f=p<o.length?o[p]:o[p]=0,b=f+p;d<=b&&b<c&&(o[p]=f+1)}let m=a.previousIndex;o[m]=d-c}}s!==l&&n(a,s,l)}}forEachPreviousItem(n){let e;for(e=this._previousItHead;e!==null;e=e._nextPrevious)n(e)}forEachAddedItem(n){let e;for(e=this._additionsHead;e!==null;e=e._nextAdded)n(e)}forEachMovedItem(n){let e;for(e=this._movesHead;e!==null;e=e._nextMoved)n(e)}forEachRemovedItem(n){let e;for(e=this._removalsHead;e!==null;e=e._nextRemoved)n(e)}forEachIdentityChange(n){let e;for(e=this._identityChangesHead;e!==null;e=e._nextIdentityChange)n(e)}diff(n){if(n==null&&(n=[]),!ob(n))throw new M(900,!1);return this.check(n)?this:null}onDestroy(){}check(n){this._reset();let e=this._itHead,i=!1,r,o,a;if(Array.isArray(n)){this.length=n.length;for(let s=0;s<this.length;s++)o=n[s],a=this._trackByFn(s,o),e===null||!Object.is(e.trackById,a)?(e=this._mismatch(e,o,a,s),i=!0):(i&&(e=this._verifyReinsertion(e,o,a,s)),Object.is(e.item,o)||this._addIdentityChange(e,o)),e=e._next}else r=0,M0(n,s=>{a=this._trackByFn(r,s),e===null||!Object.is(e.trackById,a)?(e=this._mismatch(e,s,a,r),i=!0):(i&&(e=this._verifyReinsertion(e,s,a,r)),Object.is(e.item,s)||this._addIdentityChange(e,s)),e=e._next,r++}),this.length=r;return this._truncate(e),this.collection=n,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let n;for(n=this._previousItHead=this._itHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._additionsHead;n!==null;n=n._nextAdded)n.previousIndex=n.currentIndex;for(this._additionsHead=this._additionsTail=null,n=this._movesHead;n!==null;n=n._nextMoved)n.previousIndex=n.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(n,e,i,r){let o;return n===null?o=this._itTail:(o=n._prev,this._remove(n)),n=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._reinsertAfter(n,o,r)):(n=this._linkedRecords===null?null:this._linkedRecords.get(i,r),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._moveAfter(n,o,r)):n=this._addAfter(new Cb(e,i),o,r)),n}_verifyReinsertion(n,e,i,r){let o=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null);return o!==null?n=this._reinsertAfter(o,n._prev,r):n.currentIndex!=r&&(n.currentIndex=r,this._addToMoves(n,r)),n}_truncate(n){for(;n!==null;){let e=n._next;this._addToRemovals(this._unlink(n)),n=e}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(n,e,i){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(n);let r=n._prevRemoved,o=n._nextRemoved;return r===null?this._removalsHead=o:r._nextRemoved=o,o===null?this._removalsTail=r:o._prevRemoved=r,this._insertAfter(n,e,i),this._addToMoves(n,i),n}_moveAfter(n,e,i){return this._unlink(n),this._insertAfter(n,e,i),this._addToMoves(n,i),n}_addAfter(n,e,i){return this._insertAfter(n,e,i),this._additionsTail===null?this._additionsTail=this._additionsHead=n:this._additionsTail=this._additionsTail._nextAdded=n,n}_insertAfter(n,e,i){let r=e===null?this._itHead:e._next;return n._next=r,n._prev=e,r===null?this._itTail=n:r._prev=n,e===null?this._itHead=n:e._next=n,this._linkedRecords===null&&(this._linkedRecords=new qu),this._linkedRecords.put(n),n.currentIndex=i,n}_remove(n){return this._addToRemovals(this._unlink(n))}_unlink(n){this._linkedRecords!==null&&this._linkedRecords.remove(n);let e=n._prev,i=n._next;return e===null?this._itHead=i:e._next=i,i===null?this._itTail=e:i._prev=e,n}_addToMoves(n,e){return n.previousIndex===e||(this._movesTail===null?this._movesTail=this._movesHead=n:this._movesTail=this._movesTail._nextMoved=n),n}_addToRemovals(n){return this._unlinkedRecords===null&&(this._unlinkedRecords=new qu),this._unlinkedRecords.put(n),n.currentIndex=null,n._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=n,n._prevRemoved=null):(n._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=n),n}_addIdentityChange(n,e){return n.item=e,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=n:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=n,n}},Cb=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(n,e){this.item=n,this.trackById=e}},Sb=class{_head=null;_tail=null;add(n){this._head===null?(this._head=this._tail=n,n._nextDup=null,n._prevDup=null):(this._tail._nextDup=n,n._prevDup=this._tail,n._nextDup=null,this._tail=n)}get(n,e){let i;for(i=this._head;i!==null;i=i._nextDup)if((e===null||e<=i.currentIndex)&&Object.is(i.trackById,n))return i;return null}remove(n){let e=n._prevDup,i=n._nextDup;return e===null?this._head=i:e._nextDup=i,i===null?this._tail=e:i._prevDup=e,this._head===null}},qu=class{map=new Map;put(n){let e=n.trackById,i=this.map.get(e);i||(i=new Sb,this.map.set(e,i)),i.add(n)}get(n,e){let i=n,r=this.map.get(i);return r?r.get(n,e):null}remove(n){let e=n.trackById;return this.map.get(e).remove(n)&&this.map.delete(e),n}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function hC(t,n,e){let i=t.previousIndex;if(i===null)return i;let r=0;return e&&i<e.length&&(r=e[i]),i+n+r}function gC(){return new Ea([new xb])}var Ea=(()=>{class t{factories;static \u0275prov=de({token:t,providedIn:"root",factory:gC});constructor(e){this.factories=e}static create(e,i){if(i!=null){let r=i.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let i=u(t,{optional:!0,skipSelf:!0});return t.create(e,i||gC())}}}find(e){let i=this.factories.find(r=>r.supports(e));if(i!=null)return i;throw new M(901,!1)}}return t})();var Pe=(()=>{class t{static __NG_ELEMENT_ID__=mO}return t})();function mO(t){return fO(ht(),ee(),(t&16)===16)}function fO(t,n,e){if(wi(t)&&!e){let i=bn(t.index,n);return new mr(i,i)}else if(t.type&175){let i=n[jt];return new mr(i,n)}return null}var Db=new y(""),pO=new y("");function Sl(t){return!t.moduleRef}function hO(t){let n=Sl(t)?t.r3Injector:t.moduleRef.injector,e=n.get(j);return e.run(()=>{Sl(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let i=n.get(sn),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i})}),Sl(t)){let o=()=>n.destroy(),a=t.platformInjector.get(Db);a.add(o),n.onDestroy(()=>{r.unsubscribe(),a.delete(o)})}else{let o=()=>t.moduleRef.destroy(),a=t.platformInjector.get(Db);a.add(o),t.moduleRef.onDestroy(()=>{tl(t.allPlatformModules,t.moduleRef),r.unsubscribe(),a.delete(o)})}return bO(i,e,()=>{let o=n.get(Ci),a=o.add(),s=n.get(pb);return s.runInitializers(),s.donePromise.then(()=>{let l=n.get(Cl,_l);if(X0(l||_l),!n.get(pO,!0))return Sl(t)?n.get(Xt):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(Sl(t)){let d=n.get(Xt);return t.rootComponent!==void 0&&d.bootstrap(t.rootComponent),d}else return gO?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{o.remove(a)})})})}var gO;function bO(t,n,e){try{let i=e();return Ni(i)?i.catch(r=>{throw n.runOutsideAngular(()=>t(r)),r}):i}catch(i){throw n.runOutsideAngular(()=>t(i)),i}}var Gu=null;function vO(t=[],n){return ae.create({name:n,providers:[{provide:Us,useValue:"platform"},{provide:Db,useValue:new Set([()=>Gu=null])},...t]})}function yO(t=[]){if(Gu)return Gu;let n=vO(t);return Gu=n,K0(),_O(n),n}function _O(t){let n=t.get(Qd,null);yt(t,()=>{n?.forEach(e=>e())})}function xC(t){let{rootComponent:n,appProviders:e,platformProviders:i,platformRef:r}=t;Fe(Me.BootstrapApplicationStart);try{let o=r?.injector??yO(i),a=[cC(),hx,...e||[]],s=new al({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});return hO({r3Injector:s.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{Fe(Me.BootstrapApplicationEnd)}}function R(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function bo(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var _b=Symbol("NOT_SET"),wC=new Set,xO=ne(_({},Uo),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:_b,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==_b&&!Ho(this))return this.signal;try{for(let r of this.cleanup??wC)r()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=pi(this),i;try{i=this.userFn.apply(null,n)}finally{Xi(this,e)}return(this.value===_b||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),Eb=class extends il{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,i,r,o,a=null,s){super(n,[void 0,void 0,void 0,void 0],i,!1,o.get(dt),a),this.scheduler=r;for(let l of Wg){let c=e[l];if(c===void 0)continue;let d=Object.create(xO);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(fi(d),d.value),d.signal[it]=d,d.registerCleanupFn=m=>(d.cleanup??=new Set).add(m),this.nodes[l]=d,this.hooks[l]=m=>d.phaseFn(m)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??wC)e()}finally{Qi(n)}}};function kb(t,n){let e=n?.injector??u(ae),i=e.get(Qn),r=e.get(Nu),o=e.get(Bn,null,{optional:!0});r.impl??=e.get(Gg);let a=t;typeof a=="function"&&(a={mixedReadWrite:t});let s=e.get(ca,null,{optional:!0}),l=new Eb(r.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,i,e,o?.snapshot(null),void 0);return r.impl.register(l),l}function Yu(t,n){let e=or(t),i=n.elementInjector||na(),o=new ba(e).create(i,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(o.hostView._lView[oa]=n.onError),o}var CC=null;function xn(){return CC}function Nb(t){CC??=t}var El=class{},Ma=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>u(SC),providedIn:"platform"})}return t})();var SC=(()=>{class t extends Ma{_location;_history;_doc=u(U);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return xn().getBaseHref(this._doc)}onPopState(e){let i=xn().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,!1),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=xn().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,!1),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function MC(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function DC(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function gr(t){return t&&t[0]!=="?"?`?${t}`:t}var Ia=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:()=>u(CO),providedIn:"root"})}return t})(),wO=new y(""),CO=(()=>{class t extends Ia{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??u(U).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return MC(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+gr(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+gr(o));this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+gr(o));this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||t)(H(Ma),H(wO,8))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var br=(()=>{class t{_subject=new D;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=EO(DC(EC(i))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+gr(i))}normalize(e){return t.stripTrailingSlash(DO(this._basePath,EC(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+gr(i)),r)}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+gr(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=gr;static joinWithSlash=MC;static stripTrailingSlash=DC;static \u0275fac=function(i){return new(i||t)(H(Ia))};static \u0275prov=de({token:t,factory:()=>SO(),providedIn:"root"})}return t})();function SO(){return new br(H(Ia))}function DO(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function EC(t){return t.replace(/\/index\.html$/,"")}function EO(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var NC={ADP:[void 0,void 0,0],AFN:[void 0,"\u060B",0],ALL:[void 0,void 0,0],AMD:[void 0,"\u058F",2],AOA:[void 0,"Kz"],ARS:[void 0,"$"],AUD:["A$","$"],AZN:[void 0,"\u20BC"],BAM:[void 0,"KM"],BBD:[void 0,"$"],BDT:[void 0,"\u09F3"],BHD:[void 0,void 0,3],BIF:[void 0,void 0,0],BMD:[void 0,"$"],BND:[void 0,"$"],BOB:[void 0,"Bs"],BRL:["R$"],BSD:[void 0,"$"],BWP:[void 0,"P"],BYN:[void 0,void 0,2],BYR:[void 0,void 0,0],BZD:[void 0,"$"],CAD:["CA$","$",2],CHF:[void 0,void 0,2],CLF:[void 0,void 0,4],CLP:[void 0,"$",0],CNY:["CN\xA5","\xA5"],COP:[void 0,"$",2],CRC:[void 0,"\u20A1",2],CUC:[void 0,"$"],CUP:[void 0,"$"],CZK:[void 0,"K\u010D",2],DJF:[void 0,void 0,0],DKK:[void 0,"kr",2],DOP:[void 0,"$"],EGP:[void 0,"E\xA3"],ESP:[void 0,"\u20A7",0],EUR:["\u20AC"],FJD:[void 0,"$"],FKP:[void 0,"\xA3"],GBP:["\xA3"],GEL:[void 0,"\u20BE"],GHS:[void 0,"GH\u20B5"],GIP:[void 0,"\xA3"],GNF:[void 0,"FG",0],GTQ:[void 0,"Q"],GYD:[void 0,"$",2],HKD:["HK$","$"],HNL:[void 0,"L"],HRK:[void 0,"kn"],HUF:[void 0,"Ft",2],IDR:[void 0,"Rp",2],ILS:["\u20AA"],INR:["\u20B9"],IQD:[void 0,void 0,0],IRR:[void 0,void 0,0],ISK:[void 0,"kr",0],ITL:[void 0,void 0,0],JMD:[void 0,"$"],JOD:[void 0,void 0,3],JPY:["\xA5",void 0,0],KGS:[void 0,"\u20C0"],KHR:[void 0,"\u17DB"],KMF:[void 0,"CF",0],KPW:[void 0,"\u20A9",0],KRW:["\u20A9",void 0,0],KWD:[void 0,void 0,3],KYD:[void 0,"$"],KZT:[void 0,"\u20B8"],LAK:[void 0,"\u20AD",0],LBP:[void 0,"L\xA3",0],LKR:[void 0,"Rs"],LRD:[void 0,"$"],LTL:[void 0,"Lt"],LUF:[void 0,void 0,0],LVL:[void 0,"Ls"],LYD:[void 0,void 0,3],MGA:[void 0,"Ar",0],MGF:[void 0,void 0,0],MMK:[void 0,"K",0],MNT:[void 0,"\u20AE",2],MRO:[void 0,void 0,0],MUR:[void 0,"Rs",2],MXN:["MX$","$"],MYR:[void 0,"RM"],NAD:[void 0,"$"],NGN:[void 0,"\u20A6"],NIO:[void 0,"C$"],NOK:[void 0,"kr",2],NPR:[void 0,"Rs"],NZD:["NZ$","$"],OMR:[void 0,void 0,3],PHP:["\u20B1"],PKR:[void 0,"Rs",2],PLN:[void 0,"z\u0142"],PYG:[void 0,"\u20B2",0],RON:[void 0,"lei"],RSD:[void 0,void 0,0],RUB:[void 0,"\u20BD"],RWF:[void 0,"RF",0],SBD:[void 0,"$"],SEK:[void 0,"kr",2],SGD:[void 0,"$"],SHP:[void 0,"\xA3"],SLE:[void 0,void 0,2],SLL:[void 0,void 0,0],SOS:[void 0,void 0,0],SRD:[void 0,"$"],SSP:[void 0,"\xA3"],STD:[void 0,void 0,0],STN:[void 0,"Db"],SYP:[void 0,"\xA3",0],THB:[void 0,"\u0E3F"],TMM:[void 0,void 0,0],TND:[void 0,void 0,3],TOP:[void 0,"T$"],TRL:[void 0,void 0,0],TRY:[void 0,"\u20BA"],TTD:[void 0,"$"],TWD:["NT$","$",2],TZS:[void 0,void 0,2],UAH:[void 0,"\u20B4"],UGX:[void 0,void 0,0],USD:["$"],UYI:[void 0,void 0,0],UYU:[void 0,"$"],UYW:[void 0,void 0,4],UZS:[void 0,void 0,2],VEF:[void 0,"Bs",2],VND:["\u20AB",void 0,0],VUV:[void 0,void 0,0],XAF:["FCFA",void 0,0],XCD:["EC$","$"],XCG:["Cg."],XOF:["F\u202FCFA",void 0,0],XPF:["CFPF",void 0,0],XXX:["\xA4"],YER:[void 0,void 0,0],ZAR:[void 0,"R"],ZMK:[void 0,void 0,0],ZMW:[void 0,"ZK"],ZWD:[void 0,void 0,0]},Ab=(function(t){return t[t.Decimal=0]="Decimal",t[t.Percent=1]="Percent",t[t.Currency=2]="Currency",t[t.Scientific=3]="Scientific",t})(Ab||{});var zn={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function ka(t,n){let e=yl(t),i=e[po.NumberSymbols][n];if(typeof i>"u"){if(n===zn.CurrencyDecimal)return e[po.NumberSymbols][zn.Decimal];if(n===zn.CurrencyGroup)return e[po.NumberSymbols][zn.Group]}return i}function TC(t,n){return yl(t)[po.NumberFormats][n]}function MO(t){return yl(t)[po.Currencies]}function RC(t,n,e="en"){let i=MO(e)[t]||NC[t]||[],r=i[1];return n==="narrow"&&typeof r=="string"?r:i[0]||t}var IO=2;function AC(t){let n,e=NC[t];return e&&(n=e[2]),typeof n=="number"?n:IO}var kO=/^(\d+)?\.((\d+)(-(\d+))?)?$/,IC=22,Ku=".",Ml="0",NO=";",TO=",",Tb="#",kC="\xA4";function RO(t,n,e,i,r,o,a=!1){let s="",l=!1;if(!isFinite(t))s=ka(e,Number.isNaN(t)?zn.NaN:zn.Infinity);else{let c=FO(t);a&&(c=OO(c));let d=n.minInt,m=n.minFrac,p=n.maxFrac;if(o){let q=o.match(kO);if(q===null)throw new M(2306,!1);let Qe=q[1],In=q[3],en=q[5];Qe!=null&&(d=Rb(Qe)),In!=null&&(m=Rb(In)),en!=null?p=Rb(en):In!=null&&m>p&&(p=m);let kn=100;if(d>kn||m>kn||p>kn)throw new M(2306,!1)}PO(c,m,p);let f=c.digits,b=c.integerLen,C=c.exponent,E=[];for(l=f.every(q=>!q);b<d;b++)f.unshift(0);for(;b<0;b++)f.unshift(0);b>0?E=f.splice(b,f.length):(E=f,f=[0]);let N=[];for(f.length>=n.lgSize&&N.unshift(f.splice(-n.lgSize,f.length).join(""));f.length>n.gSize;)N.unshift(f.splice(-n.gSize,f.length).join(""));f.length&&N.unshift(f.join("")),s=N.join(ka(e,i)),E.length&&(s+=ka(e,r)+E.join("")),C&&(s+=ka(e,zn.Exponential)+"+"+C)}return t<0&&!l?s=n.negPre+s+n.negSuf:s=n.posPre+s+n.posSuf,s}function OC(t,n,e,i,r){let o=TC(n,Ab.Currency),a=AO(o,ka(n,zn.MinusSign));return a.minFrac=AC(i),a.maxFrac=a.minFrac,RO(t,a,n,zn.CurrencyGroup,zn.CurrencyDecimal,r).replace(kC,e).replace(kC,"").trim()}function AO(t,n="-"){let e={minInt:1,minFrac:0,maxFrac:0,posPre:"",posSuf:"",negPre:"",negSuf:"",gSize:0,lgSize:0},i=t.split(NO),r=i[0],o=i[1],a=r.indexOf(Ku)!==-1?r.split(Ku):[r.substring(0,r.lastIndexOf(Ml)+1),r.substring(r.lastIndexOf(Ml)+1)],s=a[0],l=a[1]||"";e.posPre=s.substring(0,s.indexOf(Tb));for(let d=0;d<l.length;d++){let m=l.charAt(d);m===Ml?e.minFrac=e.maxFrac=d+1:m===Tb?e.maxFrac=d+1:e.posSuf+=m}let c=s.split(TO);if(e.gSize=c[1]?c[1].length:0,e.lgSize=c[2]||c[1]?(c[2]||c[1]).length:0,o){let d=r.length-e.posPre.length-e.posSuf.length,m=o.indexOf(Tb);e.negPre=o.substring(0,m).replace(/'/g,""),e.negSuf=o.slice(m+d).replace(/'/g,"")}else e.negPre=n+e.posPre,e.negSuf=e.posSuf;return e}function OO(t){if(t.digits[0]===0)return t;let n=t.digits.length-t.integerLen;return t.exponent?t.exponent+=2:(n===0?t.digits.push(0,0):n===1&&t.digits.push(0),t.integerLen+=2),t}function FO(t){let n=Math.abs(t)+"",e=0,i,r,o,a,s;for((r=n.indexOf(Ku))>-1&&(n=n.replace(Ku,"")),(o=n.search(/e/i))>0?(r<0&&(r=o),r+=+n.slice(o+1),n=n.substring(0,o)):r<0&&(r=n.length),o=0;n.charAt(o)===Ml;o++);if(o===(s=n.length))i=[0],r=1;else{for(s--;n.charAt(s)===Ml;)s--;for(r-=o,i=[],a=0;o<=s;o++,a++)i[a]=Number(n.charAt(o))}return r>IC&&(i=i.splice(0,IC-1),e=r-1,r=1),{digits:i,exponent:e,integerLen:r}}function PO(t,n,e){if(n>e)throw new M(2307,!1);let i=t.digits,r=i.length-t.integerLen,o=Math.min(Math.max(n,r),e),a=o+t.integerLen,s=i[a];if(a>0){i.splice(Math.max(t.integerLen,a));for(let m=a;m<i.length;m++)i[m]=0}else{r=Math.max(0,r),t.integerLen=1,i.length=Math.max(1,a=o+1),i[0]=0;for(let m=1;m<a;m++)i[m]=0}if(s>=5)if(a-1<0){for(let m=0;m>a;m--)i.unshift(0),t.integerLen++;i.unshift(1),t.integerLen++}else i[a-1]++;for(;r<Math.max(0,o);r++)i.push(0);let l=o!==0,c=n+t.integerLen,d=i.reduceRight(function(m,p,f,b){return p=p+m,b[f]=p<10?p:p-10,l&&(b[f]===0&&f>=c?b.pop():l=!1),p>=10?1:0},0);d&&(i.unshift(d),t.integerLen++)}function Rb(t){let n=parseInt(t);if(isNaN(n))throw new M(2305,!1);return n}var Ob=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=u(ae);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||t)(Q(Ze))};static \u0275dir=w({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Te]})}return t})();function LO(t,n){return new M(2100,!1)}var Il=(()=>{class t{_locale;_defaultCurrencyCode;constructor(e,i="USD"){this._locale=e,this._defaultCurrencyCode=i}transform(e,i=this._defaultCurrencyCode,r="symbol",o,a){if(!VO(e))return null;a||=this._locale,typeof r=="boolean"&&(r=r?"symbol":"code");let s=i||this._defaultCurrencyCode;r!=="code"&&(r==="symbol"||r==="symbol-narrow"?s=RC(s,r==="symbol"?"wide":"narrow",a):s=r);try{let l=jO(e);return OC(l,a,s,i,o)}catch(l){throw LO(t,l.message)}}static \u0275fac=function(i){return new(i||t)(Q(Cl,16),Q(yb,16))};static \u0275pipe=fb({name:"currency",type:t,pure:!0})}return t})();function VO(t){return!(t==null||t===""||t!==t)}function jO(t){if(typeof t=="string"&&!isNaN(Number(t)-parseFloat(t)))return Number(t);if(typeof t!="number")throw new M(2309,!1);return t}function kl(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let i=e.indexOf("="),[r,o]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var Fb="browser";function FC(t){return t===Fb}var Nl=class{_doc;constructor(n){this._doc=n}manager},Zu=(()=>{class t extends Nl{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static \u0275fac=function(i){return new(i||t)(H(U))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Ju=new y(""),jb=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof Zu));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof Zu);o&&this._plugins.push(o)}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new M(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||t)(H(Ju),H(j))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Pb="ng-app-id";function PC(t){for(let n of t)n.remove()}function LC(t,n){let e=n.createElement("style");return e.textContent=t,e}function $O(t,n,e,i){let r=t.head?.querySelectorAll(`style[${Pb}="${n}"],link[${Pb}="${n}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(Pb),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Vb(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Bb=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,$O(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,LC);i?.forEach(r=>this.addUsage(r,this.external,Vb))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(PC(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])PC(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,LC(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Vb(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||t)(H(U),H(Si),H(ur,8),H(so))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Lb={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Hb=/%COMP%/g;var jC="%COMP%",WO=`_nghost-${jC}`,GO=`_ngcontent-${jC}`,qO=!0,YO=new y("",{factory:()=>qO}),KO=new y("");function ZO(t){return GO.replace(Hb,t)}function XO(t){return WO.replace(Hb,t)}function BC(t,n){return n.map(e=>e.replace(Hb,t))}var zb=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,o,a,s,l=null,c=null,d=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new Tl(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof Qu?r.applyToHost(e):r instanceof Rl&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,m=this.tracingService;switch(i.encapsulation){case jn.Emulated:o=new Qu(l,c,i,this.appId,d,a,s,m,this.cssVarNamespace);break;case jn.ShadowDom:return new Xu(l,e,i,a,s,this.nonce,m,this.cssVarNamespace,c);case jn.ExperimentalIsolatedShadowDom:return new Xu(l,e,i,a,s,this.nonce,m,this.cssVarNamespace);default:o=new Rl(l,c,i,d,a,s,m,this.cssVarNamespace);break}r.set(i.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(i){return new(i||t)(H(jb),H(fo),H(Si),H(YO),H(U),H(j),H(ur),H(Bn,8),H(KO,8))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})(),Tl=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,i,r,o=""){this.eventManager=n,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(Lb[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(VC(n)?n.content:n).appendChild(e)}insertBefore(n,e,i){if(n){let r=VC(n)?n.content:n;if(i!=null&&i.parentNode!==r)throw new M(-5106,!1);r.insertBefore(e,i)}}removeChild(n,e){e.remove()}selectRootElement(n,e){let i=typeof n=="string"?this.doc.querySelector(n):n;if(!i)throw new M(-5104,!1);return e||(i.textContent=""),i}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,i,r){if(r){e=r+":"+e;let o=Lb[r];o?n.setAttributeNS(o,e,i):n.setAttribute(e,i)}else n.setAttribute(e,i)}removeAttribute(n,e,i){if(i){let r=Lb[i];r?n.removeAttributeNS(r,e):n.removeAttribute(`${i}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,i,r){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||r&(ii.DashCase|ii.Important)?n.style.setProperty(e,i,r&ii.Important?"important":""):n.style[e]=i}removeStyle(n,e,i){let r=e.startsWith("--");r&&(e=e.replace("%NS%",this.cssVarNamespace)),r||i&ii.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,i){n!=null&&(n[e]=i)}setValue(n,e){n.nodeValue=e}listen(n,e,i,r){if(typeof n=="string"&&(n=xn().getGlobalEventTarget(this.doc,n),!n))throw new M(-5102,!1);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function VC(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var Xu=class extends Tl{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,i,r,o,a,s,l,c){super(n,r,o,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=i.styles;d=BC(i.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let m=i.getExternalStyles?.();if(m)for(let p of m){let f=Vb(p,r);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,i){return super.insertBefore(this.nodeOrShadowRoot(n),e,i)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Rl=class extends Tl{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,i,r,o,a,s,l,c){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let d=i.styles,m=c?BC(c,d):d;this.styles=m.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&$g.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Qu=class extends Rl{contentAttr;hostAttr;constructor(n,e,i,r,o,a,s,l,c){let d=r+"-"+i.id;super(n,e,i,o,a,s,l,c,d),this.contentAttr=ZO(d),this.hostAttr=XO(d)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let i=super.createElement(n,e);return super.setAttribute(i,this.contentAttr,""),i}};var em=class t extends El{supportsDOMEvents=!0;static makeCurrent(){Nb(new t)}onAndCancel(n,e,i,r){return n.addEventListener(e,i,r),()=>{n.removeEventListener(e,i,r)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=QO();return e==null?null:JO(e)}resetBaseElement(){Al=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return kl(document.cookie,n)}},Al=null;function QO(){return Al=Al||document.head.querySelector("base"),Al?Al.getAttribute("href"):null}function JO(t){return new URL(t,document.baseURI).pathname}var HC=["alt","control","meta","shift"],e1={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},t1={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},zC=(()=>{class t extends Nl{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,i,r,o){let a=t.parseEventName(i),s=t.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>xn().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(i.pop()),a="",s=i.indexOf("code");if(s>-1&&(i.splice(s,1),a="code."),HC.forEach(c=>{let d=i.indexOf(c);d>-1&&(i.splice(d,1),a+=c+".")}),a+=o,i.length!=0||o.length===0)return null;let l={};return l.domEventName=r,l.fullKey=a,l}static matchEventFullKeyCode(e,i){let r=e1[e.key]||e.key,o="";return i.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),HC.forEach(a=>{if(a!==r){let s=t1[a];s(e)&&(o+=a+".")}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||t)(H(U))};static \u0275prov=de({token:t,factory:t.\u0275fac})}return t})();async function Ub(t,n,e){let i=_({rootComponent:t},n1(n,e));return xC(i)}function n1(t,n){return{platformRef:n?.platformRef,appProviders:[...s1,...t?.providers??[]],platformProviders:a1}}function i1(){em.makeCurrent()}function r1(){return new Lt}function o1(){return Ag(document),document}var a1=[{provide:so,useValue:Fb},{provide:Qd,useValue:i1,multi:!0},{provide:U,useFactory:o1}];var s1=[{provide:Us,useValue:"root"},{provide:Lt,useFactory:r1},{provide:Ju,useClass:Zu,multi:!0},{provide:Ju,useClass:zC,multi:!0},zb,{provide:fo,useClass:Bb},{provide:Bb,useExisting:fo},jb,{provide:bt,useExisting:zb},[]];var Ai=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[e,i]of n.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,n.normalizedNames.get(e))}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let i=n.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(n.name,e);let r=n.op==="a"?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case"d":let o=n.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let i=n.toLowerCase();this.maybeSetNormalizedName(n,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(n,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=n.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(n,r)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var nm=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},im=class{encodeKey(n){return UC(n)}encodeValue(n){return UC(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function l1(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(r=>{let o=r.indexOf("="),[a,s]=o==-1?[n.decodeKey(r),""]:[n.decodeKey(r.slice(0,o)),n.decodeValue(r.slice(o+1))],l=e.get(a)||[];l.push(s),e.set(a,l)}),e}var c1=/[&+#]/g;function UC(t){return encodeURI(t).replace(c1,encodeURIComponent)}function tm(t){return`${t}`}var Ri=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new im,n.fromString){if(n.fromObject)throw new M(2805,!1);this.map=l1(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let i=n.fromObject[e],r=Array.isArray(i)?i.map(tm):[tm(i)];this.map.set(e,r)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(i=>{let r=n[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:"a"})}):e.push({param:i,value:r,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,e]of this.cloneFrom.map.entries())this.map.set(n,e);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=n.op==="a"?(this.map.get(n.param)||[]).slice():[];e.push(tm(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let i=(this.map.get(n.param)||[]).slice(),r=i.indexOf(tm(n.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(n.param,i):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function d1(t){switch(t){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function $C(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function WC(t){return typeof Blob<"u"&&t instanceof Blob}function GC(t){return typeof FormData<"u"&&t instanceof FormData}function u1(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var $b="Content-Type",qC="Accept",ZC="text/plain",XC="application/json",m1=`${XC}, ${ZC}, */*`,Na=class t{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,i,r){this.url=e,this.method=n.toUpperCase();let o;if(d1(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new M(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Ai,this.context??=new nm,!this.params)this.params=new Ri,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let d=s.indexOf("?"),m=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+m+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||$C(this.body)||WC(this.body)||GC(this.body)||u1(this.body)?this.body:this.body instanceof Ri?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||GC(this.body)?null:WC(this.body)?this.body.type||null:$C(this.body)?null:typeof this.body=="string"?ZC:this.body instanceof Ri?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?XC:null}clone(n={}){let e=n.method||this.method,i=n.url||this.url,r=n.responseType||this.responseType,o=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,d=n.credentials||this.credentials,m=n.referrer??this.referrer,p=n.integrity||this.integrity,f=n.referrerPolicy||this.referrerPolicy,b=n.transferCache??this.transferCache,C=n.timeout??this.timeout,E=n.body!==void 0?n.body:this.body,N=n.withCredentials??this.withCredentials,q=n.reportProgress??this.reportProgress,Qe=n.reportUploadProgress??this.reportUploadProgress,In=n.reportDownloadProgress??this.reportDownloadProgress,en=n.headers||this.headers,kn=n.params||this.params,Rr=n.context??this.context;return n.setHeaders!==void 0&&(en=Object.keys(n.setHeaders).reduce((Yi,Yn)=>Yi.set(Yn,n.setHeaders[Yn]),en)),n.setParams&&(kn=Object.keys(n.setParams).reduce((Yi,Yn)=>Yi.set(Yn,n.setParams[Yn]),kn)),new t(e,i,E,{params:kn,headers:en,context:Rr,reportProgress:q,reportUploadProgress:Qe,reportDownloadProgress:In,responseType:r,withCredentials:N,transferCache:b,keepalive:o,cache:s,priority:a,timeout:C,mode:l,redirect:c,credentials:d,referrer:m,integrity:p,referrerPolicy:f})}},yo=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(yo||{}),Ta=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,i="OK"){this.headers=n.headers||new Ai,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||i,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},rm=class t extends Ta{constructor(n={}){super(n)}type=yo.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},Ol=class t extends Ta{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=yo.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},vo=class extends Ta{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},f1=200;var p1=/^\)\]\}',?\n/,H7=1024*1024,QC=new y("",{factory:()=>null}),Ra=(()=>{class t{fetchImpl=u(Gb,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=u(j);destroyRef=u(dt);maxResponseSize=u(QC);handle(e){return new re(i=>{let r=new AbortController,o=!1,a={next:l=>{l.type===yo.Response&&(o=!0),i.next(l)},error:l=>{o=!0,i.error(l)},complete:()=>{o=!0,i.complete()}};this.doRequest(e,r.signal,a).then(qb,l=>a.error(new vo({error:l})));let s;return e.timeout&&(s=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s!==void 0&&clearTimeout(s),!o&&!r.signal.aborted&&r.abort()}})}async doRequest(e,i,r){let o=this.createRequestInit(e),a;try{let E=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,_({signal:i},o)));h1(E),r.next({type:yo.Sent}),a=await E}catch(E){r.error(new vo({error:E,status:E.status??0,statusText:E.statusText,url:e.urlWithParams,headers:E.headers}));return}let s=new Ai(a.headers),l=a.statusText,c=a.url||e.urlWithParams,d=a.status,m=null,p=e.reportProgress||e.reportDownloadProgress;if(p&&r.next(new rm({headers:s,status:d,statusText:l,url:c})),a.body){let E=a.headers.get($b)??"",N=a.headers.get("content-length"),q=N!==null?Number(N):NaN;this.maxResponseSize!==null&&Number.isFinite(q)&&q>this.maxResponseSize&&(await a.body.cancel(),YC(this.maxResponseSize));let Qe=[],In=a.body.getReader(),en=0,kn,Rr,Yi=typeof Zone<"u"&&Zone.current,Yn=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await In.cancel(),Yn=!0;break}let{done:ke,value:S}=await In.read();if(ke)break;if(Qe.push(S),en+=S.length,this.maxResponseSize!==null&&en>this.maxResponseSize&&(await In.cancel(),YC(this.maxResponseSize)),p){Rr=e.responseType==="text"?(Rr??"")+(kn??=KC(E)).decode(S,{stream:!0}):void 0;let Ae=()=>r.next({type:yo.DownloadProgress,total:Number.isFinite(q)?q:void 0,loaded:en,partialText:Rr});Yi?Yi.run(Ae):Ae()}}}),Yn){r.complete();return}let me=this.concatChunks(Qe,en);try{m=this.parseBody(e,me,E,d)}catch(ke){r.error(new vo({error:ke,headers:new Ai(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}d===0&&(d=m?f1:0);let f=d>=200&&d<300,b=a.redirected,C=a.type;f?(r.next(new Ol({body:m,headers:s,status:d,statusText:l,url:c,redirected:b,responseType:C})),r.complete()):r.error(new vo({error:m,headers:s,status:d,statusText:l,url:c,redirected:b,responseType:C}))}parseBody(e,i,r,o){switch(e.responseType){case"json":let a=new TextDecoder().decode(i).replace(p1,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return KC(r).decode(i);case"blob":return new Blob([i],{type:r});case"arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new M(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((o,a)=>i[o]=a.join(",")),e.headers.has(qC)||(i[qC]=m1),!e.headers.has($b)){let o=e.detectContentTypeHeader();o!==null&&(i[$b]=o)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Gb=class{};function qb(){}function h1(t){t.then(qb,qb)}function YC(t){throw new M(-2825,!1)}var g1=/charset=\s*["']?([^;"'\s]+)["']?/i;function KC(t){let n=t.match(g1);if(n!==null)try{return new TextDecoder(n[1])}catch{}return new TextDecoder}var b1=new y("",{factory:()=>!0}),v1="XSRF-TOKEN",y1=new y("",{factory:()=>v1}),_1="X-XSRF-TOKEN",x1=new y("",{factory:()=>_1}),w1=(()=>{class t{cookieName=u(y1);doc=u(U);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=kl(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),JC=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=H(w1),r},providedIn:"root"})}return t})();function eS(t,n){if(!u(b1)||t.method==="GET"||t.method==="HEAD")return n(t);try{let r=u(Ma).href,{origin:o}=new URL(r),{origin:a}=new URL(t.url,o);if(o!==a)return n(t)}catch{return n(t)}let e=u(JC).getToken(),i=u(x1);return e!=null&&!t.headers.has(i)&&(t=t.clone({headers:t.headers.set(i,e)})),n(t)}function C1(t,n){return n(t)}function S1(t,n,e){return(i,r)=>yt(e,()=>n(i,o=>t(o,r)))}var tS=new y("",{factory:()=>[eS]}),nS=new y(""),iS=new y("",{factory:()=>!0});var am=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=H(Ra),r},providedIn:"root"})}return t})();var om=(()=>{class t{backend;injector;chain=null;pendingTasks=u(Qs);contributeToStability=u(iS);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(sm,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(nS,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(tS),...a]));this.chain=s.reduceRight((l,c)=>S1(l,c,this.injector),C1)}let i=this.chain;if(this.contributeToStability){let r=this.pendingTasks.add();return be(()=>i(e,o=>this.backend.handle(o))).pipe(Xn(r))}else return be(()=>i(e,r=>this.backend.handle(r)))}static \u0275fac=function(i){return new(i||t)(H(am),H(Le))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),sm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=H(om),r},providedIn:"root"})}return t})();function Wb(t,n){return _({body:n},t)}var si=(()=>{class t{handler;constructor(e){this.handler=e}request(e,i,r={}){let o;if(e instanceof Na)o=e;else{let l;r.headers instanceof Ai?l=r.headers:l=new Ai(r.headers);let c;r.params&&(r.params instanceof Ri?c=r.params:c=new Ri({fromObject:r.params})),o=new Na(e,i,r.body!==void 0?r.body:null,{headers:l,context:r.context,params:c,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=K(o).pipe(Qo(l=>this.handler.handle(l)));if(e instanceof Na||r.observe==="events")return a;let s=a.pipe(Se(l=>l instanceof Ol));switch(r.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(oe(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new M(2806,!1);return l.body}));case"blob":return s.pipe(oe(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new M(2807,!1);return l.body}));case"text":return s.pipe(oe(l=>{if(l.body!==null&&typeof l.body!="string")throw new M(2808,!1);return l.body}));default:return s.pipe(oe(l=>l.body))}case"response":return s;default:throw new M(2809,!1)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new Ri().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,Wb(r,i))}post(e,i,r={}){return this.request("POST",e,Wb(r,i))}put(e,i,r={}){return this.request("PUT",e,Wb(r,i))}static \u0275fac=function(i){return new(i||t)(H(sm))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Yb=(function(t){return t[t.Interceptors=0]="Interceptors",t[t.LegacyInterceptors=1]="LegacyInterceptors",t[t.CustomXsrfConfiguration=2]="CustomXsrfConfiguration",t[t.NoXsrfProtection=3]="NoXsrfProtection",t[t.JsonpSupport=4]="JsonpSupport",t[t.RequestsMadeViaParent=5]="RequestsMadeViaParent",t[t.Fetch=6]="Fetch",t[t.Xhr=7]="Xhr",t})(Yb||{});function D1(t,n){return{\u0275kind:t,\u0275providers:n}}function Kb(...t){let n=[si,Ra,om,{provide:sm,useExisting:om},{provide:am,useFactory:()=>u(Ra)},{provide:tS,useValue:eS,multi:!0}];for(let e of t)n.push(...e.\u0275providers);return Rn(n)}function Zb(){return D1(Yb.Fetch,[Ra,{provide:am,useExisting:Ra}])}var rS=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(i){return new(i||t)(H(U))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Fl=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=de({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=H(E1),r},providedIn:"root"})}return t})(),E1=(()=>{class t extends Fl{_doc=u(U);sanitize(e,i){if(i==null)return null;switch(e){case Ie.NONE:return i;case Ie.HTML:return Mi(i,"HTML")?cn(i):Bg(this._doc,String(i)).toString();case Ie.STYLE:return Mi(i,"Style")?cn(i):i;case Ie.SCRIPT:if(Mi(i,"Script"))return cn(i);throw new M(5200,!1);case Ie.URL:return Mi(i,"URL")?cn(i):dl(String(i));case Ie.RESOURCE_URL:if(Mi(i,"ResourceURL"))return cn(i);throw new M(-5201,!1);default:throw new M(5202,!1)}}bypassSecurityTrustHtml(e){return Fg(e)}bypassSecurityTrustStyle(e){return Pg(e)}bypassSecurityTrustScript(e){return Lg(e)}bypassSecurityTrustUrl(e){return Vg(e)}bypassSecurityTrustResourceUrl(e){return jg(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var he="primary",Zl=Symbol("RouteTitle"),nv=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function xo(t){return new nv(t)}function Xb(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function fS(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let l={},c=t.slice(0,i.length);return Xb(i,c,l)?{consumed:c,posParams:l}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let s={};return!Xb(o,t.slice(0,o.length),s)||!Xb(a,t.slice(t.length-a.length),s)?null:{consumed:t,posParams:s}}function pm(t){return new Promise((n,e)=>{t.pipe(gi()).subscribe({next:i=>n(i),error:i=>e(i)})})}function I1(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!ci(t[e],n[e]))return!1;return!0}function ci(t,n){let e=t?iv(t):void 0,i=n?iv(n):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let o=0;o<e.length;o++)if(r=e[o],!pS(t[r],n[r]))return!1;return!0}function iv(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function pS(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function k1(t){return t.length>0?t[t.length-1]:null}function Eo(t){return Hr(t)?t:Ni(t)?Je(Promise.resolve(t)):K(t)}function hS(t){return Hr(t)?pm(t):Promise.resolve(t)}var N1={exact:vS,subset:yS},gS={exact:T1,subset:R1,ignored:()=>!0},bS={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},hm={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function rv(t,n,e){let i=_(_({},hm),e||{});return N1[i.paths](t.root,n.root,i.matrixParams)&&gS[i.queryParams](t.queryParams,n.queryParams)&&!(i.fragment==="exact"&&t.fragment!==n.fragment)}function T1(t,n){return ci(t,n)}function vS(t,n,e){if(!_o(t.segments,n.segments)||!um(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!t.children[i]||!vS(t.children[i],n.children[i],e))return!1;return!0}function R1(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>pS(t[e],n[e]))}function yS(t,n,e){return _S(t,n,n.segments,e)}function _S(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!_o(r,e)||n.hasChildren()||!um(r,e,i))}else if(t.segments.length===e.length){if(!_o(t.segments,e)||!um(t.segments,e,i))return!1;for(let r in n.children)if(!t.children[r]||!yS(t.children[r],n.children[r],i))return!1;return!0}else{let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!_o(t.segments,r)||!um(t.segments,r,i)||!t.children[he]?!1:_S(t.children[he],n,o,i)}}function um(t,n,e){return n.every((i,r)=>gS[e](t[r].parameters,i.parameters))}var un=class{root;queryParams;fragment;_queryParamMap;constructor(n=new Re([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=xo(this.queryParams),this._queryParamMap}toString(){return P1.serialize(this)}},Re=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return mm(this)}},vr=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=xo(this.parameters),this._parameterMap}toString(){return wS(this)}};function A1(t,n){return _o(t,n)&&t.every((e,i)=>ci(e.parameters,n[i].parameters))}function _o(t,n){return t.length!==n.length?!1:t.every((e,i)=>e.path===n[i].path)}function O1(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===he&&(e=e.concat(n(r,i)))}),Object.entries(t.children).forEach(([i,r])=>{i!==he&&(e=e.concat(n(r,i)))}),e}var Ba=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>new yr})}return t})(),yr=class{parse(n){let e=new av(n);return new un(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${Pl(n.root,!0)}`;F1(e)&&(e="/");let i=j1(n.queryParams),r=typeof n.fragment=="string"?`#${L1(n.fragment)}`:"";return`${e}${i}${r}`}},aS="http://fake";function F1(t){try{let n=new URL(t,aS);return n.origin!==aS||n.pathname.startsWith("//")}catch{return!0}}var P1=new yr;function mm(t){return t.segments.map(n=>wS(n)).join("/")}function Pl(t,n){if(!t.hasChildren())return mm(t);if(n){let e=t.children[he]?Pl(t.children[he],!1):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==he&&i.push(`${r}:${Pl(o,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{let e=O1(t,(i,r)=>r===he?[Pl(t.children[he],!1)]:[`${r}:${Pl(i,!1)}`]);return Object.keys(t.children).length===1&&t.children[he]!=null?`${mm(t)}/${e[0]}`:`${mm(t)}/(${e.join("//")})`}}function xS(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function cm(t){return xS(t).replace(/%3B/gi,";")}function L1(t){return encodeURI(t)}function ov(t){return xS(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function fm(t){return decodeURIComponent(t)}function sS(t){return fm(t.replace(/\+/g,"%20"))}function wS(t){return`${ov(t.path)}${V1(t.parameters)}`}function V1(t){return Object.entries(t).map(([n,e])=>`;${ov(n)}=${ov(e)}`).join("")}function j1(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${cm(e)}=${cm(r)}`).join("&"):`${cm(e)}=${cm(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var Qb=1073741824;function gm(t,n,e){Number(n)>=32&&!Object.hasOwn(t,Qb)&&(t[Qb]=e,delete t[Qb]),t[n]=e}var B1=/^[^\/()?;#]+/;function Jb(t){let n=t.match(B1);return n?n[0]:""}var H1=/^[^\/()?;=#]+/;function z1(t){let n=t.match(H1);return n?n[0]:""}var U1=/^[^=?&#]+/;function $1(t){let n=t.match(U1);return n?n[0]:""}var W1=/^[^&#]+/;function G1(t){let n=t.match(W1);return n?n[0]:""}var av=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new Re([],{}):new Re([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new M(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(e.length>0||Object.keys(i).length>0)&&(r[he]=new Re(e,i)),r}parseSegment(){let n=Jb(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new M(4009,!1);return this.capture(n),new vr(fm(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=z1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=Jb(this.remaining);r&&(i=r,this.capture(i))}gm(n,fm(e),fm(i))}parseQueryParam(n){let e=$1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let a=G1(this.remaining);a&&(i=a,this.capture(i))}let r=sS(e),o=sS(i);if(Object.hasOwn(n,r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=Jb(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new M(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=he);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[he]?s[he]:new Re([],s);gm(i,a??he,l),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new M(4011,!1)}};function CS(t){return t.segments.length>0?new Re([],{[he]:t}):t}function SS(t){let n=Object.create(null);for(let[i,r]of Object.entries(t.children)){let o=SS(r);if(i===he&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))gm(n,a,s);else(o.segments.length>0||o.hasChildren())&&gm(n,i,o)}let e=new Re(t.segments,n);return q1(e)}function q1(t){if(t.numberOfChildren===1&&t.children[he]){let n=t.children[he];return new Re(t.segments.concat(n.segments),n.children)}return t}function _r(t){return t instanceof un}function DS(t,n,e=null,i=null,r=new yr){let o=ES(t);return MS(o,n,e,i,r)}function ES(t){let n;function e(o){let a={};for(let l of o.children){let c=e(l);a[l.outlet]=c}let s=new Re(o.url,a);return o===t&&(n=s),s}let i=e(t.root),r=CS(i);return n??r}function MS(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return ev(o,o,o,e,i,r);let a=Y1(n);if(a.toRoot())return ev(o,o,new Re([],{}),e,i,r);let s=K1(a,o,t),l=s.processChildren?Vl(s.segmentGroup,s.index,a.commands):kS(s.segmentGroup,s.index,a.commands);return ev(o,s.segmentGroup,l,e,i,r)}function bm(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function zl(t){return typeof t=="object"&&t!=null&&t.outlets}function lS(t,n,e){t||="\u0275";let i=new un;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function ev(t,n,e,i,r,o){let a={};for(let[c,d]of Object.entries(i??{}))a[c]=Array.isArray(d)?d.map(m=>lS(c,m,o)):lS(c,d,o);let s;t===n?s=e:s=IS(t,n,e);let l=CS(SS(s));return new un(l,a,r)}function IS(t,n,e){let i=Object.create(null);return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=IS(o,n,e)}),new Re(t.segments,i)}var vm=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&bm(i[0]))throw new M(4003,!1);let r=i.find(zl);if(r&&r!==k1(i))throw new M(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function Y1(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new vm(!0,0,t);let n=0,e=!1,i=t.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([l,c])=>{s[l]=typeof c=="string"?c.split("/"):c}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,l)=>{l==0&&s==="."||(l==0&&s===""?e=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new vm(e,n,i)}var Oa=class{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i}};function K1(t,n,e){if(t.isAbsolute)return new Oa(n,!0,0);if(!e)return new Oa(n,!1,NaN);if(e.parent===null)return new Oa(e,!0,0);let i=bm(t.commands[0])?0:1,r=e.segments.length-1+i;return Z1(e,r,t.numberOfDoubleDots)}function Z1(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new M(4005,!1);r=i.segments.length}return new Oa(i,!1,r-o)}function X1(t){return zl(t[0])?t[0].outlets:{[he]:t}}function kS(t,n,e){if(t??=new Re([],{}),t.segments.length===0&&t.hasChildren())return Vl(t,n,e);let i=Q1(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new Re(t.segments.slice(0,i.pathIndex),{});return o.children[he]=new Re(t.segments.slice(i.pathIndex),t.children),Vl(o,0,r)}else return i.match&&r.length===0?new Re(t.segments,{}):i.match&&!t.hasChildren()?sv(t,n,e):i.match?Vl(t,0,r):sv(t,n,e)}function Vl(t,n,e){if(e.length===0)return new Re(t.segments,{});{let i=X1(e),r=Object.create(null);if(Object.keys(i).some(o=>o!==he)&&t.children[he]&&t.numberOfChildren===1&&t.children[he].segments.length===0){let o=Vl(t.children[he],n,e);return new Re(t.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=kS(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new Re(t.segments,r)}}function Q1(t,n,e){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let a=t.segments[r],s=e[i];if(zl(s))break;let l=`${s}`,c=i<e.length-1?e[i+1]:null;if(r>0&&l===void 0)break;if(l&&c&&typeof c=="object"&&c.outlets===void 0){if(!dS(l,c,a))return o;i+=2}else{if(!dS(l,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function sv(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(zl(o)){let l=J1(o.outlets);return new Re(i,l)}if(r===0&&bm(e[0])){let l=t.segments[n];i.push(new vr(l.path,cS(e[0]))),r++;continue}let a=zl(o)?o.outlets[he]:`${o}`,s=r<e.length-1?e[r+1]:null;a&&s&&bm(s)?(i.push(new vr(a,cS(s))),r+=2):(i.push(new vr(a,{})),r++)}return new Re(i,{})}function J1(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=sv(new Re([],{}),0,i))}),n}function cS(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function dS(t,n,e){return t==e.path&&ci(n,e.parameters)}var ym=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new wo(this.rootInjector)}resetChildren(){this.children=new wo(this.rootInjector)}},wo=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new ym(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(H(Le))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),_m=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=lv(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=lv(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=cv(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return cv(n,this._root).map(e=>e.value)}};function lv(t,n){if(t===n.value)return n;for(let e of n.children){let i=lv(t,e);if(i)return i}return null}function cv(t,n){if(t===n.value)return[n];for(let e of n.children){let i=cv(t,e);if(i.length)return i.unshift(n),i}return[]}var qt=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function Aa(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var Ul=class extends _m{snapshot;constructor(n,e){super(n),this.snapshot=e,yv(this,n)}toString(){return this.snapshot.toString()}};function NS(t,n){let e=eF(t,n),i=new We([new vr("",{})]),r=new We({}),o=new We({}),a=new We({}),s=new We(""),l=new Oi(i,r,a,s,o,he,t,e.root);return l.snapshot=e.root,new Ul(new qt(l,[]),e)}function eF(t,n){let e={},i={},r={},a=new Pa([],e,r,"",i,he,t,null,{},n);return new $l("",new qt(a,[]))}var Oi=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,i,r,o,a,s,l){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(oe(c=>c[Zl]))??K(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(oe(n=>xo(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(oe(n=>xo(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}},tF="always";function vv(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:Object.keys(t.params).length===0?n.params:Object.freeze(_(_({},n.params),t.params)),data:Object.freeze(_(_({},n.data),t.data)),resolve:_(_(_(_({},t.data),n.data),r?.data),t._resolvedData)}:i={params:Object.freeze(_({},t.params)),data:Object.freeze(_({},t.data)),resolve:_(_({},t.data),t._resolvedData??{})},r&&RS(r)&&(i.resolve[Zl]=r.title),i}var Pa=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[Zl]}constructor(n,e,i,r,o,a,s,l,c,d){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=l,this._resolve=c,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=xo(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=xo(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${e}')`}},$l=class extends _m{url;constructor(n,e){super(e),this.url=n,yv(this,e)}toString(){return TS(this._root)}};function yv(t,n){n.value._routerState=t,n.children.forEach(e=>yv(t,e))}function TS(t){let n=t.children.length>0?` { ${t.children.map(TS).join(", ")} } `:"";return`${t.value}${n}`}function tv(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,ci(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),ci(n.params,e.params)||t.paramsSubject.next(e.params),I1(n.url,e.url)||t.urlSubject.next(e.url),ci(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function dv(t,n){let e=ci(t.params,n.params)&&A1(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||dv(t.parent,n.parent))}function RS(t){return typeof t.title=="string"||t.title===null}var AS=new y(""),Xl=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=he;activateEvents=new z;deactivateEvents=new z;attachEvents=new z;detachEvents=new z;routerOutletData=Qt();parentContexts=u(wo);location=u(Ze);changeDetector=u(Pe);inputBinder=u(Am,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new M(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new M(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new M(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,i){if(this.isActivated)throw new M(4013,!1);this._activatedRoute=e;let r=this.location,a=e.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,l=new uv(e,s,r.injector,this.routerOutletData);this.activated=r.createComponent(a,{index:r.length,injector:l,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Te]})}return t})(),uv=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r}get(n,e){return n===Oi?this.route:n===wo?this.childContexts:n===AS?this.outletData:this.parent.get(n,e)}},Am=new y("");var _v=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&Ce(0,"router-outlet")},dependencies:[Xl],encapsulation:2,changeDetection:1})}return t})();function xv(t){let n=t.children&&t.children.map(xv),e=n?ne(_({},t),{children:n}):_({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==he&&(e.component=_v),e}var jl="imperative",Et=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(Et||{}),mn=class{id;url;constructor(n,e){this.id=n,this.url=e}},Co=class extends mn{type=Et.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},di=class extends mn{urlAfterRedirects;type=Et.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Ot=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(Ot||{}),Wl=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(Wl||{}),wn=class extends mn{reason;code;type=Et.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function OS(t){return t instanceof wn&&(t.code===Ot.Redirect||t.code===Ot.SupersededByNewNavigation)}var Fi=class extends mn{reason;code;type=Et.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}},So=class extends mn{error;target;type=Et.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},Gl=class extends mn{urlAfterRedirects;state;type=Et.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},xm=class extends mn{urlAfterRedirects;state;type=Et.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},wm=class extends mn{urlAfterRedirects;state;shouldActivate;type=Et.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},Cm=class extends mn{urlAfterRedirects;state;type=Et.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Sm=class extends mn{urlAfterRedirects;state;type=Et.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Dm=class{route;type=Et.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},Em=class{route;type=Et.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},Mm=class{snapshot;type=Et.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Im=class{snapshot;type=Et.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},km=class{snapshot;type=Et.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Nm=class{snapshot;type=Et.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var La=class{},ql=class{},Va=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function nF(t){return!(t instanceof La)&&!(t instanceof Va)&&!(t instanceof ql)}function iF(t,n,e){let i=new Set,r=Yl(t,n._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new Ul(r,n)}}function Yl(t,n,e,i){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let r=e.value;r._setPending(n.value);let o=rF(t,n,e,i);return new qt(r,o)}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let s=a.route;return s.value._setPending(n.value),s.children=n.children.map(l=>Yl(t,l,void 0,i)),s}}let r=oF(n.value);r._setPending(n.value),i.add(r);let o=n.children.map(a=>Yl(t,a,void 0,i));return new qt(r,o)}}function rF(t,n,e,i){return n.children.map(r=>{for(let o of e.children)if(t.shouldReuseRoute(r.value,o.value.snapshot))return Yl(t,r,o,i);return Yl(t,r,void 0,i)})}function oF(t){return new Oi(new We(t.url),new We(t.params),new We(t.queryParams),new We(t.fragment),new We(t.data),t.outlet,t.component,t)}var Do=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(n,e){super(),this.redirectTo=n,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}},FS="ngNavigationCancelingError";function Bl(t,n){let{redirectTo:e,navigationBehaviorOptions:i}=_r(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=PS(!1,Ot.Redirect);return r.url=e,r.navigationBehaviorOptions=i,r}function PS(t,n){let e=new Error(`NavigationCancelingError: ${t||""}`);return e[FS]=!0,e.cancellationCode=n,e}function aF(t){return LS(t)&&_r(t.url)}function LS(t){return!!t&&t[FS]}var mv=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),tv(this.futureState.root),this.activateChildRoutes(e,i,n)}deactivateChildRoutes(n,e,i){let r=Aa(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Aa(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.contexts;i.resetChildren(),this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Aa(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,i){let r=Aa(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new Nm(o.value.snapshot))}),n.children.length&&this.forwardEvent(new Im(n.value.snapshot))}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(tv(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),tv(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},Tm=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},Fa=class{component;route;constructor(n,e){this.component=n,this.route=e}};function sF(t,n,e){let i=t._root,r=n?n._root:null;return Ll(i,r,e,[i.value])}function lF(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ha(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!Kp(t)?t:n.get(t):i}function Ll(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=Aa(n);return t.children.forEach(a=>{cF(a,o[a.value.outlet],e,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>Hl(s,e.getContext(a),e,r)),r}function cF(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,s=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let l=dF(a,o,o.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new Tm(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?Ll(t,n,s?s.children:null,i,r):Ll(t,n,e,i,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new Fa(s.outlet.component,a))}else a&&Hl(n,s,e,r),r.canActivateChecks.push(new Tm(i)),o.component?Ll(t,null,s?s.children:null,i,r):Ll(t,null,e,i,r);return r}function dF(t,n,e){if(typeof e=="function")return yt(n._environmentInjector,()=>e(t,n));switch(e){case"pathParamsChange":return!_o(t.url,n.url);case"pathParamsOrQueryParamsChange":return!_o(t.url,n.url)||!ci(t.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!dv(t,n)||!ci(t.queryParams,n.queryParams);default:return!dv(t,n)}}function Hl(t,n,e,i){let r=Aa(t),o=t.value;Object.entries(r).forEach(([a,s])=>{o.component?n?Hl(s,n.children.getContext(a),n.children,i):Hl(s,null,null,i):Hl(s,e?e.getContext(a):null,e,i)}),o.component?n&&n.outlet&&n.outlet.isActivated?i.canDeactivateChecks.push(new Fa(n.outlet.component,o)):i.canDeactivateChecks.push(new Fa(null,o)):i.canDeactivateChecks.push(new Fa(null,o))}function Ql(t){return typeof t=="function"}function uF(t){return typeof t=="boolean"}function mF(t){return t&&Ql(t.canLoad)}function fF(t){return t&&Ql(t.canActivate)}function pF(t){return t&&Ql(t.canActivateChild)}function hF(t){return t&&Ql(t.canDeactivate)}function gF(t){return t&&Ql(t.canMatch)}function VS(t){return t instanceof zr||t?.name==="EmptyError"}var dm=Symbol("INITIAL_VALUE");function ja(){return pt(t=>nn(t.map(n=>n.pipe(xt(1),wt(dm)))).pipe(oe(n=>{for(let e of n)if(e!==!0){if(e===dm)return dm;if(e===!1||bF(e))return e}return!0}),Se(n=>n!==dm),xt(1)))}function bF(t){return _r(t)||t instanceof Do}function jS(t){return new re(n=>{if(t.aborted){n.next(),n.complete();return}let e=()=>{n.next(),n.complete()};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function BS(t){return xe(jS(t))}function vF(t){return $t(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?K(ne(_({},n),{guardsResult:!0})):yF(o,e,i).pipe($t(a=>a&&uF(a)?_F(e,r,t):K(a)),oe(a=>ne(_({},n),{guardsResult:a})))})}function yF(t,n,e){return Je(t).pipe($t(i=>DF(i.component,i.route,e,n)),gi(i=>i!==!0,!0))}function _F(t,n,e){return Je(n).pipe(Qo(i=>nr(wF(i.route.parent,e),xF(i.route,e),SF(t,i.path),CF(t,i.route))),gi(i=>i!==!0,!0))}function xF(t,n){return t!==null&&n&&n(new km(t)),K(!0)}function wF(t,n){return t!==null&&n&&n(new Mm(t)),K(!0)}function CF(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return K(!0);let i=e.map(r=>Ur(()=>{let o=n._environmentInjector,a=Ha(r,o),s=fF(a)?a.canActivate(n,t):yt(o,()=>a(n,t));return Eo(s).pipe(gi())}));return K(i).pipe(ja())}function SF(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>lF(o)).filter(o=>o!==null).map(o=>Ur(()=>{let a=o.guards.map(s=>{let l=o.node._environmentInjector,c=Ha(s,l),d=pF(c)?c.canActivateChild(e,t):yt(l,()=>c(e,t));return Eo(d).pipe(gi())});return K(a).pipe(ja())}));return K(r).pipe(ja())}function DF(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return K(!0);let o=r.map(a=>{let s=n._environmentInjector,l=Ha(a,s),c=hF(l)?l.canDeactivate(t,n,e,i):yt(s,()=>l(t,n,e,i));return Eo(c).pipe(gi())});return K(o).pipe(ja())}function EF(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return K(!0);let a=o.map(s=>{let l=Ha(s,t),c=mF(l)?l.canLoad(n,e):yt(t,()=>l(n,e)),d=Eo(c);return r?d.pipe(BS(r)):d});return K(a).pipe(ja(),HS(i))}function HS(t){return Yc(Ct(n=>{if(typeof n!="boolean")throw Bl(t,n)}),oe(n=>n===!0))}function MF(t,n,e,i,r,o){let a=n.canMatch;if(!a||a.length===0)return K(!0);let s=a.map(l=>{let c=Ha(l,t),d=gF(c)?c.canMatch(n,e,r):yt(t,()=>c(n,e,r));return Eo(d).pipe(BS(o))});return K(s).pipe(ja(),HS(i))}var li=class t extends Error{name="NoMatch";segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}},Kl=class t extends Error{urlTree;name="AbsoluteRedirect";constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function IF(t){throw new M(4e3,!1)}function kF(t){throw PS(!1,Ot.GuardRejected)}var fv=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[he])throw IF(`${n.redirectTo}`);r=r.children[he]}}async applyRedirectCommands(n,e,i,r,o){let a=await NF(e,r,o);if(a instanceof un)throw new Kl(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);if(a[0]==="/")throw new Kl(s);return s}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new un(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=e[s]}else i[r]=o}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),a=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{a[s]=this.createSegmentGroup(n,l,i,r)}),new Re(o,a)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new M(4001,!1);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++}return n}};function NF(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return pm(Eo(yt(e,()=>i(n))))}function TF(t,n){return t.providers&&!t._injector&&(t._injector=bl(t.providers,n,`Route: ${t.path}`)),t._injector??n}function Un(t){return t.outlet||he}function RF(t,n){let e=t.filter(i=>Un(i)===n);return e.push(...t.filter(i=>Un(i)!==n)),e}var pv={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function zS(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function AF(t,n,e,i,r,o,a){let s=US(t,n,e);if(!s.matched)return K(s);let l=zS(o(s));return i=TF(n,i),MF(i,n,e,r,l,a).pipe(oe(c=>c===!0?s:_({},pv)))}function US(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?_({},pv):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||fS)(e,t,n);if(!r)return _({},pv);let o={};Object.entries(r.posParams??{}).forEach(([s,l])=>{o[s]=l.path});let a=r.consumed.length>0?_(_({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function uS(t,n,e,i,r){return e.length>0&&PF(t,e,i,r)?{segmentGroup:new Re(n,FF(i,new Re(e,t.children))),slicedSegments:[]}:e.length===0&&LF(t,e,i)?{segmentGroup:new Re(t.segments,OF(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new Re(t.segments,t.children),slicedSegments:e}}function OF(t,n,e,i){let r={};for(let o of e)if(Om(t,n,o)&&!i[Un(o)]){let a=new Re([],{});r[Un(o)]=a}return _(_({},i),r)}function FF(t,n){let e={};e[he]=n;for(let i of t)if(i.path===""&&Un(i)!==he){let r=new Re([],{});e[Un(i)]=r}return e}function PF(t,n,e,i){return e.some(r=>!Om(t,n,r)||!(Un(r)!==he)?!1:!(i!==void 0&&Un(r)===i))}function LF(t,n,e){return e.some(i=>Om(t,n,i))}function Om(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch==="full"?!1:e.path===""}function VF(t,n,e){return n.length===0&&!t.hasChildren()}var hv=class{};async function jF(t,n,e,i,r,o,a,s){return new gv(t,n,e,i,r,a,o,s).recognize()}var BF=31,gv=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,e,i,r,o,a,s,l){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new fv(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(_({},this.urlTree.queryParams))}noMatchError(n){return new M(4002,`'${n.segmentGroup}'`)}async recognize(){let n=uS(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=await this.match(n),r=new qt(i,e),o=new $l("",r),a=DS(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let e=new Pa([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),he,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,he,e),rootSnapshot:e}}catch(i){if(i instanceof Kl)return this.absoluteRedirectCount++,this.absoluteRedirectCount>BF&&(this.allowRedirects=!1),this.urlTree=i.urlTree,this.queryParams=Object.freeze(_({},this.urlTree.queryParams)),this.match(i.urlTree.root);throw i instanceof li?this.noMatchError(i):i}}async processSegmentGroup(n,e,i,r,o){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let a=await this.processSegment(n,e,i,i.segments,r,!0,o);return a instanceof qt?[a]:[]}async processChildren(n,e,i,r){let o=[];for(let l of Object.keys(i.children))l==="primary"?o.unshift(l):o.push(l);let a=[];for(let l of o){let c=i.children[l],d=RF(e,l),m=await this.processSegment(n,d,c,c.segments,l,!0,r);m instanceof qt&&a.push(m)}let s=$S(a);return HF(s),s}async processSegment(n,e,i,r,o,a,s){for(let l of e)try{return await this.processSegmentAgainstRoute(l._injector??n,e,l,i,r,o,a,s)}catch(c){if(c instanceof li||VS(c))continue;throw c}if(VF(i,r))return new hv;throw new li(i)}async processSegmentAgainstRoute(n,e,i,r,o,a,s,l){if(Un(i)!==a&&(a===he||!Om(r,o,i)||!i.children?.length&&!i.loadChildren||o.length===0&&!r.hasChildren()))throw new li(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,a,l);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,a,l);throw new li(r)}async expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,a,s){let{matched:l,parameters:c,consumedSegments:d,positionalParamSegments:m,remainingSegments:p}=US(e,r,o);if(!l)throw new li(e);let f=this.createSnapshot(n,r,o,c,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let b=await this.applyRedirects.applyRedirectCommands(d,r.redirectTo,m,zS(f),n),C=await this.applyRedirects.lineralizeSegments(r,b);return this.processSegment(n,i,e,C.concat(p),a,!1,s)}createSnapshot(n,e,i,r,o){let a=new Pa(i,r,this.queryParams,this.urlTree.fragment,$F(e),Un(e),e.component??e._loadedComponent??null,e,WF(e),n),s=vv(a,o,this.paramsInheritanceStrategy);return a.params=s.params,a.data=s.data,a}async matchSegmentAgainstRoute(n,e,i,r,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=Qe=>this.createSnapshot(n,i,Qe.consumedSegments,Qe.parameters,a),l=await pm(AF(e,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(e.children={}),!l?.matched)throw new li(e);n=i._injector??n;let{routes:c}=await this.getChildConfig(n,i,r),d=i._loadedInjector??n,{parameters:m,consumedSegments:p,remainingSegments:f}=l,b=this.createSnapshot(n,i,p,m,a),{segmentGroup:C,slicedSegments:E}=uS(e,p,f,c,o),N=Un(i)===o;if(N&&E.length===0&&C.hasChildren()){let Qe=await this.processChildren(d,c,C,b);return new qt(b,Qe)}if(N&&c.length===0&&E.length===0)return new qt(b,[]);let q=await this.processSegment(d,c,C,E,N?he:o,!0,b);if(!N&&!(q instanceof qt))throw new li(e);return new qt(b,q instanceof qt?[q]:[])}async getChildConfig(n,e,i){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await pm(EF(n,e,i,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw kF(e)}return{routes:[],injector:n}}};function HF(t){t.sort((n,e)=>n.value.outlet===he?-1:e.value.outlet===he?1:n.value.outlet.localeCompare(e.value.outlet))}function zF(t){let n=t.value.routeConfig;return n&&n.path===""}function $S(t){let n=[],e=new Set;for(let r of t){if(!zF(r)){n.push(r);continue}let o=n.find(a=>r.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...r.children),e.add(o)):n.push(r)}for(let r of e){let o=$S(r.children);n.push(new qt(r.value,o))}let i=n.filter(r=>!e.has(r));return UF(i),i}function UF(t){let n=Object.create(null);t.forEach(e=>{let i=n[e.value.outlet];if(i){let r=i.url.map(a=>a.toString()).join("/"),o=e.value.url.map(a=>a.toString()).join("/");throw new M(4006,!1)}n[e.value.outlet]=e.value})}function $F(t){return t.data||{}}function WF(t){return t.resolve||{}}function GF(t,n,e,i,r,o,a){return $t(async s=>{let{state:l,tree:c}=await jF(t,n,e,i,s.extractedUrl,r,o,a);return ne(_({},s),{targetSnapshot:l,urlAfterRedirects:c})})}function qF(t){return $t(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return K(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let l of WS(s))o.add(l);let a=0;return Je(o).pipe(Qo(s=>r.has(s)?YF(s,e,t):(s.data=vv(s,s.parent,t).resolve,K(void 0))),Ct(()=>a++),wd(1),$t(s=>a===o.size?K(n):nt))})}function WS(t){let n=t.children.map(e=>WS(e)).flat();return[t,...n]}function YF(t,n,e){let i=t.routeConfig,r=t._resolve;return i?.title!==void 0&&!RS(i)&&(r[Zl]=i.title),Ur(()=>(t.data=vv(t,t.parent,e).resolve,KF(r,t,n).pipe(oe(o=>(t._resolvedData=o,t.data=_(_({},t.data),o),null)))))}function KF(t,n,e){let i=iv(t);if(i.length===0)return K({});let r={};return Je(i).pipe($t(o=>ZF(t[o],n,e).pipe(gi(),Ct(a=>{if(a instanceof Do)throw Bl(new yr,a);r[o]=a}))),wd(1),oe(()=>r),$r(o=>VS(o)?nt:Is(o)))}function ZF(t,n,e){let i=n._environmentInjector,r=Ha(t,i),o=r.resolve?r.resolve(n,e):yt(i,()=>r(n,e));return Eo(o)}var GS=new y("");function bv(t){return pt(n=>{let e=t(n);return e?Je(e).pipe(oe(()=>n)):K(n)})}var wv=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===he);return i}getResolvedTitleForRoute(e){return e.data[Zl]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(qS)})}return t})(),qS=(()=>{class t extends wv{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||t)(H(rS))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),za=new y("",{factory:()=>({})}),Jl=new y(""),YS=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(vb);async loadComponent(e,i){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await hS(yt(e,()=>i.loadComponent())),a=await ZS(Ib(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}})();return this.componentLoaders.set(i,r),r}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await KS(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}})();return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();async function KS(t,n,e,i){let r=await hS(yt(e,()=>t.loadChildren())),o=await ZS(Ib(r)),a;o instanceof Fu||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),i&&i(t);let s,l,c=!1,d;return Array.isArray(a)?(l=a,c=!0):(s=a.create(e).injector,d=a,l=s.get(Jl,[],{optional:!0,self:!0}).flat()),{routes:l.map(xv),injector:s,factory:d}}async function ZS(t){return t}var Fm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(XF)})}return t})(),XF=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),XS=new y("");var QF=()=>{},QS=new y(""),JS=(()=>{class t{currentNavigation=F(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=F(null);events=new D;transitionAbortWithErrorSubject=new D;configLoader=u(YS);environmentInjector=u(Le);destroyRef=u(dt);urlSerializer=u(Ba);rootContexts=u(wo);location=u(br);inputBindingEnabled=u(Am,{optional:!0})!==null;titleStrategy=u(wv);options=u(za,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||tF;urlHandlingStrategy=u(Fm);createViewTransition=u(XS,{optional:!0});navigationErrorHandler=u(QS,{optional:!0});routerResourcesFeature=u(GS,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>K(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new Dm(r)),i=r=>this.events.next(new Em(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;be(()=>{this.transitions?.next(ne(_({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new We(null),this.transitions.pipe(Se(i=>i!==null),pt(i=>{let r=!0,o=!1,a=new AbortController,s=()=>!o&&this.currentTransition?.id===i.id;return K(i).pipe(pt(l=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",Ot.SupersededByNewNavigation),nt;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl=="string"?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:c?ne(_({},c),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!=="reload")return this.events.next(new Fi(l.id,this.urlSerializer.serialize(l.rawUrl),"",Wl.IgnoredSameUrlNavigation)),l.resolve(!1),nt;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return K(l).pipe(pt(p=>(this.events.next(new Co(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?nt:Promise.resolve(p))),GF(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),Ct(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(f=>(f.finalUrl=p.urlAfterRedirects,f)),this.events.next(new ql)}),pt(p=>Je(i.routesRecognizeHandler.deferredHandle??K(void 0)).pipe(oe(()=>p))),Ct(()=>{let p=new Gl(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:p,extractedUrl:f,source:b,restoredState:C,extras:E}=l,N=new Co(p,this.urlSerializer.serialize(f),b,C);this.events.next(N);let q=NS(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=ne(_({},l),{targetSnapshot:q,urlAfterRedirects:f,extras:ne(_({},E),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(Qe=>(Qe.finalUrl=f,Qe)),K(i)}else return this.events.next(new Fi(l.id,this.urlSerializer.serialize(l.extractedUrl),"",Wl.IgnoredByUrlHandlingStrategy)),l.resolve(!1),nt}),oe(l=>{let c=new xm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(c),this.currentTransition=i=ne(_({},l),{guards:sF(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),i}),vF(l=>this.events.next(l)),pt(l=>{if(i.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!="boolean")throw Bl(this.urlSerializer,l.guardsResult);let c=new wm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(c),!s())return nt;if(!l.guardsResult)return this.cancelNavigationTransition(l,"",Ot.GuardRejected),nt;if(l.guards.canActivateChecks.length===0)return K(l);let d=new Cm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(d),!s())return nt;let m=!1;return K(l).pipe(qF(this.paramsInheritanceStrategy),Ct({next:()=>{m=!0;let p=new Sm(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)},complete:()=>{m||this.cancelNavigationTransition(l,"",Ot.NoDataFromResolver)}}))}),bv(l=>{let c=m=>{let p=[];if(m.routeConfig?._loadedComponent)m.component=m.routeConfig?._loadedComponent;else if(m.routeConfig?.loadComponent){let f=m._environmentInjector;p.push(this.configLoader.loadComponent(f,m.routeConfig).then(b=>{m.component=b}))}for(let f of m.children)p.push(...c(f));return p},d=c(l.targetSnapshot.root);return d.length===0?K(l):Je(Promise.all(d).then(()=>l))}),pt(l=>{let{newlyCreatedRoutes:c,state:d}=iF(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=i=l=ne(_({},l),{targetRouterState:d,newlyCreatedRoutes:c}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),K(l)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(l=>l),bv(()=>this.afterPreactivation()),pt(()=>{let{currentSnapshot:l,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,l.root,c.root,i.hasUAVisualTransition);return d?Je(d).pipe(oe(()=>i)):K(i)}),xt(1),pt(l=>{r=!1,this.events.next(new La);let c=i.beforeActivateHandler.deferredHandle;return c?Je(c.then(()=>l)):K(l)}),Ct(l=>{new mv(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s()&&(eD(l.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=QF,c)),this.lastSuccessfulNavigation.set(be(this.currentNavigation)),this.events.next(new di(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),xe(jS(a.signal).pipe(Se(()=>!o&&r),Ct(()=>{this.cancelNavigationTransition(i,a.signal.reason+"",Ot.Aborted)}))),Ct({complete:()=>{o=!0}}),xe(this.transitionAbortWithErrorSubject.pipe(Ct(l=>{throw l}))),Xn(()=>{a.abort(),o||this.cancelNavigationTransition(i,"",Ot.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),$r(l=>{if(o=!0,mS(i),this.destroyed)return i.resolve(!1),nt;if(l instanceof Do&&(l=Bl(this.urlSerializer,l)),LS(l))this.events.next(new wn(i.id,this.urlSerializer.serialize(i.extractedUrl),l.message,l.cancellationCode)),aF(l)?this.events.next(new Va(l.url,l.navigationBehaviorOptions)):i.resolve(!1);else{let c=new So(i.id,this.urlSerializer.serialize(i.extractedUrl),l,i.targetSnapshot??void 0);try{let d=yt(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof Do){let{message:m,cancellationCode:p}=Bl(this.urlSerializer,d);this.events.next(new wn(i.id,this.urlSerializer.serialize(i.extractedUrl),m,p)),this.events.next(new Va(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(c),l}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return nt}))}))}cancelNavigationTransition(e,i,r){mS(e);let o=new wn(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=be(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function JF(t){return t!==jl}function mS(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;eD(t.targetRouterState)}function eD(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var tD=new y("");var nD=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(eP)})}return t})(),Rm=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}},eP=(()=>{class t extends Rm{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Pm=(()=>{class t{urlSerializer=u(Ba);options=u(za,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(br);urlHandlingStrategy=u(Fm);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new un;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,a=r??o;return a instanceof un?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=NS(null,u(Le));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(tP)})}return t})(),tP=(()=>{class t extends Pm{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0},i.hasUAVisualTransition)})})}handleRouterEvent(e,i){e instanceof Co?this.updateStateMemento():e instanceof Fi?this.commitTransition(i):e instanceof Gl?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof La?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof wn?OS(e)?e.code===Ot.Redirect&&this.routerState===i.targetRouterState&&this.resetInternalState(i):this.restoreHistory(i):e instanceof So?this.restoreHistory(i,!0):e instanceof di&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(e)||a){let l=this.browserPageId,c=_(_({},s),this.generateNgRouterState(o,l,i));this.location.replaceState(e,"",c)}else{let l=_(_({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",l)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?_({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):_({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function Cv(t,n){t.events.pipe(Se(e=>e instanceof di||e instanceof wn||e instanceof So||e instanceof Fi),oe(e=>e instanceof di||e instanceof Fi?0:(e instanceof wn?e.code===Ot.Redirect||e.code===Ot.SupersededByNewNavigation:!1)?2:1),Se(e=>e!==2),xt(1)).subscribe(()=>{n()})}var Ua=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(Vu);stateManager=u(Pm);options=u(za,{optional:!0})||{};pendingTasks=u(Ci);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(JS);urlSerializer=u(Ba);location=u(br);urlHandlingStrategy=u(Fm);injector=u(Le);_events=new D;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(nD);injectorCleanup=u(tD,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(Jl,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(Am,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new le;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=be(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof wn&&i.code!==Ot.Redirect&&i.code!==Ot.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof di)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof Va){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),l=_({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||JF(r.source)},a);this.scheduleNavigation(s,jl,null,l,r.hasUAVisualTransition,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}nF(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),jl,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o,a)=>{this.navigateToSyncWithBrowser(e,r,i,o,a)})}navigateToSyncWithBrowser(e,i,r,o,a){let s=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=ne(_({},o),{browserUrl:e})),r){let d=_({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(o.state=d)}let c=this.parseUrl(l);this.scheduleNavigation(c,i,s,o,a).catch(d=>{this.disposed||this.injector.get(sn)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return be(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(xv),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:l}=i,c=l?this.currentUrlTree.fragment:a,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=_(_({},this.currentUrlTree.queryParams),o);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=o||null}d!==null&&(d=this.removeEmptyProps(d));let m;try{let p=r?r.snapshot:this.routerState.snapshot.root;m=ES(p)}catch{(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),m=this.currentUrlTree.root}return MS(m,e,d,c??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=_r(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,jl,null,i)}navigate(e,i={skipLocationChange:!1}){return nP(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Tn(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=_({},bS):i===!1?r=_({},hm):r=_(_({},hm),i),_r(e))return rv(this.currentUrlTree,e,r);let o=this.parseUrl(e);return rv(this.currentUrlTree,o,r)}removeEmptyProps(e){return Object.entries(e).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(e,i,r,o,a,s){if(this.disposed)return Promise.resolve(!1);let l,c,d;s?(l=s.resolve,c=s.reject,d=s.promise):d=new Promise((p,f)=>{l=p,c=f});let m=this.pendingTasks.add();return Cv(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:l,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function nP(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new M(4008,!1)}var oP=(()=>{class t{router=u(Ua);stateManager=u(Pm);fragment=F("");queryParams=F({});path=F("");serializer=u(Ba);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof di&&this.updateState()})}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new un(i)))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Lm=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=u(new _n("href"),{optional:!0});reactiveHref=Wu(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i==="preserve"||i==="merge";return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return be(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return be(this._target)}_target=F(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return be(this._queryParams)}_queryParams=F(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return be(this._fragment)}_fragment=F(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return be(this._queryParamsHandling)}_queryParamsHandling=F(void 0);set state(e){this._state.set(e)}get state(){return be(this._state)}_state=F(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return be(this._info)}_info=F(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return be(this._relativeTo)}_relativeTo=F(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return be(this._preserveFragment)}_preserveFragment=F(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return be(this._skipLocationChange)}_skipLocationChange=F(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return be(this._replaceUrl)}_replaceUrl=F(!1);browserUrl=Qt(void 0);isAnchorElement;onChanges=new D;applicationErrorHandler=u(sn);options=u(za,{optional:!0});reactiveRouterState=u(oP);constructor(e,i,r,o,a,s){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let l=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=l==="a"||l==="area"||!!(typeof customElements=="object"&&customElements.get(l)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=F(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(_r(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(e,i,r,o,a){let s=this.urlTree;if(s===null||this.isAnchorElement&&(e!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let l=this.browserUrl(),c=_({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},l!==void 0&&{browserUrl:l});return this.router.navigateByUrl(s,c)?.catch(d=>{this.applicationErrorHandler(d)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:_r(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return be(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(Q(Ua),Q(Oi),cl("tabindex"),Q(Ne),Q(T),Q(Ia))};static \u0275dir=w({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&ie("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&ye("href",r.reactiveHref(),Hg)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",R],skipLocationChange:[2,"skipLocationChange","skipLocationChange",R],replaceUrl:[2,"replaceUrl","replaceUrl",R],browserUrl:[1,"browserUrl"],routerLink:"routerLink"},features:[Te]})}return t})();var aP=new y("");function Sv(t,...n){return Rn([{provide:Jl,multi:!0,useValue:t},{provide:Oi,useFactory:sP},{provide:vl,multi:!0,useFactory:lP},n.map(e=>e.\u0275providers)])}function sP(){return u(Ua).routerState.root}function lP(){let t=u(ae);return n=>{let e=t.get(Xt);if(n!==e.components[0])return;let i=t.get(Ua),r=t.get(cP);t.get(dP)===1&&i.initialNavigation(),t.get(uP,null,{optional:!0})?.setUpPreloading(),t.get(aP,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var cP=new y("",{factory:()=>new D}),dP=new y("",{factory:()=>1});var uP=new y("");function Mo(t){return t.buttons===0||t.detail===0}function Io(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Dv;function iD(){if(Dv==null){let t=typeof document<"u"?document.head:null;Dv=!!(t&&(t.createShadowRoot||t.attachShadow))}return Dv}function Ev(t){if(iD()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Ft(t){if(t.composedPath)try{return t.composedPath()[0]}catch{}return t.target}var Mv;try{Mv=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Mv=!1}var De=(()=>{class t{_platformId=u(so);isBrowser=this._platformId?FC(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Mv)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var ec;function rD(){if(ec==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>ec=!0}))}finally{ec=ec||!1}return ec}function $a(t){return rD()?t:!!t.capture}function ui(t,n=0){return Vm(t)?Number(t):arguments.length===2?n:0}function Vm(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function Yt(t){return t instanceof T?t.nativeElement:t}var oD=new y("cdk-input-modality-detector-options"),aD={ignoreKeys:[18,17,224,91,16]},sD=650,Iv={passive:!0,capture:!0},lD=(()=>{class t{_platform=u(De);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new We(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Ft(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<sD||(this._modality.next(Mo(e)?"keyboard":"mouse"),this._mostRecentTarget=Ft(e))};_onTouchstart=e=>{if(Io(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Ft(e)};constructor(){let e=u(j),i=u(U),r=u(oD,{optional:!0});if(this._options=_(_({},aD),r),this.modalityDetected=this._modality.pipe(Ts(1)),this.modalityChanged=this.modalityDetected.pipe(xd()),this._platform.isBrowser){let o=u(bt).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Iv),o.listen(i,"mousedown",this._onMousedown,Iv),o.listen(i,"touchstart",this._onTouchstart,Iv)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),tc=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(tc||{}),cD=new y("cdk-focus-monitor-default-options"),jm=$a({passive:!0,capture:!0}),Cn=(()=>{class t{_ngZone=u(j);_platform=u(De);_inputModalityDetector=u(lD);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=u(U);_stopInputModalityDetector=new D;constructor(){let e=u(cD,{optional:!0});this._detectionMode=e?.detectionMode||tc.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=Ft(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=Yt(e);if(!this._platform.isBrowser||r.nodeType!==1)return K();let o=Ev(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new D,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=Yt(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let o=Yt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,i,l)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===tc.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===tc.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?sD:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),o=Ft(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,jm),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,jm)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(xe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,jm),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,jm),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Bm=new WeakMap,at=(()=>{class t{_appRef;_injector=u(ae);_environmentInjector=u(Le);load(e){let i=this._appRef=this._appRef||this._injector.get(Xt),r=Bm.get(i);r||(r={loaders:new Set,refs:[]},Bm.set(i,r),i.onDestroy(()=>{Bm.get(i)?.refs.forEach(o=>o.destroy()),Bm.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(Yu(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var nc=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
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
`],encapsulation:2})}return t})(),Hm;function mP(){if(Hm===void 0&&(Hm=null,typeof window<"u")){let t=window;if(t.trustedTypes!==void 0)try{Hm=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return Hm}function ko(t){return mP()?.createHTML(t)||t}function dD(t,n,e){let i=e.sanitize(Ie.HTML,n);t.innerHTML=ko(i||"")}function Wa(t){return Array.isArray(t)?t:[t]}var uD=new Set,No,Ga=(()=>{class t{_platform=u(De);_nonce=u(ur,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):pP}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&fP(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function fP(t,n){if(!uD.has(t))try{No||(No=document.createElement("style"),n&&No.setAttribute("nonce",n),No.setAttribute("type","text/css"),document.head.appendChild(No)),No.sheet&&(No.sheet.insertRule(`@media ${t.replace(/[{}]/g,"")} {body{ }}`,0),uD.add(t))}catch(e){console.error(e)}}function pP(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var kv=(()=>{class t{_mediaMatcher=u(Ga);_zone=u(j);_queries=new Map;_destroySubject=new D;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return mD(Wa(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=mD(Wa(e)).map(a=>this._registerQuery(a).observable),o=nn(r);return o=nr(o.pipe(xt(1)),o.pipe(Ts(1),Wr(0))),o.pipe(oe(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let i=this._mediaMatcher.matchMedia(e),o={observable:new re(a=>{let s=l=>this._zone.run(()=>a.next(l));return i.addListener(s),()=>{i.removeListener(s)}}).pipe(wt(i),oe(({matches:a})=>({query:e,matches:a})),xe(this._destroySubject)),mql:i};return this._queries.set(e,o),o}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function mD(t){return t.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}function hP(t){if(t.type==="characterData"&&t.target instanceof Comment)return!0;if(t.type==="childList"){for(let n=0;n<t.addedNodes.length;n++)if(!(t.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<t.removedNodes.length;n++)if(!(t.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var fD=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),pD=(()=>{class t{_mutationObserverFactory=u(fD);_observedElements=new Map;_ngZone=u(j);ngOnDestroy(){this._observedElements.forEach((e,i)=>this._cleanupObserver(i))}observe(e){let i=Yt(e);return new re(r=>{let a=this._observeElement(i).pipe(oe(s=>s.filter(l=>!hP(l))),Se(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(i)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let i=new D,r=this._mutationObserverFactory.create(o=>i.next(o));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:i,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:i,stream:r}=this._observedElements.get(e);i&&i.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),hD=(()=>{class t{_contentObserver=u(pD);_elementRef=u(T);event=new z;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=ui(e),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(Wr(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",R],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return t})(),qa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({providers:[fD]})}return t})();var vD=new y("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),yD=new y("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),gP=0,Tv=(()=>{class t{_ngZone=u(j);_defaultOptions=u(yD,{optional:!0});_liveElement;_document=u(U);_sanitizer=u(Fl);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=u(vD,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...i){let r=this._defaultOptions,o,a;return i.length===1&&typeof i[0]=="number"?a=i[0]:[o,a]=i,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:"polite"),a==null&&r&&(a=r.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:dD(this._liveElement,e,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",i=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let o=0;o<i.length;o++)i[o].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${gP++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let o=i[r],a=o.getAttribute("aria-owns");a?a.indexOf(e)===-1&&o.setAttribute("aria-owns",a+" "+e):o.setAttribute("aria-owns",e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var xr=(function(t){return t[t.NONE=0]="NONE",t[t.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",t[t.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",t})(xr||{}),gD="cdk-high-contrast-black-on-white",bD="cdk-high-contrast-white-on-black",Nv="cdk-high-contrast-active",_D=(()=>{class t{_platform=u(De);_hasCheckedHighContrastMode=!1;_document=u(U);_breakpointSubscription;constructor(){this._breakpointSubscription=u(kv).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return xr.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let i=this._document.defaultView||window,r=i&&i.getComputedStyle?i.getComputedStyle(e):null,o=(r&&r.backgroundColor||"").replace(/ /g,"");switch(e.remove(),o){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return xr.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return xr.BLACK_ON_WHITE}return xr.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(Nv,gD,bD),this._hasCheckedHighContrastMode=!0;let i=this.getHighContrastMode();i===xr.BLACK_ON_WHITE?e.add(Nv,gD):i===xr.WHITE_ON_BLACK&&e.add(Nv,bD)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Rv=(()=>{class t{constructor(){u(_D)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[qa]})}return t})();var bP=200,zm=class{_letterKeyStream=new D;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new D;selectedItem=this._selectedItem;constructor(n,e){let i=typeof e?.debounceInterval=="number"?e.debounceInterval:bP;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(i)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(Ct(e=>this._pressedLetters.push(e)),Wr(n),Se(()=>this._pressedLetters.length>0),oe(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let i=1;i<this._items.length+1;i++){let r=(this._selectedItemIndex+i)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function zt(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var Ya=class{_items;_activeItemIndex=F(-1);_activeItem=F(null);_wrap=!1;_typeaheadSubscription=le.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof Vn?this._itemChangesSubscription=n.changes.subscribe(i=>this._itemsChanged(i.toArray())):Bt(n)&&(this._effectRef=ln(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new D;change=new D;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new zm(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:i=>this._skipPredicateFn(i)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(i=>{this.setActiveItem(i)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(r||zt(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),i=typeof n=="number"?n:e.indexOf(n),r=e[i];this._activeItem.set(r??null),this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let i=1;i<=e.length;i++){let r=(this._activeItemIndex()+n*i+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let i=this._getItemsArray();if(i[n]){for(;this._skipPredicateFn(i[n]);)if(n+=e,!i[n])return;this.setActiveItem(n)}}_getItemsArray(){return Bt(this._items)?this._items():this._items instanceof Vn?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let i=n.indexOf(e);i>-1&&i!==this._activeItemIndex()&&(this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i))}}};var sc=class extends Ya{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var To=class extends Ya{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var wD=new Map,st=class t{_appId=u(Si);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let i=wD.get(n);return i===void 0?i=0:i++,wD.set(n,i),`${n}${e?t._infix+"-":""}${i}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})};var SD=" ";function vP(t,n,e){let i=$m(t,n);e=e.trim(),!i.some(r=>r.trim()===e)&&(i.push(e),t.setAttribute(n,i.join(SD)))}function yP(t,n,e){let i=$m(t,n);e=e.trim();let r=i.filter(o=>o!==e);r.length?t.setAttribute(n,r.join(SD)):t.removeAttribute(n)}function $m(t,n){return t.getAttribute(n)?.match(/\S+/g)??[]}var DD="cdk-describedby-message",Um="cdk-describedby-host",Ov=0,Wm=(()=>{class t{_platform=u(De);_document=u(U);_messageRegistry=new Map;_messagesContainer=null;_id=`${Ov++}`;constructor(){u(at).load(nc),this._id=u(Si)+"-"+Ov++}describe(e,i,r){if(!this._canBeDescribed(e,i))return;let o=Av(i,r);typeof i!="string"?(CD(i,this._id),this._messageRegistry.set(o,{messageElement:i,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(i,r),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,i,r){if(!i||!this._isElementNode(e))return;let o=Av(i,r);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof i=="string"){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${Um}="${this._id}"]`);for(let i=0;i<e.length;i++)this._removeCdkDescribedByReferenceIds(e[i]),e[i].removeAttribute(Um);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,i){let r=this._document.createElement("div");CD(r,this._id),r.textContent=e,i&&r.setAttribute("role",i),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(Av(e,i),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",i=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<i.length;o++)i[o].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let i=$m(e,"aria-describedby").filter(r=>r.indexOf(DD)!=0);e.setAttribute("aria-describedby",i.join(" "))}_addMessageReference(e,i){let r=this._messageRegistry.get(i);vP(e,"aria-describedby",r.messageElement.id),e.setAttribute(Um,this._id),r.referenceCount++}_removeMessageReference(e,i){let r=this._messageRegistry.get(i);r.referenceCount--,yP(e,"aria-describedby",r.messageElement.id),e.removeAttribute(Um)}_isElementDescribedByMessage(e,i){let r=$m(e,"aria-describedby"),o=this._messageRegistry.get(i),a=o&&o.messageElement.id;return!!a&&r.indexOf(a)!=-1}_canBeDescribed(e,i){if(!this._isElementNode(e))return!1;if(i&&typeof i=="object")return!0;let r=i==null?"":`${i}`.trim(),o=e.getAttribute("aria-label");return r?!o||o.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function Av(t,n){return typeof t=="string"?`${n||""}/${t}`:t}function CD(t,n){t.id||(t.id=`${DD}-${n}-${Ov++}`)}var Ro;function ED(){if(Ro==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Ro=!1,Ro;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Ro=!0;else{let t=Element.prototype.scrollTo;t?Ro=!/\{\s*\[native code\]\s*\}/.test(t.toString()):Ro=!1}}return Ro}function Fv(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var Ka,MD=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Pv(){if(Ka)return Ka;if(typeof document!="object"||!document)return Ka=new Set(MD),Ka;let t=document.createElement("input");return Ka=new Set(MD.filter(n=>(t.setAttribute("type",n),t.type===n))),Ka}var xP=new y("MATERIAL_ANIMATIONS"),ID=null;function wP(){return u(xP,{optional:!0})?.animationsDisabled||u(Zs,{optional:!0})==="NoopAnimations"?"di-disabled":(ID??=u(Ga).matchMedia("(prefers-reduced-motion)").matches,ID?"reduced-motion":"enabled")}function tt(){return wP()!=="enabled"}function mt(t){return t==null?"":typeof t=="string"?t:`${t}px`}function Kt(t){return t!=null&&`${t}`!="false"}var Sn=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(Sn||{}),Lv=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Sn.HIDDEN;constructor(n,e,i,r=!1){this._renderer=n,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},kD=$a({passive:!0,capture:!0}),Vv=class{_events=new Map;addHandler(n,e,i,r){let o=this._events.get(e);if(o){let a=o.get(i);a?a.add(r):o.set(i,new Set([r]))}else this._events.set(e,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,kD)})}removeHandler(n,e,i){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,kD)))}_delegateEventHandler=n=>{let e=Ft(n);e&&this._events.get(n.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(n))})}},lc={enterDuration:225,exitDuration:150},CP=800,ND=$a({passive:!0,capture:!0}),TD=["mousedown","touchstart"],RD=["mouseup","mouseleave","touchend","touchcancel"],SP=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return t})(),Ao=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Vv;constructor(n,e,i,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=Yt(i)),o&&o.get(at).load(SP)}fadeInRipple(n,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=_(_({},lc),i.animation);i.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let a=i.radius||DP(n,e,r),s=n-r.left,l=e-r.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let m=window.getComputedStyle(d),p=m.transitionProperty,f=m.transitionDuration,b=p==="none"||f==="0s"||f==="0s, 0s"||r.width===0&&r.height===0,C=new Lv(this,d,i,b);d.style.transform="scale3d(1, 1, 1)",C.state=Sn.FADING_IN,i.persistent||(this._mostRecentTransientRipple=C);let E=null;return!b&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let N=()=>{E&&(E.fallbackTimer=null),clearTimeout(Qe),this._finishRippleTransition(C)},q=()=>this._destroyRipple(C),Qe=setTimeout(q,c+100);d.addEventListener("transitionend",N),d.addEventListener("transitioncancel",q),E={onTransitionEnd:N,onTransitionCancel:q,fallbackTimer:Qe}}),this._activeRipples.set(C,E),(b||!c)&&this._finishRippleTransition(C),C}fadeOutRipple(n){if(n.state===Sn.FADING_OUT||n.state===Sn.HIDDEN)return;let e=n.element,i=_(_({},lc),n.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",n.state=Sn.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=Yt(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,TD.forEach(i=>{t._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{RD.forEach(e=>{this._triggerElement.addEventListener(e,this,ND)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===Sn.FADING_IN?this._startFadeOutTransition(n):n.state===Sn.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=Sn.VISIBLE,!i&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=Sn.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Mo(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+CP;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Io(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===Sn.VISIBLE||n.config.terminateOnPointerUp&&n.state===Sn.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(TD.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(RD.forEach(e=>n.removeEventListener(e,this,ND)),this._pointerUpEventsRegistered=!1))}};function DP(t,n,e){let i=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(i*i+r*r)}var cc=new y("mat-ripple-global-options"),Gm=(()=>{class t{_elementRef=u(T);_animationsDisabled=tt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=u(j),i=u(De),r=u(cc,{optional:!0}),o=u(ae);this._globalOptions=r||{},this._rippleRenderer=new Ao(this,e,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:_(_(_({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,_(_({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,_(_({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&G("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var EP={capture:!0},MP=["focus","mousedown","mouseenter","touchstart"],jv="mat-ripple-loader-uninitialized",Bv="mat-ripple-loader-class-name",AD="mat-ripple-loader-centered",qm="mat-ripple-loader-disabled",OD=(()=>{class t{_document=u(U);_animationsDisabled=tt();_globalRippleOptions=u(cc,{optional:!0});_platform=u(De);_ngZone=u(j);_injector=u(ae);_eventCleanups;_hosts=new Map;constructor(){let e=u(bt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>MP.map(i=>e.listen(this._document,i,this._onInteraction,EP)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(jv,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(Bv))&&e.setAttribute(Bv,i.className||""),i.centered&&e.setAttribute(AD,""),i.disabled&&e.setAttribute(qm,"")}setDisabled(e,i){let r=this._hosts.get(e);r?(r.target.rippleDisabled=i,!i&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):i?e.setAttribute(qm,""):e.removeAttribute(qm)}_onInteraction=e=>{let i=Ft(e);if(i instanceof HTMLElement){let r=i.closest(`[${jv}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(Bv)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??lc.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??lc.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(qm),rippleConfig:{centered:e.hasAttribute(AD),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new Ao(s,this._ngZone,i,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(jv)}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Dn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return t})();var IP=new y("MAT_BUTTON_CONFIG");function FD(t){return t==null?void 0:bo(t)}var Hv=(()=>{class t{_elementRef=u(T);_ngZone=u(j);_animationsDisabled=tt();_config=u(IP,{optional:!0});_focusMonitor=u(Cn);_cleanupClick;_renderer=u(Ne);_rippleLoader=u(OD);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=Qt(!1,{transform:R});constructor(){u(at).load(Dn);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(ye("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),dn(r.color?"mat-"+r.color:""),G("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",R],disabled:[2,"disabled","disabled",R],ariaDisabled:[2,"aria-disabled","ariaDisabled",R],disabledInteractive:[2,"disabledInteractive","disabledInteractive",R],tabIndex:[2,"tabIndex","tabIndex",FD],_tabindex:[2,"tabindex","_tabindex",FD],showProgress:[1,"showProgress"]}})}return t})();var kP=new y("cdk-dir-doc",{providedIn:"root",factory:()=>u(U)}),NP=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function PD(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?NP.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Jt=(()=>{class t{get value(){return this.valueSignal()}valueSignal=F("ltr");change=new z;constructor(){let e=u(kP,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(PD(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var _e=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})();var wr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var LD=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Cr=(()=>{class t extends Hv{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=TP(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?LD.get(this._appearance):null,o=LD.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(Be(0,"div",2),P(1,3),$e())}return A({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[te],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Ee(e),Ht(0,"span",0),P(1),Be(2,"span",1),P(3,1),$e(),P(4,2),I(5,r,2,0,"div",2),Ht(6,"span",3)(7,"span",4)),a&2&&(G("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),v(5),k(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return t})();function TP(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var RP=new y("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>zv}),zv={color:"accent"},Ym=(()=>{class t extends Hv{_options=u(RP,{optional:!0});_isFab=!0;extended=!1;constructor(){super(),this._options=this._options||zv,this.color=this._options.color||zv.color}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(Be(0,"div",2),P(1,3),$e())}return A({type:t,selectors:[["button","mat-fab",""],["a","mat-fab",""],["button","matFab",""],["a","matFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mat-mdc-fab"],hostVars:4,hostBindings:function(a,s){a&2&&G("mdc-fab--extended",s.extended)("mat-mdc-extended-fab",s.extended)},inputs:{extended:[2,"extended","extended",R]},exportAs:["matButton","matAnchor"],features:[te],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Ee(e),Ht(0,"span",0),P(1),Be(2,"span",1),P(3,1),$e(),P(4,2),I(5,r,2,0,"div",2),Ht(6,"span",3)(7,"span",4)),a&2&&(G("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),v(5),k(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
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
`],encapsulation:2})})()}return t})();var En=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wr,_e]})}return t})();var AP=new y("MAT_CARD_CONFIG"),Sr=(()=>{class t{appearance;constructor(){let e=u(AP,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return A({type:t,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(r,o){r&2&&G("mat-mdc-card-outlined",o.appearance==="outlined")("mdc-card--outlined",o.appearance==="outlined")("mat-mdc-card-filled",o.appearance==="filled")("mdc-card--filled",o.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Ee(),P(0))},styles:[`.mat-mdc-card {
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
`],encapsulation:2})})()}return t})(),Dr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return t})();var Xa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return t})();var VD=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-card-footer"]],hostAttrs:[1,"mat-mdc-card-footer"]})}return t})();var mi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();function jD(t){return Error(`Unable to find icon with the name "${t}"`)}function OP(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function BD(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function HD(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var Pi=class{url;svgText;options;svgElement=null;constructor(n,e,i){this.url=n,this.svgText=e,this.options=i}},UD=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new Pi(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let a=this._sanitizer.sanitize(Ie.HTML,r);if(!a)throw HD(r);let s=ko(a);return this._addSvgIconConfig(e,i,new Pi("",s,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new Pi(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(Ie.HTML,i);if(!o)throw HD(i);let a=ko(o);return this._addSvgIconSetConfig(e,new Pi("",a,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=PP(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(Ie.RESOURCE_URL,e);if(!i)throw BD(e);let r=this._cachedIconsByUrl.get(i);return r?K(Zm(r)):this._loadSvgIconFromConfig(new Pi(e,null)).pipe(Ct(o=>this._cachedIconsByUrl.set(i,o)),oe(o=>Zm(o)))}getNamedSvgIcon(e,i=""){let r=zD(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(e,a):Is(jD(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?K(Zm(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(oe(i=>Zm(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return K(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe($r(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Ie.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),K(null)})));return ks(o).pipe(oe(()=>{let a=this._extractIconWithNameFromAnySet(e,i);if(!a)throw jD(e);return a}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Ct(i=>e.svgText=i),oe(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?K(null):this._fetchIcon(e).pipe(Ct(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(ko("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(ko("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],l=a.toLowerCase();l!=="id"&&!l.startsWith("on")&&i.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw OP();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(Ie.RESOURCE_URL,i);if(!a)throw BD(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(oe(c=>ko(c)),Xn(()=>this._inProgressUrlFetches.delete(a)),Ns());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(zD(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return FP(o)?new Pi(o.url,null,o.options):new Pi(o,null)}}static \u0275fac=function(i){return new(i||t)(H(si,8),H(Fl),H(U,8),H(Lt))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Zm(t){return t.cloneNode(!0)}function zD(t,n){return t+":"+n}function FP(t){return!!(t.url&&t.options)}function PP(t){let n=null,e=!1;return t.fonts&&typeof t.fonts.forEach=="function"&&t.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,"").trim().toLowerCase();(r==="material icons"||r.startsWith("material icons "))&&(e=!0),r.startsWith("material symbols rounded")?n="rounded":r.startsWith("material symbols sharp")?n="sharp":r.startsWith("material symbols")&&(n="outlined")}),[n&&!e?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var LP=new y("MAT_ICON_DEFAULT_OPTIONS"),VP=new y("mat-icon-location",{providedIn:"root",factory:()=>{let t=u(U),n=t?t.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),$D=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],jP=$D.map(t=>`[${t}]`).join(", "),BP=/^url\(['"]?#(.*?)['"]?\)$/,Qa=(()=>{class t{_elementRef=u(T);_iconRegistry=u(UD);_location=u(VP);_errorHandler=u(Lt);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=le.EMPTY;constructor(){let e=u(new _n("aria-hidden"),{optional:!0}),i=u(LP,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let i=e.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith("//")?`/.${e}`:e;i&&i.forEach((o,a)=>{o.forEach(s=>{a.setAttribute(s.name,`url('${r}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(jP),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)$D.forEach(a=>{let s=i[o],l=s.getAttribute(a),c=l?l.match(BP):null;if(c){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(xt(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return A({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,o){r&2&&(ye("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),dn(o.color?"mat-"+o.color:""),G("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",R],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Ee(),P(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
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
`],encapsulation:2})})()}return t})(),Ja=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var dc=class{};function uc(t){return t&&typeof t.connect=="function"&&!(t instanceof Cs)}var $n=(function(t){return t[t.REPLACED=0]="REPLACED",t[t.INSERTED=1]="INSERTED",t[t.MOVED=2]="MOVED",t[t.REMOVED=3]="REMOVED",t})($n||{}),Xm=class{viewCacheSize=20;_viewCache=[];applyChanges(n,e,i,r,o){n.forEachOperation((a,s,l)=>{let c,d;if(a.previousIndex==null){let m=()=>i(a,s,l);c=this._insertView(m,l,e,r(a)),d=c?$n.INSERTED:$n.REPLACED}else l==null?(this._detachAndCacheView(s,e),d=$n.REMOVED):(c=this._moveView(s,l,e,r(a)),d=$n.MOVED);o&&o({context:c?.context,operation:d,record:a})})}detach(){for(let n of this._viewCache)n.destroy();this._viewCache=[]}_insertView(n,e,i,r){let o=this._insertViewFromCache(e,i);if(o){o.context.$implicit=r;return}let a=n();return i.createEmbeddedView(a.templateRef,a.context,a.index)}_detachAndCacheView(n,e){let i=e.detach(n);this._maybeCacheView(i,e)}_moveView(n,e,i,r){let o=i.get(n);return i.move(o,e),o.context.$implicit=r,o}_maybeCacheView(n,e){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(n);else{let i=e.indexOf(n);i===-1?n.destroy():e.remove(i)}}_insertViewFromCache(n,e){let i=this._viewCache.pop();return i&&e.insert(i,n),i||null}};var mc=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new D;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,i=!0,r){this._multiple=n,this._emitChanges=i,this.compareWith=r,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,i=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!i.has(this._getConcreteValue(o,i))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(n,i))return i;return n}else return n}};var fc=(()=>{class t{_listeners=[];notify(e,i){for(let r of this._listeners)r(e,i)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(i=>e!==i)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Qm=class{applyChanges(n,e,i,r,o){n.forEachOperation((a,s,l)=>{let c,d;if(a.previousIndex==null){let m=i(a,s,l);c=e.createEmbeddedView(m.templateRef,m.context,m.index),d=$n.INSERTED}else l==null?(e.remove(s),d=$n.REMOVED):(c=e.get(s),e.move(c,l),d=$n.MOVED);o&&o({context:c?.context,operation:d,record:a})})}detach(){}};var QD=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||t)(Q(Ne),Q(T))};static \u0275dir=w({type:t})}return t})(),JD=(()=>{class t extends QD{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,features:[te]})}return t})(),df=new y("");var HP={provide:df,useExisting:Vt(()=>Ir),multi:!0};function zP(){let t=xn()?xn().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var UP=new y(""),Ir=(()=>{class t extends QD{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!zP())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||t)(Q(Ne),Q(T),Q(UP,8))};static \u0275dir=w({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&ie("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[pe([HP]),te]})}return t})();function qv(t){return t==null||Yv(t)===0}function Yv(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var is=new y(""),uf=new y(""),$P=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Ue=class{static min(n){return eE(n)}static max(n){return WP(n)}static required(n){return tE(n)}static requiredTrue(n){return GP(n)}static email(n){return qP(n)}static minLength(n){return YP(n)}static maxLength(n){return KP(n)}static pattern(n){return ZP(n)}static nullValidator(n){return ef()}static compose(n){return sE(n)}static composeAsync(n){return lE(n)}};function eE(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function WP(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function tE(t){return qv(t.value)?{required:!0}:null}function GP(t){return t.value===!0?null:{required:!0}}function qP(t){return qv(t.value)||$P.test(t.value)?null:{email:!0}}function YP(t){return n=>{let e=n.value?.length??Yv(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function KP(t){return n=>{let e=n.value?.length??Yv(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function ZP(t){if(!t)return ef;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(qv(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function ef(t){return null}function nE(t){return t!=null}function iE(t){return Ni(t)?Je(t):t}function rE(t){let n={};return t.forEach(e=>{n=e!=null?_(_({},n),e):n}),Object.keys(n).length===0?null:n}function oE(t,n){return n.map(e=>e(t))}function XP(t){return!t.validate}function aE(t){return t.map(n=>XP(n)?n:e=>n.validate(e))}function sE(t){if(!t)return null;let n=t.filter(nE);return n.length==0?null:function(e){return rE(oE(e,n))}}function Kv(t){return t!=null?sE(aE(t)):null}function lE(t){if(!t)return null;let n=t.filter(nE);return n.length==0?null:function(e){let i=oE(e,n).map(iE);return ks(i).pipe(oe(rE))}}function Zv(t){return t!=null?lE(aE(t)):null}function WD(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function cE(t){return t._rawValidators}function dE(t){return t._rawAsyncValidators}function $v(t){return t?Array.isArray(t)?t:[t]:[]}function tf(t,n){return Array.isArray(t)?t.includes(n):t===n}function GD(t,n){let e=$v(n);return $v(t).forEach(r=>{tf(e,r)||e.push(r)}),e}function qD(t,n){return $v(n).filter(e=>!tf(t,e))}var nf=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Kv(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Zv(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Li=class extends nf{name;get formDirective(){return null}get path(){return null}};var pc="VALID",Jm="INVALID",es="PENDING",hc="DISABLED",Er=class{},rf=class extends Er{value;source;constructor(n,e){super(),this.value=n,this.source=e}},bc=class extends Er{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},vc=class extends Er{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},ts=class extends Er{status;source;constructor(n,e){super(),this.status=n,this.source=e}},of=class extends Er{source;constructor(n){super(),this.source=n}},ns=class extends Er{source;constructor(n){super(),this.source=n}};function uE(t){return(mf(t)?t.validators:t)||null}function QP(t){return Array.isArray(t)?Kv(t):t||null}function mE(t,n){return(mf(n)?n.asyncValidators:t)||null}function JP(t){return Array.isArray(t)?Zv(t):t||null}function mf(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function eL(t,n,e){let i=t.controls;if(!(n?Object.keys(i):i).length)throw new M(1e3,"");if(!fE(i,e))throw new M(1001,"")}function tL(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new M(-1002,"")})}var af=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=F(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return be(this.statusReactive)}set status(n){be(()=>this.statusReactive.set(n))}_status=Gt(()=>this.statusReactive());statusReactive=F(void 0);get valid(){return this.status===pc}get invalid(){return this.status===Jm}get pending(){return this.status===es}get disabled(){return this.status===hc}get enabled(){return this.status!==hc}errors;get pristine(){return be(this.pristineReactive)}set pristine(n){be(()=>this.pristineReactive.set(n))}_pristine=Gt(()=>this.pristineReactive());pristineReactive=F(!0);get dirty(){return!this.pristine}get touched(){return be(this.touchedReactive)}set touched(n){be(()=>this.touchedReactive.set(n))}_touched=Gt(()=>this.touchedReactive());touchedReactive=F(!1);get untouched(){return!this.touched}_events=new D;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(GD(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(GD(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(qD(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(qD(n,this._rawAsyncValidators))}hasValidator(n){return tf(this._rawValidators,n)}hasAsyncValidator(n){return tf(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(ne(_({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new vc(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==!1&&this._events.next(new vc(!1,i))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(ne(_({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new bc(!1,i))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==!1&&this._events.next(new bc(!0,i))}markAsPending(n={}){this.status=es;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new ts(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(ne(_({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=hc,this.errors=null,this._forEachChild(r=>{r.disable(ne(_({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new rf(this.value,i)),this._events.next(new ts(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(ne(_({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=pc,this._forEachChild(i=>{i.enable(ne(_({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(ne(_({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===pc||this.status===es)&&this._runAsyncValidator(i,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new rf(this.value,e)),this._events.next(new ts(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(ne(_({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?hc:pc}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=es,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let i=iE(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new ts(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i)}_initObservables(){this.valueChanges=new z,this.statusChanges=new z}_calculateStatus(){return this._allControlsDisabled()?hc:this.errors?Jm:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(es)?es:this._anyControlsHaveStatus(Jm)?Jm:pc}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new bc(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new vc(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){mf(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=QP(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=JP(this._rawAsyncValidators)}_updateHasRequiredValidator(){be(()=>this._hasRequired.set(this.hasValidator(Ue.required)))}};function fE(t,n){return Object.hasOwn(t,n)}function nL(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function iL(t,n,e,i){switch(e){case"name":t.setAttribute(n,e,i);break;case"disabled":case"readonly":case"required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var Wv=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i}};function rL(t){return typeof t=="number"?t:parseFloat(t)}var pE=(()=>{class t{_validator=ef;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(i),this._validator=this._enabled?this.createValidator(i):ef,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,features:[Te]})}return t})();var oL={provide:is,useExisting:Vt(()=>Xv),multi:!0},Xv=(()=>{class t extends pE{min;inputName="min";normalizeInput=e=>rL(e);createValidator=e=>eE(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&ye("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[pe([oL]),te]})}return t})(),aL={provide:is,useExisting:Vt(()=>rs),multi:!0};var rs=(()=>{class t extends pE{required;inputName="required";normalizeInput=R;createValidator=e=>tE;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&ye("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[pe([aL]),te]})}return t})();var sL=new y(""),yc=new y("",{factory:()=>ff}),ff="always";function hE(t,n){return[...n.path,t]}function Gv(t,n,e=ff){Qv(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),cL(t,n),uL(t,n),dL(t,n),lL(t,n)}function YD(t,n,e=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),lf(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function sf(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function lL(t,n){if(n.valueAccessor.setDisabledState){let e=i=>{n.valueAccessor.setDisabledState(i)};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e)})}}function Qv(t,n){let e=cE(t);n.validator!==null?t.setValidators(WD(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=dE(t);n.asyncValidator!==null?t.setAsyncValidators(WD(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();sf(n._rawValidators,r),sf(n._rawAsyncValidators,r)}function lf(t,n){let e=!1;if(t!==null){if(n.validator!==null){let r=cE(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let r=dE(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(e=!0,t.setAsyncValidators(o))}}}let i=()=>{};return sf(n._rawValidators,i),sf(n._rawAsyncValidators,i),e}function cL(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&gE(t,n)})}function dL(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&gE(t,n),t.updateOn!=="submit"&&t.markAsTouched()})}function gE(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function uL(t,n){let e=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i)};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e)})}function bE(t,n){t==null,Qv(t,n)}function mL(t,n){return lf(t,n)}function vE(t,n){if(!Object.hasOwn(t,"model"))return!1;let e=t.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function fL(t){return Object.getPrototypeOf(t.constructor)===JD}function yE(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function pL(t,n){if(!n)return null;Array.isArray(n);let e,i,r;return n.forEach(o=>{o.constructor===Ir?e=o:fL(o)?i=o:r=o}),r||i||e||null}function hL(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}var _E={provide:sL,useFactory:()=>{let t=u(Mn,{self:!0});return{setParseErrors:n=>{t.setParseErrorSource(n)},set onReset(n){t.onReset=n}}}},Mn=class extends nf{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof ns&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=pL(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(n,e,i){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(dt)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.injector?.get(Pe);if(!this.control||!n)return;let e=n.markForCheck.bind(n);this.subscription=new le,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(i=>{i instanceof ns&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,n.listenToCustomControlModel(r=>{this.control?.markAsDirty(),this.control?.setValue(r,{emitModelToViewChange:!1}),this.viewToModelUpdate(r)}),n.listenToCustomControlOutput("touch",()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=nL(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof rs))}ngControlUpdate(n,e){if(!this.isCustomControlBased)return;let i=this.control,r=this.customControlBindings;Object.is(r.value,i.value)||(r.value=i.value,n.setCustomControlModelInput(i.value)),this.bindControlProperty(n,r,"touched",i.touched),this.bindControlProperty(n,r,"dirty",i.dirty),this.bindControlProperty(n,r,"valid",i.valid),this.bindControlProperty(n,r,"invalid",i.invalid),this.bindControlProperty(n,r,"pending",i.pending),this.bindControlProperty(n,r,"disabled",i.disabled),this.shouldBindRequired&&this.bindControlProperty(n,r,"required",this.isRequired);let o=i.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&iL(this.renderer,n.nativeElement,i,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([i,r])=>new Wv({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=Gt(()=>{let r=n();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),ln(()=>{e=i(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},cf=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var os=(()=>{class t extends cf{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(Q(Mn,2))};static \u0275dir=w({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&G("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[te]})}return t})(),pf=(()=>{class t extends cf{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(Q(Li,10))};static \u0275dir=w({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(i,r){i&2&&G("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[te]})}return t})(),Mr=class extends af{constructor(n,e,i){super(uE(e),mE(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let i=this._find(n);return i||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,i={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){be(()=>{tL(this,!0,n),Object.keys(n).forEach(i=>{eL(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this._find(i);r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,ne(_({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new ns(this))}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return fE(this.controls,n)?this.controls[n]:null}};var gL={provide:Li,useExisting:Vt(()=>_c)},gc=Promise.resolve(),_c=(()=>{class t extends Li{callSetDisabledState;get submitted(){return be(this.submittedReactive)}_submitted=Gt(()=>this.submittedReactive());submittedReactive=F(!1);_directives=new Set;form;ngSubmit=new z;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new Mr({},Kv(e),Zv(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){gc.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){gc.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){gc.then(()=>{let i=this._findContainer(e.path),r=new Mr({});bE(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){gc.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){gc.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),yE(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new of(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(Q(is,10),Q(uf,10),Q(yc,8))};static \u0275dir=w({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&ie("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[pe([gL]),te]})}return t})();function KD(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function ZD(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var lt=class extends af{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,i){super(uE(e),mE(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),mf(e)&&(e.nonNullable||e.initialValueIsDefault)&&(ZD(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){be(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new ns(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){KD(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){KD(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){ZD(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var bL=t=>t instanceof lt;var vL=(()=>{class t extends Li{callSetDisabledState;get submitted(){return be(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Gt(()=>this._submittedReactive());_submittedReactive=F(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new M(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(lf(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){YD(e.control||null,e,!1),hL(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,yE(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new of(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(YD(i||null,e),bL(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);bE(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&mL(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Qv(this.form,this),this._oldForm&&lf(this._oldForm,this)}static \u0275fac=function(i){return new(i||t)(Q(is,10),Q(uf,10),Q(yc,8))};static \u0275dir=w({type:t,features:[te,Te]})}return t})(),yL={provide:Li,useExisting:Vt(()=>Vi)},Vi=(()=>{class t extends vL{form=null;ngSubmit=new z;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&ie("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[pe([yL]),te]})}return t})(),_L={provide:Mn,useExisting:Vt(()=>Jv)},XD=Promise.resolve(),Jv=(()=>{class t extends Mn{_changeDetectorRef;callSetDisabledState;control=new lt;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new z;constructor(e,i,r,o,a,s,l,c){super(l,c,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),vE(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Gv(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Gv(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){XD.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&R(i);XD.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?hE(e,this._parent):[e]}static \u0275fac=function(i){return new(i||t)(Q(Li,9),Q(is,10),Q(uf,10),Q(df,10),Q(Pe,8),Q(yc,8),Q(ae,8),Q(Ne,8))};static \u0275dir=w({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[pe([_L,_E]),te,Te,Pu(null)]})}return t})();var hf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return t})(),xL={provide:df,useExisting:Vt(()=>xc),multi:!0},xc=(()=>{class t extends JD{writeValue(e){let i=e??"";this.setProperty("value",i)}registerOnChange(e){this.onChange=i=>{e(i==""?null:parseFloat(i))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&ie("input",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[pe([xL]),te]})}return t})();var xE=new y("");var wL={provide:Mn,useExisting:Vt(()=>wc)},wc=(()=>{class t extends Mn{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new z;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,i,r,o,a,s,l){super(l,s,o),this._ngModelWarningConfig=a,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}_setupWithForm(e,i){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Gv(e,this,i))}ngOnChanges(e){this._added||this._setUpControl(),vE(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return hE(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(e,!0))}static \u0275fac=function(i){return new(i||t)(Q(Li,13),Q(is,10),Q(uf,10),Q(df,10),Q(xE,8),Q(Ne,8),Q(ae,8))};static \u0275dir=w({type:t,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[pe([wL,_E]),te,Te,Pu(null)]})}return t})();var wE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})();var CE=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:yc,useValue:e.callSetDisabledState??ff}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wE]})}return t})(),gf=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:xE,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:yc,useValue:e.callSetDisabledState??ff}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wE]})}return t})();var SE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var DE=(()=>{class t{_animationsDisabled=tt();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&G("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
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
`],encapsulation:2})}return t})();var bf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var CL=new y("ListOption"),SL=(()=>{class t{_elementRef=u(T);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return t})(),DL=(()=>{class t{_elementRef=u(T);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return t})(),EL=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return t})(),EE=(()=>{class t{_listOption=u(CL,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostVars:4,hostBindings:function(i,r){i&2&&G("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return t})(),ML=(()=>{class t extends EE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[te]})}return t})(),IL=(()=>{class t extends EE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[te]})}return t})(),kL=new y("MAT_LIST_CONFIG"),ty=(()=>{class t{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=Kt(e)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(Kt(e))}_disabled=F(!1);_defaultOptions=u(kL,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,hostVars:1,hostBindings:function(i,r){i&2&&ye("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return t})(),NL=(()=>{class t{_elementRef=u(T);_ngZone=u(j);_listBase=u(ty,{optional:!0});_platform=u(De);_hostElement;_isButtonElement;_noopAnimations=tt();_avatars;_icons;set lines(e){this._explicitLines=ui(e,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(e){this._disableRipple=Kt(e)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(e){this._disabled.set(Kt(e))}_disabled=F(!1);_subscriptions=new le;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){u(at).load(Dn);let e=u(cc,{optional:!0});this.rippleConfig=e||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new Ao(this,this._ngZone,this._hostElement,this._platform,u(ae)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(ft(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(e){if(!this._lines||!this._titles||!this._unscopedContent)return;e&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let o=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",o),r.classList.toggle("mdc-list-item__secondary-text",!o)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let e=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(e+=1),e}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(e=>e.nodeType!==e.COMMENT_NODE).some(e=>!!(e.textContent&&e.textContent.trim()))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,contentQueries:function(i,r,o){if(i&1&&vt(o,ML,4)(o,IL,4),i&2){let a;$(a=W())&&(r._avatars=a),$(a=W())&&(r._icons=a)}},hostVars:4,hostBindings:function(i,r){i&2&&(ye("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),G("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return t})();var ME=(()=>{class t extends ty{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return A({type:t,selectors:[["mat-list"]],hostAttrs:[1,"mat-mdc-list","mat-mdc-list-base","mdc-list"],exportAs:["matList"],features:[pe([{provide:ty,useExisting:t}]),te],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(Ee(),P(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return t})(),IE=(()=>{class t extends NL{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(e){this._activated=Kt(e)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=(function(){let e=["unscopedContent"],i=["text"],r=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return A({type:t,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(s,l,c){if(s&1&&vt(c,DL,5)(c,SL,5)(c,EL,5),s&2){let d;$(d=W())&&(l._lines=d),$(d=W())&&(l._titles=d),$(d=W())&&(l._meta=d)}},viewQuery:function(s,l){if(s&1&&ut(e,5)(i,5),s&2){let c;$(c=W())&&(l._unscopedContent=c.first),$(c=W())&&(l._itemText=c.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(s,l){s&2&&(ye("aria-current",l._getAriaCurrent()),G("mdc-list-item--activated",l.activated)("mdc-list-item--with-leading-avatar",l._avatars.length!==0)("mdc-list-item--with-leading-icon",l._icons.length!==0)("mdc-list-item--with-trailing-meta",l._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",l._hasBothLeadingAndTrailing())("_mat-animation-noopable",l._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[te],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(s,l){s&1&&(Ee(r),P(0),g(1,"span",1),P(2,1),P(3,2),g(4,"span",2,0),ie("cdkObserveContent",function(){return l._updateItemLines(!0)}),P(6,3),h()(),P(7,4),P(8,5),Ce(9,"div",3))},dependencies:[hD],encapsulation:2})})()}return t})();var vf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[qa,wr,bf,_e,SE]})}return t})();var RL=20,Oo=(()=>{class t{_ngZone=u(j);_platform=u(De);_renderer=u(bt).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new D;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=RL){return this._platform.isBrowser?new re(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(Xo(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):K()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(Se(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,o)=>{this._targetContainsElement(o,e)&&i.push(o)}),i}_targetContainsElement(e,i){let r=Yt(i),o=e.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var AL=20,Wn=(()=>{class t{_platform=u(De);_listeners;_viewportSize=null;_change=new D;_document=u(U);constructor(){let e=u(j),i=u(bt).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-o.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(e=AL){return e>0?this._change.pipe(Xo(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var kE=new y("CDK_VIRTUAL_SCROLL_VIEWPORT");var ji=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})(),Cc=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e,ji,_e,ji]})}return t})();var Sc=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},Dc=class extends Sc{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,i,r,o,a){super(),this.component=n,this.viewContainerRef=e,this.injector=i,this.projectableNodes=r,this.bindings=o||null,this.directives=a||null}},Bi=class extends Sc{templateRef;viewContainerRef;context;injector;constructor(n,e,i,r){super(),this.templateRef=n,this.viewContainerRef=e,this.context=i,this.injector=r}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},ny=class extends Sc{element;constructor(n){super(),this.element=n instanceof T?n.nativeElement:n}},yf=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof Dc)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Bi)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof ny)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Ec=class extends yf{outletElement;_appRef;_defaultInjector;constructor(n,e,i){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=i}attachComponentPortal(n){let e;if(n.viewContainerRef){let i=n.injector||n.viewContainerRef.injector,r=i.get(ri,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:i,ngModuleRef:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let i=this._appRef,r=n.injector||this._defaultInjector||ae.NULL,o=r.get(Le,i.injector);e=Yu(n.component,{elementInjector:r,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),i.attachView(e.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,i=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return i.rootNodes.forEach(r=>this.outletElement.appendChild(r)),i.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(i);r!==-1&&e.remove(r)}),this._attachedPortal=n,i}attachDomPortal=n=>{let e=n.element;e.parentNode;let i=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(i,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var NE=(()=>{class t extends yf{_moduleRef=u(ri,{optional:!0});_document=u(U);_viewContainerRef=u(Ze);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new z;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let i=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=i.createComponent(e.component,{index:i.length,injector:e.injector||i.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return i!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=e=>{let i=e.element;i.parentNode;let r=this._document.createComment("dom-portal");e.setAttachedHost(this),i.parentNode.insertBefore(r,i),this._getRootNode().appendChild(i),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(i,r)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[te]})}return t})(),_f=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})();var TE=ED();function VE(t){return new xf(t.get(Wn),t.get(U))}var xf=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,e){this._viewportRuler=n,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=mt(-this._previousScrollPosition.left),n.style.top=mt(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,i=n.style,r=e.style,o=i.scrollBehavior||"",a=r.scrollBehavior||"";this._isEnabled=!1,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),TE&&(i.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),TE&&(i.scrollBehavior=o,r.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,i=this._viewportRuler.getViewportSize();return e.scrollHeight>i.height||e.scrollWidth>i.width}};function jE(t,n){return new wf(t.get(Oo),t.get(j),t.get(Wn),n)}var wf=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,i,r){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(Se(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var Mc=class{enable(){}disable(){}attach(){}};function ry(t,n){return n.some(e=>{let i=t.bottom<e.top,r=t.top>e.bottom,o=t.right<e.left,a=t.left>e.right;return i||r||o||a})}function RE(t,n){return n.some(e=>{let i=t.top<e.top,r=t.bottom>e.bottom,o=t.left<e.left,a=t.right>e.right;return i||r||o||a})}function Hi(t,n){return new Cf(t.get(Oo),t.get(Wn),t.get(j),n)}var Cf=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,i,r){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:r}=this._viewportRuler.getViewportSize();ry(e,[{width:i,height:r,bottom:r,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},BE=(()=>{class t{_injector=u(ae);noop=()=>new Mc;close=e=>jE(this._injector,e);block=()=>VE(this._injector);reposition=e=>Hi(this._injector,e);static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Po=class{positionStrategy;scrollStrategy=new Mc;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let i of e)n[i]!==void 0&&(this[i]=n[i])}}};var Sf=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e}};var HE=(()=>{class t{_attachedOverlays=[];_document=u(U);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let i=this._attachedOverlays.indexOf(e);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,i,r){return r.observers.length<1?!1:e.eventPredicate?e.eventPredicate(i):!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),zE=(()=>{class t extends HE{_ngZone=u(j);_renderer=u(bt).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let i=this._attachedOverlays;for(let r=i.length-1;r>-1;r--){let o=i[r];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),UE=(()=>{class t extends HE{_platform=u(De);_ngZone=u(j);_renderer=u(bt).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let i=this._document.body,r={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(i,"pointerdown",this._pointerDownListener,r),o.listen(i,"click",this._clickListener,r),o.listen(i,"auxclick",this._clickListener,r),o.listen(i,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=Ft(e)};_clickListener=e=>{let i=Ft(e),r=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if(AE(s.overlayElement,i)||AE(s.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function AE(t,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,i=n;for(;i;){if(i===t)return!0;i=e&&i instanceof ShadowRoot?i.host:i.parentNode}return!1}var $E=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return t})(),WE=(()=>{class t{_platform=u(De);_containerElement;_document=u(U);_styleLoader=u(at);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||Fv()){let r=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<r.length;o++)r[o].remove()}let i=this._document.createElement("div");i.classList.add(e),Fv()?i.setAttribute("platform","test"):this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._containerElement=i}_loadStyles(){this._styleLoader.load($E)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),oy=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,i,r){this._renderer=e,this._ngZone=i,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",r)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function ay(t){return t&&t.nodeType===1}var iy=F([]),Df=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new D;_attachments=new D;_detachments=new D;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new D;_outsidePointerEvents=new D;_afterNextRenderRef;constructor(n,e,i,r,o,a,s,l,c,d=!1,m,p){this._portalOutlet=n,this._host=e,this._pane=i,this._config=r,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=m,this._renderer=p,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),be(()=>{iy.update(i=>i.includes(this)?i:[...i,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=_t(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let i=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>i.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),be(()=>{iy.update(e=>e.filter(i=>i!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,be(()=>{iy.update(e=>e.filter(i=>i!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=_(_({},this._config),n),this._updateElementSize()}setDirection(n){this._config=ne(_({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=mt(this._config.width),n.height=mt(this._config.height),n.minWidth=mt(this._config.minWidth),n.minHeight=mt(this._config.minHeight),n.maxWidth=mt(this._config.maxWidth),n.maxHeight=mt(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;ay(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new oy(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,e,i){let r=Wa(e||[]).filter(o=>!!o);r.length&&(i?n.classList.add(...r):n.classList.remove(...r))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=_t(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(e){if(n)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},OE="cdk-overlay-connected-position-bounding-box",OL=/([A-Za-z%]+)$/;function Lo(t,n){return new Ef(n,t.get(Wn),t.get(U),t.get(De),t.get(WE))}var Ef=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new D;_resizeSubscription=le.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,i,r,o){this._viewportRuler=e,this._document=i,this._platform=r,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(OE),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,i=this._viewportRect,r=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(n,r,s),c=this._getOverlayPoint(l,e,s),d=this._getOverlayFit(c,e,i,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(d,c,i)){o.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:c,originPoint:l,position:s,overlayRect:e})}if(o.length){let s=null,l=-1;for(let c of o){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Fo(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(OE),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof T?this._origin.nativeElement:ay(this._origin)?this._origin:null}_getOriginPoint(n,e,i){let r;if(i.originX=="center")r=n.left+n.width/2;else{let a=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;r=i.originX=="start"?a:s}e.left<0&&(r-=e.left);let o;return i.originY=="center"?o=n.top+n.height/2:o=i.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:r,y:o}}_getOverlayPoint(n,e,i){let r;i.overlayX=="center"?r=-e.width/2:i.overlayX==="start"?r=this._isRtl()?-e.width:0:r=this._isRtl()?0:-e.width;let o;return i.overlayY=="center"?o=-e.height/2:o=i.overlayY=="top"?0:-e.height,{x:n.x+r,y:n.y+o}}_getOverlayFit(n,e,i,r){let o=PE(e),{x:a,y:s}=n,l=this._getOffset(r,"x"),c=this._getOffset(r,"y");l&&(a+=l),c&&(s+=c);let d=0-a,m=a+o.width-i.width,p=0-s,f=s+o.height-i.height,b=this._subtractOverflows(o.width,d,m),C=this._subtractOverflows(o.height,p,f),E=b*C;return{visibleArea:E,isCompletelyWithinViewport:o.width*o.height===E,fitsInViewportVertically:C===o.height,fitsInViewportHorizontally:b==o.width}}_canFitWithFlexibleDimensions(n,e,i){if(this._hasFlexibleDimensions){let r=i.bottom-e.y,o=i.right-e.x,a=FE(this._overlayRef.getConfig().minHeight),s=FE(this._overlayRef.getConfig().minWidth),l=n.fitsInViewportVertically||a!=null&&a<=r,c=n.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(n,e,i){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let r=PE(e),o=this._viewportRect,a=Math.max(n.x+r.width-o.width,0),s=Math.max(n.y+r.height-o.height,0),l=Math.max(o.top-i.top-n.y,0),c=Math.max(o.left-i.left-n.x,0),d=0,m=0;return r.width<=o.width?d=c||-a:d=n.x<this._getViewportMarginStart()?o.left-i.left-n.x:0,r.height<=o.height?m=l||-s:m=n.y<this._getViewportMarginTop()?o.top-i.top-n.y:0,this._previousPushAmount={x:d,y:m},{x:n.x+d,y:n.y+m}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!FL(this._lastScrollVisibility,i)){let r=new Sf(n,i);this._positionChanges.next(r)}this._lastScrollVisibility=i}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,r=n.overlayY;n.overlayX==="center"?i="center":this._isRtl()?i=n.overlayX==="start"?"right":"left":i=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${i} ${r}`}_calculateBoundingBoxRect(n,e){let i=this._viewportRect,r=this._isRtl(),o,a,s;if(e.overlayY==="top")a=n.y,o=i.height-a+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=i.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=i.height-s+this._getViewportMarginTop();else{let f=Math.min(i.bottom-n.y+i.top,n.y),b=this._lastBoundingBoxSize.height;o=f*2,a=n.y-f,o>b&&!this._isInitialRender&&!this._growAfterOpen&&(a=n.y-b/2)}let l=e.overlayX==="start"&&!r||e.overlayX==="end"&&r,c=e.overlayX==="end"&&!r||e.overlayX==="start"&&r,d,m,p;if(c)p=i.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=n.x-this._getViewportMarginStart();else if(l)m=n.x,d=i.right-n.x-this._getViewportMarginEnd();else{let f=Math.min(i.right-n.x+i.left,n.x),b=this._lastBoundingBoxSize.width;d=f*2,m=n.x-f,d>b&&!this._isInitialRender&&!this._growAfterOpen&&(m=n.x-b/2)}return{top:a,left:m,bottom:s,right:p,width:d,height:o}}_setBoundingBoxStyles(n,e){let i=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;r.width=mt(i.width),r.height=mt(i.height),r.top=mt(i.top)||"auto",r.bottom=mt(i.bottom)||"auto",r.left=mt(i.left)||"auto",r.right=mt(i.right)||"auto",e.overlayX==="center"?r.alignItems="center":r.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?r.justifyContent="center":r.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(r.maxHeight=mt(o)),a&&(r.maxWidth=mt(a))}this._lastBoundingBoxSize=i,Fo(this._boundingBox.style,r)}_resetBoundingBoxStyles(){Fo(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){Fo(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,e){let i={},r=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(r){let d=this._viewportRuler.getViewportScrollPosition();Fo(i,this._getExactOverlayY(e,n,d)),Fo(i,this._getExactOverlayX(e,n,d))}else i.position="static";let s="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),i.transform=s.trim(),a.maxHeight&&(r?i.maxHeight=mt(a.maxHeight):o&&(i.maxHeight="")),a.maxWidth&&(r?i.maxWidth=mt(a.maxWidth):o&&(i.maxWidth="")),Fo(this._pane.style,i)}_getExactOverlayY(n,e,i){let r={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i)),n.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;r.bottom=`${a-(o.y+this._overlayRect.height)}px`}else r.top=mt(o.y);return r}_getExactOverlayX(n,e,i){let r={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i));let a;if(this._isRtl()?a=n.overlayX==="end"?"left":"right":a=n.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;r.right=`${s-(o.x+this._overlayRect.width)}px`}else r.left=mt(o.x);return r}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),i=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:RE(n,i),isOriginOutsideView:ry(n,i),isOverlayClipped:RE(e,i),isOverlayOutsideView:ry(e,i)}}_subtractOverflows(n,...e){return e.reduce((i,r)=>i-Math.max(r,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return{top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+n-this._getViewportMarginEnd(),bottom:i.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&Wa(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof T)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,i=n.height||0;return{top:n.y,bottom:n.y+i,left:n.x,right:n.x+e,height:i,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let i=e.getBoundingClientRect();return n&&(e.style.display=""),i}};function Fo(t,n){for(let e in n)Object.hasOwn(n,e)&&(t[e]=n[e]);return t}function FE(t){if(typeof t!="number"&&t!=null){let[n,e]=t.split(OL);return!e||e==="px"?parseFloat(n):null}return t||null}function PE(t){return{top:Math.floor(t.top),right:Math.floor(t.right),bottom:Math.floor(t.bottom),left:Math.floor(t.left),width:Math.floor(t.width),height:Math.floor(t.height)}}function FL(t,n){return t===n?!0:t.isOriginClipped===n.isOriginClipped&&t.isOriginOutsideView===n.isOriginOutsideView&&t.isOverlayClipped===n.isOverlayClipped&&t.isOverlayOutsideView===n.isOverlayOutsideView}var LE="cdk-global-overlay-wrapper";function GE(t){return new Mf}var Mf=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(LE),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,i=this._overlayRef.getConfig(),{width:r,height:o,maxWidth:a,maxHeight:s}=i,l=(r==="100%"||r==="100vw")&&(!a||a==="100%"||a==="100vw"),c=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),d=this._xPosition,m=this._xOffset,p=this._overlayRef.getConfig().direction==="rtl",f="",b="",C="";l?C="flex-start":d==="center"?(C="center",p?b=m:f=m):p?d==="left"||d==="end"?(C="flex-end",f=m):(d==="right"||d==="start")&&(C="flex-start",b=m):d==="left"||d==="start"?(C="flex-start",f=m):(d==="right"||d==="end")&&(C="flex-end",b=m),n.position=this._cssPosition,n.marginLeft=l?"0":f,n.marginTop=c?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=l?"0":b,e.justifyContent=C,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,i=e.style;e.classList.remove(LE),i.justifyContent=i.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},qE=(()=>{class t{_injector=u(ae);global(){return GE()}flexibleConnectedTo(e){return Lo(this._injector,e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Ic=new y("OVERLAY_DEFAULT_CONFIG");function Vo(t,n){t.get(at).load($E);let e=t.get(WE),i=t.get(U),r=t.get(st),o=t.get(Xt),a=t.get(Jt),s=t.get(Ne,null,{optional:!0})||t.get(bt).createRenderer(null,null),l=new Po(n),c=t.get(Ic,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!i.body||!("showPopover"in i.body)?l.usePopover=!1:l.usePopover=n?.usePopover??c;let d=i.createElement("div"),m=i.createElement("div");d.id=r.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),m.appendChild(d),l.usePopover&&(m.setAttribute("popover","manual"),m.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return ay(p)?p.after(m):p?.type==="parent"?p.element.appendChild(m):e.getContainerElement().appendChild(m),new Df(new Ec(d,o,t),m,d,l,t.get(j),t.get(zE),i,t.get(br),t.get(UE),n?.disableAnimations??t.get(Zs,null,{optional:!0})==="NoopAnimations",t.get(Le),s)}var YE=(()=>{class t{scrollStrategies=u(BE);_positionBuilder=u(qE);_injector=u(ae);create(e){return Vo(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),PL=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],LL=new y("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(ae);return()=>Hi(t)}}),as=(()=>{class t{elementRef=u(T);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return t})(),KE=new y("cdk-connected-overlay-default-config"),If=(()=>{class t{_dir=u(Jt,{optional:!0});_injector=u(ae);_overlayRef;_templatePortal;_backdropSubscription=le.EMPTY;_attachSubscription=le.EMPTY;_detachSubscription=le.EMPTY;_positionSubscription=le.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=u(LL);_ngZone=u(j);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new z;positionChange=new z;attach=new z;detach=new z;overlayKeydown=new z;overlayOutsideClick=new z;constructor(){let e=u(gt),i=u(Ze),r=u(KE,{optional:!0}),o=u(Ic,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new Bi(e,i),this.scrollStrategy=this._scrollStrategyFactory(),r&&this._assignConfig(r)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=PL);let e=this._overlayRef=Vo(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(i=>{this.overlayKeydown.next(i),i.keyCode===27&&!this.disableClose&&!zt(i)&&(i.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(i=>{let r=this._getOriginElement(),o=Ft(i);(!r||r!==o&&!r.contains(o))&&this.overlayOutsideClick.next(i)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),i=new Po({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(i.height=this.height),(this.minWidth||this.minWidth===0)&&(i.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(i.minHeight=this.minHeight),this.backdropClass&&(i.backdropClass=this.backdropClass),this.panelClass&&(i.panelClass=this.panelClass),i}_updatePositionStrategy(e){let i=this.positions.map(r=>({originX:r.originX,originY:r.originY,overlayX:r.overlayX,overlayY:r.overlayY,offsetX:r.offsetX||this.offsetX,offsetY:r.offsetY||this.offsetY,panelClass:r.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(i).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=Lo(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof as?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof as?this.origin.elementRef.nativeElement:this.origin instanceof T?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(i=>this.backdropClick.emit(i)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Tp(()=>this.positionChange.observers.length>0)).subscribe(i=>{this._ngZone.run(()=>this.positionChange.emit(i)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",R],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",R],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",R],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",R],push:[2,"cdkConnectedOverlayPush","push",R],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",e=>e==="url-change"||e==="pop-state"?e:R(e)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",R],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Te]})}return t})(),jo=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({providers:[YE],imports:[_e,_f,Cc,Cc]})}return t})();var VL=20;var jL=new y("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(ae);return()=>Hi(t,{scrollThrottle:VL})}}),BL=new y("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var ZE="tooltip-panel",HL={passive:!0},zL=8,UL=8,$L=24,WL=200,kc=(()=>{class t{_elementRef=u(T);_ngZone=u(j);_platform=u(De);_ariaDescriber=u(Wm);_focusMonitor=u(Cn);_dir=u(Jt);_injector=u(ae);_viewContainerRef=u(Ze);_mediaMatcher=u(Ga);_document=u(U);_renderer=u(Ne);_animationsDisabled=tt();_defaultOptions=u(BL,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=XE;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Kt(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let i=Kt(e);this._disabled!==i&&(this._disabled=i,i?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=ui(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=ui(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let i=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(i)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new D;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=zL}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(xe(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(i=>i()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,i){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(i);this._detach(),this._portal=this._portal||new Dc(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=r.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(xe(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let i=this._tooltipInstance;i&&(i.isVisible()?i.hide(e):(i._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&a._origin instanceof T)return this._overlayRef;this._detach()}let i=this._injector.get(Oo).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${ZE}`,o=Lo(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(i).withPopoverLocation("global");return o.positionChanges.pipe(xe(this._destroyed)).subscribe(a=>{this._updateCurrentPositionClass(a.connectionPair),this._tooltipInstance&&a.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Vo(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(jL)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(xe(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(xe(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(xe(this._destroyed)).subscribe(a=>{a.preventDefault(),a.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(xe(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let i=e.getConfig().positionStrategy,r=this._getOrigin(),o=this._getOverlayPosition();i.withPositions([this._addOffset(_(_({},r.main),o.main)),this._addOffset(_(_({},r.fallback),o.fallback))])}_addOffset(e){let i=UL,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-i:e.originY==="bottom"?e.offsetY=i:e.originX==="start"?e.offsetX=r?-i:i:e.originX==="end"&&(e.offsetX=r?i:-i),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"||i=="below"?r={originX:"center",originY:i=="above"?"top":"bottom"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={originX:"start",originY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:o,y:a}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:o,originY:a}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"?r={overlayX:"center",overlayY:"bottom"}:i=="below"?r={overlayX:"center",overlayY:"top"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:o,y:a}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:o,overlayY:a}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),_t(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,i){return this.position==="above"||this.position==="below"?i==="top"?i="bottom":i==="bottom"&&(i="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:i}}_updateCurrentPositionClass(e){let{overlayY:i,originX:r,originY:o}=e,a;if(i==="center"?this._dir&&this._dir.value==="rtl"?a=r==="end"?"left":"right":a=r==="start"?"left":"right":a=i==="bottom"&&o==="top"?"above":"below",a!==this._currentPosition){let s=this._overlayRef;if(s){let l=`${this._cssClassPrefix}-${ZE}-`;s.removePanelClass(l+this._currentPosition),s.addPanelClass(l+a)}this._currentPosition=a}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let i=e.targetTouches?.[0],r=i?{x:i.clientX,y:i.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let i;e.x!==void 0&&e.y!==void 0&&(i=e),this.show(void 0,i)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let i=e.relatedTarget;(!i||!this._overlayRef?.overlayElement.contains(i))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let i=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;i!==r&&!r.contains(i)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,i){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,i,HL))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let i=this._elementRef.nativeElement,r=i.style;(e==="on"||i.nodeName!=="INPUT"&&i.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!i.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||_t({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!zt(e):!0;static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(i,r){i&2&&G("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return t})(),XE=(()=>{class t{_changeDetectorRef=u(Pe);_elementRef=u(T);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=tt();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new D;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>$L&&e.width>=WL}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let i=this._tooltip.nativeElement,r=this._showAnimation,o=this._hideAnimation;if(i.classList.remove(e?o:r),i.classList.add(e?r:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let a=getComputedStyle(i);(a.getPropertyValue("animation-duration")==="0s"||a.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(i.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["tooltip"];return A({type:t,selectors:[["mat-tooltip-component"]],viewQuery:function(r,o){if(r&1&&ut(e,7),r&2){let a;$(a=W())&&(o._tooltip=a.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(r,o){r&1&&ie("mouseleave",function(s){return o._handleMouseLeave(s)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(r,o){r&1&&(Be(0,"div",1,0),wa("animationend",function(s){return o._handleAnimationEnd(s)}),Be(2,"div",2),x(3),$e()()),r&2&&(dn(o.tooltipClass),G("mdc-tooltip--multiline",o._isMultiline),v(3),Xe(o.message))},styles:[`.mat-mdc-tooltip {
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
`],encapsulation:2})})()}return t})();var kf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[Rv,jo,_e,ji]})}return t})();var eM=Symbol("FIELD_TREE");var tM=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),JE=class{reducer;create;brand;[tM];constructor(n,e){this.reducer=n,this.create=e}};function Nc(t){return typeof t=="function"&&t[eM]===!0}var Nf=new y("");var sy=class{_box;_destroyed=new D;_resizeSubject=new D;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new re(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(Se(e=>e.some(i=>i.target===n)),Sd({bufferSize:1,refCount:!0}),xe(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},nM=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=u(j);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new sy(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var zi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-label"]]})}return t})(),cM=new y("MatError"),Tc=(()=>{class t{id=u(st).getId("mat-mdc-error-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(i,r){i&2&&Hn("id",r.id)},inputs:{id:"id"},features:[pe([{provide:cM,useExisting:t}])]})}return t})(),ly=(()=>{class t{align="start";id=u(st).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(Hn("id",r.id),ye("align",null),G("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),GL=new y("MatPrefix");var qL=new y("MatSuffix");var dM=new y("FloatingLabelParent"),iM=(()=>{class t{_elementRef=u(T);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(nM);_ngZone=u(j);_parent=u(dM);_resizeSubscription=new le;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return YL(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&G("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function YL(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var rM="mdc-line-ripple--active",Tf="mdc-line-ripple--deactivating",oM=(()=>{class t{_elementRef=u(T);_cleanupTransitionEnd;constructor(){let e=u(j),i=u(Ne);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Tf),e.add(rM)}deactivate(){this._elementRef.nativeElement.classList.add(Tf)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(Tf);e.propertyName==="opacity"&&r&&i.remove(rM,Tf)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),aM=(()=>{class t{_elementRef=u(T);_ngZone=u(j);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["notch"];return A({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&ut(e,5),o&2){let s;$(s=W())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&G("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(Ee(),Ht(0,"div",1),Be(1,"div",2,0),P(3),$e(),Ht(4,"div",3))},encapsulation:2})})()}return t})(),Rc=(()=>{class t{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t})}return t})();var Ac=new y("MatFormField"),KL=new y("MAT_FORM_FIELD_DEFAULT_OPTIONS"),sM="fill",ZL="auto",lM="fixed",XL="translateY(-50%)",kr=(()=>{class t{_elementRef=u(T);_changeDetectorRef=u(Pe);_platform=u(De);_idGenerator=u(st);_ngZone=u(j);_defaults=u(KL,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Bt(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Dl("iconPrefixContainer");_textPrefixContainerSignal=Dl("textPrefixContainer");_iconSuffixContainerSignal=Dl("iconSuffixContainer");_textSuffixContainerSignal=Dl("textSuffixContainer");_prefixSuffixContainers=Gt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=_C(zi);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Kt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||ZL}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||sM;this._appearanceSignal.set(i)}_appearanceSignal=F(sM);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||lM}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||lM}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new D;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=tt();constructor(){let e=this._defaults,i=u(Jt);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),ln(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=Nc(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!Nc(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Gt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(wt([void 0,void 0]),oe(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),Cd(),Se(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!Nc(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(xe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),ft(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){kb({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Gt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(Nc(i)){let r=i();return e==="valid"?r.valid():e==="dirty"?r.dirty():e==="touched"?r.touched():e==="pending"?r.pending():e==="untouched"?!r.touched():e==="pristine"?!r.dirty():e==="invalid"?!r.valid():!1}else{let r=i;return e==="valid"?r.valid:e==="dirty"?r.dirty:e==="touched"?r.touched:e==="pending"?r.pending:e==="untouched"?r.untouched:e==="pristine"?r.pristine:e==="invalid"?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",m=`${a+s}px`,f=`calc(${d} * (${m} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,b=`var(--mat-mdc-form-field-label-transform, ${XL} translateX(${f}))`,C=a+s+l+c;return[b,C]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],i=["textPrefixContainer"],r=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(me,ke){me&1&&Ce(0,"span",21)}function d(me,ke){if(me&1&&(g(0,"label",20),P(1,1),I(2,c,1,0,"span",21),h()),me&2){let S=Z(2);se("floating",S._shouldLabelFloat())("monitorResize",S._hasOutline())("id",S._labelId),ye("for",S._control.disableAutomaticLabeling?null:S._control.id),v(2),k(!S.hideRequiredMarker&&S._unwrapMaybeSignal(S._control.required)?2:-1)}}function m(me,ke){if(me&1&&I(0,d,3,5,"label",20),me&2){let S=Z();k(S._hasFloatingLabel()?0:-1)}}function p(me,ke){me&1&&Ce(0,"div",7)}function f(me,ke){}function b(me,ke){if(me&1&&ze(0,f,0,0,"ng-template",13),me&2){Z(2);let S=Ti(1);se("ngTemplateOutlet",S)}}function C(me,ke){if(me&1&&(g(0,"div",9),I(1,b,1,1,null,13),h()),me&2){let S=Z();se("matFormFieldNotchedOutlineOpen",S._shouldLabelFloat()),v(),k(S._forceDisplayInfixLabel()?-1:1)}}function E(me,ke){me&1&&(g(0,"div",10,2),P(2,2),h())}function N(me,ke){me&1&&(g(0,"div",11,3),P(2,3),h())}function q(me,ke){}function Qe(me,ke){if(me&1&&ze(0,q,0,0,"ng-template",13),me&2){Z();let S=Ti(1);se("ngTemplateOutlet",S)}}function In(me,ke){me&1&&(g(0,"div",14,4),P(2,4),h())}function en(me,ke){me&1&&(g(0,"div",15,5),P(2,5),h())}function kn(me,ke){me&1&&Ce(0,"div",16)}function Rr(me,ke){me&1&&(g(0,"div",18),P(1,6),h())}function Yi(me,ke){if(me&1&&(g(0,"mat-hint",22),x(1),h()),me&2){let S=Z(2);se("id",S._hintLabelId),v(),Xe(S.hintLabel)}}function Yn(me,ke){if(me&1&&(g(0,"div",19),I(1,Yi,2,2,"mat-hint",22),P(2,7),Ce(3,"div",23),P(4,8),h()),me&2){let S=Z();v(),k(S.hintLabel?1:-1)}}return A({type:t,selectors:[["mat-form-field"]],contentQueries:function(ke,S,Ae){if(ke&1&&(ju(Ae,S._labelChild,zi,5),vt(Ae,Rc,5)(Ae,GL,5)(Ae,qL,5)(Ae,cM,5)(Ae,ly,5)),ke&2){Hu();let Ut;$(Ut=W())&&(S._formFieldControl=Ut.first),$(Ut=W())&&(S._prefixChildren=Ut),$(Ut=W())&&(S._suffixChildren=Ut),$(Ut=W())&&(S._errorChildren=Ut),$(Ut=W())&&(S._hintChildren=Ut)}},viewQuery:function(ke,S){if(ke&1&&(Bu(S._iconPrefixContainerSignal,e,5)(S._textPrefixContainerSignal,i,5)(S._iconSuffixContainerSignal,r,5)(S._textSuffixContainerSignal,o,5),ut(a,5)(e,5)(i,5)(r,5)(o,5)(iM,5)(aM,5)(oM,5)),ke&2){Hu(4);let Ae;$(Ae=W())&&(S._textField=Ae.first),$(Ae=W())&&(S._iconPrefixContainer=Ae.first),$(Ae=W())&&(S._textPrefixContainer=Ae.first),$(Ae=W())&&(S._iconSuffixContainer=Ae.first),$(Ae=W())&&(S._textSuffixContainer=Ae.first),$(Ae=W())&&(S._floatingLabel=Ae.first),$(Ae=W())&&(S._notchedOutline=Ae.first),$(Ae=W())&&(S._lineRipple=Ae.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(ke,S){ke&2&&G("mat-mdc-form-field-label-always-float",S._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",S._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",S._hasIconSuffix)("mat-form-field-invalid",S._unwrapMaybeSignal(S._control.errorState))("mat-form-field-disabled",S._unwrapMaybeSignal(S._control.disabled))("mat-form-field-autofilled",S._unwrapMaybeSignal(S._control.autofilled))("mat-form-field-appearance-fill",S.appearance=="fill")("mat-form-field-appearance-outline",S.appearance=="outline")("mat-form-field-hide-placeholder",S._hasFloatingLabel()&&!S._shouldLabelFloat())("mat-primary",S.color!=="accent"&&S.color!=="warn")("mat-accent",S.color==="accent")("mat-warn",S.color==="warn")("ng-untouched",S._shouldForward("untouched"))("ng-touched",S._shouldForward("touched"))("ng-pristine",S._shouldForward("pristine"))("ng-dirty",S._shouldForward("dirty"))("ng-valid",S._shouldForward("valid"))("ng-invalid",S._shouldForward("invalid"))("ng-pending",S._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[pe([{provide:Ac,useExisting:t},{provide:dM,useExisting:t}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(ke,S){if(ke&1&&(Ee(s),ze(0,m,1,1,"ng-template",null,0,Uu),g(2,"div",6,1),ie("click",function(Ut){return S._control.onContainerClick(Ut)}),I(4,p,1,0,"div",7),g(5,"div",8),I(6,C,2,2,"div",9),I(7,E,3,0,"div",10),I(8,N,3,0,"div",11),g(9,"div",12),I(10,Qe,1,1,null,13),P(11),h(),I(12,In,3,0,"div",14),I(13,en,3,0,"div",15),h(),I(14,kn,1,0,"div",16),h(),g(15,"div",17),I(16,Rr,2,0,"div",18)(17,Yn,5,1,"div",19),h()),ke&2){let Ae,Ut=S._unwrapMaybeSignal(S._control.disabled);v(2),G("mdc-text-field--filled",!S._hasOutline())("mdc-text-field--outlined",S._hasOutline())("mdc-text-field--no-label",!S._hasFloatingLabel())("mdc-text-field--disabled",Ut)("mdc-text-field--invalid",S._unwrapMaybeSignal(S._control.errorState)),v(2),k(!S._hasOutline()&&!Ut?4:-1),v(2),k(S._hasOutline()?6:-1),v(),k(S._hasIconPrefix?7:-1),v(),k(S._hasTextPrefix?8:-1),v(2),k(!S._hasOutline()||S._forceDisplayInfixLabel()?10:-1),v(2),k(S._hasTextSuffix?12:-1),v(),k(S._hasIconSuffix?13:-1),v(),k(S._hasOutline()?-1:14),v(),G("mat-mdc-form-field-subscript-dynamic-size",S.subscriptSizing==="dynamic");let KM=S._getSubscriptMessageType();v(),k((Ae=KM)==="error"?16:Ae==="hint"?17:-1)}},dependencies:[iM,aM,Ob,oM,ly],styles:[`.mdc-text-field {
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
`],encapsulation:2})})()}return t})();var Gn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[qa,kr,_e]})}return t})();var QL=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return t})(),JL={passive:!0},uM=(()=>{class t{_platform=u(De);_ngZone=u(j);_renderer=u(bt).createRenderer(null,null);_styleLoader=u(at);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return nt;this._styleLoader.load(QL);let i=Yt(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new D,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",s,JL)));return this._monitoredElements.set(i,{subject:o,unlisten:l}),o}stopMonitoring(e){let i=Yt(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var mM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})();var fM=new y("MAT_INPUT_VALUE_ACCESSOR");var Rf=(()=>{class t{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var ls=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,i,r,o){this._defaultMatcher=n,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?Bt(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return n?.isErrorState(i,e)??!1}};var e2=["button","checkbox","file","hidden","image","radio","range","reset","submit"],t2=new y("MAT_INPUT_CONFIG"),cs=(()=>{class t{_elementRef=u(T);_platform=u(De);ngControl=u(Mn,{optional:!0,self:!0});_autofillMonitor=u(uM);_ngZone=u(j);_formField=u(Ac,{optional:!0});_renderer=u(Ne);_uid=u(st).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=u(t2,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new D;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Kt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Ue.required)??!1}set required(e){this._required=Kt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Pv().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Kt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Pv().has(e));constructor(){let e=u(_c,{optional:!0}),i=u(Vi,{optional:!0}),r=u(Rf),o=u(fM,{optional:!0,self:!0}),a=u(Nf,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?Bt(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new ls(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&ln(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){e2.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&ie("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),i&2&&(Hn("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),ye("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),G("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",R]},exportAs:["matInput"],features:[pe([{provide:Rc,useExisting:t}]),Te]})}return t})(),ds=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[Gn,Gn,mM,_e]})}return t})();var us={id:0,name:"",address:"",city:"",province:"",postalCode:"",phone:"",type:"",email:""},ms={id:"",vendorId:0,name:"",cost:0,msrp:0,rop:0,eoq:0,qoh:0,qoo:0};var n2=/^[(]{0,1}[0-9]{3}[)\.\- ]{0,1}[0-9]{3}[\.\- ]{0,1}[0-9]{4}$/;function pM(t){return n2.test(t.value)?null:{invalidPhone:!0}}function i2(t,n){t&1&&(g(0,"mat-error"),x(1,"Name is required"),h())}function r2(t,n){t&1&&(g(0,"mat-error"),x(1,"Address is required"),h())}function o2(t,n){t&1&&(g(0,"mat-error"),x(1,"City is required"),h())}function a2(t,n){t&1&&(g(0,"mat-error"),x(1,"Province is required"),h())}function s2(t,n){t&1&&(g(0,"mat-error"),x(1,"Postal code is required"),h())}function l2(t,n){t&1&&(g(0,"mat-error"),x(1,"Phone is required"),h())}function c2(t,n){t&1&&(g(0,"mat-error"),x(1,"Format: ###-###-####"),h())}function d2(t,n){t&1&&(g(0,"mat-error"),x(1,"Type is required"),h())}function u2(t,n){t&1&&(g(0,"mat-error"),x(1,"Email is required"),h())}function m2(t,n){t&1&&(g(0,"mat-error"),x(1,"Format: a@b.c"),h())}function f2(t,n){if(t&1){let e=At();g(0,"button",16),ie("click",function(){Ge(e);let r=Z();return qe(r.deleted.emit(r.vendor().id))}),x(1,"Delete"),h(),Ce(2,"span",14)}}var Af=class t{vendor=Qt(us);saved=hr();closed=hr();deleted=hr();vendorForm=new Mr({id:new lt(0,{nonNullable:!0}),name:new lt("",{nonNullable:!0,validators:[Ue.required]}),address:new lt("",{nonNullable:!0,validators:[Ue.required]}),city:new lt("",{nonNullable:!0,validators:[Ue.required]}),province:new lt("",{nonNullable:!0,validators:[Ue.required]}),postalCode:new lt("",{nonNullable:!0,validators:[Ue.required]}),phone:new lt("",{nonNullable:!0,validators:[Ue.required,pM]}),type:new lt("",{nonNullable:!0,validators:[Ue.required]}),email:new lt("",{nonNullable:!0,validators:[Ue.required,Ue.email]})});ngOnInit(){this.vendorForm.setValue(this.vendor())}save(){this.saved.emit(this.vendorForm.getRawValue())}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=A({type:t,selectors:[["app-vendor-details"]],inputs:{vendor:[1,"vendor"]},outputs:{saved:"saved",closed:"closed",deleted:"deleted"},decls:59,vars:13,consts:[[3,"formGroup"],["type","hidden","formControlName","id"],[2,"display","flex"],[2,"width","90%","margin","auto"],["matInput","","type","text","required","","formControlName","name"],["matInput","","type","text","required","","formControlName","address"],["matInput","","type","text","required","","formControlName","city"],["matInput","","type","text","required","","formControlName","province"],["matInput","","type","text","required","","formControlName","postalCode"],["matInput","","type","text","required","","formControlName","phone"],["matInput","","type","text","required","","formControlName","type"],["matInput","","type","email","required","","formControlName","email"],[2,"display","flex","width","90%","margin","auto","margin-top","1em"],["mat-raised-button","","type","button",2,"color","green",3,"click","disabled"],[2,"flex","1 1 auto"],["mat-raised-button","","type","button",2,"color","maroon",3,"click"],["mat-raised-button","","type","button",2,"color","red",3,"click"]],template:function(e,i){e&1&&(g(0,"form",0)(1,"input",1),Ye(),h(),g(2,"div",2)(3,"mat-form-field",3)(4,"mat-label"),x(5,"Name"),h(),g(6,"input",4),Ye(),h(),I(7,i2,2,0,"mat-error"),h()(),g(8,"div",2)(9,"mat-form-field",3)(10,"mat-label"),x(11,"Address"),h(),g(12,"input",5),Ye(),h(),I(13,r2,2,0,"mat-error"),h()(),g(14,"div",2)(15,"mat-form-field",3)(16,"mat-label"),x(17,"City"),h(),g(18,"input",6),Ye(),h(),I(19,o2,2,0,"mat-error"),h()(),g(20,"div",2)(21,"mat-form-field",3)(22,"mat-label"),x(23,"Province"),h(),g(24,"input",7),Ye(),h(),I(25,a2,2,0,"mat-error"),h()(),g(26,"div",2)(27,"mat-form-field",3)(28,"mat-label"),x(29,"Postal Code"),h(),g(30,"input",8),Ye(),h(),I(31,s2,2,0,"mat-error"),h()(),g(32,"div",2)(33,"mat-form-field",3)(34,"mat-label"),x(35,"Phone"),h(),g(36,"input",9),Ye(),h(),I(37,l2,2,0,"mat-error"),I(38,c2,2,0,"mat-error"),h()(),g(39,"div",2)(40,"mat-form-field",3)(41,"mat-label"),x(42,"Type"),h(),g(43,"input",10),Ye(),h(),I(44,d2,2,0,"mat-error"),h()(),g(45,"div",2)(46,"mat-form-field",3)(47,"mat-label"),x(48,"Email"),h(),g(49,"input",11),Ye(),h(),I(50,u2,2,0,"mat-error"),I(51,m2,2,0,"mat-error"),h()(),g(52,"div",12)(53,"button",13),ie("click",function(){return i.save()}),x(54,"Save"),h(),Ce(55,"span",14),I(56,f2,3,0),g(57,"button",15),ie("click",function(){return i.closed.emit()}),x(58,"Close"),h()()()),e&2&&(se("formGroup",i.vendorForm),v(),Ke(),v(5),Ke(),v(),k(i.vendorForm.get("name")?.hasError("required")?7:-1),v(5),Ke(),v(),k(i.vendorForm.get("address")?.hasError("required")?13:-1),v(5),Ke(),v(),k(i.vendorForm.get("city")?.hasError("required")?19:-1),v(5),Ke(),v(),k(i.vendorForm.get("province")?.hasError("required")?25:-1),v(5),Ke(),v(),k(i.vendorForm.get("postalCode")?.hasError("required")?31:-1),v(5),Ke(),v(),k(i.vendorForm.get("phone")?.hasError("required")?37:-1),v(),k(i.vendorForm.get("phone")?.hasError("invalidPhone")?38:-1),v(5),Ke(),v(),k(i.vendorForm.get("type")?.hasError("required")?44:-1),v(5),Ke(),v(),k(i.vendorForm.get("email")?.hasError("required")?50:-1),v(),k(i.vendorForm.get("email")?.hasError("email")?51:-1),v(2),se("disabled",!i.vendorForm.valid),v(3),k(i.vendor().id>0?56:-1))},dependencies:[gf,hf,Ir,os,pf,rs,Vi,wc,En,Cr,Tc,Gn,kr,zi,ds,cs],styles:["mat-error[_ngcontent-%COMP%]{text-align:right}"]})};var Nr=class{constructor(n,e){this.http=n;this.endPoint=e}http;endPoint;apiURL(){return window.location.hostname==="localhost"?"http://localhost:8080/api":"/api"}getAll(){return this.http.get(`${this.apiURL()}/${this.endPoint}`)}getAllBy(n,e){return this.http.get(`${this.apiURL()}/${this.endPoint}/${n}/${e}`)}getById(n){return this.http.get(`${this.apiURL()}/${this.endPoint}/${n}`)}create(n){return this.http.post(`${this.apiURL()}/${this.endPoint}`,n)}update(n){return this.http.put(`${this.apiURL()}/${this.endPoint}`,n)}delete(n){return this.http.delete(`${this.apiURL()}/${this.endPoint}/${n}`)}};var Tr=class t extends Nr{constructor(n){super(n,"vendors")}static \u0275fac=function(e){return new(e||t)(H(si))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};var p2=(t,n)=>n.id;function h2(t,n){if(t&1){let e=At();g(0,"mat-card-title",1),x(1),h(),g(2,"app-vendor-details",2),ie("saved",function(r){Ge(e);let o=Z();return qe(o.saveVendor(r))})("deleted",function(r){Ge(e);let o=Z();return qe(o.deleteVendor(r))})("closed",function(){Ge(e);let r=Z();return qe(r.refresh())}),h()}if(t&2){let e=Z();v(),Dt(" ",e.newVendor()?"New Vendor":"Vendor Details"," "),v(),se("vendor",e.vendorInDetail())}}function g2(t,n){if(t&1){let e=At();g(0,"mat-list-item",3),ie("click",function(){let r=Ge(e).$implicit,o=Z(2);return qe(o.selectVendor(r))}),x(1),h()}if(t&2){let e=n.$implicit;v(),zu(" ",e.id," - ",e.name,", ",e.city," (",e.type,") ")}}function b2(t,n){if(t&1&&(g(0,"mat-card-title",1),x(1,"Vendors"),h(),g(2,"mat-list"),fr(3,g2,2,4,"mat-list-item",null,p2),h()),t&2){let e=Z();v(3),pr(e.vendors())}}function v2(t,n){if(t&1){let e=At();g(0,"button",4),ie("click",function(){Ge(e);let r=Z();return qe(r.addNewVendor())}),g(1,"mat-icon"),x(2,"control_point"),h()()}}var Of=class t{constructor(n){this.vendorService=n}vendorService;vendors=F([]);vendorInDetail=F(us);newVendor=F(!1);ngOnInit(){this.refresh()}refresh(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>console.error(n),complete:()=>this.selectVendor(us)})}selectVendor(n){this.vendorInDetail.set(n),this.newVendor.set(!1)}hasVendorSelected(){return this.vendorInDetail().id>0||this.newVendor()}addNewVendor(){this.vendorInDetail.set(us),this.newVendor.set(!0)}saveVendor(n){this.newVendor()?this.createVendor(n):this.updateVendor(n)}updateVendor(n){this.vendorService.update(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}createVendor(n){this.vendorService.create(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}deleteVendor(n){this.vendorService.delete(n.toString()).subscribe({next:e=>console.log(`${e} deleted`),error:e=>console.error(e),complete:()=>this.refresh()})}static \u0275fac=function(e){return new(e||t)(Q(Tr))};static \u0275cmp=A({type:t,selectors:[["app-vendor-home"]],decls:5,vars:2,consts:[["mat-fab","","matTooltip","Add New Vendor","color","primary",1,"addicon","add-vendor-btn"],["align","center",2,"margin","1rem"],[3,"saved","deleted","closed","vendor"],[3,"click"],["mat-fab","","matTooltip","Add New Vendor","color","primary",1,"addicon","add-vendor-btn",3,"click"]],template:function(e,i){e&1&&(g(0,"mat-card")(1,"mat-card-content"),I(2,h2,3,2)(3,b2,5,0),h()(),I(4,v2,3,0,"button",0)),e&2&&(v(2),k(i.hasVendorSelected()?2:3),v(2),k(i.hasVendorSelected()?-1:4))},dependencies:[En,Ym,mi,Sr,Xa,Dr,Ja,Qa,vf,ME,IE,kf,kc,Af],styles:["mat-list-item[_ngcontent-%COMP%]:nth-child(odd){background-color:#fff}mat-list-item[_ngcontent-%COMP%]:nth-child(2n){background-color:#eee}mat-list-item[_ngcontent-%COMP%]{border-radius:10px}.addicon[_ngcontent-%COMP%]{position:fixed;bottom:1rem;right:1rem;z-index:1000}"]})};var Ff=class t{static \u0275fac=function(e){return new(e||t)};static \u0275cmp=A({type:t,selectors:[["app-home"]],decls:9,vars:0,consts:[["align","center"],[2,"margin","2rem"],[2,"font-size","small"],["align","end"],[2,"padding-right","1em"]],template:function(e,i){e&1&&(g(0,"mat-card",0)(1,"mat-card-title",1)(2,"div"),x(3,"Exercises"),h(),g(4,"div",2),x(5,"v1.0"),h()(),g(6,"mat-card-footer",3)(7,"span",4),x(8,"\xA9INFO 5153 - 2025"),h()()())},dependencies:[mi,Sr,VD,Dr],encapsulation:2})};var qn=new y("CDK_TABLE");var Lf=(()=>{class t{template=u(gt);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkCellDef",""]]})}return t})(),Vf=(()=>{class t{template=u(gt);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkHeaderCellDef",""]]})}return t})(),jf=(()=>{class t{template=u(gt);static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkFooterCellDef",""]]})}return t})(),$i=(()=>{class t{_table=u(qn,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,"-"),this._updateColumnCssClassName())}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkColumnDef",""]],contentQueries:function(i,r,o){if(i&1&&vt(o,Lf,5)(o,Vf,5)(o,jf,5),i&2){let a;$(a=W())&&(r.cell=a.first),$(a=W())&&(r.headerCell=a.first),$(a=W())&&(r.footerCell=a.first)}},inputs:{name:[0,"cdkColumnDef","name"],sticky:[2,"sticky","sticky",R],stickyEnd:[2,"stickyEnd","stickyEnd",R]}})}return t})(),Fc=class{constructor(n,e){e.nativeElement.classList.add(...n._columnCssClassName)}},vM=(()=>{class t extends Fc{constructor(){super(u($i),u(T))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-header-cell"],["th","cdk-header-cell",""]],hostAttrs:["role","columnheader",1,"cdk-header-cell"],features:[te]})}return t})(),yM=(()=>{class t extends Fc{constructor(){let e=u($i),i=u(T);super(e,i);let r=e._table?._getCellRole();r&&i.nativeElement.setAttribute("role",r)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-footer-cell"],["td","cdk-footer-cell",""]],hostAttrs:[1,"cdk-footer-cell"],features:[te]})}return t})(),_M=(()=>{class t extends Fc{constructor(){let e=u($i),i=u(T);super(e,i);let r=e._table?._getCellRole();r&&i.nativeElement.setAttribute("role",r)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-cell"],["td","cdk-cell",""]],hostAttrs:[1,"cdk-cell"],features:[te]})}return t})();var fy=(()=>{class t{template=u(gt);_differs=u(Ea);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let i=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(i).create(),this._columnsDiffer.diff(i)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Pc?e.headerCell.template:this instanceof Lc?e.footerCell.template:e.cell.template}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,features:[Te]})}return t})(),Pc=(()=>{class t extends fy{_table=u(qn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkHeaderRowDef",""]],inputs:{columns:[0,"cdkHeaderRowDef","columns"],sticky:[2,"cdkHeaderRowDefSticky","sticky",R]},features:[te,Te]})}return t})(),Lc=(()=>{class t extends fy{_table=u(qn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkFooterRowDef",""]],inputs:{columns:[0,"cdkFooterRowDef","columns"],sticky:[2,"cdkFooterRowDefSticky","sticky",R]},features:[te,Te]})}return t})(),Bf=(()=>{class t extends fy{_table=u(qn,{optional:!0});when;static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","cdkRowDef",""]],inputs:{columns:[0,"cdkRowDefColumns","columns"],when:[0,"cdkRowDefWhen","when"]},features:[te]})}return t})(),Ui=(()=>{class t{_viewContainer=u(Ze);cells;context;static mostRecentCellOutlet=null;constructor(){t.mostRecentCellOutlet=this}ngOnDestroy(){t.mostRecentCellOutlet===this&&(t.mostRecentCellOutlet=null)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","cdkCellOutlet",""]]})}return t})(),py=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["cdk-header-row"],["tr","cdk-header-row",""]],hostAttrs:["role","row",1,"cdk-header-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})(),hy=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["cdk-footer-row"],["tr","cdk-footer-row",""]],hostAttrs:["role","row",1,"cdk-footer-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})(),gy=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=A({type:t,selectors:[["cdk-row"],["tr","cdk-row",""]],hostAttrs:["role","row",1,"cdk-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})(),xM=(()=>{class t{templateRef=u(gt);_contentClassNames=["cdk-no-data-row","cdk-row"];_cellClassNames=["cdk-cell","cdk-no-data-cell"];_cellSelector="td, cdk-cell, [cdk-cell], .cdk-cell";static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["ng-template","cdkNoDataRow",""]]})}return t})(),hM=["top","bottom","left","right"],my=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(n=>this._updateCachedSizes(n)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(n,e,i=!0,r=!0,o,a,s){this._isNativeHtmlTable=n,this._stickCellCss=e,this._isBrowser=i,this._needsPositionStickyOnElement=r,this.direction=o,this._positionListener=a,this._tableInjector=s,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(n,e){(e.includes("left")||e.includes("right"))&&this._removeFromStickyColumnReplayQueue(n);let i=[];for(let r of n)r.nodeType===r.ELEMENT_NODE&&i.push(r,...Array.from(r.children));_t({write:()=>{for(let r of i)this._removeStickyStyle(r,e)}},{injector:this._tableInjector})}updateStickyColumns(n,e,i,r=!0,o=!0){if(!n.length||!this._isBrowser||!(e.some(E=>E)||i.some(E=>E))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let a=n[0],s=a.children.length,l=this.direction==="rtl",c=l?"right":"left",d=l?"left":"right",m=e.lastIndexOf(!0),p=i.indexOf(!0),f,b,C;o&&this._updateStickyColumnReplayQueue({rows:[...n],stickyStartStates:[...e],stickyEndStates:[...i]}),_t({earlyRead:()=>{f=this._getCellWidths(a,r),b=this._getStickyStartColumnPositions(f,e),C=this._getStickyEndColumnPositions(f,i)},write:()=>{for(let E of n)for(let N=0;N<s;N++){let q=E.children[N];e[N]&&this._addStickyStyle(q,c,b[N],N===m),i[N]&&this._addStickyStyle(q,d,C[N],N===p)}this._positionListener&&f.some(E=>!!E)&&(this._positionListener.stickyColumnsUpdated({sizes:m===-1?[]:f.slice(0,m+1).map((E,N)=>e[N]?E:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:p===-1?[]:f.slice(p).map((E,N)=>i[N+p]?E:null).reverse()}))}},{injector:this._tableInjector})}stickRows(n,e,i){if(!this._isBrowser)return;let r=i==="bottom"?n.slice().reverse():n,o=i==="bottom"?e.slice().reverse():e,a=[],s=[],l=[];_t({earlyRead:()=>{for(let c=0,d=0;c<r.length;c++){if(!o[c])continue;a[c]=d;let m=r[c];l[c]=this._isNativeHtmlTable?Array.from(m.children):[m];let p=this._retrieveElementSize(m).height;d+=p,s[c]=p}},write:()=>{let c=o.lastIndexOf(!0);for(let d=0;d<r.length;d++){if(!o[d])continue;let m=a[d],p=d===c;for(let f of l[d])this._addStickyStyle(f,i,m,p)}i==="top"?this._positionListener?.stickyHeaderRowsUpdated({sizes:s,offsets:a,elements:l}):this._positionListener?.stickyFooterRowsUpdated({sizes:s,offsets:a,elements:l})}},{injector:this._tableInjector})}updateStickyFooterContainer(n,e){this._isNativeHtmlTable&&_t({write:()=>{let i=n.querySelector("tfoot");i&&(e.some(r=>!r)?this._removeStickyStyle(i,["bottom"]):this._addStickyStyle(i,"bottom",0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(n,e){if(!n.classList.contains(this._stickCellCss))return;for(let r of e)n.style[r]="",n.classList.remove(this._borderCellCss[r]);hM.some(r=>e.indexOf(r)===-1&&n.style[r])?n.style.zIndex=this._getCalculatedZIndex(n):(n.style.zIndex="",this._needsPositionStickyOnElement&&(n.style.position=""),n.classList.remove(this._stickCellCss))}_addStickyStyle(n,e,i,r){n.classList.add(this._stickCellCss),r&&n.classList.add(this._borderCellCss[e]),n.style[e]=`${i}px`,n.style.zIndex=this._getCalculatedZIndex(n),this._needsPositionStickyOnElement&&(n.style.cssText+="position: -webkit-sticky; position: sticky; ")}_getCalculatedZIndex(n){let e={top:100,bottom:10,left:1,right:1},i=0;for(let r of hM)n.style[r]&&(i+=e[r]);return i?`${i}`:""}_getCellWidths(n,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let i=[],r=n.children;for(let o=0;o<r.length;o++){let a=r[o];i.push(this._retrieveElementSize(a).width)}return this._cachedCellWidths=i,i}_getStickyStartColumnPositions(n,e){let i=[],r=0;for(let o=0;o<n.length;o++)e[o]&&(i[o]=r,r+=n[o]);return i}_getStickyEndColumnPositions(n,e){let i=[],r=0;for(let o=n.length;o>0;o--)e[o]&&(i[o]=r,r+=n[o]);return i}_retrieveElementSize(n){let e=this._elemSizeCache.get(n);if(e)return e;let i=n.getBoundingClientRect(),r={width:i.width,height:i.height};return this._resizeObserver&&(this._elemSizeCache.set(n,r),this._resizeObserver.observe(n,{box:"border-box"})),r}_updateStickyColumnReplayQueue(n){this._removeFromStickyColumnReplayQueue(n.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(n)}_removeFromStickyColumnReplayQueue(n){let e=new Set(n);for(let i of this._updatedStickyColumnsParamsToReplay)i.rows=i.rows.filter(r=>!e.has(r));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(i=>!!i.rows.length)}_updateCachedSizes(n){let e=!1;for(let i of n){let r=i.borderBoxSize?.length?{width:i.borderBoxSize[0].inlineSize,height:i.borderBoxSize[0].blockSize}:{width:i.contentRect.width,height:i.contentRect.height};r.width!==this._elemSizeCache.get(i.target)?.width&&y2(i.target)&&(e=!0),this._elemSizeCache.set(i.target,r)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let i of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(i.rows,i.stickyStartStates,i.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function y2(t){return["cdk-cell","cdk-header-cell","cdk-footer-cell"].some(n=>t.classList.contains(n))}function gM(t){return Error(`Could not find column with id "${t}".`)}var Oc=new y("STICKY_POSITIONING_LISTENER");var by=(()=>{class t{viewContainer=u(Ze);elementRef=u(T);constructor(){let e=u(qn);e._rowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","rowOutlet",""]]})}return t})(),vy=(()=>{class t{viewContainer=u(Ze);elementRef=u(T);constructor(){let e=u(qn);e._headerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","headerRowOutlet",""]]})}return t})(),yy=(()=>{class t{viewContainer=u(Ze);elementRef=u(T);constructor(){let e=u(qn);e._footerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","footerRowOutlet",""]]})}return t})(),_y=(()=>{class t{viewContainer=u(Ze);elementRef=u(T);constructor(){let e=u(qn);e._noDataRowOutlet=this,e._outletAssigned()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","noDataRowOutlet",""]]})}return t})(),xy=(()=>{class t{_differs=u(Ea);_changeDetectorRef=u(Pe);_elementRef=u(T);_dir=u(Jt,{optional:!0});_platform=u(De);_viewRepeater;_viewportRuler=u(Wn);_injector=u(ae);_virtualScrollViewport=u(kE,{optional:!0,host:!0});_positionListener=u(Oc,{optional:!0})||u(Oc,{optional:!0,skipSelf:!0});_document=u(U);_data;_renderedRange;_onDestroy=new D;_renderRows;_renderChangeSubscription=null;_columnDefsByName=new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=new Set;_customRowDefs=new Set;_customHeaderRowDefs=new Set;_customFooterRowDefs=new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=new Map;_rowDefsByView=new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass="cdk-table-sticky";needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new D;_footerRowStickyUpdates=new D;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute("role");return e==="grid"||e==="treegrid"?"gridcell":"cell"}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new D;_dataStream=new D;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new z;viewChange=new We({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){u(new _n("role"),{optional:!0})||this._elementRef.nativeElement.setAttribute("role","table"),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName==="TABLE",this._dataDiffer=this._differs.find([]).create((i,r)=>this.trackBy?this.trackBy(r.dataIndex,r.data):r)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(xe(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new Xm:new Qm,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),uc(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let i=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,i,(r,o,a)=>this._getEmbeddedViewArgs(r.item,a),r=>r.item.data,r=>{if(r.operation===$n.INSERTED&&r.context){this._renderCellTemplateForItem(r.record.item.rowDef,r.context);let o=i.get(r.record.currentIndex);this._rowDefsByView.set(o,r.record.item.rowDef)}}),e.forEachIdentityChange(r=>{let o=r.currentIndex,a=i.get(o);if(this._rowDefsByView.get(a)!==r.item.rowDef){i.remove(o);let s=this._renderRow(this._rowOutlet,r.item.rowDef,o,{$implicit:r.item.data});this._rowDefsByView.set(s,r.item.rowDef)}else a.context.$implicit=r.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let r=bM(this._headerRowOutlet,"thead");r&&(r.style.display=e.length?"":"none")}let i=this._headerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["top"]),this._stickyStyler.stickRows(e,i,"top"),this._headerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let r=bM(this._footerRowOutlet,"tfoot");r&&(r.style.display=e.length?"":"none")}let i=this._footerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["bottom"]),this._stickyStyler.stickRows(e,i,"bottom"),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,i),this._footerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),i=this._getRenderedRows(this._rowOutlet),r=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...i,...r],["left","right"]),this._stickyColumnStylesNeedReset=!1),e.forEach((o,a)=>{this._addStickyColumnStyles([o],this._headerRowDefs[a])}),this._rowDefs.forEach(o=>{let a=[];for(let s=0;s<i.length;s++)this._renderRows[s].rowDef===o&&a.push(i[s]);this._addStickyColumnStyles(a,o)}),r.forEach((o,a)=>{this._addStickyColumnStyles([o],this._footerRowDefs[a])}),Array.from(this._columnDefsByName.values()).forEach(o=>o.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let i=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||i,this._forceRecalculateCellWidths=i,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],i=Math.min(this._data.length,this._renderedRange.end),r=this._cachedRenderRowsMap;this._cachedRenderRowsMap=new Map;for(let o=this._renderedRange.start;o<i;o++){let a=this._data[o],s=this._getRenderRowsForData(a,o,r.get(a));this._cachedRenderRowsMap.has(a)||this._cachedRenderRowsMap.set(a,new WeakMap);for(let l=0;l<s.length;l++){let c=s[l],d=this._cachedRenderRowsMap.get(c.data);d.has(c.rowDef)?d.get(c.rowDef).push(c):d.set(c.rowDef,[c]),e.push(c)}}return e}_getRenderRowsForData(e,i,r){return this._getRowDefs(e,i).map(a=>{let s=r&&r.has(a)?r.get(a):[];if(s.length){let l=s.shift();return l.dataIndex=i,l}else return{data:e,rowDef:a,dataIndex:i}})}_cacheColumnDefs(){this._columnDefsByName.clear(),Pf(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(i=>{this._columnDefsByName.has(i.name),this._columnDefsByName.set(i.name,i)})}_cacheRowDefs(){this._headerRowDefs=Pf(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=Pf(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=Pf(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(i=>!i.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(a,s)=>{let l=!!s.getColumnsDiff();return a||l},i=this._rowDefs.reduce(e,!1);i&&this._forceRenderDataRows();let r=this._headerRowDefs.reduce(e,!1);r&&this._forceRenderHeaderRows();let o=this._footerRowDefs.reduce(e,!1);return o&&this._forceRenderFooterRows(),i||r||o}_switchDataSource(e){this._data=[],uc(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;uc(this.dataSource)?e=this.dataSource.connect(this):Hr(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=K(this.dataSource)),this._renderChangeSubscription=nn([e,this.viewChange]).pipe(xe(this._onDestroy)).subscribe(([i,r])=>{this._data=i||[],this._renderedRange=r,this._dataStream.next(i),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,i)=>this._renderRow(this._headerRowOutlet,e,i)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,i)=>this._renderRow(this._footerRowOutlet,e,i)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,i){let r=Array.from(i?.columns||[]).map(s=>{let l=this._columnDefsByName.get(s);if(!l)throw gM(s);return l}),o=r.map(s=>s.sticky),a=r.map(s=>s.stickyEnd);this._stickyStyler.updateStickyColumns(e,o,a,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let i=[];for(let r=0;r<e.viewContainer.length;r++){let o=e.viewContainer.get(r);i.push(o.rootNodes[0])}return i}_getRowDefs(e,i){if(this._rowDefs.length===1)return[this._rowDefs[0]];let r=[];if(this.multiTemplateDataRows)r=this._rowDefs.filter(o=>!o.when||o.when(i,e));else{let o=this._rowDefs.find(a=>a.when&&a.when(i,e))||this._defaultRowDef;o&&r.push(o)}return r.length,r}_getEmbeddedViewArgs(e,i){let r=e.rowDef,o={$implicit:e.data};return{templateRef:r.template,context:o,index:i}}_renderRow(e,i,r,o={}){let a=e.viewContainer.createEmbeddedView(i.template,o,r);return this._renderCellTemplateForItem(i,o),a}_renderCellTemplateForItem(e,i){for(let r of this._getCellTemplates(e))Ui.mostRecentCellOutlet&&Ui.mostRecentCellOutlet._viewContainer.createEmbeddedView(r,i);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let i=0,r=e.length;i<r;i++){let a=e.get(i).context;a.count=r,a.first=i===0,a.last=i===r-1,a.even=i%2===0,a.odd=!a.even,this.multiTemplateDataRows?(a.dataIndex=this._renderRows[i].dataIndex,a.renderIndex=i):a.index=this._renderRows[i].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,i=>{let r=this._columnDefsByName.get(i);if(!r)throw gM(i);return e.extractCellTemplate(r)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(i,r)=>i||r.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:"ltr",i=this._injector;this._stickyStyler=new my(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,i),(this._dir?this._dir.change:K()).pipe(xe(this._onDestroy)).subscribe(r=>{this._stickyStyler.direction=r,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let i=typeof requestAnimationFrame<"u"?nd:Jc;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(Xo(0,i),xe(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(r,o)=>this._measureRangeSize(r,o)}),nn([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(xe(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s){let l=o.offsets[a],c=r!==0?Math.max(r-l,l):-l;for(let d of s)d.style.top=`${-c}px`}}}),nn([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(xe(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s)for(let l of s)l.style.bottom=`${r+o.offsets[a]}px`}})}_getOwnDefs(e){return e.filter(i=>!i._table||i._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let i=this._rowOutlet.viewContainer.length===0;if(i===this._isShowingNoDataRow)return;let r=this._noDataRowOutlet.viewContainer;if(i){let o=r.createEmbeddedView(e.templateRef),a=o.rootNodes[0];if(o.rootNodes.length===1&&a?.nodeType===this._document.ELEMENT_NODE){a.setAttribute("role","row"),a.classList.add(...e._contentClassNames);let s=a.querySelectorAll(e._cellSelector);for(let l=0;l<s.length;l++)s[l].classList.add(...e._cellClassNames)}}else r.clear();this._isShowingNoDataRow=i,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,i){if(e.start>=e.end||i!=="vertical")return 0;let r=this.viewChange.value,o=this._rowOutlet.viewContainer;e.start<r.start||e.end>r.end;let a=e.start-r.start,s=e.end-e.start,l,c;for(let p=0;p<s;p++){let f=o.get(p+a);if(f&&f.rootNodes.length){l=c=f.rootNodes[0];break}}for(let p=s-1;p>-1;p--){let f=o.get(p+a);if(f&&f.rootNodes.length){c=f.rootNodes[f.rootNodes.length-1];break}}let d=l?.getBoundingClientRect?.(),m=c?.getBoundingClientRect?.();return d&&m?m.bottom-d.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],i=["caption","colgroup, col","*"];function r(s,l){s&1&&P(0,2)}function o(s,l){s&1&&(g(0,"thead",0),St(1,1),h(),g(2,"tbody",0),St(3,2)(4,3),h(),g(5,"tfoot",0),St(6,4),h())}function a(s,l){s&1&&St(0,1)(1,2)(2,3)(3,4)}return A({type:t,selectors:[["cdk-table"],["table","cdk-table",""]],contentQueries:function(l,c,d){if(l&1&&vt(d,xM,5)(d,$i,5)(d,Bf,5)(d,Pc,5)(d,Lc,5),l&2){let m;$(m=W())&&(c._noDataRow=m.first),$(m=W())&&(c._contentColumnDefs=m),$(m=W())&&(c._contentRowDefs=m),$(m=W())&&(c._contentHeaderRowDefs=m),$(m=W())&&(c._contentFooterRowDefs=m)}},hostAttrs:[1,"cdk-table"],hostVars:2,hostBindings:function(l,c){l&2&&G("cdk-table-fixed-layout",c.fixedLayout)},inputs:{trackBy:"trackBy",dataSource:"dataSource",multiTemplateDataRows:[2,"multiTemplateDataRows","multiTemplateDataRows",R],fixedLayout:[2,"fixedLayout","fixedLayout",R],recycleRows:[2,"recycleRows","recycleRows",R]},outputs:{contentChanged:"contentChanged"},exportAs:["cdkTable"],features:[pe([{provide:qn,useExisting:t},{provide:Oc,useValue:null}])],ngContentSelectors:i,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(l,c){l&1&&(Ee(e),P(0),P(1,1),I(2,r,1,0),I(3,o,7,0)(4,a,4,0)),l&2&&(v(2),k(c._isServer?2:-1),v(),k(c._isNativeHtmlTable?3:4))},dependencies:[vy,by,_y,yy],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return t})();function Pf(t,n){return t.concat(Array.from(n))}function bM(t,n){let e=n.toUpperCase(),i=t.viewContainer.element.nativeElement;for(;i;){let r=i.nodeType===1?i.nodeName:null;if(r===e)return i;if(r==="TABLE")break;i=i.parentNode}return null}var wM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[Cc]})}return t})();var Hf=(()=>{class t extends xy{stickyCssClass="mat-mdc-table-sticky";needsPositionStickyOnElement=!1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],i=["caption","colgroup, col","*"];function r(s,l){s&1&&P(0,2)}function o(s,l){s&1&&(g(0,"thead",0),St(1,1),h(),g(2,"tbody",2),St(3,3)(4,4),h(),g(5,"tfoot",0),St(6,5),h())}function a(s,l){s&1&&St(0,1)(1,3)(2,4)(3,5)}return A({type:t,selectors:[["mat-table"],["table","mat-table",""]],hostAttrs:[1,"mat-mdc-table","mdc-data-table__table"],hostVars:2,hostBindings:function(l,c){l&2&&G("mat-table-fixed-layout",c.fixedLayout)},exportAs:["matTable"],features:[pe([{provide:xy,useExisting:t},{provide:qn,useExisting:t},{provide:Oc,useValue:null}]),te],ngContentSelectors:i,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["role","rowgroup",1,"mdc-data-table__content"],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(l,c){l&1&&(Ee(e),P(0),P(1,1),I(2,r,1,0),I(3,o,7,0)(4,a,4,0)),l&2&&(v(2),k(c._isServer?2:-1),v(),k(c._isNativeHtmlTable?3:4))},dependencies:[vy,by,_y,yy],styles:[`.mat-mdc-table-sticky {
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
`],encapsulation:2,changeDetection:1})})()}return t})(),zf=(()=>{class t extends Lf{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matCellDef",""]],features:[pe([{provide:Lf,useExisting:t}]),te]})}return t})(),Uf=(()=>{class t extends Vf{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matHeaderCellDef",""]],features:[pe([{provide:Vf,useExisting:t}]),te]})}return t})(),CM=(()=>{class t extends jf{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matFooterCellDef",""]],features:[pe([{provide:jf,useExisting:t}]),te]})}return t})(),$f=(()=>{class t extends $i{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matColumnDef",""]],inputs:{name:[0,"matColumnDef","name"]},features:[pe([{provide:$i,useExisting:t}]),te]})}return t})(),Wf=(()=>{class t extends vM{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-header-cell"],["th","mat-header-cell",""]],hostAttrs:["role","columnheader",1,"mat-mdc-header-cell","mdc-data-table__header-cell"],features:[te]})}return t})(),SM=(()=>{class t extends yM{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-footer-cell"],["td","mat-footer-cell",""]],hostAttrs:[1,"mat-mdc-footer-cell","mdc-data-table__cell"],features:[te]})}return t})(),Gf=(()=>{class t extends _M{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-cell"],["td","mat-cell",""]],hostAttrs:[1,"mat-mdc-cell","mdc-data-table__cell"],features:[te]})}return t})();var qf=(()=>{class t extends Pc{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matHeaderRowDef",""]],inputs:{columns:[0,"matHeaderRowDef","columns"],sticky:[2,"matHeaderRowDefSticky","sticky",R]},features:[pe([{provide:Pc,useExisting:t}]),te]})}return t})(),DM=(()=>{class t extends Lc{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matFooterRowDef",""]],inputs:{columns:[0,"matFooterRowDef","columns"],sticky:[2,"matFooterRowDefSticky","sticky",R]},features:[pe([{provide:Lc,useExisting:t}]),te]})}return t})(),Yf=(()=>{class t extends Bf{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["","matRowDef",""]],inputs:{columns:[0,"matRowDefColumns","columns"],when:[0,"matRowDefWhen","when"]},features:[pe([{provide:Bf,useExisting:t}]),te]})}return t})(),Kf=(()=>{class t extends py{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=A({type:t,selectors:[["mat-header-row"],["tr","mat-header-row",""]],hostAttrs:["role","row",1,"mat-mdc-header-row","mdc-data-table__header-row"],exportAs:["matHeaderRow"],features:[pe([{provide:py,useExisting:t}]),te],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})(),EM=(()=>{class t extends hy{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=A({type:t,selectors:[["mat-footer-row"],["tr","mat-footer-row",""]],hostAttrs:["role","row",1,"mat-mdc-footer-row","mdc-data-table__row"],exportAs:["matFooterRow"],features:[pe([{provide:hy,useExisting:t}]),te],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})(),Zf=(()=>{class t extends gy{static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275cmp=A({type:t,selectors:[["mat-row"],["tr","mat-row",""]],hostAttrs:["role","row",1,"mat-mdc-row","mdc-data-table__row"],exportAs:["matRow"],features:[pe([{provide:gy,useExisting:t}]),te],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(i,r){i&1&&St(0,0)},dependencies:[Ui],encapsulation:2,changeDetection:1})}return t})();var Xf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wM,_e]})}return t})(),_2=9007199254740991,fs=class extends dc{_data;_renderData=new We([]);_filter=new We("");_internalPageChanges=new D;_renderChangesSubscription=null;filteredData;get data(){return this._data.value}set data(n){n=Array.isArray(n)?n:[],this._data.next(n),this._renderChangesSubscription||this._filterData(n)}get filter(){return this._filter.value}set filter(n){this._filter.next(n),this._renderChangesSubscription||this._filterData(this.data)}get sort(){return this._sort}set sort(n){this._sort=n,this._updateChangeSubscription()}_sort;get paginator(){return this._paginator}set paginator(n){this._paginator=n,this._updateChangeSubscription()}_paginator;sortingDataAccessor=(n,e)=>{let i=n[e];if(Vm(i)){let r=Number(i);return r<_2?r:i}return i};sortData=(n,e)=>{let i=e.active,r=e.direction;return!i||r==""?n:n.sort((o,a)=>{let s=this.sortingDataAccessor(o,i),l=this.sortingDataAccessor(a,i),c=typeof s,d=typeof l;c!==d&&(c==="number"&&(s+=""),d==="number"&&(l+=""));let m=0;return s!=null&&l!=null?s>l?m=1:s<l&&(m=-1):s!=null?m=1:l!=null&&(m=-1),m*(r=="asc"?1:-1)})};filterPredicate=(n,e)=>{let i=e.trim().toLowerCase();return Object.values(n).some(r=>`${r}`.toLowerCase().includes(i))};constructor(n=[]){super(),this._data=new We(n),this._updateChangeSubscription()}_updateChangeSubscription(){let n=this._sort?ft(this._sort.sortChange,this._sort.initialized):K(null),e=this._paginator?ft(this._paginator.page,this._internalPageChanges,this._paginator.initialized):K(null),i=this._data,r=nn([i,this._filter]).pipe(oe(([s])=>this._filterData(s))),o=nn([r,n]).pipe(oe(([s])=>this._orderData(s))),a=nn([o,e]).pipe(oe(([s])=>this._pageData(s)));this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=a.subscribe(s=>this._renderData.next(s))}_filterData(n){return this.filteredData=this.filter==null||this.filter===""?n:n.filter(e=>this.filterPredicate(e,this.filter)),this.paginator&&this._updatePaginator(this.filteredData.length),this.filteredData}_orderData(n){return this.sort?this.sortData(n.slice(),this.sort):n}_pageData(n){if(!this.paginator)return n;let e=this.paginator.pageIndex*this.paginator.pageSize;return n.slice(e,e+this.paginator.pageSize)}_updatePaginator(n){Promise.resolve().then(()=>{let e=this.paginator;if(e&&(e.length=n,e.pageIndex>0)){let i=Math.ceil(e.length/e.pageSize)-1||0,r=Math.min(e.pageIndex,i);r!==e.pageIndex&&(e.pageIndex=r,this._internalPageChanges.next())}})}connect(){return this._renderChangesSubscription||this._updateChangeSubscription(),this._renderData}disconnect(){this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=null}};var IM=new y("MAT_SORT_DEFAULT_OPTIONS"),Vc=(()=>{class t{_defaultOptions;_initializedStream=new jr(1);sortables=new Map;_stateChanges=new D;active;start="asc";get direction(){return this._direction}set direction(e){this._direction=e}_direction="";disableClear;disabled=!1;sortChange=new z;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return"";let i=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,r=x2(e.start||this.start,i),o=r.indexOf(this.direction)+1;return o>=r.length&&(o=0),r[o]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static \u0275fac=function(i){return new(i||t)(Q(IM,8))};static \u0275dir=w({type:t,selectors:[["","matSort",""]],hostAttrs:[1,"mat-sort"],inputs:{active:[0,"matSortActive","active"],start:[0,"matSortStart","start"],direction:[0,"matSortDirection","direction"],disableClear:[2,"matSortDisableClear","disableClear",R],disabled:[2,"matSortDisabled","disabled",R]},outputs:{sortChange:"matSortChange"},exportAs:["matSort"],features:[Te]})}return t})();function x2(t,n){let e=["asc","desc"];return t=="desc"&&e.reverse(),n||e.push(""),e}var kM=(()=>{class t{_sort=u(Vc,{optional:!0});_columnDef=u($i,{optional:!0});_changeDetectorRef=u(Pe);_focusMonitor=u(Cn);_elementRef=u(T);_ariaDescriber=u(Wm,{optional:!0});_renderChanges;_animationsDisabled=tt();_recentlyCleared=F(null);_sortButton;id;arrowPosition="after";start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription="Sort";disableClear;constructor(){u(at).load(Dn);let e=u(IM,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=ft(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(".mat-sort-header-container"),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),i=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?i:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction==="asc"||this._sort.direction==="desc")}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction=="asc"?"ascending":"descending":"none"}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["","matSortHeaderIcon",""]]],i=["*","[matSortHeaderIcon]"];function r(a,s){a&1&&(Fn(),Be(0,"svg",3),Ht(1,"path",4),$e())}function o(a,s){a&1&&(Be(0,"div",2),P(1,1,null,r,2,0),$e())}return A({type:t,selectors:[["","mat-sort-header",""]],hostAttrs:[1,"mat-sort-header"],hostVars:3,hostBindings:function(s,l){s&1&&ie("click",function(){return l._toggleOnInteraction()})("keydown",function(d){return l._handleKeydown(d)})("mouseleave",function(){return l._recentlyCleared.set(null)}),s&2&&(ye("aria-sort",l._getAriaSortAttribute()),G("mat-sort-header-disabled",l._isDisabled()))},inputs:{id:[0,"mat-sort-header","id"],arrowPosition:"arrowPosition",start:"start",disabled:[2,"disabled","disabled",R],sortActionDescription:"sortActionDescription",disableClear:[2,"disableClear","disableClear",R]},exportAs:["matSortHeader"],ngContentSelectors:i,decls:4,vars:17,consts:[[1,"mat-sort-header-container","mat-focus-indicator"],[1,"mat-sort-header-content"],[1,"mat-sort-header-arrow"],["viewBox","0 -960 960 960","focusable","false","aria-hidden","true"],["d","M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z"]],template:function(s,l){s&1&&(Ee(e),Be(0,"div",0)(1,"div",1),P(2),$e(),I(3,o,3,0,"div",2),$e()),s&2&&(G("mat-sort-header-sorted",l._isSorted())("mat-sort-header-position-before",l.arrowPosition==="before")("mat-sort-header-descending",l._sort.direction==="desc")("mat-sort-header-ascending",l._sort.direction==="asc")("mat-sort-header-recently-cleared-ascending",l._recentlyCleared()==="asc")("mat-sort-header-recently-cleared-descending",l._recentlyCleared()==="desc")("mat-sort-header-animations-disabled",l._animationsDisabled),ye("tabindex",l._isDisabled()?null:0)("role",l._isDisabled()?null:"button"),v(3),k(l._renderArrow()?3:-1))},styles:[`.mat-sort-header {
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
`],encapsulation:2})})()}return t})(),NM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var wy=new y("CdkAccordion"),TM=(()=>{class t{_stateChanges=new D;_openCloseAllActions=new D;id=u(st).getId("cdk-accordion-");multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",R]},exportAs:["cdkAccordion"],features:[pe([{provide:wy,useExisting:t}]),Te]})}return t})(),RM=(()=>{class t{accordion=u(wy,{optional:!0,skipSelf:!0});_changeDetectorRef=u(Pe);_expansionDispatcher=u(fc);_openCloseAllSubscription=le.EMPTY;closed=new z;opened=new z;destroyed=new z;expandedChange=new z;id=u(st).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let i=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,i)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=F(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,i)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===i&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",R],disabled:[2,"disabled","disabled",R]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[pe([{provide:wy,useValue:void 0}])]})}return t})(),AM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({})}return t})();var Cy=new y("MAT_ACCORDION"),OM=new y("MAT_EXPANSION_PANEL"),C2=(()=>{class t{_template=u(gt);_expansionPanel=u(OM,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["ng-template","matExpansionPanelContent",""]]})}return t})(),FM=new y("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),Sy=(()=>{class t extends RM{_viewContainerRef=u(Ze);_animationsDisabled=tt();_document=u(U);_ngZone=u(j);_elementRef=u(T);_renderer=u(Ne);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new z;afterCollapse=new z;_inputChanges=new D;accordion=u(Cy,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=u(st).getId("mat-expansion-panel-header-");constructor(){super();let e=u(FM,{optional:!0});this._expansionDispatcher=u(fc),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(wt(null),Se(()=>this.expanded&&!this._portal),xt(1)).subscribe(()=>{this._portal=new Bi(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,i=this._body.nativeElement;return e===i||i.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:i})=>{e===this._bodyWrapper?.nativeElement&&i==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled")},200)})}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["body"],i=["bodyWrapper"],r=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],o=["mat-expansion-panel-header","*","mat-action-row"];function a(s,l){}return A({type:t,selectors:[["mat-expansion-panel"]],contentQueries:function(l,c,d){if(l&1&&vt(d,C2,5),l&2){let m;$(m=W())&&(c._lazyContent=m.first)}},viewQuery:function(l,c){if(l&1&&ut(e,5)(i,5),l&2){let d;$(d=W())&&(c._body=d.first),$(d=W())&&(c._bodyWrapper=d.first)}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(l,c){l&2&&G("mat-expanded",c.expanded)("mat-expansion-panel-spacing",c._hasSpacing())},inputs:{hideToggle:[2,"hideToggle","hideToggle",R],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[pe([{provide:Cy,useValue:void 0},{provide:OM,useExisting:t}]),te,Te],ngContentSelectors:o,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(l,c){l&1&&(Ee(r),P(0),g(1,"div",2,0)(3,"div",3,1)(5,"div",4),P(6,1),ze(7,a,0,0,"ng-template",5),h(),P(8,2),h()()),l&2&&(v(),ye("inert",c.expanded?null:""),v(2),se("id",c.id),ye("aria-labelledby",c._headerId),v(4),se("cdkPortalOutlet",c._portal))},dependencies:[NE],styles:[`.mat-expansion-panel {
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
`],encapsulation:2})})()}return t})();var Dy=(()=>{class t{panel=u(Sy,{host:!0});_element=u(T);_focusMonitor=u(Cn);_changeDetectorRef=u(Pe);_parentChangeSubscription=le.EMPTY;constructor(){u(at).load(Dn);let e=this.panel,i=u(FM,{optional:!0}),r=u(new _n("tabindex"),{optional:!0}),o=e.accordion?e.accordion._stateChanges.pipe(Se(a=>!!(a.hideToggle||a.togglePosition))):nt;this.tabIndex=parseInt(r||"")||0,this._parentChangeSubscription=ft(e.opened,e.closed,o,e._inputChanges.pipe(Se(a=>!!(a.hideToggle||a.disabled||a.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(Se(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),i&&(this.expandedHeight=i.expandedHeight,this.collapsedHeight=i.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:zt(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,i){e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],i=["mat-panel-title","mat-panel-description","*"];function r(o,a){o&1&&(Be(0,"span",1),Fn(),Be(1,"svg",2),Ht(2,"path",3),$e()())}return A({type:t,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(a,s){a&1&&ie("click",function(){return s._toggle()})("keydown",function(c){return s._keydown(c)}),a&2&&(ye("id",s.panel._headerId)("tabindex",s.disabled?-1:s.tabIndex)("aria-controls",s._getPanelId())("aria-expanded",s._isExpanded())("aria-disabled",s.panel.disabled),ho("height",s._getHeaderHeight()),G("mat-expanded",s._isExpanded())("mat-expansion-toggle-indicator-after",s._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",s._getTogglePosition()==="before"))},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",o=>o==null?0:bo(o)]},ngContentSelectors:i,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(a,s){a&1&&(Ee(e),Be(0,"span",0),P(1),P(2,1),P(3,2),$e(),I(4,r,3,0,"span",1)),a&2&&(G("mat-content-hide-toggle",!s._showToggle()),v(4),k(s._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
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
`],encapsulation:2})})()}return t})();var PM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-panel-title"]],hostAttrs:[1,"mat-expansion-panel-header-title"]})}return t})(),LM=(()=>{class t extends TM{_keyManager;_ownHeaders=new Vn;_headers;hideToggle=!1;displayMode="default";togglePosition="after";ngAfterContentInit(){this._headers.changes.pipe(wt(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(i=>i.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new To(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static \u0275fac=(()=>{let e;return function(r){return(e||(e=we(t)))(r||t)}})();static \u0275dir=w({type:t,selectors:[["mat-accordion"]],contentQueries:function(i,r,o){if(i&1&&vt(o,Dy,5),i&2){let a;$(a=W())&&(r._headers=a)}},hostAttrs:[1,"mat-accordion"],hostVars:2,hostBindings:function(i,r){i&2&&G("mat-accordion-multi",r.multi)},inputs:{hideToggle:[2,"hideToggle","hideToggle",R],displayMode:"displayMode",togglePosition:"togglePosition"},exportAs:["matAccordion"],features:[pe([{provide:Cy,useExisting:t}]),te]})}return t})(),VM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[AM,_f,_e]})}return t})();var Jf=new y("MAT_OPTION_PARENT_COMPONENT"),ep=new y("MatOptgroup");var Qf=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}},qi=(()=>{class t{_element=u(T);_changeDetectorRef=u(Pe);_parent=u(Jf,{optional:!0});group=u(ep,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=u(st).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=F(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new z;_text;_stateChanges=new D;constructor(){let e=u(at);e.load(Dn),e.load(nc),this._signalDisableRipple=!!this._parent&&Bt(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,i){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!zt(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Qf(this,e))}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["text"],i=[[["mat-icon"]],"*"],r=["mat-icon","*"];function o(l,c){if(l&1&&Ce(0,"mat-pseudo-checkbox",1),l&2){let d=Z();se("disabled",d.disabled)("state",d.selected?"checked":"unchecked")}}function a(l,c){if(l&1&&Ce(0,"mat-pseudo-checkbox",3),l&2){let d=Z();se("disabled",d.disabled)}}function s(l,c){if(l&1&&(g(0,"span",4),x(1),h()),l&2){let d=Z();v(),Dt("(",d.group.label,")")}}return A({type:t,selectors:[["mat-option"]],viewQuery:function(c,d){if(c&1&&ut(e,7),c&2){let m;$(m=W())&&(d._text=m.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,d){c&1&&ie("click",function(){return d._selectViaInteraction()})("keydown",function(p){return d._handleKeydown(p)}),c&2&&(Hn("id",d.id),ye("aria-selected",d.selected)("aria-disabled",d.disabled.toString()),G("mdc-list-item--selected",d.selected)("mat-mdc-option-multiple",d.multiple)("mat-mdc-option-active",d.active)("mdc-list-item--disabled",d.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",R]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:r,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,d){c&1&&(Ee(i),I(0,o,1,2,"mat-pseudo-checkbox",1),P(1),g(2,"span",2,0),P(4,1),h(),I(5,a,1,1,"mat-pseudo-checkbox",3),I(6,s,2,1,"span",4),Ce(7,"div",5)),c&2&&(k(d.multiple?0:-1),v(5),k(!d.multiple&&d.selected&&!d.hideSingleSelectionIndicator?5:-1),v(),k(d.group&&d.group._inert?6:-1),v(),se("matRippleTrigger",d._getHostElement())("matRippleDisabled",d.disabled||d.disableRipple))},dependencies:[DE,Gm],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return t})();function Ey(t,n,e){if(e.length){let i=n.toArray(),r=e.toArray(),o=0;for(let a=0;a<t+1;a++)i[a].group&&i[a].group===r[o]&&o++;return o}return 0}function My(t,n,e,i){return t<e?t:t+n>e+i?Math.max(0,t-i+n):e}var ps=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wr,bf,qi,_e]})}return t})();var D2=new y("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(ae);return()=>Hi(t)}}),E2=new y("MAT_SELECT_CONFIG"),M2=new y("MatSelectTrigger"),Iy=class{source;value;constructor(n,e){this.source=n,this.value=e}},tp=(()=>{class t{_viewportRuler=u(Wn);_changeDetectorRef=u(Pe);_elementRef=u(T);_dir=u(Jt,{optional:!0});_idGenerator=u(st);_renderer=u(Ne);_parentFormField=u(Ac,{optional:!0});ngControl=u(Mn,{self:!0,optional:!0});_liveAnnouncer=u(Tv);_defaultOptions=u(E2,{optional:!0});_animationsDisabled=tt();_popoverLocation;_initialized=new D;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let i=this.options.toArray()[e];if(i){let r=this.panel.nativeElement,o=Ey(e,this.options,this.optionGroups),a=i._getHostElement();e===0&&o===1?r.scrollTop=0:r.scrollTop=My(a.offsetTop,a.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Iy(this,e)}_scrollStrategyFactory=u(D2);_panelOpen=!1;_compareWith=(e,i)=>e===i;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new D;_errorStateTracker;stateChanges=new D;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=F(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Ue.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Ur(()=>{let e=this.options;return e?e.changes.pipe(wt(e),pt(()=>ft(...e.map(i=>i.onSelectionChange)))):this._initialized.pipe(pt(()=>this.optionSelectionChanges))});openedChange=new z;_openedStream=this.openedChange.pipe(Se(e=>e),oe(()=>{}));_closedStream=this.openedChange.pipe(Se(e=>!e),oe(()=>{}));selectionChange=new z;valueChange=new z;constructor(){let e=u(Rf),i=u(_c,{optional:!0}),r=u(Vi,{optional:!0}),o=u(new _n("tabindex"),{optional:!0}),a=u(Ic,{optional:!0}),s=u(Nf,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ls(e,s||this.ngControl,r,i,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new mc(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(xe(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(xe(this._destroy)).subscribe(e=>{e.added.forEach(i=>i.select()),e.removed.forEach(i=>i.deselect())}),this.options.changes.pipe(wt(null),xe(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),i=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute("aria-labelledby",e):r.removeAttribute("aria-labelledby")}i&&(this._previousControl!==i.control&&(this._previousControl!==void 0&&i.disabled!==null&&i.disabled!==this.disabled&&(this.disabled=i.disabled),this._previousControl=i.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(xt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{i(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,i=this._renderer.listen(e,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(i=>i.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let i=e.keyCode,r=i===40||i===38||i===37||i===39,o=i===13||i===32,a=this._keyManager;if(!a.isTyping()&&o&&!zt(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let i=this._keyManager,r=e.keyCode,o=r===40||r===38,a=i.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!a&&(r===13||r===32)&&i.activeItem&&!zt(e))e.preventDefault(),i.activeItem._selectViaInteraction();else if(!a&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=i.activeItemIndex;i.onKeydown(e),this._multiple&&o&&e.shiftKey&&i.activeItem&&i.activeItemIndex!==s&&i.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!zt(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(i=>i.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(i=>this._selectOptionByValue(i)),this._sortValues();else{let i=this._selectOptionByValue(e);i?this._keyManager.updateActiveItem(i):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let i=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch{return!1}});return i&&this._selectionModel.select(i),i}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof as?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new sc(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=ft(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(xe(e)).subscribe(i=>{this._onSelect(i.source,i.isUserInput),i.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),ft(...this.options.map(i=>i._stateChanges)).pipe(xe(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,i){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),i&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),i&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((i,r)=>this.sortComparator?this.sortComparator(i,r,e):e.indexOf(i)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let i;this.multiple?i=this.selected.map(r=>r.value):i=this.selected?this.selected.value:e,this._value=i,this.valueChange.emit(i),this._onChange(i),this.selectionChange.emit(this._getChangeEvent(i)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let i=0;i<this.options.length;i++)if(!this.options.get(i).disabled){e=i;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,i=e?e+" ":"";return this.ariaLabelledby?i+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(e){let i=Ft(e);i&&(i.tagName==="MAT-OPTION"||i.classList.contains("cdk-overlay-backdrop")||i.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["trigger"],i=["panel"],r=[[["mat-select-trigger"]],"*"],o=["mat-select-trigger","*"];function a(m,p){if(m&1&&(g(0,"span",4),x(1),h()),m&2){let f=Z();v(),Xe(f.placeholder)}}function s(m,p){m&1&&P(0)}function l(m,p){if(m&1&&(g(0,"span",11),x(1),h()),m&2){let f=Z(2);v(),Xe(f.triggerValue)}}function c(m,p){if(m&1&&(g(0,"span",5),I(1,s,1,0)(2,l,2,1,"span",11),h()),m&2){let f=Z();v(),k(f.customTrigger?1:2)}}function d(m,p){if(m&1){let f=At();g(0,"div",12,1),ie("keydown",function(C){Ge(f);let E=Z();return qe(E._handleKeydown(C))}),P(2,1),h()}if(m&2){let f=Z();dn(f.panelClass),G("mat-select-panel-animations-enabled",!f._animationsDisabled)("mat-primary",f._parentFormField?.color==="primary")("mat-accent",f._parentFormField?.color==="accent")("mat-warn",f._parentFormField?.color==="warn")("mat-undefined",!f._parentFormField?.color),ye("id",f.id+"-panel")("aria-multiselectable",f.multiple)("aria-label",f.ariaLabel||null)("aria-labelledby",f._getPanelAriaLabelledby())}}return A({type:t,selectors:[["mat-select"]],contentQueries:function(p,f,b){if(p&1&&vt(b,M2,5)(b,qi,5)(b,ep,5),p&2){let C;$(C=W())&&(f.customTrigger=C.first),$(C=W())&&(f.options=C),$(C=W())&&(f.optionGroups=C)}},viewQuery:function(p,f){if(p&1&&ut(e,5)(i,5)(If,5),p&2){let b;$(b=W())&&(f.trigger=b.first),$(b=W())&&(f.panel=b.first),$(b=W())&&(f._overlayDir=b.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(p,f){p&1&&ie("keydown",function(C){return f._handleKeydown(C)})("focus",function(){return f._onFocus()})("blur",function(){return f._onBlur()}),p&2&&(ye("id",f.id)("tabindex",f.disabled?-1:f.tabIndex)("aria-controls",f.panelOpen?f.id+"-panel":null)("aria-expanded",f.panelOpen)("aria-label",f.ariaLabel||null)("aria-required",f.required.toString())("aria-disabled",f.disabled.toString())("aria-invalid",f.errorState)("aria-activedescendant",f._getAriaActiveDescendant()),G("mat-mdc-select-disabled",f.disabled)("mat-mdc-select-invalid",f.errorState)("mat-mdc-select-required",f.required)("mat-mdc-select-empty",f.empty)("mat-mdc-select-multiple",f.multiple)("mat-select-open",f.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",R],disableRipple:[2,"disableRipple","disableRipple",R],tabIndex:[2,"tabIndex","tabIndex",m=>m==null?0:bo(m)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",R],placeholder:"placeholder",required:[2,"required","required",R],multiple:[2,"multiple","multiple",R],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",R],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",bo],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",R]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[pe([{provide:Rc,useExisting:t},{provide:Jf,useExisting:t}]),Te],ngContentSelectors:o,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(p,f){if(p&1&&(Ee(r),g(0,"div",2,0),ie("click",function(){return f.open()}),g(3,"div",3),I(4,a,2,1,"span",4)(5,c,3,1,"span",5),h(),g(6,"div",6)(7,"div",7),Fn(),g(8,"svg",8),Ce(9,"path",9),h()()()(),ze(10,d,3,16,"ng-template",10),ie("detach",function(){return f.close()})("backdropClick",function(){return f.close()})("overlayKeydown",function(C){return f._handleOverlayKeydown(C)})),p&2){let b=Ti(1);v(3),ye("id",f._valueId),v(),k(f.empty?4:5),v(6),se("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",f._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",f._scrollStrategy)("cdkConnectedOverlayOrigin",f._preferredOverlayOrigin||b)("cdkConnectedOverlayPositions",f._positions)("cdkConnectedOverlayWidth",f._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",f._popoverLocation)}},dependencies:[as,If],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return t})();var np=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[jo,ps,_e,ji,Gn,ps]})}return t})();var I2=(t,n)=>n.id;function k2(t,n){t&1&&(g(0,"mat-error"),x(1,"ID is required"),h())}function N2(t,n){t&1&&(g(0,"mat-error"),x(1,"This product ID is already in use"),h())}function T2(t,n){if(t&1&&(g(0,"mat-option",6),x(1),h()),t&2){let e=n.$implicit;se("value",e.id),v(),Xe(e.name)}}function R2(t,n){t&1&&(g(0,"mat-error"),x(1,"Vendor is required"),h())}function A2(t,n){t&1&&(g(0,"mat-error"),x(1,"Name is required"),h())}function O2(t,n){t&1&&(g(0,"mat-error"),x(1,"Cost is required"),h())}function F2(t,n){t&1&&(g(0,"mat-error"),x(1,"MSRP is required"),h())}function P2(t,n){t&1&&(g(0,"mat-error"),x(1,"Re-order point is required"),h())}function L2(t,n){t&1&&(g(0,"mat-error"),x(1,"Economic order quantity is required"),h())}function V2(t,n){t&1&&(g(0,"mat-error"),x(1,"Quantity on hand is required"),h())}function j2(t,n){t&1&&(g(0,"mat-error"),x(1,"Quantity on order is required"),h())}function B2(t,n){if(t&1){let e=At();g(0,"button",18),ie("click",function(){Ge(e);let r=Z();return qe(r.deleted.emit(r.product().id))}),x(1," Delete "),h(),Ce(2,"span",16)}}var ip=class t{product=Qt(ms);vendors=Qt([]);existingProducts=Qt([]);isNew=Qt(!1);saved=hr();deleted=hr();closed=hr();productForm=new Mr({id:new lt("",{nonNullable:!0,validators:[Ue.required,n=>this.validateUniqueId(n)]}),vendorId:new lt(0,{nonNullable:!0,validators:[Ue.min(1)]}),name:new lt("",{nonNullable:!0,validators:[Ue.required]}),cost:new lt(null,{validators:[Ue.required]}),msrp:new lt(null,{validators:[Ue.required]}),rop:new lt(null,{validators:[Ue.required]}),eoq:new lt(null,{validators:[Ue.required]}),qoh:new lt(null,{validators:[Ue.required]}),qoo:new lt(null,{validators:[Ue.required]})});ngOnInit(){this.productForm.setValue({id:this.product().id,vendorId:this.product().vendorId,name:this.product().name,cost:this.product().id?this.product().cost:null,msrp:this.product().id?this.product().msrp:null,rop:this.product().id?this.product().rop:null,eoq:this.product().id?this.product().eoq:null,qoh:this.product().id?this.product().qoh:null,qoo:this.product().id?this.product().qoo:null})}save(){let n=this.productForm.getRawValue();n.cost===null||n.msrp===null||n.rop===null||n.eoq===null||n.qoh===null||n.qoo===null||this.saved.emit({id:n.id,vendorId:n.vendorId,name:n.name,cost:n.cost,msrp:n.msrp,rop:n.rop,eoq:n.eoq,qoh:n.qoh,qoo:n.qoo})}validateUniqueId(n){return this.isNew()&&this.existingProducts().some(i=>i.id===n.value)?{duplicate:!0}:null}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=A({type:t,selectors:[["app-product-details"]],inputs:{product:[1,"product"],vendors:[1,"vendors"],existingProducts:[1,"existingProducts"],isNew:[1,"isNew"]},outputs:{saved:"saved",deleted:"deleted",closed:"closed"},decls:74,vars:14,consts:[[3,"formGroup"],["expanded",""],[2,"display","flex"],["floatLabel","always",2,"width","90%","margin","auto"],["matInput","","type","text","required","","formControlName","id",3,"readonly"],["required","","formControlName","vendorId"],[3,"value"],["matInput","","type","text","required","","formControlName","name"],["matInput","","type","number","required","","formControlName","cost"],["matInput","","type","number","required","","formControlName","msrp"],["matInput","","type","number","required","","formControlName","rop"],["matInput","","type","number","required","","formControlName","eoq"],["matInput","","type","number","required","","formControlName","qoh"],["matInput","","type","number","required","","formControlName","qoo"],[2,"display","flex","width","90%","margin","auto","margin-top","1em"],["mat-raised-button","","type","button",2,"color","green",3,"click","disabled"],[2,"flex","1 1 auto"],["mat-raised-button","","type","button",2,"color","maroon",3,"click"],["mat-raised-button","","type","button",2,"color","red",3,"click"]],template:function(e,i){e&1&&(g(0,"form",0)(1,"mat-accordion")(2,"mat-expansion-panel",1)(3,"mat-expansion-panel-header")(4,"mat-panel-title"),x(5,"Product Information"),h()(),g(6,"div",2)(7,"mat-form-field",3)(8,"mat-label"),x(9,"ID"),h(),g(10,"input",4),Ye(),h(),I(11,k2,2,0,"mat-error"),I(12,N2,2,0,"mat-error"),h()(),g(13,"div",2)(14,"mat-form-field",3)(15,"mat-label"),x(16,"Vendor"),h(),g(17,"mat-select",5),Ye(),fr(18,T2,2,2,"mat-option",6,I2),h(),I(20,R2,2,0,"mat-error"),h()(),g(21,"div",2)(22,"mat-form-field",3)(23,"mat-label"),x(24,"Name"),h(),g(25,"input",7),Ye(),h(),I(26,A2,2,0,"mat-error"),h()(),g(27,"div",2)(28,"mat-form-field",3)(29,"mat-label"),x(30,"Cost"),h(),g(31,"input",8),Ye(),h(),I(32,O2,2,0,"mat-error"),h()(),g(33,"div",2)(34,"mat-form-field",3)(35,"mat-label"),x(36,"MSRP"),h(),g(37,"input",9),Ye(),h(),I(38,F2,2,0,"mat-error"),h()()(),g(39,"mat-expansion-panel")(40,"mat-expansion-panel-header")(41,"mat-panel-title"),x(42,"Inventory Information"),h()(),g(43,"div",2)(44,"mat-form-field",3)(45,"mat-label"),x(46,"Re-order Point"),h(),g(47,"input",10),Ye(),h(),I(48,P2,2,0,"mat-error"),h()(),g(49,"div",2)(50,"mat-form-field",3)(51,"mat-label"),x(52,"Economic Order Quantity"),h(),g(53,"input",11),Ye(),h(),I(54,L2,2,0,"mat-error"),h()(),g(55,"div",2)(56,"mat-form-field",3)(57,"mat-label"),x(58,"Quantity on Hand"),h(),g(59,"input",12),Ye(),h(),I(60,V2,2,0,"mat-error"),h()(),g(61,"div",2)(62,"mat-form-field",3)(63,"mat-label"),x(64,"Quantity on Order"),h(),g(65,"input",13),Ye(),h(),I(66,j2,2,0,"mat-error"),h()()()(),g(67,"div",14)(68,"button",15),ie("click",function(){return i.save()}),x(69," Save "),h(),Ce(70,"span",16),I(71,B2,3,0),g(72,"button",17),ie("click",function(){return i.closed.emit()}),x(73,"Close"),h()()()),e&2&&(se("formGroup",i.productForm),v(10),se("readonly",!i.isNew()),Ke(),v(),k(i.productForm.get("id")?.hasError("required")?11:-1),v(),k(i.productForm.get("id")?.hasError("duplicate")?12:-1),v(5),Ke(),v(),pr(i.vendors()),v(2),k(i.productForm.get("vendorId")?.hasError("min")?20:-1),v(5),Ke(),v(),k(i.productForm.get("name")?.hasError("required")?26:-1),v(5),Ke(),v(),k(i.productForm.get("cost")?.hasError("required")?32:-1),v(5),Ke(),v(),k(i.productForm.get("msrp")?.hasError("required")?38:-1),v(9),Ke(),v(),k(i.productForm.get("rop")?.hasError("required")?48:-1),v(5),Ke(),v(),k(i.productForm.get("eoq")?.hasError("required")?54:-1),v(5),Ke(),v(),k(i.productForm.get("qoh")?.hasError("required")?60:-1),v(5),Ke(),v(),k(i.productForm.get("qoo")?.hasError("required")?66:-1),v(2),se("disabled",!i.productForm.valid),v(3),k(i.isNew()?-1:71))},dependencies:[gf,hf,Ir,xc,os,pf,rs,Vi,wc,En,Cr,Tc,VM,LM,Sy,Dy,PM,Gn,kr,zi,ds,cs,ps,qi,np,tp],styles:["mat-error[_ngcontent-%COMP%]{text-align:right}"]})};var hs=class t extends Nr{constructor(n){super(n,"products")}getByVendorId(n){return this.getAllBy("vendor",n)}static \u0275fac=function(e){return new(e||t)(H(si))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};function H2(t,n){if(t&1){let e=At();g(0,"mat-card-title",1),x(1),h(),g(2,"mat-card-content")(3,"app-product-details",2),ie("saved",function(r){Ge(e);let o=Z();return qe(o.saveProduct(r))})("deleted",function(r){Ge(e);let o=Z();return qe(o.deleteProduct(r))})("closed",function(){Ge(e);let r=Z();return qe(r.refresh())}),h()()}if(t&2){let e=Z();v(),Dt(" ",e.newProduct()?"New Product":"Product Details"," "),v(2),se("product",e.productInDetail())("vendors",e.vendors())("existingProducts",e.products())("isNew",e.newProduct())}}function z2(t,n){t&1&&(g(0,"th",15),x(1,"ID"),h())}function U2(t,n){if(t&1&&(g(0,"td",16),x(1),h()),t&2){let e=n.$implicit;v(),Xe(e.id)}}function $2(t,n){t&1&&(g(0,"th",17),x(1,"Vendor"),h())}function W2(t,n){if(t&1&&(g(0,"td",16),x(1),h()),t&2){let e=n.$implicit,i=Z(2);v(),Dt(" ",i.vendorOfId(e.vendorId)?.name??"N/A"," ")}}function G2(t,n){t&1&&(g(0,"th",17),x(1,"Name"),h())}function q2(t,n){if(t&1&&(g(0,"td",16),x(1),h()),t&2){let e=n.$implicit;v(),Xe(e.name)}}function Y2(t,n){t&1&&(g(0,"th",17),x(1,"Cost"),h())}function K2(t,n){if(t&1&&(g(0,"td",16),x(1),oi(2,"currency"),h()),t&2){let e=n.$implicit;v(),Xe(ai(2,1,e.cost))}}function Z2(t,n){t&1&&(g(0,"th",17),x(1,"MSRP"),h())}function X2(t,n){if(t&1&&(g(0,"td",16),x(1),oi(2,"currency"),h()),t&2){let e=n.$implicit;v(),Xe(ai(2,1,e.msrp))}}function Q2(t,n){t&1&&(g(0,"th",17),x(1,"QOH"),h())}function J2(t,n){if(t&1&&(g(0,"td",16),x(1),h()),t&2){let e=n.$implicit;v(),Xe(e.qoh)}}function eV(t,n){t&1&&Ce(0,"tr",18)}function tV(t,n){if(t&1){let e=At();g(0,"tr",19),ie("click",function(){let r=Ge(e).$implicit,o=Z(2);return qe(o.selectProduct(r))}),h()}}function nV(t,n){if(t&1&&(g(0,"mat-card-title",1),x(1,"Products"),h(),g(2,"mat-card-content")(3,"table",3),Tt(4,4),ze(5,z2,2,0,"th",5)(6,U2,2,1,"td",6),Rt(),Tt(7,7),ze(8,$2,2,0,"th",8)(9,W2,2,1,"td",6),Rt(),Tt(10,9),ze(11,G2,2,0,"th",8)(12,q2,2,1,"td",6),Rt(),Tt(13,10),ze(14,Y2,2,0,"th",8)(15,K2,3,3,"td",6),Rt(),Tt(16,11),ze(17,Z2,2,0,"th",8)(18,X2,3,3,"td",6),Rt(),Tt(19,12),ze(20,Q2,2,0,"th",8)(21,J2,2,1,"td",6),Rt(),ze(22,eV,1,0,"tr",13)(23,tV,1,0,"tr",14),h()()),t&2){let e=Z();v(3),se("dataSource",e.productsTable),v(19),se("matHeaderRowDef",e.tableColumns)("matHeaderRowDefSticky",!0),v(),se("matRowDefColumns",e.tableColumns)}}function iV(t,n){if(t&1){let e=At();g(0,"button",20),ie("click",function(){Ge(e);let r=Z();return qe(r.addNewProduct())}),g(1,"mat-icon"),x(2,"control_point"),h()()}}var rp=class t{constructor(n,e){this.productService=n;this.vendorService=e}productService;vendorService;tableColumns=["id","vendor","name","cost","msrp","qoh"];productsTable=new fs;sort;products=F([]);vendors=F([]);productInDetail=F(ms);newProduct=F(!1);ngOnInit(){this.refresh()}ngAfterViewInit(){this.productsTable.sort=this.sort}refresh(){this.loadProducts(),this.loadVendors(),this.productInDetail.set(ms),this.newProduct.set(!1)}loadProducts(){this.productService.getAll().subscribe({next:n=>{this.products.set(n),this.productsTable.data=n},error:n=>console.error(n)})}loadVendors(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>console.error(n)})}vendorOfId(n){return this.vendors().find(e=>e.id===n)}selectProduct(n){this.productInDetail.set(n),this.newProduct.set(!1)}hasSelectedProduct(){return this.productInDetail().id!==""||this.newProduct()}addNewProduct(){this.productInDetail.set(ms),this.newProduct.set(!0)}saveProduct(n){this.newProduct()?this.createProduct(n):this.updateProduct(n)}createProduct(n){this.productService.create(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}updateProduct(n){this.productService.update(n).subscribe({error:e=>console.error(e),complete:()=>this.refresh()})}deleteProduct(n){this.productService.delete(n).subscribe({next:e=>console.log(`${e} deleted`),error:e=>console.error(e),complete:()=>this.refresh()})}static \u0275fac=function(e){return new(e||t)(Q(hs),Q(Tr))};static \u0275cmp=A({type:t,selectors:[["app-product-home"]],viewQuery:function(e,i){if(e&1&&ut(Vc,5),e&2){let r;$(r=W())&&(i.sort=r.first)}},decls:4,vars:2,consts:[["mat-fab","","matTooltip","Add New Product","color","primary",1,"addicon","add-product-btn"],["align","center",2,"margin","1rem"],[3,"saved","deleted","closed","product","vendors","existingProducts","isNew"],["mat-table","","matSort","","matSortActive","id","matSortDirection","asc",3,"dataSource"],["matColumnDef","id"],["mat-header-cell","","mat-sort-header","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","vendor"],["mat-header-cell","",4,"matHeaderCellDef"],["matColumnDef","name"],["matColumnDef","cost"],["matColumnDef","msrp"],["matColumnDef","qoh"],["mat-header-row","",4,"matHeaderRowDef","matHeaderRowDefSticky"],["mat-row","",3,"click",4,"matRowDef","matRowDefColumns"],["mat-header-cell","","mat-sort-header",""],["mat-cell",""],["mat-header-cell",""],["mat-header-row",""],["mat-row","",3,"click"],["mat-fab","","matTooltip","Add New Product","color","primary",1,"addicon","add-product-btn",3,"click"]],template:function(e,i){e&1&&(g(0,"mat-card"),I(1,H2,4,5)(2,nV,24,4),h(),I(3,iV,3,0,"button",0)),e&2&&(v(),k(i.hasSelectedProduct()?1:2),v(2),k(i.hasSelectedProduct()?-1:3))},dependencies:[En,Ym,mi,Sr,Xa,Dr,Ja,Qa,NM,Vc,kM,Xf,Hf,Uf,qf,$f,zf,Yf,Wf,Gf,Kf,Zf,kf,kc,ip,Il],styles:[".mat-mdc-row[_ngcontent-%COMP%]:nth-child(odd){background-color:#fff}.mat-mdc-row[_ngcontent-%COMP%]{cursor:pointer}.addicon[_ngcontent-%COMP%]{position:fixed;bottom:1rem;right:1rem;z-index:1000}"]})};var op=class t extends Nr{constructor(n){super(n,"purchase-orders")}static \u0275fac=function(e){return new(e||t)(H(si))};static \u0275prov=de({token:t,factory:t.\u0275fac,providedIn:"root"})};var zM=(t,n)=>n.id;function oV(t,n){if(t&1&&(g(0,"mat-option",4),x(1),h()),t&2){let e=n.$implicit;se("value",e.id),v(),Xe(e.name)}}function aV(t,n){if(t&1&&(g(0,"mat-option",4),x(1),h()),t&2){let e=n.$implicit;se("value",e.id),v(),xl("",e.id," - ",e.name)}}function sV(t,n){t&1&&(g(0,"p"),x(1,"Loading products\u2026"),h())}function lV(t,n){if(t&1&&(g(0,"p",9),x(1),h()),t&2){let e=Z();v(),Xe(e.errorMessage)}}function cV(t,n){if(t&1&&(g(0,"section",10)(1,"h2"),x(2),h(),g(3,"p")(4,"strong"),x(5,"PO ID:"),h(),x(6),h(),g(7,"p")(8,"strong"),x(9,"Creation date:"),h(),x(10),h()()),t&2){let e=Z();v(2),Xe(e.successMessage),v(4),Dt(" ",e.createdOrderId),v(4),Dt(" ",e.createdOrderDate)}}function dV(t,n){t&1&&(g(0,"th",27),x(1,"Product"),h())}function uV(t,n){if(t&1&&(g(0,"td",28),x(1),h()),t&2){let e=n.$implicit,i=Z();v(),xl(" ",e.productId," - ",i.productFor(e.productId)?.name," ")}}function mV(t,n){t&1&&(g(0,"td",29)(1,"div"),x(2,"Subtotal"),h(),g(3,"div"),x(4,"Tax (13%)"),h(),g(5,"div")(6,"strong"),x(7,"Total"),h()()())}function fV(t,n){t&1&&(g(0,"th",27),x(1,"Quantity"),h())}function pV(t,n){if(t&1&&(g(0,"td",28),x(1),h()),t&2){let e=n.$implicit;v(),Xe(e.quantity)}}function hV(t,n){t&1&&Ce(0,"td",29)}function gV(t,n){t&1&&(g(0,"th",27),x(1,"Cost"),h())}function bV(t,n){if(t&1&&(g(0,"td",30),x(1),oi(2,"currency"),h()),t&2){let e=n.$implicit,i=Z();v(),Dt(" ",ai(2,1,i.productFor(e.productId)?.cost)," ")}}function vV(t,n){if(t&1&&(g(0,"td",31)(1,"div"),x(2),oi(3,"currency"),h(),g(4,"div"),x(5),oi(6,"currency"),h(),g(7,"div")(8,"strong"),x(9),oi(10,"currency"),h()()()),t&2){let e=Z();v(2),Xe(ai(3,3,e.subtotal())),v(3),Xe(ai(6,5,e.tax())),v(4),Xe(ai(10,7,e.total()))}}function yV(t,n){t&1&&(g(0,"th",27),x(1,"Line Total"),h())}function _V(t,n){if(t&1&&(g(0,"td",30),x(1),oi(2,"currency"),h()),t&2){let e=n.$implicit,i=Z();v(),Dt(" ",ai(2,1,(i.productFor(e.productId)?.cost??0)*e.quantity)," ")}}function xV(t,n){t&1&&Ce(0,"td",29)}function wV(t,n){t&1&&Ce(0,"tr",32)}function CV(t,n){t&1&&Ce(0,"tr",33)}function SV(t,n){t&1&&Ce(0,"tr",34)}var DV=.13,ap=class t{constructor(n,e,i){this.vendorService=n;this.productService=e;this.purchaseOrderService=i}vendorService;productService;purchaseOrderService;vendors=F([]);vendorProducts=F([]);purchaseOrderTable=new fs;tableColumns=["product","quantity","cost","lineTotal"];selectedVendorId=null;selectedProductId="";quantity=1;productsLoading=!1;submitting=!1;errorMessage="";successMessage="";createdOrderId=null;createdOrderDate="";productsRequest;ngOnInit(){this.vendorService.getAll().subscribe({next:n=>this.vendors.set(n),error:n=>{this.errorMessage=`Unable to load vendors: ${n.message}`}})}onVendorChange(n){this.selectedVendorId=n,this.vendorProducts.set([]),this.purchaseOrderTable.data=[],this.productsRequest?.unsubscribe(),this.productsLoading=!1,this.selectedProductId="",this.quantity=1,this.successMessage="",this.createdOrderId=null,this.createdOrderDate="",this.errorMessage="",n!==null&&(this.productsLoading=!0,this.productsRequest=this.productService.getByVendorId(n).pipe(Xn(()=>this.productsLoading=!1)).subscribe({next:e=>this.vendorProducts.set(e),error:e=>{this.errorMessage=`Unable to load this vendor's products: ${e.message}`}}))}updateLineItem(){if(this.errorMessage="",this.successMessage="",this.selectedVendorId===null){this.errorMessage="Select a vendor before adding products.";return}let n=this.vendorProducts().find(i=>i.id===this.selectedProductId);if(!n){this.errorMessage="Select a product from the selected vendor.";return}if(!Number.isInteger(this.quantity)||this.quantity<0){this.errorMessage="Quantity must be a whole number greater than or equal to 0.";return}let e=this.purchaseOrderTable.data.filter(i=>i.productId!==n.id);this.quantity>0&&e.push({id:0,poId:0,productId:n.id,quantity:this.quantity}),this.purchaseOrderTable.data=e,this.selectedProductId="",this.quantity=1}productFor(n){return this.vendorProducts().find(e=>e.id===n)}subtotal(){return this.purchaseOrderTable.data.reduce((n,e)=>n+(this.productFor(e.productId)?.cost??0)*e.quantity,0)}tax(){return this.subtotal()*DV}total(){return this.subtotal()+this.tax()}completePurchaseOrder(){if(this.selectedVendorId===null||this.purchaseOrderTable.data.length===0){this.errorMessage="Select a vendor and add at least one product.";return}this.errorMessage="",this.successMessage="",this.createdOrderId=null,this.createdOrderDate="",this.submitting=!0;let n={id:0,vendorId:this.selectedVendorId,items:this.purchaseOrderTable.data.map(e=>ne(_({},e),{id:0,poId:0})),date:this.currentDate()};this.purchaseOrderService.create(n).subscribe({next:e=>{let i=e.id??e.ID;if(i==null||!e.date){this.errorMessage="The server created the purchase order but did not return its ID and creation date.";return}this.createdOrderId=i,this.createdOrderDate=this.displayDate(e.date),this.successMessage="Purchase order created successfully.",this.clearPurchaseOrder()},error:e=>{this.errorMessage=`Unable to create the purchase order: ${e.message}`,this.submitting=!1},complete:()=>{this.submitting=!1}})}clearPurchaseOrder(){this.selectedVendorId=null,this.selectedProductId="",this.quantity=1,this.vendorProducts.set([]),this.purchaseOrderTable.data=[]}currentDate(){let n=new Date,e=i=>String(i).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}@${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}displayDate(n){return new Date(n.replace("@","T")).toLocaleString()}static \u0275fac=function(e){return new(e||t)(Q(Tr),Q(hs),Q(op))};static \u0275cmp=A({type:t,selectors:[["app-purchase-order-home"]],decls:50,vars:13,consts:[["align","center",2,"margin","1rem"],[1,"selection-row"],["appearance","outline"],["aria-label","Vendor",3,"ngModelChange","ngModel"],[3,"value"],["aria-label","Product",3,"ngModelChange","ngModel","disabled"],["appearance","outline",1,"quantity-field"],["matInput","","type","number","min","0","step","1","aria-label","Quantity",3,"ngModelChange","ngModel"],["mat-raised-button","","color","primary","type","button",3,"click"],["role","alert",1,"message","error"],["role","status","aria-live","polite",1,"message","success"],[1,"table-container"],["mat-table","",3,"dataSource"],["matColumnDef","product"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["mat-footer-cell","",4,"matFooterCellDef"],["matColumnDef","quantity"],["matColumnDef","cost"],["mat-cell","","class","currency",4,"matCellDef"],["mat-footer-cell","","class","currency",4,"matFooterCellDef"],["matColumnDef","lineTotal"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["mat-footer-row","",4,"matFooterRowDef"],[1,"complete-row"],["mat-raised-button","","color","primary","type","button",3,"click","disabled"],["mat-header-cell",""],["mat-cell",""],["mat-footer-cell",""],["mat-cell","",1,"currency"],["mat-footer-cell","",1,"currency"],["mat-header-row",""],["mat-row",""],["mat-footer-row",""]],template:function(e,i){e&1&&(g(0,"mat-card")(1,"mat-card-title",0),x(2,"Purchase Order Generator"),h(),g(3,"mat-card-content")(4,"div",1)(5,"mat-form-field",2)(6,"mat-label"),x(7,"Vendor"),h(),g(8,"mat-select",3),Ye(),Sa("ngModelChange",function(o){return wl(i.selectedVendorId,o)||(i.selectedVendorId=o),o}),ie("ngModelChange",function(o){return i.onVendorChange(o)}),fr(9,oV,2,2,"mat-option",4,zM),h()(),g(11,"mat-form-field",2)(12,"mat-label"),x(13,"Product"),h(),g(14,"mat-select",5),Ye(),Sa("ngModelChange",function(o){return wl(i.selectedProductId,o)||(i.selectedProductId=o),o}),fr(15,aV,2,3,"mat-option",4,zM),h()(),g(17,"mat-form-field",6)(18,"mat-label"),x(19,"Quantity"),h(),g(20,"input",7),Ye(),Sa("ngModelChange",function(o){return wl(i.quantity,o)||(i.quantity=o),o}),h()(),g(21,"button",8),ie("click",function(){return i.updateLineItem()}),x(22," Update Purchase Order "),h()(),I(23,sV,2,0,"p"),I(24,lV,2,1,"p",9),I(25,cV,11,3,"section",10),g(26,"div",11)(27,"table",12),Tt(28,13),ze(29,dV,2,0,"th",14)(30,uV,2,2,"td",15)(31,mV,8,0,"td",16),Rt(),Tt(32,17),ze(33,fV,2,0,"th",14)(34,pV,2,1,"td",15)(35,hV,1,0,"td",16),Rt(),Tt(36,18),ze(37,gV,2,0,"th",14)(38,bV,3,3,"td",19)(39,vV,11,9,"td",20),Rt(),Tt(40,21),ze(41,yV,2,0,"th",14)(42,_V,3,3,"td",19)(43,xV,1,0,"td",16),Rt(),ze(44,wV,1,0,"tr",22)(45,CV,1,0,"tr",23)(46,SV,1,0,"tr",24),h()(),g(47,"div",25)(48,"button",26),ie("click",function(){return i.completePurchaseOrder()}),x(49),h()()()()),e&2&&(v(8),Ca("ngModel",i.selectedVendorId),Ke(),v(),pr(i.vendors()),v(5),Ca("ngModel",i.selectedProductId),se("disabled",i.productsLoading||!i.selectedVendorId),Ke(),v(),pr(i.vendorProducts()),v(5),Ca("ngModel",i.quantity),Ke(),v(3),k(i.productsLoading?23:-1),v(),k(i.errorMessage?24:-1),v(),k(i.successMessage?25:-1),v(2),se("dataSource",i.purchaseOrderTable),v(17),se("matHeaderRowDef",i.tableColumns),v(),se("matRowDefColumns",i.tableColumns),v(),se("matFooterRowDef",i.tableColumns),v(2),se("disabled",i.submitting||i.selectedVendorId===null||i.purchaseOrderTable.data.length===0),v(),Dt(" ",i.submitting?"Creating\u2026":"Complete Purchase Order"," "))},dependencies:[CE,Ir,xc,os,Xv,Jv,En,Cr,mi,Sr,Xa,Dr,Gn,kr,zi,ds,cs,np,tp,qi,Xf,Hf,Uf,qf,$f,zf,Yf,CM,DM,Wf,Gf,SM,Kf,Zf,EM,Il],styles:[".selection-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:1rem}.selection-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1 1 12rem}.selection-row[_ngcontent-%COMP%]   .quantity-field[_ngcontent-%COMP%]{flex:0 1 8rem}.table-container[_ngcontent-%COMP%]{overflow-x:auto}table[_ngcontent-%COMP%]{width:100%}.currency[_ngcontent-%COMP%]{text-align:right;white-space:nowrap}mat-footer-cell[_ngcontent-%COMP%], td[mat-footer-cell][_ngcontent-%COMP%]{line-height:1.8}.complete-row[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:1rem}.message[_ngcontent-%COMP%]{padding:.75rem}.error[_ngcontent-%COMP%]{color:#b3261e}.success[_ngcontent-%COMP%]{color:#176b2c}"]})};var UM=[{path:"",component:Ff},{path:"vendors",component:Of},{path:"products",component:rp},{path:"purchase-orders",component:ap}];var $M={providers:[Fh(),Sv(UM),Kb(Zb())]};var Ny=new y("MAT_MENU_PANEL"),jc=(()=>{class t{_isAnchor;_elementRef=u(T);_document=u(U);_focusMonitor=u(Cn);_parentMenu=u(Ny,{optional:!0});_changeDetectorRef=u(Pe);role="menuitem";disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new D;_focused=new D;_highlighted=!1;_triggersSubmenu=!1;constructor(){u(at).load(Dn),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName==="A"}focus(e,i){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,i):this._getHostElement().focus(i),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?"-1":"0"}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),i=e.querySelectorAll("mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp");for(let r=0;r<i.length;r++)i[r].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],i=["mat-icon, [matMenuItemIcon]","*"];function r(o,a){o&1&&(Fn(),g(0,"svg",2),Ce(1,"polygon",3),h())}return A({type:t,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:12,hostBindings:function(a,s){a&1&&ie("click",function(c){return s._checkDisabled(c)})("mouseenter",function(){return s._handleMouseEnter()}),a&2&&(ye("role",s.role)("tabindex",s._getTabIndex())("aria-disabled",s._getAriaDisabled())("disabled",s._getDisabled()),G("mat-mdc-menu-item-highlighted",s._highlighted)("mat-mdc-menu-item-submenu-trigger",s._triggersSubmenu)("mat-mdc-menu-item-disabled",s.disabled)("mat-mdc-menu-item-disabled-interactive",s.disabledInteractive))},inputs:{role:"role",disabled:[2,"disabled","disabled",R],disabledInteractive:[2,"disabledInteractive","disabledInteractive",R],disableRipple:[2,"disableRipple","disableRipple",R]},exportAs:["matMenuItem"],ngContentSelectors:i,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(a,s){a&1&&(Ee(e),P(0),g(1,"span",0),P(2,1),h(),Ce(3,"div",1),I(4,r,2,0,"svg",2)),a&2&&(v(3),se("matRippleDisabled",s.disableRipple||s.disabled)("matRippleTrigger",s._getHostElement()),v(),k(s._triggersSubmenu?4:-1))},dependencies:[Gm],encapsulation:2})})()}return t})();var EV=new y("MatMenuContent");var MV=new y("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),ky="_mat-menu-enter",sp="_mat-menu-exit",bs=(()=>{class t{_elementRef=u(T);_changeDetectorRef=u(Pe);_injector=u(ae);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=tt();_allItems;_directDescendantItems=new Vn;_classList={};_panelAnimationState="void";_animationDone=new D;_isAnimating=F(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let i=this._previousPanelClass,r=_({},this._classList);i&&i.length&&i.split(" ").forEach(o=>{r[o]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(o=>{r[o]=!0}),this._elementRef.nativeElement.className=""),this._classList=r}_previousPanelClass="";get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new z;close=this.closed;panelId=u(st).getId("mat-menu-panel-");constructor(){let e=u(MV);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new To(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(wt(this._directDescendantItems),pt(e=>ft(...e.map(i=>i._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let i=this._keyManager;if(this._panelAnimationState==="enter"&&i.activeItem?._hasFocus()){let r=e.toArray(),o=Math.max(0,Math.min(r.length-1,i.activeItemIndex||0));r[o]&&!r[o].disabled?i.setActiveItem(o):i.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(wt(this._directDescendantItems),pt(i=>ft(...i.map(r=>r._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let i=e.keyCode,r=this._keyManager;switch(i){case 27:zt(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(i===38||i===40)&&r.setFocusOrigin("keyboard"),r.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=_t(()=>{let i=this._resolvePanel();if(!i||!i.contains(document.activeElement)){let r=this._keyManager;r.setFocusOrigin(e).setFirstItemActive(),!r.activeItem&&i&&i.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,i=this.yPosition){this._classList=ne(_({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":i==="above","mat-menu-below":i==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let i=e===sp;(i||e===ky)&&(i&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(i?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===ky||e===sp)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let i=this._resolvePanel();i&&(i.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(sp),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?ky:sp)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(wt(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(i=>i._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*"];function i(r,o){if(r&1){let a=At();Be(0,"div",0),wa("click",function(){Ge(a);let l=Z();return qe(l.closed.emit("click"))})("animationstart",function(l){Ge(a);let c=Z();return qe(c._onAnimationStart(l.animationName))})("animationend",function(l){Ge(a);let c=Z();return qe(c._onAnimationDone(l.animationName))})("animationcancel",function(l){Ge(a);let c=Z();return qe(c._onAnimationDone(l.animationName))}),Be(1,"div",1),P(2),$e()()}if(r&2){let a=Z();dn(a._classList),G("mat-menu-panel-animations-disabled",a._animationsDisabled)("mat-menu-panel-exit-animation",a._panelAnimationState==="void")("mat-menu-panel-animating",a._isAnimating()),Hn("id",a.panelId),ye("aria-label",a.ariaLabel||null)("aria-labelledby",a.ariaLabelledby||null)("aria-describedby",a.ariaDescribedby||null)}}return A({type:t,selectors:[["mat-menu"]],contentQueries:function(o,a,s){if(o&1&&vt(s,EV,5)(s,jc,5)(s,jc,4),o&2){let l;$(l=W())&&(a.lazyContent=l.first),$(l=W())&&(a._allItems=l),$(l=W())&&(a.items=l)}},viewQuery:function(o,a){if(o&1&&ut(gt,5),o&2){let s;$(s=W())&&(a.templateRef=s.first)}},hostVars:3,hostBindings:function(o,a){o&2&&ye("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",R],hasBackdrop:[2,"hasBackdrop","hasBackdrop",r=>r==null?null:R(r)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[pe([{provide:Ny,useExisting:t}])],ngContentSelectors:e,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(o,a){o&1&&(Ee(),Lu(0,i,3,12,"ng-template"))},styles:[`mat-menu {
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
`],encapsulation:2})})()}return t})(),IV=new y("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let t=u(ae);return()=>Hi(t)}});var gs=new WeakMap,kV=(()=>{class t{_canHaveBackdrop;_element=u(T);_viewContainerRef=u(Ze);_menuItemInstance=u(jc,{optional:!0,self:!0});_dir=u(Jt,{optional:!0});_focusMonitor=u(Cn);_ngZone=u(j);_injector=u(ae);_scrollStrategy=u(IV);_changeDetectorRef=u(Pe);_animationsDisabled=tt();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=le.EMPTY;_menuCloseSubscription=le.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(i=>{this._destroyMenu(i),(i==="click"||i==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(i)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let i=u(Ny,{optional:!0});this._parentMaterialMenu=i instanceof bs?i:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&gs.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let i=this._menu;if(this._menuOpen||!i)return;this._pendingRemoval?.unsubscribe();let r=gs.get(i);gs.set(i,this),r&&r!==this&&r._closeMenu();let o=this._createOverlay(i),a=o.getConfig(),s=a.positionStrategy;this._setPosition(i,s),this._canHaveBackdrop?a.hasBackdrop=i.hasBackdrop==null?!this._triggersSubmenu():i.hasBackdrop:a.hasBackdrop=i.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(i)),i.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),i.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,i.direction=this.dir,e&&i.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),i instanceof bs&&(i._setIsOpen(!0),i._directDescendantItems.changes.pipe(xe(i.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,i){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i)}_destroyMenu(e){let i=this._overlayRef,r=this._menu;!i||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),r instanceof bs&&this._ownsMenu(r)?(this._pendingRemoval=r._animationDone.pipe(xt(1)).subscribe(()=>{i.detach(),gs.has(r)||r.lazyContent?.detach()}),r._setIsOpen(!1)):(i.detach(),r?.lazyContent?.detach()),r&&this._ownsMenu(r)&&gs.delete(r),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let i=this._getOverlayConfig(e);this._subscribeToPositions(e,i.positionStrategy),this._overlayRef=Vo(this._injector,i),this._overlayRef.keydownEvents().subscribe(r=>{this._menu instanceof bs&&this._menu._handleKeydown(r)})}return this._overlayRef}_getOverlayConfig(e){return new Po({positionStrategy:Lo(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,i){e.setPositionClasses&&i.positionChanges.subscribe(r=>{this._ngZone.run(()=>{let o=r.connectionPair.overlayX==="start"?"after":"before",a=r.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(o,a)})})}_setPosition(e,i){let[r,o]=e.xPosition==="before"?["end","start"]:["start","end"],[a,s]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[l,c]=[a,s],[d,m]=[r,o],p=0;if(this._triggersSubmenu()){if(m=r=e.xPosition==="before"?"start":"end",o=d=r==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let f=this._parentMaterialMenu.items.first;this._parentInnerPadding=f?f._getHostElement().offsetTop:0}p=a==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=a==="top"?"bottom":"top",c=s==="top"?"bottom":"top");i.withPositions([{originX:r,originY:l,overlayX:d,overlayY:a,offsetY:p},{originX:o,originY:l,overlayX:m,overlayY:a,offsetY:p},{originX:r,originY:c,overlayX:d,overlayY:s,offsetY:-p},{originX:o,originY:c,overlayX:m,overlayY:s,offsetY:-p}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),i=this._overlayRef.detachments(),r=this._parentMaterialMenu?this._parentMaterialMenu.closed:K(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Se(a=>this._menuOpen&&a!==this._menuItemInstance)):K();return ft(e,r,o,i)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new Bi(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return gs.get(e)===this}_triggerIsAriaDisabled(){return R(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(i){gl()};static \u0275dir=w({type:t})}return t})(),WM=(()=>{class t extends kV{_cleanupTouchstart;_hoverSubscription=le.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new z;onMenuOpen=this.menuOpened;menuClosed=new z;onMenuClose=this.menuClosed;constructor(){super(!0);let e=u(Ne);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",i=>{Io(i)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Mo(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let i=e.keyCode;(i===13||i===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(i===39&&this.dir==="ltr"||i===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(i,r){i&1&&ie("click",function(a){return r._handleClick(a)})("mousedown",function(a){return r._handleMousedown(a)})("keydown",function(a){return r._handleKeydown(a)}),i&2&&ye("aria-haspopup",r.menu?"menu":null)("aria-expanded",r.menuOpen)("aria-controls",r.menuOpen?r.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[te]})}return t})();var GM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[wr,jo,_e,ji]})}return t})();var TV=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=w({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),qM=(()=>{class t{_elementRef=u(T);_platform=u(De);_document=u(U);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["mat-toolbar-row"]]];return A({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,a,s){if(o&1&&vt(s,TV,5),o&2){let l;$(l=W())&&(a._toolbarRows=l)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,a){o&2&&(dn(a.color?"mat-"+a.color:""),G("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(o,a){o&1&&(Ee(e),P(0),P(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2})})()}return t})();var YM=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=B({type:t});static \u0275inj=V({imports:[_e]})}return t})();var AV=()=>[""],OV=()=>["vendors"],FV=()=>["products"],PV=()=>["purchase-orders"],lp=class t{title=F("Hello World!");static \u0275fac=function(e){return new(e||t)};static \u0275cmp=A({type:t,selectors:[["app-root"]],decls:18,vars:9,consts:[["appMenu","matMenu"],[2,"flex","1 1 auto"],["mat-button","",3,"matMenuTriggerFor"],["xPosition","after"],["mat-menu-item","",3,"routerLink"]],template:function(e,i){if(e&1&&(g(0,"mat-toolbar")(1,"span"),x(2,"INFO 5153"),h(),Ce(3,"span",1),g(4,"button",2)(5,"mat-icon"),x(6,"menu"),h()()(),g(7,"mat-menu",3,0)(9,"a",4),x(10,"Home"),h(),g(11,"a",4),x(12,"Vendors"),h(),g(13,"a",4),x(14,"Products"),h(),g(15,"a",4),x(16,"Purchase Order Generator"),h()(),Ce(17,"router-outlet")),e&2){let r=Ti(8);v(4),se("matMenuTriggerFor",r),v(5),se("routerLink",Da(5,AV)),v(2),se("routerLink",Da(6,OV)),v(2),se("routerLink",Da(7,FV)),v(2),se("routerLink",Da(8,PV))}},dependencies:[En,Cr,GM,bs,jc,WM,mi,YM,qM,Ja,Qa,vf,Lm,Xl],encapsulation:2})};Ub(lp,$M).catch(t=>console.error(t));
