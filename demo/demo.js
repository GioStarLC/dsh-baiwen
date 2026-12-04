(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e2) {
      throw mod = 0, e2;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../frontend/node_modules/react/cjs/react.production.js
  var require_react_production = __commonJS({
    "../frontend/node_modules/react/cjs/react.production.js"(exports) {
      "use strict";
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
      var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
      var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
      var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
      var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
      var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
      var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
      var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
      var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
      var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
      var REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition");
      var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      var ReactNoopUpdateQueue = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function() {
        },
        enqueueReplaceState: function() {
        },
        enqueueSetState: function() {
        }
      };
      var assign = Object.assign;
      var emptyObject = {};
      function Component(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      Component.prototype.isReactComponent = {};
      Component.prototype.setState = function(partialState, callback) {
        if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, partialState, callback, "setState");
      };
      Component.prototype.forceUpdate = function(callback) {
        this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
      };
      function ComponentDummy() {
      }
      ComponentDummy.prototype = Component.prototype;
      function PureComponent(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
      pureComponentPrototype.constructor = PureComponent;
      assign(pureComponentPrototype, Component.prototype);
      pureComponentPrototype.isPureReactComponent = true;
      var isArrayImpl = Array.isArray;
      function noop() {
      }
      var ReactSharedInternals = { H: null, A: null, T: null, S: null };
      var hasOwnProperty = Object.prototype.hasOwnProperty;
      function ReactElement(type, key, props) {
        var refProp = props.ref;
        return {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          ref: void 0 !== refProp ? refProp : null,
          props
        };
      }
      function cloneAndReplaceKey(oldElement, newKey) {
        return ReactElement(oldElement.type, newKey, oldElement.props);
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function escape(key) {
        var escaperLookup = { "=": "=0", ":": "=2" };
        return "$" + key.replace(/[=:]/g, function(match) {
          return escaperLookup[match];
        });
      }
      var userProvidedKeyEscapeRegex = /\/+/g;
      function getElementKey(element, index) {
        return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
      }
      function resolveThenable(thenable) {
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
          default:
            switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
              function(fulfilledValue) {
                "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
              },
              function(error) {
                "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            )), thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenable.reason;
            }
        }
        throw thenable;
      }
      function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
        var type = typeof children;
        if ("undefined" === type || "boolean" === type) children = null;
        var invokeCallback = false;
        if (null === children) invokeCallback = true;
        else
          switch (type) {
            case "bigint":
            case "string":
            case "number":
              invokeCallback = true;
              break;
            case "object":
              switch (children.$$typeof) {
                case REACT_ELEMENT_TYPE:
                case REACT_PORTAL_TYPE:
                  invokeCallback = true;
                  break;
                case REACT_LAZY_TYPE:
                  return invokeCallback = children._init, mapIntoArray(
                    invokeCallback(children._payload),
                    array,
                    escapedPrefix,
                    nameSoFar,
                    callback
                  );
              }
          }
        if (invokeCallback)
          return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
            return c;
          })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
            callback,
            escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
              userProvidedKeyEscapeRegex,
              "$&/"
            ) + "/") + invokeCallback
          )), array.push(callback)), 1;
        invokeCallback = 0;
        var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
        if (isArrayImpl(children))
          for (var i = 0; i < children.length; i++)
            nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if (i = getIteratorFn(children), "function" === typeof i)
          for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
            nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if ("object" === type) {
          if ("function" === typeof children.then)
            return mapIntoArray(
              resolveThenable(children),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
          array = String(children);
          throw Error(
            "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return invokeCallback;
      }
      function mapChildren(children, func, context) {
        if (null == children) return children;
        var result = [], count = 0;
        mapIntoArray(children, result, "", "", function(child) {
          return func.call(context, child, count++);
        });
        return result;
      }
      function lazyInitializer(payload) {
        if (-1 === payload._status) {
          var ctor = payload._result, thenable = ctor();
          thenable.then(
            function(moduleObject) {
              if (0 === payload._status || -1 === payload._status)
                payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
            },
            function(error) {
              if (0 === payload._status || -1 === payload._status)
                payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
            }
          );
          -1 === payload._status && (payload._status = 0, payload._result = thenable);
        }
        if (1 === payload._status) return payload._result.default;
        throw payload._result;
      }
      var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      };
      function startTransition(scope) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        currentTransition.types = null !== prevTransition ? prevTransition.types : null;
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
        } catch (error) {
          reportGlobalError(error);
        } finally {
          null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      }
      function addTransitionType(type) {
        var transition = ReactSharedInternals.T;
        if (null !== transition) {
          var transitionTypes = transition.types;
          null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
        } else startTransition(addTransitionType.bind(null, type));
      }
      var Children = {
        map: mapChildren,
        forEach: function(children, forEachFunc, forEachContext) {
          mapChildren(
            children,
            function() {
              forEachFunc.apply(this, arguments);
            },
            forEachContext
          );
        },
        count: function(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        },
        toArray: function(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        },
        only: function(children) {
          if (!isValidElement(children))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return children;
        }
      };
      exports.Activity = REACT_ACTIVITY_TYPE;
      exports.Children = Children;
      exports.Component = Component;
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.Profiler = REACT_PROFILER_TYPE;
      exports.PureComponent = PureComponent;
      exports.StrictMode = REACT_STRICT_MODE_TYPE;
      exports.Suspense = REACT_SUSPENSE_TYPE;
      exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
      exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
      exports.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(size) {
          return ReactSharedInternals.H.useMemoCache(size);
        }
      };
      exports.addTransitionType = addTransitionType;
      exports.cache = function(fn) {
        return function() {
          return fn.apply(null, arguments);
        };
      };
      exports.cacheSignal = function() {
        return null;
      };
      exports.cloneElement = function(element, config, children) {
        if (null === element || void 0 === element)
          throw Error(
            "The argument must be a React element, but you passed " + element + "."
          );
        var props = assign({}, element.props), key = element.key;
        if (null != config)
          for (propName in void 0 !== config.key && (key = "" + config.key), config)
            !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
        var propName = arguments.length - 2;
        if (1 === propName) props.children = children;
        else if (1 < propName) {
          for (var childArray = Array(propName), i = 0; i < propName; i++)
            childArray[i] = arguments[i + 2];
          props.children = childArray;
        }
        return ReactElement(element.type, key, props);
      };
      exports.createContext = function(defaultValue) {
        defaultValue = {
          $$typeof: REACT_CONTEXT_TYPE,
          _currentValue: defaultValue,
          _currentValue2: defaultValue,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        };
        defaultValue.Provider = defaultValue;
        defaultValue.Consumer = {
          $$typeof: REACT_CONSUMER_TYPE,
          _context: defaultValue
        };
        return defaultValue;
      };
      exports.createElement = function(type, config, children) {
        var propName, props = {}, key = null;
        if (null != config)
          for (propName in void 0 !== config.key && (key = "" + config.key), config)
            hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
        var childrenLength = arguments.length - 2;
        if (1 === childrenLength) props.children = children;
        else if (1 < childrenLength) {
          for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
            childArray[i] = arguments[i + 2];
          props.children = childArray;
        }
        if (type && type.defaultProps)
          for (propName in childrenLength = type.defaultProps, childrenLength)
            void 0 === props[propName] && (props[propName] = childrenLength[propName]);
        return ReactElement(type, key, props);
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(render) {
        return { $$typeof: REACT_FORWARD_REF_TYPE, render };
      };
      exports.isValidElement = isValidElement;
      exports.lazy = function(ctor) {
        return {
          $$typeof: REACT_LAZY_TYPE,
          _payload: { _status: -1, _result: ctor },
          _init: lazyInitializer
        };
      };
      exports.memo = function(type, compare) {
        return {
          $$typeof: REACT_MEMO_TYPE,
          type,
          compare: void 0 === compare ? null : compare
        };
      };
      exports.startTransition = startTransition;
      exports.unstable_useCacheRefresh = function() {
        return ReactSharedInternals.H.useCacheRefresh();
      };
      exports.use = function(usable) {
        return ReactSharedInternals.H.use(usable);
      };
      exports.useActionState = function(action, initialState, permalink) {
        return ReactSharedInternals.H.useActionState(action, initialState, permalink);
      };
      exports.useCallback = function(callback, deps) {
        return ReactSharedInternals.H.useCallback(callback, deps);
      };
      exports.useContext = function(Context) {
        return ReactSharedInternals.H.useContext(Context);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(value, initialValue) {
        return ReactSharedInternals.H.useDeferredValue(value, initialValue);
      };
      exports.useEffect = function(create, deps) {
        return ReactSharedInternals.H.useEffect(create, deps);
      };
      exports.useEffectEvent = function(callback) {
        return ReactSharedInternals.H.useEffectEvent(callback);
      };
      exports.useId = function() {
        return ReactSharedInternals.H.useId();
      };
      exports.useImperativeHandle = function(ref, create, deps) {
        return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
      };
      exports.useInsertionEffect = function(create, deps) {
        return ReactSharedInternals.H.useInsertionEffect(create, deps);
      };
      exports.useLayoutEffect = function(create, deps) {
        return ReactSharedInternals.H.useLayoutEffect(create, deps);
      };
      exports.useMemo = function(create, deps) {
        return ReactSharedInternals.H.useMemo(create, deps);
      };
      exports.useOptimistic = function(passthrough, reducer) {
        return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
      };
      exports.useReducer = function(reducer, initialArg, init) {
        return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
      };
      exports.useRef = function(initialValue) {
        return ReactSharedInternals.H.useRef(initialValue);
      };
      exports.useState = function(initialState) {
        return ReactSharedInternals.H.useState(initialState);
      };
      exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
        return ReactSharedInternals.H.useSyncExternalStore(
          subscribe,
          getSnapshot,
          getServerSnapshot
        );
      };
      exports.useTransition = function() {
        return ReactSharedInternals.H.useTransition();
      };
      exports.version = "19.3.1";
    }
  });

  // ../frontend/node_modules/react/index.js
  var require_react = __commonJS({
    "../frontend/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production();
      } else {
        module.exports = null;
      }
    }
  });

  // ../frontend/node_modules/scheduler/cjs/scheduler.production.js
  var require_scheduler_production = __commonJS({
    "../frontend/node_modules/scheduler/cjs/scheduler.production.js"(exports) {
      "use strict";
      function push(heap, node) {
        var index = heap.length;
        heap.push(node);
        a: for (; 0 < index; ) {
          var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
          if (0 < compare(parent, node))
            heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
          else break a;
        }
      }
      function peek(heap) {
        return 0 === heap.length ? null : heap[0];
      }
      function pop(heap) {
        if (0 === heap.length) return null;
        var first = heap[0], last = heap.pop();
        if (last !== first) {
          heap[0] = last;
          a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength; ) {
            var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
            if (0 > compare(left, last))
              rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
            else if (rightIndex < length && 0 > compare(right, last))
              heap[index] = right, heap[rightIndex] = last, index = rightIndex;
            else break a;
          }
        }
        return first;
      }
      function compare(a, b) {
        var diff = a.sortIndex - b.sortIndex;
        return 0 !== diff ? diff : a.id - b.id;
      }
      exports.unstable_now = void 0;
      if ("object" === typeof performance && "function" === typeof performance.now) {
        localPerformance = performance;
        exports.unstable_now = function() {
          return localPerformance.now();
        };
      } else {
        localDate = Date, initialTime = localDate.now();
        exports.unstable_now = function() {
          return localDate.now() - initialTime;
        };
      }
      var localPerformance;
      var localDate;
      var initialTime;
      var taskQueue = [];
      var timerQueue = [];
      var taskIdCounter = 1;
      var currentTask = null;
      var currentPriorityLevel = 3;
      var isPerformingWork = false;
      var isHostCallbackScheduled = false;
      var isHostTimeoutScheduled = false;
      var needsPaint = false;
      var localSetTimeout = "function" === typeof setTimeout ? setTimeout : null;
      var localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null;
      var localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
      function advanceTimers(currentTime) {
        for (var timer = peek(timerQueue); null !== timer; ) {
          if (null === timer.callback) pop(timerQueue);
          else if (timer.startTime <= currentTime)
            pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
          else break;
          timer = peek(timerQueue);
        }
      }
      function handleTimeout(currentTime) {
        isHostTimeoutScheduled = false;
        advanceTimers(currentTime);
        if (!isHostCallbackScheduled)
          if (null !== peek(taskQueue))
            isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline());
          else {
            var firstTimer = peek(timerQueue);
            null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
          }
      }
      var isMessageLoopRunning = false;
      var taskTimeoutID = -1;
      var frameInterval = 5;
      var startTime = -1;
      function shouldYieldToHost() {
        return needsPaint ? true : exports.unstable_now() - startTime < frameInterval ? false : true;
      }
      function performWorkUntilDeadline() {
        needsPaint = false;
        if (isMessageLoopRunning) {
          var currentTime = exports.unstable_now();
          startTime = currentTime;
          var hasMoreWork = true;
          try {
            a: {
              isHostCallbackScheduled = false;
              isHostTimeoutScheduled && (isHostTimeoutScheduled = false, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
              isPerformingWork = true;
              var previousPriorityLevel = currentPriorityLevel;
              try {
                b: {
                  advanceTimers(currentTime);
                  for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
                    var callback = currentTask.callback;
                    if ("function" === typeof callback) {
                      currentTask.callback = null;
                      currentPriorityLevel = currentTask.priorityLevel;
                      var continuationCallback = callback(
                        currentTask.expirationTime <= currentTime
                      );
                      currentTime = exports.unstable_now();
                      if ("function" === typeof continuationCallback) {
                        currentTask.callback = continuationCallback;
                        advanceTimers(currentTime);
                        hasMoreWork = true;
                        break b;
                      }
                      currentTask === peek(taskQueue) && pop(taskQueue);
                      advanceTimers(currentTime);
                    } else pop(taskQueue);
                    currentTask = peek(taskQueue);
                  }
                  if (null !== currentTask) hasMoreWork = true;
                  else {
                    var firstTimer = peek(timerQueue);
                    null !== firstTimer && requestHostTimeout(
                      handleTimeout,
                      firstTimer.startTime - currentTime
                    );
                    hasMoreWork = false;
                  }
                }
                break a;
              } finally {
                currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = false;
              }
              hasMoreWork = void 0;
            }
          } finally {
            hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = false;
          }
        }
      }
      var schedulePerformWorkUntilDeadline;
      if ("function" === typeof localSetImmediate)
        schedulePerformWorkUntilDeadline = function() {
          localSetImmediate(performWorkUntilDeadline);
        };
      else if ("undefined" !== typeof MessageChannel) {
        channel = new MessageChannel(), port = channel.port2;
        channel.port1.onmessage = performWorkUntilDeadline;
        schedulePerformWorkUntilDeadline = function() {
          port.postMessage(null);
        };
      } else
        schedulePerformWorkUntilDeadline = function() {
          localSetTimeout(performWorkUntilDeadline, 0);
        };
      var channel;
      var port;
      function requestHostTimeout(callback, ms) {
        taskTimeoutID = localSetTimeout(function() {
          callback(exports.unstable_now());
        }, ms);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(task) {
        task.callback = null;
      };
      exports.unstable_forceFrameRate = function(fps) {
        0 > fps || 125 < fps ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
        ) : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return currentPriorityLevel;
      };
      exports.unstable_next = function(eventHandler) {
        switch (currentPriorityLevel) {
          case 1:
          case 2:
          case 3:
            var priorityLevel = 3;
            break;
          default:
            priorityLevel = currentPriorityLevel;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
          return eventHandler();
        } finally {
          currentPriorityLevel = previousPriorityLevel;
        }
      };
      exports.unstable_requestPaint = function() {
        needsPaint = true;
      };
      exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
        switch (priorityLevel) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            priorityLevel = 3;
        }
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = priorityLevel;
        try {
          return eventHandler();
        } finally {
          currentPriorityLevel = previousPriorityLevel;
        }
      };
      exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
        var currentTime = exports.unstable_now();
        "object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
        switch (priorityLevel) {
          case 1:
            var timeout = -1;
            break;
          case 2:
            timeout = 250;
            break;
          case 5:
            timeout = 1073741823;
            break;
          case 4:
            timeout = 1e4;
            break;
          default:
            timeout = 5e3;
        }
        timeout = options + timeout;
        priorityLevel = {
          id: taskIdCounter++,
          callback,
          priorityLevel,
          startTime: options,
          expirationTime: timeout,
          sortIndex: -1
        };
        options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = true, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline())));
        return priorityLevel;
      };
      exports.unstable_shouldYield = shouldYieldToHost;
      exports.unstable_wrapCallback = function(callback) {
        var parentPriorityLevel = currentPriorityLevel;
        return function() {
          var previousPriorityLevel = currentPriorityLevel;
          currentPriorityLevel = parentPriorityLevel;
          try {
            return callback.apply(this, arguments);
          } finally {
            currentPriorityLevel = previousPriorityLevel;
          }
        };
      };
    }
  });

  // ../frontend/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../frontend/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production();
      } else {
        module.exports = null;
      }
    }
  });

  // ../frontend/node_modules/react-dom/cjs/react-dom.production.js
  var require_react_dom_production = __commonJS({
    "../frontend/node_modules/react-dom/cjs/react-dom.production.js"(exports) {
      "use strict";
      var React5 = require_react();
      function formatProdErrorMessage(code) {
        var url = "https://react.dev/errors/" + code;
        if (1 < arguments.length) {
          url += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var i = 2; i < arguments.length; i++)
            url += "&args[]=" + encodeURIComponent(arguments[i]);
        }
        return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function noop() {
      }
      var Internals = {
        d: {
          f: noop,
          r: function() {
            throw Error(formatProdErrorMessage(522));
          },
          D: noop,
          C: noop,
          L: noop,
          m: noop,
          X: noop,
          S: noop,
          M: noop
        },
        p: 0,
        findDOMNode: null
      };
      var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
      var REACT_RECOVERABLE_TYPE = /* @__PURE__ */ Symbol.for("react.recoverable");
      var REACT_OPTIMISTIC_KEY = /* @__PURE__ */ Symbol.for("react.optimistic_key");
      function createPortal$1(children, containerInfo, implementation) {
        var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return {
          $$typeof: REACT_PORTAL_TYPE,
          key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
          children,
          containerInfo,
          implementation
        };
      }
      var ReactSharedInternals = React5.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      function getCrossOriginStringAs(as, input) {
        if ("font" === as) return "";
        if ("string" === typeof input)
          return "use-credentials" === input ? input : "";
      }
      exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
      exports.browser = function(reason) {
        return { $$typeof: REACT_RECOVERABLE_TYPE, _reason: reason };
      };
      exports.createPortal = function(children, container) {
        var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType)
          throw Error(formatProdErrorMessage(299));
        return createPortal$1(children, container, null, key);
      };
      exports.flushSync = function(fn) {
        var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
        try {
          if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
        } finally {
          ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
        }
      };
      exports.preconnect = function(href, options) {
        "string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
      };
      exports.prefetchDNS = function(href) {
        "string" === typeof href && Internals.d.D(href);
      };
      exports.preinit = function(href, options) {
        if ("string" === typeof href && options && "string" === typeof options.as) {
          var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
          "style" === as ? Internals.d.S(
            href,
            "string" === typeof options.precedence ? options.precedence : void 0,
            {
              crossOrigin,
              integrity,
              fetchPriority
            }
          ) : "script" === as && Internals.d.X(href, {
            crossOrigin,
            integrity,
            fetchPriority,
            nonce: "string" === typeof options.nonce ? options.nonce : void 0
          });
        }
      };
      exports.preinitModule = function(href, options) {
        if ("string" === typeof href)
          if ("object" === typeof options && null !== options) {
            if (null == options.as || "script" === options.as) {
              var crossOrigin = getCrossOriginStringAs(
                options.as,
                options.crossOrigin
              );
              Internals.d.M(href, {
                crossOrigin,
                integrity: "string" === typeof options.integrity ? options.integrity : void 0,
                nonce: "string" === typeof options.nonce ? options.nonce : void 0,
                fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
              });
            }
          } else null == options && Internals.d.M(href);
      };
      exports.preload = function(href, options) {
        if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
          var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
          Internals.d.L(href, as, {
            crossOrigin,
            integrity: "string" === typeof options.integrity ? options.integrity : void 0,
            nonce: "string" === typeof options.nonce ? options.nonce : void 0,
            type: "string" === typeof options.type ? options.type : void 0,
            fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
            referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
            imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
            imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
            media: "string" === typeof options.media ? options.media : void 0
          });
        }
      };
      exports.preloadModule = function(href, options) {
        if ("string" === typeof href)
          if (options) {
            var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
            Internals.d.m(href, {
              as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
              crossOrigin,
              integrity: "string" === typeof options.integrity ? options.integrity : void 0,
              nonce: "string" === typeof options.nonce ? options.nonce : void 0,
              fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
            });
          } else Internals.d.m(href);
      };
      exports.requestFormReset = function(form) {
        Internals.d.r(form);
      };
      exports.unstable_batchedUpdates = function(fn, a) {
        return fn(a);
      };
      exports.useFormState = function(action, initialState, permalink) {
        return ReactSharedInternals.H.useFormState(action, initialState, permalink);
      };
      exports.useFormStatus = function() {
        return ReactSharedInternals.H.useHostTransitionStatus();
      };
      exports.version = "19.3.1";
    }
  });

  // ../frontend/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../frontend/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production();
      } else {
        module.exports = null;
      }
    }
  });

  // ../frontend/node_modules/react-dom/cjs/react-dom-client.production.js
  var require_react_dom_client_production = __commonJS({
    "../frontend/node_modules/react-dom/cjs/react-dom-client.production.js"(exports) {
      "use strict";
      var Scheduler = require_scheduler();
      var React5 = require_react();
      var ReactDOM = require_react_dom();
      function formatProdErrorMessage(code) {
        var url = "https://react.dev/errors/" + code;
        if (1 < arguments.length) {
          url += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var i = 2; i < arguments.length; i++)
            url += "&args[]=" + encodeURIComponent(arguments[i]);
        }
        return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function isValidContainer(node) {
        return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
      }
      function getNearestMountedFiber(fiber) {
        for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate; )
          node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
        for (; node.return; ) node = node.return;
        return 3 === node.tag ? fiber : null;
      }
      function getSuspenseInstanceFromFiber(fiber) {
        if (13 === fiber.tag) {
          var suspenseState = fiber.memoizedState;
          null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
          if (null !== suspenseState) return suspenseState.dehydrated;
        }
        return null;
      }
      function getActivityInstanceFromFiber(fiber) {
        if (31 === fiber.tag) {
          var activityState = fiber.memoizedState;
          null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
          if (null !== activityState) return activityState.dehydrated;
        }
        return null;
      }
      function assertIsMounted(fiber) {
        if (getNearestMountedFiber(fiber) !== fiber)
          throw Error(formatProdErrorMessage(188));
      }
      function findCurrentFiberUsingSlowPath(fiber) {
        var alternate = fiber.alternate;
        if (!alternate) {
          alternate = getNearestMountedFiber(fiber);
          if (null === alternate) throw Error(formatProdErrorMessage(188));
          return alternate !== fiber ? null : fiber;
        }
        for (var a = fiber, b = alternate; ; ) {
          var parentA = a.return;
          if (null === parentA) break;
          var parentB = parentA.alternate;
          if (null === parentB) {
            b = parentA.return;
            if (null !== b) {
              a = b;
              continue;
            }
            break;
          }
          if (parentA.child === parentB.child) {
            for (parentB = parentA.child; parentB; ) {
              if (parentB === a) return assertIsMounted(parentA), fiber;
              if (parentB === b) return assertIsMounted(parentA), alternate;
              parentB = parentB.sibling;
            }
            throw Error(formatProdErrorMessage(188));
          }
          if (a.return !== b.return) a = parentA, b = parentB;
          else {
            for (var didFindChild = false, child$0 = parentA.child; child$0; ) {
              if (child$0 === a) {
                didFindChild = true;
                a = parentA;
                b = parentB;
                break;
              }
              if (child$0 === b) {
                didFindChild = true;
                b = parentA;
                a = parentB;
                break;
              }
              child$0 = child$0.sibling;
            }
            if (!didFindChild) {
              for (child$0 = parentB.child; child$0; ) {
                if (child$0 === a) {
                  didFindChild = true;
                  a = parentB;
                  b = parentA;
                  break;
                }
                if (child$0 === b) {
                  didFindChild = true;
                  b = parentB;
                  a = parentA;
                  break;
                }
                child$0 = child$0.sibling;
              }
              if (!didFindChild) throw Error(formatProdErrorMessage(189));
            }
          }
          if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
        }
        if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
        return a.stateNode.current === a ? fiber : alternate;
      }
      function findCurrentHostFiberImpl(node) {
        var tag = node.tag;
        if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
        for (node = node.child; null !== node; ) {
          tag = findCurrentHostFiberImpl(node);
          if (null !== tag) return tag;
          node = node.sibling;
        }
        return null;
      }
      function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
        for (; null !== child; ) {
          if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(
            child.child,
            searchWithinHosts,
            fn,
            a,
            b,
            c
          ))
            return true;
          child = child.sibling;
        }
        return false;
      }
      function getFragmentParentInstanceOrContainerFiber(fiber) {
        for (fiber = fiber.return; null !== fiber; ) {
          if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
          fiber = fiber.return;
        }
        return null;
      }
      function fiberIsPortaledIntoHost(fiber) {
        var foundPortalParent = false;
        for (fiber = fiber.return; null !== fiber; ) {
          4 === fiber.tag && (foundPortalParent = true);
          if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
          fiber = fiber.return;
        }
        return foundPortalParent;
      }
      function getFragmentInstanceOrTextInstanceSiblings(fiber) {
        var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
        if (null === parentHostFiber) return result;
        findFragmentInstanceOrTextInstanceSiblings(
          result,
          fiber,
          parentHostFiber.child,
          { foundSelf: false }
        );
        return result;
      }
      function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
        for (; null !== child; ) {
          if (child === self) state.foundSelf = true;
          else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
            if (state.foundSelf) return result[1] = child, true;
            result[0] = child;
          } else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(
            result,
            self,
            child.child,
            state
          ))
            return true;
          child = child.sibling;
        }
        return false;
      }
      function getInstanceFromHostFiber(fiber) {
        switch (fiber.tag) {
          case 5:
          case 27:
          case 6:
            return fiber.stateNode;
          case 3:
            return fiber.stateNode.containerInfo;
          default:
            throw Error(formatProdErrorMessage(559));
        }
      }
      var searchTarget = null;
      var searchBoundary = null;
      function isFiberPrecedingCheck(child, target, boundary) {
        return child === boundary ? true : child === target ? (searchTarget = child, true) : false;
      }
      function isFiberFollowingCheck(child, target, boundary) {
        return child === boundary ? (searchBoundary = child, false) : child === target ? (null !== searchBoundary && (searchTarget = child), true) : false;
      }
      function getParentForFragmentAncestors(inst) {
        if (null === inst) return null;
        do
          inst = null === inst ? null : inst.return;
        while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
        return inst ? inst : null;
      }
      function getLowestCommonAncestor(instA, instB, getParent2) {
        for (var depthA = 0, tempA = instA; tempA; tempA = getParent2(tempA)) depthA++;
        tempA = 0;
        for (var tempB = instB; tempB; tempB = getParent2(tempB)) tempA++;
        for (; 0 < depthA - tempA; ) instA = getParent2(instA), depthA--;
        for (; 0 < tempA - depthA; ) instB = getParent2(instB), tempA--;
        for (; depthA--; ) {
          if (instA === instB || null !== instB && instA === instB.alternate)
            return instA;
          instA = getParent2(instA);
          instB = getParent2(instB);
        }
        return null;
      }
      var assign = Object.assign;
      var REACT_LEGACY_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.element");
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
      var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
      var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
      var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
      var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
      var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
      var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
      var REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
      var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
      var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
      var REACT_LEGACY_HIDDEN_TYPE = /* @__PURE__ */ Symbol.for("react.legacy_hidden");
      var REACT_MEMO_CACHE_SENTINEL = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel");
      var REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition");
      var REACT_RECOVERABLE_TYPE = /* @__PURE__ */ Symbol.for("react.recoverable");
      var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      var REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference");
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
          case REACT_VIEW_TRANSITION_TYPE:
            return "ViewTransition";
        }
        if ("object" === typeof type)
          switch (type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      var isArrayImpl = Array.isArray;
      var ReactSharedInternals = React5.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      var ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      var sharedNotPendingObject = {
        pending: false,
        data: null,
        method: null,
        action: null
      };
      var valueStack = [];
      var index = -1;
      function createCursor(defaultValue) {
        return { current: defaultValue };
      }
      function pop(cursor) {
        0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
      }
      function push(cursor, value) {
        index++;
        valueStack[index] = cursor.current;
        cursor.current = value;
      }
      var contextStackCursor = createCursor(null);
      var contextFiberStackCursor = createCursor(null);
      var rootInstanceStackCursor = createCursor(null);
      var hostTransitionProviderCursor = createCursor(null);
      function pushHostContainer(fiber, nextRootInstance) {
        push(rootInstanceStackCursor, nextRootInstance);
        push(contextFiberStackCursor, fiber);
        push(contextStackCursor, null);
        switch (nextRootInstance.nodeType) {
          case 9:
          case 11:
            fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
            break;
          default:
            if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI)
              nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
            else
              switch (fiber) {
                case "svg":
                  fiber = 1;
                  break;
                case "math":
                  fiber = 2;
                  break;
                default:
                  fiber = 0;
              }
        }
        pop(contextStackCursor);
        push(contextStackCursor, fiber);
      }
      function popHostContainer() {
        pop(contextStackCursor);
        pop(contextFiberStackCursor);
        pop(rootInstanceStackCursor);
      }
      function pushHostContext(fiber) {
        var stateHook = fiber.memoizedState;
        null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
        stateHook = contextStackCursor.current;
        var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
        stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
      }
      function popHostContext(fiber) {
        contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
        hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
      }
      var prefix;
      var suffix;
      function describeBuiltInComponentFrame(name) {
        if (void 0 === prefix)
          try {
            throw Error();
          } catch (x) {
            var match = x.stack.trim().match(/\n( *(at )?)/);
            prefix = match && match[1] || "";
            suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
          }
        return "\n" + prefix + name + suffix;
      }
      var reentry = false;
      function describeNativeComponentFrame(fn, construct) {
        if (!fn || reentry) return "";
        reentry = true;
        var previousPrepareStackTrace = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          var RunInRootFrame = {
            DetermineComponentFrameRoot: function() {
              try {
                if (construct) {
                  var Fake = function() {
                    throw Error();
                  };
                  Object.defineProperty(Fake.prototype, "props", {
                    set: function() {
                      throw Error();
                    }
                  });
                  if ("object" === typeof Reflect && Reflect.construct) {
                    try {
                      Reflect.construct(Fake, []);
                    } catch (x) {
                      var control = x;
                    }
                    Reflect.construct(fn, [], Fake);
                  } else {
                    try {
                      Fake.call();
                    } catch (x$1) {
                      control = x$1;
                    }
                    Fake = false;
                    try {
                      var prevProps = Object.getOwnPropertyDescriptor(
                        fn.prototype,
                        "props"
                      );
                      Object.defineProperty(fn.prototype, "props", {
                        configurable: true,
                        set: function() {
                          throw Error();
                        }
                      });
                      Fake = true;
                      new fn();
                    } finally {
                      Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
                    }
                  }
                } else {
                  try {
                    throw Error();
                  } catch (x$2) {
                    control = x$2;
                  }
                  (Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {
                  });
                }
              } catch (sample) {
                if (sample && control && "string" === typeof sample.stack)
                  return [sample.stack, control.stack];
              }
              return [null, null];
            }
          };
          RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
          var namePropDescriptor = Object.getOwnPropertyDescriptor(
            RunInRootFrame.DetermineComponentFrameRoot,
            "name"
          );
          namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(
            RunInRootFrame.DetermineComponentFrameRoot,
            "name",
            { value: "DetermineComponentFrameRoot" }
          );
          var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
          if (sampleStack && controlStack) {
            var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
            for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot"); )
              RunInRootFrame++;
            for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes(
              "DetermineComponentFrameRoot"
            ); )
              namePropDescriptor++;
            if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length)
              for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]; )
                namePropDescriptor--;
            for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--)
              if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                if (1 !== RunInRootFrame || 1 !== namePropDescriptor) {
                  do
                    if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                      var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
                      fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
                      return frame;
                    }
                  while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
                }
                break;
              }
          }
        } finally {
          reentry = false, Error.prepareStackTrace = previousPrepareStackTrace;
        }
        return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
      }
      function describeFiber(fiber, childFiber) {
        switch (fiber.tag) {
          case 26:
          case 27:
          case 5:
            return describeBuiltInComponentFrame(fiber.type);
          case 16:
            return describeBuiltInComponentFrame("Lazy");
          case 13:
            return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
          case 19:
            return describeBuiltInComponentFrame("SuspenseList");
          case 0:
          case 15:
            return describeNativeComponentFrame(fiber.type, false);
          case 11:
            return describeNativeComponentFrame(fiber.type.render, false);
          case 1:
            return describeNativeComponentFrame(fiber.type, true);
          case 31:
            return describeBuiltInComponentFrame("Activity");
          case 30:
            return describeBuiltInComponentFrame("ViewTransition");
          default:
            return "";
        }
      }
      function getStackByFiberInDevAndProd(workInProgress2) {
        try {
          var info = "", previous = null;
          do
            info += describeFiber(workInProgress2, previous), previous = workInProgress2, workInProgress2 = workInProgress2.return;
          while (workInProgress2);
          return info;
        } catch (x) {
          return "\nError generating stack: " + x.message + "\n" + x.stack;
        }
      }
      var hasOwnProperty = Object.prototype.hasOwnProperty;
      var scheduleCallback$3 = Scheduler.unstable_scheduleCallback;
      var cancelCallback$1 = Scheduler.unstable_cancelCallback;
      var shouldYield = Scheduler.unstable_shouldYield;
      var requestPaint = Scheduler.unstable_requestPaint;
      var now = Scheduler.unstable_now;
      var getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel;
      var ImmediatePriority = Scheduler.unstable_ImmediatePriority;
      var UserBlockingPriority = Scheduler.unstable_UserBlockingPriority;
      var NormalPriority$1 = Scheduler.unstable_NormalPriority;
      var LowPriority = Scheduler.unstable_LowPriority;
      var IdlePriority = Scheduler.unstable_IdlePriority;
      var log$1 = Scheduler.log;
      var unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue;
      var rendererID = null;
      var injectedHook = null;
      function setIsStrictModeForDevtools(newIsStrictMode) {
        "function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
        if (injectedHook && "function" === typeof injectedHook.setStrictMode)
          try {
            injectedHook.setStrictMode(rendererID, newIsStrictMode);
          } catch (err) {
          }
      }
      var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
      var log = Math.log;
      var LN2 = Math.LN2;
      function clz32Fallback(x) {
        x >>>= 0;
        return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
      }
      var nextTransitionUpdateLane = 256;
      var nextTransitionDeferredLane = 262144;
      var nextRetryLane = 4194304;
      function getHighestPriorityLanes(lanes) {
        var pendingSyncLanes = lanes & 42;
        if (0 !== pendingSyncLanes) return pendingSyncLanes;
        switch (lanes & -lanes) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
            return 128;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
            return lanes & -lanes;
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return lanes & 3932160;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return lanes & 62914560;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return lanes;
        }
      }
      function getNextLanes(root2, wipLanes, rootHasPendingCommit) {
        var pendingLanes = root2.pendingLanes;
        if (0 === pendingLanes) return 0;
        var nextLanes = 0, suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes;
        root2 = root2.warmLanes;
        var nonIdlePendingLanes = pendingLanes & 134217727;
        0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
        return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
      }
      function checkIfRootIsPrerendering(root2, renderLanes2) {
        return 0 === (root2.pendingLanes & ~(root2.suspendedLanes & ~root2.pingedLanes) & renderLanes2);
      }
      function getEntangledLanes(root2, renderLanes2) {
        0 !== (renderLanes2 & 8) && (renderLanes2 |= renderLanes2 & 32);
        var allEntangledLanes = root2.entangledLanes;
        if (0 !== allEntangledLanes)
          for (root2 = root2.entanglements, allEntangledLanes &= renderLanes2; 0 < allEntangledLanes; ) {
            var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
            renderLanes2 |= root2[index$4];
            allEntangledLanes &= ~lane;
          }
        return renderLanes2;
      }
      function computeExpirationTime(lane, currentTime) {
        switch (lane) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return currentTime + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return currentTime + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return -1;
          case 67108864:
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function claimNextRetryLane() {
        var lane = nextRetryLane;
        nextRetryLane <<= 1;
        0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
        return lane;
      }
      function createLaneMap(initial) {
        for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
        return laneMap;
      }
      function markRootUpdated$1(root2, updateLane) {
        root2.pendingLanes |= updateLane;
        268435456 !== updateLane && (root2.suspendedLanes = 0, root2.pingedLanes = 0, root2.warmLanes = 0);
      }
      function markRootFinished(root2, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
        var previouslyPendingLanes = root2.pendingLanes;
        root2.pendingLanes = remainingLanes;
        root2.suspendedLanes = 0;
        root2.pingedLanes = 0;
        root2.warmLanes = 0;
        root2.expiredLanes &= remainingLanes;
        root2.entangledLanes &= remainingLanes;
        root2.errorRecoveryDisabledLanes &= remainingLanes;
        root2.shellSuspendCounter = 0;
        var entanglements = root2.entanglements, expirationTimes = root2.expirationTimes, hiddenUpdates = root2.hiddenUpdates;
        for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes; ) {
          var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
          entanglements[index$7] = 0;
          expirationTimes[index$7] = -1;
          var hiddenUpdatesForLane = hiddenUpdates[index$7];
          if (null !== hiddenUpdatesForLane)
            for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
              var update = hiddenUpdatesForLane[index$7];
              null !== update && (update.lane &= -536870913);
            }
          remainingLanes &= ~lane;
        }
        0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, 0);
        0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root2.tag && (root2.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
      }
      function markSpawnedDeferredLane(root2, spawnedLane, entangledLanes) {
        root2.pendingLanes |= spawnedLane;
        root2.suspendedLanes &= ~spawnedLane;
        var spawnedLaneIndex = 31 - clz32(spawnedLane);
        root2.entangledLanes |= spawnedLane;
        root2.entanglements[spawnedLaneIndex] = root2.entanglements[spawnedLaneIndex] | 1073741824 | entangledLanes & 261930;
      }
      function markRootEntangled(root2, entangledLanes) {
        var rootEntangledLanes = root2.entangledLanes |= entangledLanes;
        for (root2 = root2.entanglements; rootEntangledLanes; ) {
          var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
          lane & entangledLanes | root2[index$8] & entangledLanes && (root2[index$8] |= entangledLanes);
          rootEntangledLanes &= ~lane;
        }
      }
      function getBumpedLaneForHydration(root2, renderLanes2) {
        var renderLane = renderLanes2 & -renderLanes2;
        renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
        return 0 !== (renderLane & (root2.suspendedLanes | renderLanes2)) ? 0 : renderLane;
      }
      function getBumpedLaneForHydrationByLane(lane) {
        switch (lane) {
          case 2:
            lane = 1;
            break;
          case 8:
            lane = 4;
            break;
          case 32:
            lane = 16;
            break;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            lane = 128;
            break;
          case 268435456:
            lane = 134217728;
            break;
          default:
            lane = 0;
        }
        return lane;
      }
      function lanesToEventPriority(lanes) {
        lanes &= -lanes;
        return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 134217727) ? 32 : 268435456 : 8 : 2;
      }
      function resolveUpdatePriority() {
        var updatePriority = ReactDOMSharedInternals.p;
        if (0 !== updatePriority) return updatePriority;
        updatePriority = window.event;
        return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
      }
      function runWithPriority(priority, fn) {
        var previousPriority = ReactDOMSharedInternals.p;
        try {
          return ReactDOMSharedInternals.p = priority, fn();
        } finally {
          ReactDOMSharedInternals.p = previousPriority;
        }
      }
      var randomKey = Math.random().toString(36).slice(2);
      var internalInstanceKey = "__reactFiber$" + randomKey;
      var internalPropsKey = "__reactProps$" + randomKey;
      var internalContainerInstanceKey = "__reactContainer$" + randomKey;
      var internalEventHandlersKey = "__reactEvents$" + randomKey;
      var internalEventHandlerListenersKey = "__reactListeners$" + randomKey;
      var internalEventHandlesSetKey = "__reactHandles$" + randomKey;
      var internalRootNodeResourcesKey = "__reactResources$" + randomKey;
      var internalHoistableMarker = "__reactMarker$" + randomKey;
      var internalLoadPendingKey = "__reactLoad$" + randomKey;
      function detachDeletedInstance(node) {
        delete node[internalInstanceKey];
        delete node[internalPropsKey];
        delete node[internalEventHandlerListenersKey];
        delete node[internalEventHandlesSetKey];
      }
      function getClosestInstanceFromNode(targetNode) {
        var targetInst;
        if (targetInst = targetNode[internalInstanceKey]) return targetInst;
        for (var parentNode = targetNode.parentNode; parentNode; ) {
          if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
            parentNode = targetInst.alternate;
            if (null !== targetInst.child || null !== parentNode && null !== parentNode.child)
              for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode; ) {
                if (parentNode = targetNode[internalInstanceKey]) return parentNode;
                targetNode = getParentHydrationBoundary(targetNode);
              }
            return targetInst;
          }
          targetNode = parentNode;
          parentNode = targetNode.parentNode;
        }
        return null;
      }
      function getInstanceFromNode(node) {
        if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
          var tag = node.tag;
          if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag)
            return node;
        }
        return null;
      }
      function getNodeFromInstance(inst) {
        var tag = inst.tag;
        if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
        throw Error(formatProdErrorMessage(33));
      }
      function getResourcesFromRoot(root2) {
        var resources = root2[internalRootNodeResourcesKey];
        resources || (resources = root2[internalRootNodeResourcesKey] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() });
        return resources;
      }
      function markNodeAsHoistable(node) {
        node[internalHoistableMarker] = true;
      }
      function clearPendingLoadOnNode(node) {
        node[internalLoadPendingKey] = void 0;
      }
      var allNativeEvents = /* @__PURE__ */ new Set();
      var registrationNameDependencies = {};
      function registerTwoPhaseEvent(registrationName, dependencies) {
        registerDirectEvent(registrationName, dependencies);
        registerDirectEvent(registrationName + "Capture", dependencies);
      }
      function registerDirectEvent(registrationName, dependencies) {
        registrationNameDependencies[registrationName] = dependencies;
        for (registrationName = 0; registrationName < dependencies.length; registrationName++)
          allNativeEvents.add(dependencies[registrationName]);
      }
      var VALID_ATTRIBUTE_NAME_REGEX = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
      );
      var illegalAttributeNameCache = {};
      var validatedAttributeNameCache = {};
      function isAttributeNameSafe(attributeName) {
        if (hasOwnProperty.call(validatedAttributeNameCache, attributeName))
          return true;
        if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return false;
        if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName))
          return validatedAttributeNameCache[attributeName] = true;
        illegalAttributeNameCache[attributeName] = true;
        return false;
      }
      var viewTransitionMutationContext = false;
      function pushMutationContext() {
        var prev = viewTransitionMutationContext;
        viewTransitionMutationContext = false;
        return prev;
      }
      function setValueForAttribute(node, name, value) {
        if (isAttributeNameSafe(name))
          if (null === value) node.removeAttribute(name);
          else {
            switch (typeof value) {
              case "undefined":
              case "function":
              case "symbol":
                node.removeAttribute(name);
                return;
              case "boolean":
                var prefix$10 = name.toLowerCase().slice(0, 5);
                if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
                  node.removeAttribute(name);
                  return;
                }
            }
            node.setAttribute(name, value);
          }
      }
      function setValueForKnownAttribute(node, name, value) {
        if (null === value) node.removeAttribute(name);
        else {
          switch (typeof value) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              node.removeAttribute(name);
              return;
          }
          node.setAttribute(name, value);
        }
      }
      function setValueForNamespacedAttribute(node, namespace, name, value) {
        if (null === value) node.removeAttribute(name);
        else {
          switch (typeof value) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              node.removeAttribute(name);
              return;
          }
          node.setAttributeNS(namespace, name, value);
        }
      }
      function getToStringValue(value) {
        switch (typeof value) {
          case "bigint":
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return value;
          case "object":
            return value;
          default:
            return "";
        }
      }
      function isCheckable(elem) {
        var type = elem.type;
        return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
      }
      function trackValueOnNode(node, valueField, currentValue) {
        var descriptor = Object.getOwnPropertyDescriptor(
          node.constructor.prototype,
          valueField
        );
        if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
          var get = descriptor.get, set = descriptor.set;
          Object.defineProperty(node, valueField, {
            configurable: true,
            get: function() {
              return get.call(this);
            },
            set: function(value) {
              currentValue = "" + value;
              set.call(this, value);
            }
          });
          Object.defineProperty(node, valueField, {
            enumerable: descriptor.enumerable
          });
          return {
            getValue: function() {
              return currentValue;
            },
            setValue: function(value) {
              currentValue = "" + value;
            },
            stopTracking: function() {
              node._valueTracker = null;
              delete node[valueField];
            }
          };
        }
      }
      function track(node) {
        if (!node._valueTracker) {
          var valueField = isCheckable(node) ? "checked" : "value";
          node._valueTracker = trackValueOnNode(
            node,
            valueField,
            "" + node[valueField]
          );
        }
      }
      function updateValueIfChanged(node) {
        if (!node) return false;
        var tracker = node._valueTracker;
        if (!tracker) return true;
        var lastValue = tracker.getValue();
        var value = "";
        node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
        node = value;
        return node !== lastValue ? (tracker.setValue(node), true) : false;
      }
      var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
      function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
        return value.replace(
          escapeSelectorAttributeValueInsideDoubleQuotesRegex,
          function(ch) {
            return "\\" + ch.charCodeAt(0).toString(16) + " ";
          }
        );
      }
      function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
        element.name = "";
        null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
        if (null != value)
          if ("number" === type) {
            if (0 === value && "" === element.value || element.value != value)
              element.value = "" + getToStringValue(value);
          } else
            element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
        else
          "submit" !== type && "reset" !== type || element.removeAttribute("value");
        null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
        null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
        null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
        null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
      }
      function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating2) {
        null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
        if (null != value || null != defaultValue) {
          if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
            track(element);
            return;
          }
          defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
          value = null != value ? "" + getToStringValue(value) : defaultValue;
          isHydrating2 || value === element.value || (element.value = value);
          element.defaultValue = value;
        }
        checked = null != checked ? checked : defaultChecked;
        checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
        element.checked = isHydrating2 ? element.checked : !!checked;
        element.defaultChecked = !!checked;
        null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
        track(element);
      }
      function setDefaultValue(node, value) {
        node.defaultValue !== "" + value && (node.defaultValue = "" + value);
      }
      function updateOptions(node, multiple, propValue, setDefaultSelected) {
        node = node.options;
        if (multiple) {
          multiple = {};
          for (var i = 0; i < propValue.length; i++)
            multiple["$" + propValue[i]] = true;
          for (propValue = 0; propValue < node.length; propValue++)
            i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = true);
        } else {
          propValue = "" + getToStringValue(propValue);
          multiple = null;
          for (i = 0; i < node.length; i++) {
            if (node[i].value === propValue) {
              node[i].selected = true;
              setDefaultSelected && (node[i].defaultSelected = true);
              return;
            }
            null !== multiple || node[i].disabled || (multiple = node[i]);
          }
          null !== multiple && (multiple.selected = true);
        }
      }
      function updateTextarea(element, value, defaultValue) {
        if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
          element.defaultValue !== value && (element.defaultValue = value);
          return;
        }
        element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
      }
      function initTextarea(element, value, defaultValue, children) {
        if (null == value) {
          if (null != children) {
            if (null != defaultValue) throw Error(formatProdErrorMessage(92));
            if (isArrayImpl(children)) {
              if (1 < children.length) throw Error(formatProdErrorMessage(93));
              children = children[0];
            }
            defaultValue = children;
          }
          null == defaultValue && (defaultValue = "");
          value = defaultValue;
        }
        defaultValue = getToStringValue(value);
        element.defaultValue = defaultValue;
        children = element.textContent;
        children === defaultValue && "" !== children && null !== children && (element.value = children);
        track(element);
      }
      function setTextContent(node, text2) {
        if (text2) {
          var firstChild = node.firstChild;
          if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
            firstChild.nodeValue = text2;
            return;
          }
        }
        node.textContent = text2;
      }
      var unitlessNumbers = new Set(
        "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
          " "
        )
      );
      function setValueForStyle(style2, styleName, value) {
        var isCustomProperty = 0 === styleName.indexOf("--");
        null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style2.setProperty(styleName, "") : "float" === styleName ? style2.cssFloat = "" : style2[styleName] = "" : isCustomProperty ? style2.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style2.cssFloat = value : style2[styleName] = ("" + value).trim() : style2[styleName] = value + "px";
      }
      function setValueForStyles(node, styles, prevStyles) {
        if (null != styles && "object" !== typeof styles)
          throw Error(formatProdErrorMessage(62));
        node = node.style;
        if (null != prevStyles) {
          for (var styleName in prevStyles)
            !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = true);
          for (var styleName$16 in styles)
            styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = true);
        } else
          for (var styleName$17 in styles)
            styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
      }
      function isCustomElement(tagName) {
        if (-1 === tagName.indexOf("-")) return false;
        switch (tagName) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var aliases = /* @__PURE__ */ new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"]
      ]);
      var isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
      function sanitizeURL(url) {
        return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
      }
      function noop$1() {
      }
      var currentReplayingEvent = null;
      function getEventTarget(nativeEvent) {
        nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
        nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
        return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
      }
      var restoreTarget = null;
      var restoreQueue = null;
      function restoreStateOfTarget(target) {
        var internalInstance = getInstanceFromNode(target);
        if (internalInstance && (target = internalInstance.stateNode)) {
          var props = target[internalPropsKey] || null;
          a: switch (target = internalInstance.stateNode, internalInstance.type) {
            case "input":
              updateInput(
                target,
                props.value,
                props.defaultValue,
                props.defaultValue,
                props.checked,
                props.defaultChecked,
                props.type,
                props.name
              );
              internalInstance = props.name;
              if ("radio" === props.type && null != internalInstance) {
                for (props = target; props.parentNode; ) props = props.parentNode;
                props = props.querySelectorAll(
                  'input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes(
                    "" + internalInstance
                  ) + '"][type="radio"]'
                );
                for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
                  var otherNode = props[internalInstance];
                  if (otherNode !== target && otherNode.form === target.form) {
                    var otherProps = otherNode[internalPropsKey] || null;
                    if (!otherProps) throw Error(formatProdErrorMessage(90));
                    updateInput(
                      otherNode,
                      otherProps.value,
                      otherProps.defaultValue,
                      otherProps.defaultValue,
                      otherProps.checked,
                      otherProps.defaultChecked,
                      otherProps.type,
                      otherProps.name
                    );
                  }
                }
                for (internalInstance = 0; internalInstance < props.length; internalInstance++)
                  otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
              }
              break a;
            case "textarea":
              updateTextarea(target, props.value, props.defaultValue);
              break a;
            case "select":
              internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, false);
          }
        }
      }
      var isInsideEventHandler = false;
      function batchedUpdates$1(fn, a, b) {
        if (isInsideEventHandler) return fn(a, b);
        isInsideEventHandler = true;
        try {
          var JSCompiler_inline_result = fn(a);
          return JSCompiler_inline_result;
        } finally {
          if (isInsideEventHandler = false, null !== restoreTarget || null !== restoreQueue) {
            if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn))
              for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
          }
        }
      }
      function getListener(inst, registrationName) {
        var stateNode = inst.stateNode;
        if (null === stateNode) return null;
        var props = stateNode[internalPropsKey] || null;
        if (null === props) return null;
        stateNode = props[registrationName];
        a: switch (registrationName) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
            inst = !props;
            break a;
          default:
            inst = false;
        }
        if (inst) return null;
        if (stateNode && "function" !== typeof stateNode)
          throw Error(
            formatProdErrorMessage(231, registrationName, typeof stateNode)
          );
        return stateNode;
      }
      var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var passiveBrowserEventsSupported = false;
      if (canUseDOM)
        try {
          options = {};
          Object.defineProperty(options, "passive", {
            get: function() {
              passiveBrowserEventsSupported = true;
            }
          });
          window.addEventListener("test", options, options);
          window.removeEventListener("test", options, options);
        } catch (e2) {
          passiveBrowserEventsSupported = false;
        }
      var options;
      var root = null;
      var startText = null;
      var fallbackText = null;
      function getData() {
        if (fallbackText) return fallbackText;
        var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
        for (start = 0; start < startLength && startValue[start] === endValue[start]; start++) ;
        var minEnd = startLength - start;
        for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++) ;
        return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
      }
      function getEventCharCode(nativeEvent) {
        var keyCode = nativeEvent.keyCode;
        "charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
        10 === nativeEvent && (nativeEvent = 13);
        return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
      }
      function functionThatReturnsTrue() {
        return true;
      }
      function functionThatReturnsFalse() {
        return false;
      }
      function createSyntheticEvent(Interface) {
        function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
          this._reactName = reactName;
          this._targetInst = targetInst;
          this.type = reactEventType;
          this.nativeEvent = nativeEvent;
          this.target = nativeEventTarget;
          this.currentTarget = null;
          for (var propName in Interface)
            Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
          this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : false === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
          this.isPropagationStopped = functionThatReturnsFalse;
          return this;
        }
        assign(SyntheticBaseEvent.prototype, {
          preventDefault: function() {
            this.defaultPrevented = true;
            var event = this.nativeEvent;
            event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = false), this.isDefaultPrevented = functionThatReturnsTrue);
          },
          stopPropagation: function() {
            var event = this.nativeEvent;
            event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = true), this.isPropagationStopped = functionThatReturnsTrue);
          },
          persist: function() {
          },
          isPersistent: functionThatReturnsTrue
        });
        return SyntheticBaseEvent;
      }
      var EventInterface = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(event) {
          return event.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0
      };
      var SyntheticEvent = createSyntheticEvent(EventInterface);
      var UIEventInterface = assign({}, EventInterface, { view: 0, detail: 0 });
      var SyntheticUIEvent = createSyntheticEvent(UIEventInterface);
      var lastMovementX;
      var lastMovementY;
      var lastMouseEvent;
      var MouseEventInterface = assign({}, UIEventInterface, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: getEventModifierState,
        button: 0,
        buttons: 0,
        relatedTarget: function(event) {
          return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
        },
        movementX: function(event) {
          if ("movementX" in event) return event.movementX;
          event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
          return lastMovementX;
        },
        movementY: function(event) {
          return "movementY" in event ? event.movementY : lastMovementY;
        }
      });
      var SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface);
      var DragEventInterface = assign({}, MouseEventInterface, { dataTransfer: 0 });
      var SyntheticDragEvent = createSyntheticEvent(DragEventInterface);
      var FocusEventInterface = assign({}, UIEventInterface, { relatedTarget: 0 });
      var SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface);
      var AnimationEventInterface = assign({}, EventInterface, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      });
      var SyntheticAnimationEvent = createSyntheticEvent(AnimationEventInterface);
      var ClipboardEventInterface = assign({}, EventInterface, {
        clipboardData: function(event) {
          return "clipboardData" in event ? event.clipboardData : window.clipboardData;
        }
      });
      var SyntheticClipboardEvent = createSyntheticEvent(ClipboardEventInterface);
      var CompositionEventInterface = assign({}, EventInterface, { data: 0 });
      var SyntheticCompositionEvent = createSyntheticEvent(CompositionEventInterface);
      var normalizeKey = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var translateToKey = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var modifierKeyToProp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
      };
      function modifierStateGetter(keyArg) {
        var nativeEvent = this.nativeEvent;
        return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : false;
      }
      function getEventModifierState() {
        return modifierStateGetter;
      }
      var KeyboardEventInterface = assign({}, UIEventInterface, {
        key: function(nativeEvent) {
          if (nativeEvent.key) {
            var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
            if ("Unidentified" !== key) return key;
          }
          return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: getEventModifierState,
        charCode: function(event) {
          return "keypress" === event.type ? getEventCharCode(event) : 0;
        },
        keyCode: function(event) {
          return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
        },
        which: function(event) {
          return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
        }
      });
      var SyntheticKeyboardEvent = createSyntheticEvent(KeyboardEventInterface);
      var PointerEventInterface = assign({}, MouseEventInterface, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
      });
      var SyntheticPointerEvent = createSyntheticEvent(PointerEventInterface);
      var SubmitEventInterface = assign({}, EventInterface, { submitter: 0 });
      var SyntheticSubmitEvent = createSyntheticEvent(SubmitEventInterface);
      var TouchEventInterface = assign({}, UIEventInterface, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: getEventModifierState
      });
      var SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface);
      var TransitionEventInterface = assign({}, EventInterface, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      });
      var SyntheticTransitionEvent = createSyntheticEvent(TransitionEventInterface);
      var WheelEventInterface = assign({}, MouseEventInterface, {
        deltaX: function(event) {
          return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
        },
        deltaY: function(event) {
          return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface);
      var ToggleEventInterface = assign({}, EventInterface, {
        newState: 0,
        oldState: 0,
        source: 0
      });
      var SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface);
      var END_KEYCODES = [9, 13, 27, 32];
      var canUseCompositionEvent = canUseDOM && "CompositionEvent" in window;
      var documentMode = null;
      canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
      var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode;
      var useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode);
      var SPACEBAR_CHAR = String.fromCharCode(32);
      var hasSpaceKeypress = false;
      function isFallbackCompositionEnd(domEventName, nativeEvent) {
        switch (domEventName) {
          case "keyup":
            return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
          case "keydown":
            return 229 !== nativeEvent.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function getDataFromCustomEvent(nativeEvent) {
        nativeEvent = nativeEvent.detail;
        return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
      }
      var isComposing = false;
      function getNativeBeforeInputChars(domEventName, nativeEvent) {
        switch (domEventName) {
          case "compositionend":
            return getDataFromCustomEvent(nativeEvent);
          case "keypress":
            if (32 !== nativeEvent.which) return null;
            hasSpaceKeypress = true;
            return SPACEBAR_CHAR;
          case "textInput":
            return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
          default:
            return null;
        }
      }
      function getFallbackBeforeInputChars(domEventName, nativeEvent) {
        if (isComposing)
          return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = false, domEventName) : null;
        switch (domEventName) {
          case "paste":
            return null;
          case "keypress":
            if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
              if (nativeEvent.char && 1 < nativeEvent.char.length)
                return nativeEvent.char;
              if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
            }
            return null;
          case "compositionend":
            return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
          default:
            return null;
        }
      }
      var supportedInputTypes = {
        color: true,
        date: true,
        datetime: true,
        "datetime-local": true,
        email: true,
        month: true,
        number: true,
        password: true,
        range: true,
        search: true,
        tel: true,
        text: true,
        time: true,
        url: true,
        week: true
      };
      function isTextInputElement(elem) {
        var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
        return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? true : false;
      }
      function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
        restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
        inst = accumulateTwoPhaseListeners(inst, "onChange");
        0 < inst.length && (nativeEvent = new SyntheticEvent(
          "onChange",
          "change",
          null,
          nativeEvent,
          target
        ), dispatchQueue.push({ event: nativeEvent, listeners: inst }));
      }
      var activeElement$1 = null;
      var activeElementInst$1 = null;
      function runEventInBatch(dispatchQueue) {
        processDispatchQueue(dispatchQueue, 0);
      }
      function getInstIfValueChanged(targetInst) {
        var targetNode = getNodeFromInstance(targetInst);
        if (updateValueIfChanged(targetNode)) return targetInst;
      }
      function getTargetInstForChangeEvent(domEventName, targetInst) {
        if ("change" === domEventName) return targetInst;
      }
      var isInputEventSupported = false;
      if (canUseDOM) {
        if (canUseDOM) {
          isSupported$jscomp$inline_474 = "oninput" in document;
          if (!isSupported$jscomp$inline_474) {
            element$jscomp$inline_475 = document.createElement("div");
            element$jscomp$inline_475.setAttribute("oninput", "return;");
            isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
          }
          JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
        } else JSCompiler_inline_result$jscomp$318 = false;
        isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
      }
      var JSCompiler_inline_result$jscomp$318;
      var isSupported$jscomp$inline_474;
      var element$jscomp$inline_475;
      function stopWatchingForValueChange() {
        activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
      }
      function handlePropertyChange(nativeEvent) {
        if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
          var dispatchQueue = [];
          createAndAccumulateChangeEvent(
            dispatchQueue,
            activeElementInst$1,
            nativeEvent,
            getEventTarget(nativeEvent)
          );
          batchedUpdates$1(runEventInBatch, dispatchQueue);
        }
      }
      function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
        "focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
      }
      function getTargetInstForInputEventPolyfill(domEventName) {
        if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName)
          return getInstIfValueChanged(activeElementInst$1);
      }
      function getTargetInstForClickEvent(domEventName, targetInst) {
        if ("click" === domEventName) return getInstIfValueChanged(targetInst);
      }
      function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
        if ("input" === domEventName || "change" === domEventName)
          return getInstIfValueChanged(targetInst);
      }
      function is(x, y) {
        return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
      }
      var objectIs = "function" === typeof Object.is ? Object.is : is;
      function shallowEqual(objA, objB) {
        if (objectIs(objA, objB)) return true;
        if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB)
          return false;
        var keysA = Object.keys(objA), keysB = Object.keys(objB);
        if (keysA.length !== keysB.length) return false;
        for (keysB = 0; keysB < keysA.length; keysB++) {
          var currentKey = keysA[keysB];
          if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey]))
            return false;
        }
        return true;
      }
      function getActiveElement(doc) {
        doc = doc || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof doc) return null;
        try {
          return doc.activeElement || doc.body;
        } catch (e$20) {
          return doc.body;
        }
      }
      function getLeafNode(node) {
        for (; node && node.firstChild; ) node = node.firstChild;
        return node;
      }
      function getNodeForCharacterOffset(root2, offset) {
        var node = getLeafNode(root2);
        root2 = 0;
        for (var nodeEnd; node; ) {
          if (3 === node.nodeType) {
            nodeEnd = root2 + node.textContent.length;
            if (root2 <= offset && nodeEnd >= offset)
              return { node, offset: offset - root2 };
            root2 = nodeEnd;
          }
          a: {
            for (; node; ) {
              if (node.nextSibling) {
                node = node.nextSibling;
                break a;
              }
              node = node.parentNode;
            }
            node = void 0;
          }
          node = getLeafNode(node);
        }
      }
      function containsNode(outerNode, innerNode) {
        return outerNode && innerNode ? outerNode === innerNode ? true : outerNode && 3 === outerNode.nodeType ? false : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : false : false;
      }
      function getActiveElementDeep(containerInfo) {
        containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
        for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement; ) {
          try {
            var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
          } catch (err) {
            JSCompiler_inline_result = false;
          }
          if (JSCompiler_inline_result) containerInfo = element.contentWindow;
          else break;
          element = getActiveElement(containerInfo.document);
        }
        return element;
      }
      function hasSelectionCapabilities(elem) {
        var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
        return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
      }
      var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode;
      var activeElement = null;
      var activeElementInst = null;
      var lastSelection = null;
      var mouseDown = false;
      function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
        var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
        mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = { start: doc.selectionStart, end: doc.selectionEnd } : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
          anchorNode: doc.anchorNode,
          anchorOffset: doc.anchorOffset,
          focusNode: doc.focusNode,
          focusOffset: doc.focusOffset
        }), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent(
          "onSelect",
          "select",
          null,
          nativeEvent,
          nativeEventTarget
        ), dispatchQueue.push({ event: nativeEvent, listeners: doc }), nativeEvent.target = activeElement)));
      }
      function makePrefixMap(styleProp, eventName) {
        var prefixes = {};
        prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
        prefixes["Webkit" + styleProp] = "webkit" + eventName;
        prefixes["Moz" + styleProp] = "moz" + eventName;
        return prefixes;
      }
      var vendorPrefixes = {
        animationend: makePrefixMap("Animation", "AnimationEnd"),
        animationiteration: makePrefixMap("Animation", "AnimationIteration"),
        animationstart: makePrefixMap("Animation", "AnimationStart"),
        transitionrun: makePrefixMap("Transition", "TransitionRun"),
        transitionstart: makePrefixMap("Transition", "TransitionStart"),
        transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
        transitionend: makePrefixMap("Transition", "TransitionEnd")
      };
      var prefixedEventNames = {};
      var style = {};
      canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
      function getVendorPrefixedEventName(eventName) {
        if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
        if (!vendorPrefixes[eventName]) return eventName;
        var prefixMap = vendorPrefixes[eventName], styleProp;
        for (styleProp in prefixMap)
          if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
            return prefixedEventNames[eventName] = prefixMap[styleProp];
        return eventName;
      }
      var ANIMATION_END = getVendorPrefixedEventName("animationend");
      var ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration");
      var ANIMATION_START = getVendorPrefixedEventName("animationstart");
      var TRANSITION_RUN = getVendorPrefixedEventName("transitionrun");
      var TRANSITION_START = getVendorPrefixedEventName("transitionstart");
      var TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel");
      var TRANSITION_END = getVendorPrefixedEventName("transitionend");
      var topLevelEventsToReactNames = /* @__PURE__ */ new Map();
      var simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
      simpleEventPluginEvents.push("scrollEnd");
      function registerSimpleEvent(domEventName, reactName) {
        topLevelEventsToReactNames.set(domEventName, reactName);
        registerTwoPhaseEvent(reactName, [domEventName]);
      }
      var globalClientIdCounter$1 = 0;
      function getViewTransitionName(props, instance) {
        if (null != props.name && "auto" !== props.name) return props.name;
        if (null !== instance.autoName) return instance.autoName;
        props = pendingEffectsRoot.identifierPrefix;
        var globalClientId = globalClientIdCounter$1++;
        props = "_" + props + "t_" + globalClientId.toString(32) + "_";
        return instance.autoName = props;
      }
      function getClassNameByType(classByType) {
        if (null == classByType || "string" === typeof classByType)
          return classByType;
        var className = null, activeTypes = pendingTransitionTypes;
        if (null !== activeTypes)
          for (var i = 0; i < activeTypes.length; i++) {
            var match = classByType[activeTypes[i]];
            if (null != match) {
              if ("none" === match) return "none";
              className = null == className ? match : className + (" " + match);
            }
          }
        return null == className ? classByType.default : className;
      }
      function getViewTransitionClassName(defaultClass, eventClass) {
        defaultClass = getClassNameByType(defaultClass);
        eventClass = getClassNameByType(eventClass);
        return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
      }
      var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      };
      var concurrentQueues = [];
      var concurrentQueuesIndex = 0;
      var concurrentlyUpdatedLanes = 0;
      function finishQueueingConcurrentUpdates() {
        for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex; ) {
          var fiber = concurrentQueues[i];
          concurrentQueues[i++] = null;
          var queue = concurrentQueues[i];
          concurrentQueues[i++] = null;
          var update = concurrentQueues[i];
          concurrentQueues[i++] = null;
          var lane = concurrentQueues[i];
          concurrentQueues[i++] = null;
          if (null !== queue && null !== update) {
            var pending = queue.pending;
            null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
            queue.pending = update;
          }
          0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
        }
      }
      function enqueueUpdate$1(fiber, queue, update, lane) {
        concurrentQueues[concurrentQueuesIndex++] = fiber;
        concurrentQueues[concurrentQueuesIndex++] = queue;
        concurrentQueues[concurrentQueuesIndex++] = update;
        concurrentQueues[concurrentQueuesIndex++] = lane;
        concurrentlyUpdatedLanes |= lane;
        fiber.lanes |= lane;
        fiber = fiber.alternate;
        null !== fiber && (fiber.lanes |= lane);
      }
      function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
        enqueueUpdate$1(fiber, queue, update, lane);
        return getRootForUpdatedFiber(fiber);
      }
      function enqueueConcurrentRenderForLane(fiber, lane) {
        enqueueUpdate$1(fiber, null, null, lane);
        return getRootForUpdatedFiber(fiber);
      }
      function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
        sourceFiber.lanes |= lane;
        var alternate = sourceFiber.alternate;
        null !== alternate && (alternate.lanes |= lane);
        for (var isHidden = false, parent = sourceFiber.return; null !== parent; )
          parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = true)), sourceFiber = parent, parent = parent.return;
        return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
      }
      function getRootForUpdatedFiber(sourceFiber) {
        if (50 < nestedUpdateCount)
          throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
        for (var parent = sourceFiber.return; null !== parent; )
          sourceFiber = parent, parent = sourceFiber.return;
        return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
      }
      var emptyContextObject = {};
      function FiberNode(tag, pendingProps, key, mode) {
        this.tag = tag;
        this.key = key;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.refCleanup = this.ref = null;
        this.pendingProps = pendingProps;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = mode;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function createFiberImplClass(tag, pendingProps, key, mode) {
        return new FiberNode(tag, pendingProps, key, mode);
      }
      function shouldConstruct(Component) {
        Component = Component.prototype;
        return !(!Component || !Component.isReactComponent);
      }
      function createWorkInProgress(current, pendingProps) {
        var workInProgress2 = current.alternate;
        null === workInProgress2 ? (workInProgress2 = createFiberImplClass(
          current.tag,
          pendingProps,
          current.key,
          current.mode
        ), workInProgress2.elementType = current.elementType, workInProgress2.type = current.type, workInProgress2.stateNode = current.stateNode, workInProgress2.alternate = current, current.alternate = workInProgress2) : (workInProgress2.pendingProps = pendingProps, workInProgress2.type = current.type, workInProgress2.flags = 0, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null);
        workInProgress2.flags = current.flags & 1206910976;
        workInProgress2.childLanes = current.childLanes;
        workInProgress2.lanes = current.lanes;
        workInProgress2.child = current.child;
        workInProgress2.memoizedProps = current.memoizedProps;
        workInProgress2.memoizedState = current.memoizedState;
        workInProgress2.updateQueue = current.updateQueue;
        pendingProps = current.dependencies;
        workInProgress2.dependencies = null === pendingProps ? null : { lanes: pendingProps.lanes, firstContext: pendingProps.firstContext };
        workInProgress2.sibling = current.sibling;
        workInProgress2.index = current.index;
        workInProgress2.ref = current.ref;
        workInProgress2.refCleanup = current.refCleanup;
        return workInProgress2;
      }
      function resetWorkInProgress(workInProgress2, renderLanes2) {
        workInProgress2.flags &= 1206910978;
        var current = workInProgress2.alternate;
        null === current ? (workInProgress2.childLanes = 0, workInProgress2.lanes = renderLanes2, workInProgress2.child = null, workInProgress2.subtreeFlags = 0, workInProgress2.memoizedProps = null, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.dependencies = null, workInProgress2.stateNode = null) : (workInProgress2.childLanes = current.childLanes, workInProgress2.lanes = current.lanes, workInProgress2.child = current.child, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null, workInProgress2.memoizedProps = current.memoizedProps, workInProgress2.memoizedState = current.memoizedState, workInProgress2.updateQueue = current.updateQueue, workInProgress2.type = current.type, renderLanes2 = current.dependencies, workInProgress2.dependencies = null === renderLanes2 ? null : {
          lanes: renderLanes2.lanes,
          firstContext: renderLanes2.firstContext
        });
        return workInProgress2;
      }
      function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
        var fiberTag = 0;
        owner = type;
        if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
        else if ("string" === typeof owner)
          fiberTag = isHostHoistableType(
            type,
            pendingProps,
            contextStackCursor.current
          ) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
        else
          a: switch (owner) {
            case REACT_ACTIVITY_TYPE:
              return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
            case REACT_FRAGMENT_TYPE:
              return createFiberFromFragment(pendingProps.children, mode, lanes, key);
            case REACT_STRICT_MODE_TYPE:
              fiberTag = 8;
              mode |= 24;
              break;
            case REACT_PROFILER_TYPE:
              return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
            case REACT_SUSPENSE_TYPE:
              return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
            case REACT_SUSPENSE_LIST_TYPE:
              return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
            case REACT_LEGACY_HIDDEN_TYPE:
            case REACT_VIEW_TRANSITION_TYPE:
              return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null
              }, type;
            default:
              if ("object" === typeof owner && null !== owner)
                switch (owner.$$typeof) {
                  case REACT_CONTEXT_TYPE:
                    fiberTag = 10;
                    break a;
                  case REACT_CONSUMER_TYPE:
                    fiberTag = 9;
                    break a;
                  case REACT_FORWARD_REF_TYPE:
                    fiberTag = 11;
                    break a;
                  case REACT_MEMO_TYPE:
                    fiberTag = 14;
                    break a;
                  case REACT_LAZY_TYPE:
                    fiberTag = 16;
                    owner = null;
                    break a;
                }
              fiberTag = 29;
              pendingProps = Error(
                formatProdErrorMessage(130, null === type ? "null" : typeof type, "")
              );
              owner = null;
          }
        key = createFiberImplClass(fiberTag, pendingProps, key, mode);
        key.elementType = type;
        key.type = owner;
        key.lanes = lanes;
        return key;
      }
      function createFiberFromFragment(elements, mode, lanes, key) {
        elements = createFiberImplClass(7, elements, key, mode);
        elements.lanes = lanes;
        return elements;
      }
      function createFiberFromText(content, mode, lanes) {
        content = createFiberImplClass(6, content, null, mode);
        content.lanes = lanes;
        return content;
      }
      function createFiberFromDehydratedFragment(dehydratedNode) {
        var fiber = createFiberImplClass(18, null, null, 0);
        fiber.stateNode = dehydratedNode;
        return fiber;
      }
      function createFiberFromPortal(portal, mode, lanes) {
        mode = createFiberImplClass(
          4,
          null !== portal.children ? portal.children : [],
          portal.key,
          mode
        );
        mode.lanes = lanes;
        mode.stateNode = {
          containerInfo: portal.containerInfo,
          pendingChildren: null,
          implementation: portal.implementation
        };
        return mode;
      }
      var CapturedStacks = /* @__PURE__ */ new WeakMap();
      function createCapturedValueAtFiber(value, source) {
        if ("object" === typeof value && null !== value) {
          var existing = CapturedStacks.get(value);
          if (void 0 !== existing) return existing;
          source = {
            value,
            source,
            stack: getStackByFiberInDevAndProd(source)
          };
          CapturedStacks.set(value, source);
          return source;
        }
        return {
          value,
          source,
          stack: getStackByFiberInDevAndProd(source)
        };
      }
      var forkStack = [];
      var forkStackIndex = 0;
      var treeForkProvider = null;
      var treeForkCount = 0;
      var idStack = [];
      var idStackIndex = 0;
      var treeContextProvider = null;
      var treeContextId = 1;
      var treeContextOverflow = "";
      function pushTreeFork(workInProgress2, totalChildren) {
        forkStack[forkStackIndex++] = treeForkCount;
        forkStack[forkStackIndex++] = treeForkProvider;
        treeForkProvider = workInProgress2;
        treeForkCount = totalChildren;
      }
      function pushTreeId(workInProgress2, totalChildren, index2) {
        idStack[idStackIndex++] = treeContextId;
        idStack[idStackIndex++] = treeContextOverflow;
        idStack[idStackIndex++] = treeContextProvider;
        treeContextProvider = workInProgress2;
        var baseIdWithLeadingBit = treeContextId;
        workInProgress2 = treeContextOverflow;
        var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
        baseIdWithLeadingBit &= ~(1 << baseLength);
        index2 += 1;
        var length = 32 - clz32(totalChildren) + baseLength;
        if (30 < length) {
          var numberOfOverflowBits = baseLength - baseLength % 5;
          length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
          baseIdWithLeadingBit >>= numberOfOverflowBits;
          baseLength -= numberOfOverflowBits;
          treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index2 << baseLength | baseIdWithLeadingBit;
          treeContextOverflow = length + workInProgress2;
        } else
          treeContextId = 1 << length | index2 << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress2;
      }
      function pushMaterializedTreeId(workInProgress2) {
        null !== workInProgress2.return && (pushTreeFork(workInProgress2, 1), pushTreeId(workInProgress2, 1, 0));
      }
      function popTreeContext(workInProgress2) {
        for (; workInProgress2 === treeForkProvider; )
          treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
        for (; workInProgress2 === treeContextProvider; )
          treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
      }
      function restoreSuspendedTreeContext(workInProgress2, suspendedContext) {
        idStack[idStackIndex++] = treeContextId;
        idStack[idStackIndex++] = treeContextOverflow;
        idStack[idStackIndex++] = treeContextProvider;
        treeContextId = suspendedContext.id;
        treeContextOverflow = suspendedContext.overflow;
        treeContextProvider = workInProgress2;
      }
      var hydrationParentFiber = null;
      var nextHydratableInstance = null;
      var isHydrating = false;
      var hydrationErrors = null;
      var rootOrSingletonContext = false;
      var HydrationMismatchException = Error(formatProdErrorMessage(519));
      function throwOnHydrationMismatch(fiber) {
        var error = Error(
          formatProdErrorMessage(
            418,
            1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML",
            ""
          )
        );
        queueHydrationError(createCapturedValueAtFiber(error, fiber));
        throw HydrationMismatchException;
      }
      function prepareToHydrateHostInstance(fiber) {
        var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
        instance[internalInstanceKey] = fiber;
        instance[internalPropsKey] = props;
        switch (type) {
          case "dialog":
            listenToNonDelegatedEvent("cancel", instance);
            listenToNonDelegatedEvent("close", instance);
            break;
          case "iframe":
          case "object":
          case "embed":
            listenToNonDelegatedEvent("load", instance);
            break;
          case "video":
          case "audio":
            for (type = 0; type < mediaEventTypes.length; type++)
              listenToNonDelegatedEvent(mediaEventTypes[type], instance);
            break;
          case "source":
            listenToNonDelegatedEvent("error", instance);
            break;
          case "img":
          case "image":
          case "link":
            listenToNonDelegatedEvent("error", instance);
            listenToNonDelegatedEvent("load", instance);
            break;
          case "details":
            listenToNonDelegatedEvent("toggle", instance);
            break;
          case "input":
            listenToNonDelegatedEvent("invalid", instance);
            initInput(
              instance,
              props.value,
              props.defaultValue,
              props.checked,
              props.defaultChecked,
              props.type,
              props.name,
              true
            );
            break;
          case "select":
            listenToNonDelegatedEvent("invalid", instance);
            break;
          case "textarea":
            listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
        }
        type = props.children;
        "string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || true === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = true) : instance = false;
        instance || throwOnHydrationMismatch(fiber, true);
      }
      function popToNextHostParent(fiber) {
        for (hydrationParentFiber = fiber.return; hydrationParentFiber; )
          switch (hydrationParentFiber.tag) {
            case 5:
            case 31:
            case 13:
              rootOrSingletonContext = false;
              return;
            case 27:
            case 3:
              rootOrSingletonContext = true;
              return;
            default:
              hydrationParentFiber = hydrationParentFiber.return;
          }
      }
      function popHydrationState(fiber) {
        if (fiber !== hydrationParentFiber) return false;
        if (!isHydrating) return popToNextHostParent(fiber), isHydrating = true, false;
        var tag = fiber.tag, JSCompiler_temp;
        if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
          if (JSCompiler_temp = 5 === tag)
            JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
          JSCompiler_temp = !JSCompiler_temp;
        }
        JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
        popToNextHostParent(fiber);
        if (13 === tag) {
          fiber = fiber.memoizedState;
          fiber = null !== fiber ? fiber.dehydrated : null;
          if (!fiber) throw Error(formatProdErrorMessage(317));
          nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
        } else if (31 === tag) {
          fiber = fiber.memoizedState;
          fiber = null !== fiber ? fiber.dehydrated : null;
          if (!fiber) throw Error(formatProdErrorMessage(317));
          nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
        } else
          27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
        return true;
      }
      function resetHydrationState() {
        nextHydratableInstance = hydrationParentFiber = null;
        isHydrating = false;
      }
      function upgradeHydrationErrorsToRecoverable() {
        var queuedErrors = hydrationErrors;
        null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(
          workInProgressRootRecoverableErrors,
          queuedErrors
        ), hydrationErrors = null);
        return queuedErrors;
      }
      function queueHydrationError(error) {
        null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
      }
      var valueCursor = createCursor(null);
      var currentlyRenderingFiber$1 = null;
      var lastContextDependency = null;
      function pushProvider(providerFiber, context, nextValue) {
        push(valueCursor, context._currentValue);
        context._currentValue = nextValue;
      }
      function popProvider(context) {
        context._currentValue = valueCursor.current;
        pop(valueCursor);
      }
      function scheduleContextWorkOnParentPath(parent, renderLanes2, propagationRoot) {
        for (; null !== parent; ) {
          var alternate = parent.alternate;
          (parent.childLanes & renderLanes2) !== renderLanes2 ? (parent.childLanes |= renderLanes2, null !== alternate && (alternate.childLanes |= renderLanes2)) : null !== alternate && (alternate.childLanes & renderLanes2) !== renderLanes2 && (alternate.childLanes |= renderLanes2);
          if (parent === propagationRoot) break;
          parent = parent.return;
        }
      }
      function propagateContextChanges(workInProgress2, contexts, renderLanes2, forcePropagateEntireTree) {
        var fiber = workInProgress2.child;
        null !== fiber && (fiber.return = workInProgress2);
        for (; null !== fiber; ) {
          var list = fiber.dependencies;
          if (null !== list) {
            var nextFiber = fiber.child;
            list = list.firstContext;
            a: for (; null !== list; ) {
              var dependency = list;
              list = fiber;
              for (var i = 0; i < contexts.length; i++)
                if (dependency.context === contexts[i]) {
                  list.lanes |= renderLanes2;
                  dependency = list.alternate;
                  null !== dependency && (dependency.lanes |= renderLanes2);
                  scheduleContextWorkOnParentPath(
                    list.return,
                    renderLanes2,
                    workInProgress2
                  );
                  forcePropagateEntireTree || (nextFiber = null);
                  break a;
                }
              list = dependency.next;
            }
          } else if (18 === fiber.tag) {
            nextFiber = fiber.return;
            if (null === nextFiber) throw Error(formatProdErrorMessage(341));
            nextFiber.lanes |= renderLanes2;
            list = nextFiber.alternate;
            null !== list && (list.lanes |= renderLanes2);
            scheduleContextWorkOnParentPath(nextFiber, renderLanes2, workInProgress2);
            nextFiber = null;
          } else
            13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes2, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes2), scheduleContextWorkOnParentPath(
              fiber.return,
              renderLanes2,
              workInProgress2
            ), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
          if (null !== nextFiber) nextFiber.return = fiber;
          else
            for (nextFiber = fiber; null !== nextFiber; ) {
              if (nextFiber === workInProgress2) {
                nextFiber = null;
                break;
              }
              fiber = nextFiber.sibling;
              if (null !== fiber) {
                fiber.return = nextFiber.return;
                nextFiber = fiber;
                break;
              }
              nextFiber = nextFiber.return;
            }
          fiber = nextFiber;
        }
      }
      function propagateParentContextChanges(current, workInProgress2, renderLanes2, forcePropagateEntireTree) {
        current = null;
        for (var parent = workInProgress2, isInsidePropagationBailout = false; null !== parent; ) {
          if (!isInsidePropagationBailout) {
            if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = true;
            else if (0 !== (parent.flags & 262144)) break;
          }
          if (10 === parent.tag) {
            var currentParent = parent.alternate;
            if (null === currentParent) throw Error(formatProdErrorMessage(387));
            currentParent = currentParent.memoizedProps;
            if (null !== currentParent) {
              var context = parent.type;
              objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
            }
          } else if (parent === hostTransitionProviderCursor.current) {
            currentParent = parent.alternate;
            if (null === currentParent) throw Error(formatProdErrorMessage(387));
            currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
          }
          parent = parent.return;
        }
        null !== current && propagateContextChanges(
          workInProgress2,
          current,
          renderLanes2,
          forcePropagateEntireTree
        );
        workInProgress2.flags |= 262144;
        return null !== current;
      }
      function checkIfContextChanged(currentDependencies) {
        for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies; ) {
          if (!objectIs(
            currentDependencies.context._currentValue,
            currentDependencies.memoizedValue
          ))
            return true;
          currentDependencies = currentDependencies.next;
        }
        return false;
      }
      function prepareToReadContext(workInProgress2) {
        currentlyRenderingFiber$1 = workInProgress2;
        lastContextDependency = null;
        workInProgress2 = workInProgress2.dependencies;
        null !== workInProgress2 && (workInProgress2.firstContext = null);
      }
      function readContext(context) {
        return readContextForConsumer(currentlyRenderingFiber$1, context);
      }
      function readContextDuringReconciliation(consumer, context) {
        null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
        return readContextForConsumer(consumer, context);
      }
      function readContextForConsumer(consumer, context) {
        var value = context._currentValue;
        context = { context, memoizedValue: value, next: null };
        if (null === lastContextDependency) {
          if (null === consumer) throw Error(formatProdErrorMessage(308));
          lastContextDependency = context;
          consumer.dependencies = { lanes: 0, firstContext: context };
          consumer.flags |= 524288;
        } else lastContextDependency = lastContextDependency.next = context;
        return value;
      }
      var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
        var listeners = [], signal = this.signal = {
          aborted: false,
          addEventListener: function(type, listener) {
            listeners.push(listener);
          }
        };
        this.abort = function() {
          signal.aborted = true;
          listeners.forEach(function(listener) {
            return listener();
          });
        };
      };
      var scheduleCallback$2 = Scheduler.unstable_scheduleCallback;
      var NormalPriority = Scheduler.unstable_NormalPriority;
      var CacheContext = {
        $$typeof: REACT_CONTEXT_TYPE,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      };
      function createCache() {
        return {
          controller: new AbortControllerLocal(),
          data: /* @__PURE__ */ new Map(),
          refCount: 0
        };
      }
      function releaseCache(cache) {
        cache.refCount--;
        0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
          cache.controller.abort();
        });
      }
      function queueTransitionTypes(root2, transitionTypes) {
        if (0 !== (root2.pendingLanes & 4194048)) {
          var queued = root2.transitionTypes;
          null === queued && (queued = root2.transitionTypes = []);
          for (root2 = 0; root2 < transitionTypes.length; root2++) {
            var transitionType = transitionTypes[root2];
            -1 === queued.indexOf(transitionType) && queued.push(transitionType);
          }
        }
      }
      var entangledTransitionTypes = null;
      function claimQueuedTransitionTypes(root2) {
        var claimed = root2.transitionTypes;
        root2.transitionTypes = null;
        return claimed;
      }
      var currentEntangledListeners = null;
      var currentEntangledPendingCount = 0;
      var currentEntangledLane = 0;
      var currentEntangledActionThenable = null;
      function entangleAsyncAction(transition, thenable) {
        if (null === currentEntangledListeners) {
          var entangledListeners = currentEntangledListeners = [];
          currentEntangledPendingCount = 0;
          currentEntangledLane = requestTransitionLane();
          currentEntangledActionThenable = {
            status: "pending",
            value: void 0,
            then: function(resolve) {
              entangledListeners.push(resolve);
            }
          };
        }
        currentEntangledPendingCount++;
        thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
        return thenable;
      }
      function pingEngtangledActionScope() {
        if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
          null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
          var listeners = currentEntangledListeners;
          currentEntangledListeners = null;
          currentEntangledLane = 0;
          currentEntangledActionThenable = null;
          for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
        }
      }
      function chainThenableValue(thenable, result) {
        var listeners = [], thenableWithOverride = {
          status: "pending",
          value: null,
          reason: null,
          then: function(resolve) {
            listeners.push(resolve);
          }
        };
        thenable.then(
          function() {
            thenableWithOverride.status = "fulfilled";
            thenableWithOverride.value = result;
            for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
          },
          function(error) {
            thenableWithOverride.status = "rejected";
            thenableWithOverride.reason = error;
            for (error = 0; error < listeners.length; error++)
              (0, listeners[error])(void 0);
          }
        );
        return thenableWithOverride;
      }
      var prevOnStartTransitionFinish = ReactSharedInternals.S;
      ReactSharedInternals.S = function(transition, returnValue) {
        globalMostRecentTransitionTime = now();
        "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
        if (null !== entangledTransitionTypes)
          for (var root$28 = firstScheduledRoot; null !== root$28; )
            queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
        root$28 = transition.types;
        if (null !== root$28) {
          for (var root$29 = firstScheduledRoot; null !== root$29; )
            queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
          if (0 !== currentEntangledLane) {
            root$29 = entangledTransitionTypes;
            null === root$29 && (root$29 = entangledTransitionTypes = []);
            for (var i = 0; i < root$28.length; i++) {
              var transitionType = root$28[i];
              -1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
            }
          }
        }
        null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
      };
      var resumedCache = createCursor(null);
      function peekCacheFromPool() {
        var cacheResumedFromPreviousRender = resumedCache.current;
        return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
      }
      function pushTransition(offscreenWorkInProgress, prevCachePool) {
        null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
      }
      function getSuspendedCache() {
        var cacheFromPool = peekCacheFromPool();
        return null === cacheFromPool ? null : { parent: CacheContext._currentValue, pool: cacheFromPool };
      }
      var SuspenseException = Error(formatProdErrorMessage(460));
      var SuspenseyCommitException = Error(formatProdErrorMessage(474));
      var SuspenseActionException = Error(formatProdErrorMessage(542));
      var noopSuspenseyCommitThenable = { then: function() {
      } };
      function isThenableResolved(thenable) {
        thenable = thenable.status;
        return "fulfilled" === thenable || "rejected" === thenable;
      }
      function trackUsedThenable(thenableState2, thenable, index2) {
        index2 = thenableState2[index2];
        void 0 === index2 ? thenableState2.push(thenable) : index2 !== thenable && (thenable.then(noop$1, noop$1), thenable = index2);
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            thenableState2 = thenable.reason;
            checkIfUseWrappedInAsyncCatch(thenableState2);
            if (void 0 === thenableState2 && !("reason" in thenable))
              throw Error(formatProdErrorMessage(600));
            throw thenableState2;
          default:
            if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
            else {
              thenableState2 = workInProgressRoot;
              if (null !== thenableState2 && 100 < thenableState2.shellSuspendCounter)
                throw Error(formatProdErrorMessage(482));
              thenableState2 = thenable;
              thenableState2.status = "pending";
              thenableState2.then(
                function(fulfilledValue) {
                  if ("pending" === thenable.status) {
                    var fulfilledThenable = thenable;
                    fulfilledThenable.status = "fulfilled";
                    fulfilledThenable.value = fulfilledValue;
                  }
                },
                function(error) {
                  if ("pending" === thenable.status) {
                    var rejectedThenable = thenable;
                    rejectedThenable.status = "rejected";
                    rejectedThenable.reason = error;
                  }
                }
              );
            }
            switch (thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
            }
            suspendedThenable = thenable;
            throw SuspenseException;
        }
      }
      function resolveLazy(lazyType) {
        try {
          var init = lazyType._init;
          return init(lazyType._payload);
        } catch (x) {
          if (null !== x && "object" === typeof x && "function" === typeof x.then)
            throw suspendedThenable = x, SuspenseException;
          throw x;
        }
      }
      var suspendedThenable = null;
      function getSuspendedThenable() {
        if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
        var thenable = suspendedThenable;
        suspendedThenable = null;
        return thenable;
      }
      function checkIfUseWrappedInAsyncCatch(rejectedReason) {
        if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
          throw Error(formatProdErrorMessage(483));
      }
      var thenableState$1 = null;
      var thenableIndexCounter$1 = 0;
      function unwrapThenable(thenable) {
        var index2 = thenableIndexCounter$1;
        thenableIndexCounter$1 += 1;
        null === thenableState$1 && (thenableState$1 = []);
        return trackUsedThenable(thenableState$1, thenable, index2);
      }
      function coerceRef(workInProgress2, element) {
        element = element.props.ref;
        workInProgress2.ref = void 0 !== element ? element : null;
      }
      function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
        if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE)
          throw Error(formatProdErrorMessage(525));
        returnFiber = Object.prototype.toString.call(newChild);
        throw Error(
          formatProdErrorMessage(
            31,
            "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber
          )
        );
      }
      function createChildReconciler(shouldTrackSideEffects) {
        function deleteChild(returnFiber, childToDelete) {
          if (shouldTrackSideEffects) {
            var deletions = returnFiber.deletions;
            null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
          }
        }
        function deleteRemainingChildren(returnFiber, currentFirstChild) {
          if (!shouldTrackSideEffects) return null;
          for (; null !== currentFirstChild; )
            deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
          return null;
        }
        function mapRemainingChildren(currentFirstChild) {
          for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild; )
            null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
          return existingChildren;
        }
        function useFiber(fiber, pendingProps) {
          fiber = createWorkInProgress(fiber, pendingProps);
          fiber.index = 0;
          fiber.sibling = null;
          return fiber;
        }
        function placeChild(newFiber, lastPlacedIndex, newIndex) {
          newFiber.index = newIndex;
          if (!shouldTrackSideEffects)
            return newFiber.flags |= 1048576, lastPlacedIndex;
          newIndex = newFiber.alternate;
          if (null !== newIndex)
            return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
          newFiber.flags |= 134217730;
          return lastPlacedIndex;
        }
        function placeSingleChild(newFiber) {
          shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 134217730);
          return newFiber;
        }
        function updateTextNode(returnFiber, current, textContent, lanes) {
          if (null === current || 6 !== current.tag)
            return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
          current = useFiber(current, textContent);
          current.return = returnFiber;
          return current;
        }
        function updateElement(returnFiber, current, element, lanes) {
          var elementType = element.type;
          if (elementType === REACT_FRAGMENT_TYPE)
            return returnFiber = updateFragment(
              returnFiber,
              current,
              element.props.children,
              lanes,
              element.key
            ), coerceRef(returnFiber, element), returnFiber;
          if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type))
            return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
          current = createFiberFromTypeAndProps(
            element.type,
            element.key,
            element.props,
            null,
            returnFiber.mode,
            lanes
          );
          coerceRef(current, element);
          current.return = returnFiber;
          return current;
        }
        function updatePortal(returnFiber, current, portal, lanes) {
          if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation)
            return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
          current = useFiber(current, portal.children || []);
          current.return = returnFiber;
          return current;
        }
        function updateFragment(returnFiber, current, fragment, lanes, key) {
          if (null === current || 7 !== current.tag)
            return current = createFiberFromFragment(
              fragment,
              returnFiber.mode,
              lanes,
              key
            ), current.return = returnFiber, current;
          current = useFiber(current, fragment);
          current.return = returnFiber;
          return current;
        }
        function createChild(returnFiber, newChild, lanes) {
          if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
            return newChild = createFiberFromText(
              "" + newChild,
              returnFiber.mode,
              lanes
            ), newChild.return = returnFiber, newChild;
          if ("object" === typeof newChild && null !== newChild) {
            switch (newChild.$$typeof) {
              case REACT_ELEMENT_TYPE:
                return lanes = createFiberFromTypeAndProps(
                  newChild.type,
                  newChild.key,
                  newChild.props,
                  null,
                  returnFiber.mode,
                  lanes
                ), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
              case REACT_PORTAL_TYPE:
                return newChild = createFiberFromPortal(
                  newChild,
                  returnFiber.mode,
                  lanes
                ), newChild.return = returnFiber, newChild;
              case REACT_LAZY_TYPE:
                return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
            }
            if (isArrayImpl(newChild) || getIteratorFn(newChild))
              return newChild = createFiberFromFragment(
                newChild,
                returnFiber.mode,
                lanes,
                null
              ), newChild.return = returnFiber, newChild;
            if ("function" === typeof newChild.then)
              return createChild(returnFiber, unwrapThenable(newChild), lanes);
            if (newChild.$$typeof === REACT_CONTEXT_TYPE)
              return createChild(
                returnFiber,
                readContextDuringReconciliation(returnFiber, newChild),
                lanes
              );
            throwOnInvalidObjectTypeImpl(returnFiber, newChild);
          }
          return null;
        }
        function updateSlot(returnFiber, oldFiber, newChild, lanes) {
          var key = null !== oldFiber ? oldFiber.key : null;
          if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
            return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
          if ("object" === typeof newChild && null !== newChild) {
            switch (newChild.$$typeof) {
              case REACT_ELEMENT_TYPE:
                return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
              case REACT_PORTAL_TYPE:
                return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
              case REACT_LAZY_TYPE:
                return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
            }
            if (isArrayImpl(newChild) || getIteratorFn(newChild))
              return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
            if ("function" === typeof newChild.then)
              return updateSlot(
                returnFiber,
                oldFiber,
                unwrapThenable(newChild),
                lanes
              );
            if (newChild.$$typeof === REACT_CONTEXT_TYPE)
              return updateSlot(
                returnFiber,
                oldFiber,
                readContextDuringReconciliation(returnFiber, newChild),
                lanes
              );
            throwOnInvalidObjectTypeImpl(returnFiber, newChild);
          }
          return null;
        }
        function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
          if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
            return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
          if ("object" === typeof newChild && null !== newChild) {
            switch (newChild.$$typeof) {
              case REACT_ELEMENT_TYPE:
                return existingChildren = existingChildren.get(
                  null === newChild.key ? newIdx : newChild.key
                ) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
              case REACT_PORTAL_TYPE:
                return existingChildren = existingChildren.get(
                  null === newChild.key ? newIdx : newChild.key
                ) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
              case REACT_LAZY_TYPE:
                return newChild = resolveLazy(newChild), updateFromMap(
                  existingChildren,
                  returnFiber,
                  newIdx,
                  newChild,
                  lanes
                );
            }
            if (isArrayImpl(newChild) || getIteratorFn(newChild))
              return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
            if ("function" === typeof newChild.then)
              return updateFromMap(
                existingChildren,
                returnFiber,
                newIdx,
                unwrapThenable(newChild),
                lanes
              );
            if (newChild.$$typeof === REACT_CONTEXT_TYPE)
              return updateFromMap(
                existingChildren,
                returnFiber,
                newIdx,
                readContextDuringReconciliation(returnFiber, newChild),
                lanes
              );
            throwOnInvalidObjectTypeImpl(returnFiber, newChild);
          }
          return null;
        }
        function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
          for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
            oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
            var newFiber = updateSlot(
              returnFiber,
              oldFiber,
              newChildren[newIdx],
              lanes
            );
            if (null === newFiber) {
              null === oldFiber && (oldFiber = nextOldFiber);
              break;
            }
            shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
            currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
            null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
            previousNewFiber = newFiber;
            oldFiber = nextOldFiber;
          }
          if (newIdx === newChildren.length)
            return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
          if (null === oldFiber) {
            for (; newIdx < newChildren.length; newIdx++)
              oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(
                oldFiber,
                currentFirstChild,
                newIdx
              ), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
            isHydrating && pushTreeFork(returnFiber, newIdx);
            return resultingFirstChild;
          }
          for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++)
            nextOldFiber = updateFromMap(
              oldFiber,
              returnFiber,
              newIdx,
              newChildren[newIdx],
              lanes
            ), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(
              nextOldFiber,
              currentFirstChild,
              newIdx
            ), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
          shouldTrackSideEffects && oldFiber.forEach(function(child) {
            return deleteChild(returnFiber, child);
          });
          isHydrating && pushTreeFork(returnFiber, newIdx);
          return resultingFirstChild;
        }
        function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
          if (null == newChildren) throw Error(formatProdErrorMessage(151));
          for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
            oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
            var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
            if (null === newFiber) {
              null === oldFiber && (oldFiber = nextOldFiber);
              break;
            }
            shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
            currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
            null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
            previousNewFiber = newFiber;
            oldFiber = nextOldFiber;
          }
          if (step.done)
            return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
          if (null === oldFiber) {
            for (; !step.done; newIdx++, step = newChildren.next())
              step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
            isHydrating && pushTreeFork(returnFiber, newIdx);
            return resultingFirstChild;
          }
          for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next())
            step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(
              null === nextOldFiber.key ? newIdx : nextOldFiber.key
            )), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
          shouldTrackSideEffects && oldFiber.forEach(function(child) {
            return deleteChild(returnFiber, child);
          });
          isHydrating && pushTreeFork(returnFiber, newIdx);
          return resultingFirstChild;
        }
        function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
          "object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
          if ("object" === typeof newChild && null !== newChild) {
            switch (newChild.$$typeof) {
              case REACT_ELEMENT_TYPE:
                a: {
                  for (var key = newChild.key; null !== currentFirstChild; ) {
                    if (currentFirstChild.key === key) {
                      key = newChild.type;
                      if (key === REACT_FRAGMENT_TYPE) {
                        if (7 === currentFirstChild.tag) {
                          deleteRemainingChildren(
                            returnFiber,
                            currentFirstChild.sibling
                          );
                          lanes = useFiber(
                            currentFirstChild,
                            newChild.props.children
                          );
                          coerceRef(lanes, newChild);
                          lanes.return = returnFiber;
                          returnFiber = lanes;
                          break a;
                        }
                      } else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
                        deleteRemainingChildren(
                          returnFiber,
                          currentFirstChild.sibling
                        );
                        lanes = useFiber(currentFirstChild, newChild.props);
                        coerceRef(lanes, newChild);
                        lanes.return = returnFiber;
                        returnFiber = lanes;
                        break a;
                      }
                      deleteRemainingChildren(returnFiber, currentFirstChild);
                      break;
                    } else deleteChild(returnFiber, currentFirstChild);
                    currentFirstChild = currentFirstChild.sibling;
                  }
                  newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(
                    newChild.props.children,
                    returnFiber.mode,
                    lanes,
                    newChild.key
                  ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(
                    newChild.type,
                    newChild.key,
                    newChild.props,
                    null,
                    returnFiber.mode,
                    lanes
                  ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
                }
                return placeSingleChild(returnFiber);
              case REACT_PORTAL_TYPE:
                a: {
                  for (key = newChild.key; null !== currentFirstChild; ) {
                    if (currentFirstChild.key === key)
                      if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
                        deleteRemainingChildren(
                          returnFiber,
                          currentFirstChild.sibling
                        );
                        lanes = useFiber(currentFirstChild, newChild.children || []);
                        lanes.return = returnFiber;
                        returnFiber = lanes;
                        break a;
                      } else {
                        deleteRemainingChildren(returnFiber, currentFirstChild);
                        break;
                      }
                    else deleteChild(returnFiber, currentFirstChild);
                    currentFirstChild = currentFirstChild.sibling;
                  }
                  lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
                  lanes.return = returnFiber;
                  returnFiber = lanes;
                }
                return placeSingleChild(returnFiber);
              case REACT_LAZY_TYPE:
                return newChild = resolveLazy(newChild), reconcileChildFibersImpl(
                  returnFiber,
                  currentFirstChild,
                  newChild,
                  lanes
                );
            }
            if (isArrayImpl(newChild))
              return reconcileChildrenArray(
                returnFiber,
                currentFirstChild,
                newChild,
                lanes
              );
            if (getIteratorFn(newChild)) {
              key = getIteratorFn(newChild);
              if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
              newChild = key.call(newChild);
              return reconcileChildrenIterator(
                returnFiber,
                currentFirstChild,
                newChild,
                lanes
              );
            }
            if ("function" === typeof newChild.then)
              return reconcileChildFibersImpl(
                returnFiber,
                currentFirstChild,
                unwrapThenable(newChild),
                lanes
              );
            if (newChild.$$typeof === REACT_CONTEXT_TYPE)
              return reconcileChildFibersImpl(
                returnFiber,
                currentFirstChild,
                readContextDuringReconciliation(returnFiber, newChild),
                lanes
              );
            throwOnInvalidObjectTypeImpl(returnFiber, newChild);
          }
          return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
        }
        return function(returnFiber, currentFirstChild, newChild, lanes) {
          try {
            thenableIndexCounter$1 = 0;
            var firstChildFiber = reconcileChildFibersImpl(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            );
            thenableState$1 = null;
            return firstChildFiber;
          } catch (x) {
            if (x === SuspenseException || x === SuspenseActionException) throw x;
            var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
            fiber.lanes = lanes;
            fiber.return = returnFiber;
            return fiber;
          } finally {
          }
        };
      }
      var reconcileChildFibers = createChildReconciler(true);
      var mountChildFibers = createChildReconciler(false);
      var hasForceUpdate = false;
      function initializeUpdateQueue(fiber) {
        fiber.updateQueue = {
          baseState: fiber.memoizedState,
          firstBaseUpdate: null,
          lastBaseUpdate: null,
          shared: { pending: null, lanes: 0, hiddenCallbacks: null },
          callbacks: null
        };
      }
      function cloneUpdateQueue(current, workInProgress2) {
        current = current.updateQueue;
        workInProgress2.updateQueue === current && (workInProgress2.updateQueue = {
          baseState: current.baseState,
          firstBaseUpdate: current.firstBaseUpdate,
          lastBaseUpdate: current.lastBaseUpdate,
          shared: current.shared,
          callbacks: null
        });
      }
      function createUpdate(lane) {
        return { lane, tag: 0, payload: null, callback: null, next: null };
      }
      function enqueueUpdate(fiber, update, lane) {
        var updateQueue = fiber.updateQueue;
        if (null === updateQueue) return null;
        updateQueue = updateQueue.shared;
        if (0 !== (executionContext & 2)) {
          var pending = updateQueue.pending;
          null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
          updateQueue.pending = update;
          update = getRootForUpdatedFiber(fiber);
          markUpdateLaneFromFiberToRoot(fiber, null, lane);
          return update;
        }
        enqueueUpdate$1(fiber, updateQueue, update, lane);
        return getRootForUpdatedFiber(fiber);
      }
      function entangleTransitions(root2, fiber, lane) {
        fiber = fiber.updateQueue;
        if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
          var queueLanes = fiber.lanes;
          queueLanes &= root2.pendingLanes;
          lane |= queueLanes;
          fiber.lanes = lane;
          markRootEntangled(root2, lane);
        }
      }
      function enqueueCapturedUpdate(workInProgress2, capturedUpdate) {
        var queue = workInProgress2.updateQueue, current = workInProgress2.alternate;
        if (null !== current && (current = current.updateQueue, queue === current)) {
          var newFirst = null, newLast = null;
          queue = queue.firstBaseUpdate;
          if (null !== queue) {
            do {
              var clone2 = {
                lane: queue.lane,
                tag: queue.tag,
                payload: queue.payload,
                callback: null,
                next: null
              };
              null === newLast ? newFirst = newLast = clone2 : newLast = newLast.next = clone2;
              queue = queue.next;
            } while (null !== queue);
            null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
          } else newFirst = newLast = capturedUpdate;
          queue = {
            baseState: current.baseState,
            firstBaseUpdate: newFirst,
            lastBaseUpdate: newLast,
            shared: current.shared,
            callbacks: current.callbacks
          };
          workInProgress2.updateQueue = queue;
          return;
        }
        workInProgress2 = queue.lastBaseUpdate;
        null === workInProgress2 ? queue.firstBaseUpdate = capturedUpdate : workInProgress2.next = capturedUpdate;
        queue.lastBaseUpdate = capturedUpdate;
      }
      var didReadFromEntangledAsyncAction = false;
      function suspendIfUpdateReadFromEntangledAsyncAction() {
        if (didReadFromEntangledAsyncAction) {
          var entangledActionThenable = currentEntangledActionThenable;
          if (null !== entangledActionThenable) throw entangledActionThenable;
        }
      }
      function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes2) {
        didReadFromEntangledAsyncAction = false;
        var queue = workInProgress$jscomp$0.updateQueue;
        hasForceUpdate = false;
        var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
        if (null !== pendingQueue) {
          queue.shared.pending = null;
          var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
          lastPendingUpdate.next = null;
          null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
          lastBaseUpdate = lastPendingUpdate;
          var current = workInProgress$jscomp$0.alternate;
          null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
        }
        if (null !== firstBaseUpdate) {
          var newState = queue.baseState;
          lastBaseUpdate = 0;
          current = firstPendingUpdate = lastPendingUpdate = null;
          pendingQueue = firstBaseUpdate;
          do {
            var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
            if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes2 & updateLane) === updateLane) {
              0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = true);
              null !== current && (current = current.next = {
                lane: 0,
                tag: pendingQueue.tag,
                payload: pendingQueue.payload,
                callback: null,
                next: null
              });
              a: {
                var workInProgress2 = workInProgress$jscomp$0, update = pendingQueue;
                updateLane = props;
                var instance = instance$jscomp$0;
                switch (update.tag) {
                  case 1:
                    workInProgress2 = update.payload;
                    if ("function" === typeof workInProgress2) {
                      newState = workInProgress2.call(instance, newState, updateLane);
                      break a;
                    }
                    newState = workInProgress2;
                    break a;
                  case 3:
                    workInProgress2.flags = workInProgress2.flags & -65537 | 128;
                  case 0:
                    workInProgress2 = update.payload;
                    updateLane = "function" === typeof workInProgress2 ? workInProgress2.call(instance, newState, updateLane) : workInProgress2;
                    if (null === updateLane || void 0 === updateLane) break a;
                    newState = assign({}, newState, updateLane);
                    break a;
                  case 2:
                    hasForceUpdate = true;
                }
              }
              updateLane = pendingQueue.callback;
              null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
            } else
              isHiddenUpdate = {
                lane: updateLane,
                tag: pendingQueue.tag,
                payload: pendingQueue.payload,
                callback: pendingQueue.callback,
                next: null
              }, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
            pendingQueue = pendingQueue.next;
            if (null === pendingQueue)
              if (pendingQueue = queue.shared.pending, null === pendingQueue)
                break;
              else
                isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
          } while (1);
          null === current && (lastPendingUpdate = newState);
          queue.baseState = lastPendingUpdate;
          queue.firstBaseUpdate = firstPendingUpdate;
          queue.lastBaseUpdate = current;
          null === firstBaseUpdate && (queue.shared.lanes = 0);
          workInProgressRootSkippedLanes |= lastBaseUpdate;
          workInProgress$jscomp$0.lanes = lastBaseUpdate;
          workInProgress$jscomp$0.memoizedState = newState;
        }
      }
      function callCallback(callback, context) {
        if ("function" !== typeof callback)
          throw Error(formatProdErrorMessage(191, callback));
        callback.call(context);
      }
      function commitCallbacks(updateQueue, context) {
        var callbacks = updateQueue.callbacks;
        if (null !== callbacks)
          for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++)
            callCallback(callbacks[updateQueue], context);
      }
      var currentTreeHiddenStackCursor = createCursor(null);
      var prevEntangledRenderLanesCursor = createCursor(0);
      function pushHiddenContext(fiber, context) {
        fiber = entangledRenderLanes;
        push(prevEntangledRenderLanesCursor, fiber);
        push(currentTreeHiddenStackCursor, context);
        entangledRenderLanes = fiber | context.baseLanes;
      }
      function reuseHiddenContextOnStack() {
        push(prevEntangledRenderLanesCursor, entangledRenderLanes);
        push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
      }
      function popHiddenContext() {
        entangledRenderLanes = prevEntangledRenderLanesCursor.current;
        pop(currentTreeHiddenStackCursor);
        pop(prevEntangledRenderLanesCursor);
      }
      var suspenseHandlerStackCursor = createCursor(null);
      var shellBoundary = null;
      function pushPrimaryTreeSuspenseHandler(handler) {
        var current = handler.alternate;
        push(suspenseStackCursor, suspenseStackCursor.current & 1);
        push(suspenseHandlerStackCursor, handler);
        null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
      }
      function pushDehydratedActivitySuspenseHandler(fiber) {
        push(suspenseStackCursor, suspenseStackCursor.current);
        push(suspenseHandlerStackCursor, fiber);
        null === shellBoundary && (shellBoundary = fiber);
      }
      function pushOffscreenSuspenseHandler(fiber) {
        22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
      }
      function reuseSuspenseHandlerOnStack() {
        push(suspenseStackCursor, suspenseStackCursor.current);
        push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
      }
      function popSuspenseHandler(fiber) {
        pop(suspenseHandlerStackCursor);
        shellBoundary === fiber && (shellBoundary = null);
        pop(suspenseStackCursor);
      }
      var suspenseStackCursor = createCursor(0);
      function pushSuspenseListContext(fiber, newContext) {
        push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
        push(suspenseStackCursor, newContext);
      }
      function popSuspenseListContext(fiber) {
        pop(suspenseStackCursor);
        pop(suspenseHandlerStackCursor);
        shellBoundary === fiber && (shellBoundary = null);
      }
      function findFirstSuspended(row) {
        for (var node = row; null !== node; ) {
          if (13 === node.tag) {
            var state = node.memoizedState;
            if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state)))
              return node;
          } else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
            if (0 !== (node.flags & 128)) return node;
          } else if (null !== node.child) {
            node.child.return = node;
            node = node.child;
            continue;
          }
          if (node === row) break;
          for (; null === node.sibling; ) {
            if (null === node.return || node.return === row) return null;
            node = node.return;
          }
          node.sibling.return = node.return;
          node = node.sibling;
        }
        return null;
      }
      var renderLanes = 0;
      var currentlyRenderingFiber = null;
      var currentHook = null;
      var workInProgressHook = null;
      var didScheduleRenderPhaseUpdate = false;
      var didScheduleRenderPhaseUpdateDuringThisPass = false;
      var shouldDoubleInvokeUserFnsInHooksDEV = false;
      var localIdCounter = 0;
      var thenableIndexCounter = 0;
      var thenableState = null;
      var globalClientIdCounter = 0;
      function throwInvalidHookError() {
        throw Error(formatProdErrorMessage(321));
      }
      function areHookInputsEqual(nextDeps, prevDeps) {
        if (null === prevDeps) return false;
        for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++)
          if (!objectIs(nextDeps[i], prevDeps[i])) return false;
        return true;
      }
      function renderWithHooks(current, workInProgress2, Component, props, secondArg, nextRenderLanes) {
        renderLanes = nextRenderLanes;
        currentlyRenderingFiber = workInProgress2;
        workInProgress2.memoizedState = null;
        workInProgress2.updateQueue = null;
        workInProgress2.lanes = 0;
        ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
        shouldDoubleInvokeUserFnsInHooksDEV = false;
        nextRenderLanes = Component(props, secondArg);
        shouldDoubleInvokeUserFnsInHooksDEV = false;
        didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(
          workInProgress2,
          Component,
          props,
          secondArg
        ));
        finishRenderingHooks(current);
        return nextRenderLanes;
      }
      function finishRenderingHooks(current) {
        ReactSharedInternals.H = ContextOnlyDispatcher;
        var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
        renderLanes = 0;
        workInProgressHook = currentHook = currentlyRenderingFiber = null;
        didScheduleRenderPhaseUpdate = false;
        thenableIndexCounter = 0;
        thenableState = null;
        if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
        null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = true));
      }
      function renderWithHooksAgain(workInProgress2, Component, props, secondArg) {
        currentlyRenderingFiber = workInProgress2;
        var numberOfReRenders = 0;
        do {
          didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
          thenableIndexCounter = 0;
          didScheduleRenderPhaseUpdateDuringThisPass = false;
          if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
          numberOfReRenders += 1;
          workInProgressHook = currentHook = null;
          if (null != workInProgress2.updateQueue) {
            var children = workInProgress2.updateQueue;
            children.lastEffect = null;
            children.events = null;
            children.stores = null;
            null != children.memoCache && (children.memoCache.index = 0);
          }
          ReactSharedInternals.H = HooksDispatcherOnRerender;
          children = Component(props, secondArg);
        } while (didScheduleRenderPhaseUpdateDuringThisPass);
        return children;
      }
      function TransitionAwareHostComponent() {
        var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
        maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
        dispatcher = dispatcher.useState()[0];
        (null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
        return maybeThenable;
      }
      function checkDidRenderIdHook() {
        var didRenderIdHook = 0 !== localIdCounter;
        localIdCounter = 0;
        return didRenderIdHook;
      }
      function bailoutHooks(current, workInProgress2, lanes) {
        workInProgress2.updateQueue = current.updateQueue;
        workInProgress2.flags &= -2053;
        current.lanes &= ~lanes;
      }
      function resetHooksOnUnwind(workInProgress2) {
        if (didScheduleRenderPhaseUpdate) {
          for (workInProgress2 = workInProgress2.memoizedState; null !== workInProgress2; ) {
            var queue = workInProgress2.queue;
            null !== queue && (queue.pending = null);
            workInProgress2 = workInProgress2.next;
          }
          didScheduleRenderPhaseUpdate = false;
        }
        renderLanes = 0;
        workInProgressHook = currentHook = currentlyRenderingFiber = null;
        didScheduleRenderPhaseUpdateDuringThisPass = false;
        thenableIndexCounter = localIdCounter = 0;
        thenableState = null;
      }
      function mountWorkInProgressHook() {
        var hook = {
          memoizedState: null,
          baseState: null,
          baseQueue: null,
          queue: null,
          next: null
        };
        null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
        return workInProgressHook;
      }
      function updateWorkInProgressHook() {
        if (null === currentHook) {
          var nextCurrentHook = currentlyRenderingFiber.alternate;
          nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
        } else nextCurrentHook = currentHook.next;
        var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
        if (null !== nextWorkInProgressHook)
          workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
        else {
          if (null === nextCurrentHook) {
            if (null === currentlyRenderingFiber.alternate)
              throw Error(formatProdErrorMessage(467));
            throw Error(formatProdErrorMessage(310));
          }
          currentHook = nextCurrentHook;
          nextCurrentHook = {
            memoizedState: currentHook.memoizedState,
            baseState: currentHook.baseState,
            baseQueue: currentHook.baseQueue,
            queue: currentHook.queue,
            next: null
          };
          null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
        }
        return workInProgressHook;
      }
      function createFunctionComponentUpdateQueue() {
        return { lastEffect: null, events: null, stores: null, memoCache: null };
      }
      function useThenable(thenable) {
        var index2 = thenableIndexCounter;
        thenableIndexCounter += 1;
        null === thenableState && (thenableState = []);
        thenable = trackUsedThenable(thenableState, thenable, index2);
        index2 = currentlyRenderingFiber;
        null === (null === workInProgressHook ? index2.memoizedState : workInProgressHook.next) && (index2 = index2.alternate, ReactSharedInternals.H = null === index2 || null === index2.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
        return thenable;
      }
      function use(usable) {
        if (null !== usable && "object" === typeof usable) {
          if ("function" === typeof usable.then) return useThenable(usable);
          if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
          if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
        }
        throw Error(formatProdErrorMessage(438, String(usable)));
      }
      function useMemoCache(size) {
        var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
        null !== updateQueue && (memoCache = updateQueue.memoCache);
        if (null == memoCache) {
          var current = currentlyRenderingFiber.alternate;
          null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
            data: current.data.map(function(array) {
              return array.slice();
            }),
            index: 0
          })));
        }
        null == memoCache && (memoCache = { data: [], index: 0 });
        null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
        updateQueue.memoCache = memoCache;
        updateQueue = memoCache.data[memoCache.index];
        if (void 0 === updateQueue)
          for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++)
            updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
        memoCache.index++;
        return updateQueue;
      }
      function basicStateReducer(state, action) {
        return "function" === typeof action ? action(state) : action;
      }
      function updateReducer(reducer) {
        var hook = updateWorkInProgressHook();
        return updateReducerImpl(hook, currentHook, reducer);
      }
      function updateReducerImpl(hook, current, reducer) {
        var queue = hook.queue;
        if (null === queue) throw Error(formatProdErrorMessage(311));
        queue.lastRenderedReducer = reducer;
        var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
        if (null !== pendingQueue) {
          if (null !== baseQueue) {
            var baseFirst = baseQueue.next;
            baseQueue.next = pendingQueue.next;
            pendingQueue.next = baseFirst;
          }
          current.baseQueue = baseQueue = pendingQueue;
          queue.pending = null;
        }
        pendingQueue = hook.baseState;
        if (null === baseQueue) hook.memoizedState = pendingQueue;
        else {
          current = baseQueue.next;
          var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = false;
          do {
            var updateLane = update.lane & -536870913;
            if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
              var revertLane = update.revertLane;
              if (0 === revertLane)
                null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: update.action,
                  hasEagerState: update.hasEagerState,
                  eagerState: update.eagerState,
                  next: null
                }), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = true);
              else if ((renderLanes & revertLane) === revertLane) {
                update = update.next;
                revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = true);
                continue;
              } else
                updateLane = {
                  lane: 0,
                  revertLane: update.revertLane,
                  gesture: null,
                  action: update.action,
                  hasEagerState: update.hasEagerState,
                  eagerState: update.eagerState,
                  next: null
                }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
              updateLane = update.action;
              shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
              pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
            } else
              revertLane = {
                lane: updateLane,
                revertLane: update.revertLane,
                gesture: update.gesture,
                action: update.action,
                hasEagerState: update.hasEagerState,
                eagerState: update.eagerState,
                next: null
              }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
            update = update.next;
          } while (null !== update && update !== current);
          null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
          if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = true, didReadFromEntangledAsyncAction$64 && (reducer = currentEntangledActionThenable, null !== reducer)))
            throw reducer;
          hook.memoizedState = pendingQueue;
          hook.baseState = baseFirst;
          hook.baseQueue = newBaseQueueLast;
          queue.lastRenderedState = pendingQueue;
        }
        null === baseQueue && (queue.lanes = 0);
        return [hook.memoizedState, queue.dispatch];
      }
      function rerenderReducer(reducer) {
        var hook = updateWorkInProgressHook(), queue = hook.queue;
        if (null === queue) throw Error(formatProdErrorMessage(311));
        queue.lastRenderedReducer = reducer;
        var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
        if (null !== lastRenderPhaseUpdate) {
          queue.pending = null;
          var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
          do
            newState = reducer(newState, update.action), update = update.next;
          while (update !== lastRenderPhaseUpdate);
          objectIs(newState, hook.memoizedState) || (didReceiveUpdate = true);
          hook.memoizedState = newState;
          null === hook.baseQueue && (hook.baseState = newState);
          queue.lastRenderedState = newState;
        }
        return [newState, dispatch];
      }
      function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
        var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
        if (isHydrating$jscomp$0) {
          if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
          getServerSnapshot = getServerSnapshot();
        } else getServerSnapshot = getSnapshot();
        var snapshotChanged = !objectIs(
          (currentHook || hook).memoizedState,
          getServerSnapshot
        );
        snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = true);
        hook = hook.queue;
        updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [
          subscribe
        ]);
        subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
        pushSimpleEffect(
          subscribe ? 9 : 8,
          { destroy: void 0 },
          updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot),
          null
        );
        if (subscribe) {
          fiber.flags |= 2048;
          if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
          isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
        }
        return getServerSnapshot;
      }
      function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
        fiber.flags |= 16384;
        fiber = { getSnapshot, value: renderedSnapshot };
        getSnapshot = currentlyRenderingFiber.updateQueue;
        null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
      }
      function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
        inst.value = nextSnapshot;
        inst.getSnapshot = getSnapshot;
        checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
      }
      function subscribeToStore(fiber, inst, subscribe) {
        return subscribe(function() {
          checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
        });
      }
      function checkIfSnapshotChanged(inst) {
        var latestGetSnapshot = inst.getSnapshot;
        inst = inst.value;
        try {
          var nextValue = latestGetSnapshot();
          return !objectIs(inst, nextValue);
        } catch (error) {
          return true;
        }
      }
      function forceStoreRerender(fiber) {
        var root2 = enqueueConcurrentRenderForLane(fiber, 2);
        null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2);
      }
      function mountStateImpl(initialState) {
        var hook = mountWorkInProgressHook();
        if ("function" === typeof initialState) {
          var initialStateInitializer = initialState;
          initialState = initialStateInitializer();
          if (shouldDoubleInvokeUserFnsInHooksDEV) {
            setIsStrictModeForDevtools(true);
            try {
              initialStateInitializer();
            } finally {
              setIsStrictModeForDevtools(false);
            }
          }
        }
        hook.memoizedState = hook.baseState = initialState;
        hook.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: basicStateReducer,
          lastRenderedState: initialState
        };
        return hook;
      }
      function updateOptimisticImpl(hook, current, passthrough, reducer) {
        hook.baseState = passthrough;
        return updateReducerImpl(
          hook,
          currentHook,
          "function" === typeof reducer ? reducer : basicStateReducer
        );
      }
      function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
        if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
        fiber = actionQueue.action;
        if (null !== fiber) {
          var actionNode = {
            payload,
            action: fiber,
            next: null,
            isTransition: true,
            status: "pending",
            value: null,
            reason: null,
            listeners: [],
            then: function(listener) {
              actionNode.listeners.push(listener);
            }
          };
          null !== ReactSharedInternals.T ? setPendingState(true) : actionNode.isTransition = false;
          setState(actionNode);
          setPendingState = actionQueue.pending;
          null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
        }
      }
      function runActionStateAction(actionQueue, node) {
        var action = node.action, payload = node.payload, prevState = actionQueue.state;
        if (node.isTransition) {
          var prevTransition = ReactSharedInternals.T, currentTransition = {};
          currentTransition.types = null !== prevTransition ? prevTransition.types : null;
          ReactSharedInternals.T = currentTransition;
          try {
            var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
            null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
            handleActionReturnValue(actionQueue, node, returnValue);
          } catch (error) {
            onActionError(actionQueue, node, error);
          } finally {
            null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
          }
        } else
          try {
            prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
          } catch (error$70) {
            onActionError(actionQueue, node, error$70);
          }
      }
      function handleActionReturnValue(actionQueue, node, returnValue) {
        null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(
          function(nextState) {
            onActionSuccess(actionQueue, node, nextState);
          },
          function(error) {
            return onActionError(actionQueue, node, error);
          }
        ) : onActionSuccess(actionQueue, node, returnValue);
      }
      function onActionSuccess(actionQueue, actionNode, nextState) {
        actionNode.status = "fulfilled";
        actionNode.value = nextState;
        notifyActionListeners(actionNode);
        actionQueue.state = nextState;
        actionNode = actionQueue.pending;
        null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
      }
      function onActionError(actionQueue, actionNode, error) {
        var last = actionQueue.pending;
        actionQueue.pending = null;
        if (null !== last) {
          last = last.next;
          do
            actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
          while (actionNode !== last);
        }
        actionQueue.action = null;
      }
      function notifyActionListeners(actionNode) {
        actionNode = actionNode.listeners;
        for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
      }
      function actionStateReducer(oldState, newState) {
        return newState;
      }
      function mountActionState(action, initialStateProp) {
        if (isHydrating) {
          var ssrFormState = workInProgressRoot.formState;
          if (null !== ssrFormState) {
            a: {
              var JSCompiler_inline_result = currentlyRenderingFiber;
              if (isHydrating) {
                if (nextHydratableInstance) {
                  b: {
                    var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
                    for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType; ) {
                      if (!inRootOrSingleton) {
                        JSCompiler_inline_result$jscomp$0 = null;
                        break b;
                      }
                      JSCompiler_inline_result$jscomp$0 = getNextHydratable(
                        JSCompiler_inline_result$jscomp$0.nextSibling
                      );
                      if (null === JSCompiler_inline_result$jscomp$0) {
                        JSCompiler_inline_result$jscomp$0 = null;
                        break b;
                      }
                    }
                    inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
                    JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
                  }
                  if (JSCompiler_inline_result$jscomp$0) {
                    nextHydratableInstance = getNextHydratable(
                      JSCompiler_inline_result$jscomp$0.nextSibling
                    );
                    JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
                    break a;
                  }
                }
                throwOnHydrationMismatch(JSCompiler_inline_result);
              }
              JSCompiler_inline_result = false;
            }
            JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
          }
        }
        ssrFormState = mountWorkInProgressHook();
        ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
        JSCompiler_inline_result = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: actionStateReducer,
          lastRenderedState: initialStateProp
        };
        ssrFormState.queue = JSCompiler_inline_result;
        ssrFormState = dispatchSetState.bind(
          null,
          currentlyRenderingFiber,
          JSCompiler_inline_result
        );
        JSCompiler_inline_result.dispatch = ssrFormState;
        JSCompiler_inline_result = mountStateImpl(false);
        inRootOrSingleton = dispatchOptimisticSetState.bind(
          null,
          currentlyRenderingFiber,
          false,
          JSCompiler_inline_result.queue
        );
        JSCompiler_inline_result = mountWorkInProgressHook();
        JSCompiler_inline_result$jscomp$0 = {
          state: initialStateProp,
          dispatch: null,
          action,
          pending: null
        };
        JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
        ssrFormState = dispatchActionState.bind(
          null,
          currentlyRenderingFiber,
          JSCompiler_inline_result$jscomp$0,
          inRootOrSingleton,
          ssrFormState
        );
        JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
        JSCompiler_inline_result.memoizedState = action;
        return [initialStateProp, ssrFormState, false];
      }
      function updateActionState(action) {
        var stateHook = updateWorkInProgressHook();
        return updateActionStateImpl(stateHook, currentHook, action);
      }
      function updateActionStateImpl(stateHook, currentStateHook, action) {
        currentStateHook = updateReducerImpl(
          stateHook,
          currentStateHook,
          actionStateReducer
        )[0];
        stateHook = updateReducer(basicStateReducer)[0];
        if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then)
          try {
            var state = useThenable(currentStateHook);
          } catch (x) {
            if (x === SuspenseException) throw SuspenseActionException;
            throw x;
          }
        else state = currentStateHook;
        currentStateHook = updateWorkInProgressHook();
        var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
        action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(
          9,
          { destroy: void 0 },
          actionStateActionEffect.bind(null, actionQueue, action),
          null
        ));
        return [state, dispatch, stateHook];
      }
      function actionStateActionEffect(actionQueue, action) {
        actionQueue.action = action;
      }
      function rerenderActionState(action) {
        var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
        if (null !== currentStateHook)
          return updateActionStateImpl(stateHook, currentStateHook, action);
        updateWorkInProgressHook();
        stateHook = stateHook.memoizedState;
        currentStateHook = updateWorkInProgressHook();
        var dispatch = currentStateHook.queue.dispatch;
        currentStateHook.memoizedState = action;
        return [stateHook, dispatch, false];
      }
      function pushSimpleEffect(tag, inst, create, deps) {
        tag = { tag, create, deps, inst, next: null };
        inst = currentlyRenderingFiber.updateQueue;
        null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
        create = inst.lastEffect;
        null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
        return tag;
      }
      function updateRef() {
        return updateWorkInProgressHook().memoizedState;
      }
      function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
        var hook = mountWorkInProgressHook();
        currentlyRenderingFiber.flags |= fiberFlags;
        hook.memoizedState = pushSimpleEffect(
          1 | hookFlags,
          { destroy: void 0 },
          create,
          void 0 === deps ? null : deps
        );
      }
      function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
        var hook = updateWorkInProgressHook();
        deps = void 0 === deps ? null : deps;
        var inst = hook.memoizedState.inst;
        null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
          1 | hookFlags,
          inst,
          create,
          deps
        ));
      }
      function mountEffect(create, deps) {
        mountEffectImpl(8390656, 8, create, deps);
      }
      function updateEffect(create, deps) {
        updateEffectImpl(2048, 8, create, deps);
      }
      function useEffectEventImpl(payload) {
        currentlyRenderingFiber.flags |= 4;
        var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
        if (null === componentUpdateQueue)
          componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
        else {
          var events = componentUpdateQueue.events;
          null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
        }
      }
      function updateEvent(callback) {
        var ref = updateWorkInProgressHook().memoizedState;
        useEffectEventImpl({ ref, nextImpl: callback });
        return function() {
          if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
          return ref.impl.apply(void 0, arguments);
        };
      }
      function updateInsertionEffect(create, deps) {
        return updateEffectImpl(4, 2, create, deps);
      }
      function updateLayoutEffect(create, deps) {
        return updateEffectImpl(4, 4, create, deps);
      }
      function imperativeHandleEffect(create, ref) {
        if ("function" === typeof ref) {
          create = create();
          var refCleanup = ref(create);
          return function() {
            "function" === typeof refCleanup ? refCleanup() : ref(null);
          };
        }
        if (null !== ref && void 0 !== ref)
          return create = create(), ref.current = create, function() {
            ref.current = null;
          };
      }
      function updateImperativeHandle(ref, create, deps) {
        deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
        updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
      }
      function mountDebugValue() {
      }
      function updateCallback(callback, deps) {
        var hook = updateWorkInProgressHook();
        deps = void 0 === deps ? null : deps;
        var prevState = hook.memoizedState;
        if (null !== deps && areHookInputsEqual(deps, prevState[1]))
          return prevState[0];
        hook.memoizedState = [callback, deps];
        return callback;
      }
      function updateMemo(nextCreate, deps) {
        var hook = updateWorkInProgressHook();
        deps = void 0 === deps ? null : deps;
        var prevState = hook.memoizedState;
        if (null !== deps && areHookInputsEqual(deps, prevState[1]))
          return prevState[0];
        prevState = nextCreate();
        if (shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(true);
          try {
            nextCreate();
          } finally {
            setIsStrictModeForDevtools(false);
          }
        }
        hook.memoizedState = [prevState, deps];
        return prevState;
      }
      function mountDeferredValueImpl(hook, value, initialValue) {
        if (void 0 === initialValue || 0 !== (renderLanes & 1073741824) && 0 === (workInProgressRootRenderLanes & 261930))
          return hook.memoizedState = value;
        hook.memoizedState = initialValue;
        hook = requestDeferredLane();
        currentlyRenderingFiber.lanes |= hook;
        workInProgressRootSkippedLanes |= hook;
        return initialValue;
      }
      function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
        if (objectIs(value, prevValue)) return value;
        if (null !== currentTreeHiddenStackCursor.current)
          return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = true), hook;
        if (0 === (renderLanes & 106) || 0 !== (renderLanes & 1073741824) && 0 === (workInProgressRootRenderLanes & 261930))
          return didReceiveUpdate = true, hook.memoizedState = value;
        hook = requestDeferredLane();
        currentlyRenderingFiber.lanes |= hook;
        workInProgressRootSkippedLanes |= hook;
        return prevValue;
      }
      function startTransition(fiber, queue, pendingState, finishedState, callback) {
        var previousPriority = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        currentTransition.types = null !== prevTransition ? prevTransition.types : null;
        ReactSharedInternals.T = currentTransition;
        dispatchOptimisticSetState(fiber, false, queue, pendingState);
        try {
          var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) {
            var thenableForFinishedState = chainThenableValue(
              returnValue,
              finishedState
            );
            dispatchSetStateInternal(
              fiber,
              queue,
              thenableForFinishedState,
              requestUpdateLane(fiber)
            );
          } else
            dispatchSetStateInternal(
              fiber,
              queue,
              finishedState,
              requestUpdateLane(fiber)
            );
        } catch (error) {
          dispatchSetStateInternal(
            fiber,
            queue,
            { then: function() {
            }, status: "rejected", reason: error },
            requestUpdateLane()
          );
        } finally {
          ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      }
      function noop() {
      }
      function startHostTransition(formFiber, pendingState, action, formData) {
        if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
        var queue = ensureFormComponentIsStateful(formFiber).queue;
        startTransition(
          formFiber,
          queue,
          pendingState,
          sharedNotPendingObject,
          null === action ? noop : function() {
            requestFormReset$1(formFiber);
            return action(formData);
          }
        );
      }
      function ensureFormComponentIsStateful(formFiber) {
        var existingStateHook = formFiber.memoizedState;
        if (null !== existingStateHook) return existingStateHook;
        existingStateHook = {
          memoizedState: sharedNotPendingObject,
          baseState: sharedNotPendingObject,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: basicStateReducer,
            lastRenderedState: sharedNotPendingObject
          },
          next: null
        };
        var initialResetState = {};
        existingStateHook.next = {
          memoizedState: initialResetState,
          baseState: initialResetState,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: basicStateReducer,
            lastRenderedState: initialResetState
          },
          next: null
        };
        formFiber.memoizedState = existingStateHook;
        formFiber = formFiber.alternate;
        null !== formFiber && (formFiber.memoizedState = existingStateHook);
        return existingStateHook;
      }
      function requestFormReset$1(formFiber) {
        var stateHook = ensureFormComponentIsStateful(formFiber);
        null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
        dispatchSetStateInternal(
          formFiber,
          stateHook.next.queue,
          {},
          requestUpdateLane()
        );
      }
      function useHostTransitionStatus() {
        return readContext(HostTransitionContext);
      }
      function updateId() {
        return updateWorkInProgressHook().memoizedState;
      }
      function updateRefresh() {
        return updateWorkInProgressHook().memoizedState;
      }
      function refreshCache(fiber) {
        for (var provider = fiber.return; null !== provider; ) {
          switch (provider.tag) {
            case 24:
            case 3:
              var lane = requestUpdateLane();
              fiber = createUpdate(lane);
              var root$73 = enqueueUpdate(provider, fiber, lane);
              null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
              provider = { cache: createCache() };
              fiber.payload = provider;
              return;
          }
          provider = provider.return;
        }
      }
      function dispatchReducerAction(fiber, queue, action) {
        var lane = requestUpdateLane();
        action = {
          lane,
          revertLane: 0,
          gesture: null,
          action,
          hasEagerState: false,
          eagerState: null,
          next: null
        };
        isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
      }
      function dispatchSetState(fiber, queue, action) {
        var lane = requestUpdateLane();
        dispatchSetStateInternal(fiber, queue, action, lane);
      }
      function dispatchSetStateInternal(fiber, queue, action, lane) {
        var update = {
          lane,
          revertLane: 0,
          gesture: null,
          action,
          hasEagerState: false,
          eagerState: null,
          next: null
        };
        if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
        else {
          var alternate = fiber.alternate;
          if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate))
            try {
              var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
              update.hasEagerState = true;
              update.eagerState = eagerState;
              if (objectIs(eagerState, currentState))
                return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), false;
            } catch (error) {
            } finally {
            }
          action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
          if (null !== action)
            return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), true;
        }
        return false;
      }
      function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
        action = {
          lane: 2,
          revertLane: requestTransitionLane(),
          gesture: null,
          action,
          hasEagerState: false,
          eagerState: null,
          next: null
        };
        if (isRenderPhaseUpdate(fiber)) {
          if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
        } else
          throwIfDuringRender = enqueueConcurrentHookUpdate(
            fiber,
            queue,
            action,
            2
          ), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
      }
      function isRenderPhaseUpdate(fiber) {
        var alternate = fiber.alternate;
        return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
      }
      function enqueueRenderPhaseUpdate(queue, update) {
        didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = true;
        var pending = queue.pending;
        null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
        queue.pending = update;
      }
      function entangleTransitionUpdate(root2, queue, lane) {
        if (0 !== (lane & 4194048)) {
          var queueLanes = queue.lanes;
          queueLanes &= root2.pendingLanes;
          lane |= queueLanes;
          queue.lanes = lane;
          markRootEntangled(root2, lane);
        }
      }
      var ContextOnlyDispatcher = {
        readContext,
        use,
        useCallback: throwInvalidHookError,
        useContext: throwInvalidHookError,
        useEffect: throwInvalidHookError,
        useImperativeHandle: throwInvalidHookError,
        useLayoutEffect: throwInvalidHookError,
        useInsertionEffect: throwInvalidHookError,
        useMemo: throwInvalidHookError,
        useReducer: throwInvalidHookError,
        useRef: throwInvalidHookError,
        useState: throwInvalidHookError,
        useDebugValue: throwInvalidHookError,
        useDeferredValue: throwInvalidHookError,
        useTransition: throwInvalidHookError,
        useSyncExternalStore: throwInvalidHookError,
        useId: throwInvalidHookError,
        useHostTransitionStatus: throwInvalidHookError,
        useFormState: throwInvalidHookError,
        useActionState: throwInvalidHookError,
        useOptimistic: throwInvalidHookError,
        useMemoCache: throwInvalidHookError,
        useCacheRefresh: throwInvalidHookError,
        useEffectEvent: throwInvalidHookError
      };
      var HooksDispatcherOnMount = {
        readContext,
        use,
        useCallback: function(callback, deps) {
          mountWorkInProgressHook().memoizedState = [
            callback,
            void 0 === deps ? null : deps
          ];
          return callback;
        },
        useContext: readContext,
        useEffect: mountEffect,
        useImperativeHandle: function(ref, create, deps) {
          deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
          mountEffectImpl(
            4194308,
            4,
            imperativeHandleEffect.bind(null, create, ref),
            deps
          );
        },
        useLayoutEffect: function(create, deps) {
          return mountEffectImpl(4194308, 4, create, deps);
        },
        useInsertionEffect: function(create, deps) {
          mountEffectImpl(4, 2, create, deps);
        },
        useMemo: function(nextCreate, deps) {
          var hook = mountWorkInProgressHook();
          deps = void 0 === deps ? null : deps;
          var nextValue = nextCreate();
          if (shouldDoubleInvokeUserFnsInHooksDEV) {
            setIsStrictModeForDevtools(true);
            try {
              nextCreate();
            } finally {
              setIsStrictModeForDevtools(false);
            }
          }
          hook.memoizedState = [nextValue, deps];
          return nextValue;
        },
        useReducer: function(reducer, initialArg, init) {
          var hook = mountWorkInProgressHook();
          if (void 0 !== init) {
            var initialState = init(initialArg);
            if (shouldDoubleInvokeUserFnsInHooksDEV) {
              setIsStrictModeForDevtools(true);
              try {
                init(initialArg);
              } finally {
                setIsStrictModeForDevtools(false);
              }
            }
          } else initialState = initialArg;
          hook.memoizedState = hook.baseState = initialState;
          reducer = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: reducer,
            lastRenderedState: initialState
          };
          hook.queue = reducer;
          reducer = reducer.dispatch = dispatchReducerAction.bind(
            null,
            currentlyRenderingFiber,
            reducer
          );
          return [hook.memoizedState, reducer];
        },
        useRef: function(initialValue) {
          var hook = mountWorkInProgressHook();
          initialValue = { current: initialValue };
          return hook.memoizedState = initialValue;
        },
        useState: function(initialState) {
          initialState = mountStateImpl(initialState);
          var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
          queue.dispatch = dispatch;
          return [initialState.memoizedState, dispatch];
        },
        useDebugValue: mountDebugValue,
        useDeferredValue: function(value, initialValue) {
          var hook = mountWorkInProgressHook();
          return mountDeferredValueImpl(hook, value, initialValue);
        },
        useTransition: function() {
          var stateHook = mountStateImpl(false);
          stateHook = startTransition.bind(
            null,
            currentlyRenderingFiber,
            stateHook.queue,
            true,
            false
          );
          mountWorkInProgressHook().memoizedState = stateHook;
          return [false, stateHook];
        },
        useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
          var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
          if (isHydrating) {
            if (void 0 === getServerSnapshot)
              throw Error(formatProdErrorMessage(407));
            getServerSnapshot = getServerSnapshot();
          } else {
            getServerSnapshot = getSnapshot();
            if (null === workInProgressRoot)
              throw Error(formatProdErrorMessage(349));
            0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
          }
          hook.memoizedState = getServerSnapshot;
          var inst = { value: getServerSnapshot, getSnapshot };
          hook.queue = inst;
          mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
            subscribe
          ]);
          fiber.flags |= 2048;
          pushSimpleEffect(
            9,
            { destroy: void 0 },
            updateStoreInstance.bind(
              null,
              fiber,
              inst,
              getServerSnapshot,
              getSnapshot
            ),
            null
          );
          return getServerSnapshot;
        },
        useId: function() {
          var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
          if (isHydrating) {
            var JSCompiler_inline_result = treeContextOverflow;
            var idWithLeadingBit = treeContextId;
            JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
            identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
            JSCompiler_inline_result = localIdCounter++;
            0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
            identifierPrefix += "_";
          } else
            JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
          return hook.memoizedState = identifierPrefix;
        },
        useHostTransitionStatus,
        useFormState: mountActionState,
        useActionState: mountActionState,
        useOptimistic: function(passthrough) {
          var hook = mountWorkInProgressHook();
          hook.memoizedState = hook.baseState = passthrough;
          var queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          hook.queue = queue;
          hook = dispatchOptimisticSetState.bind(
            null,
            currentlyRenderingFiber,
            true,
            queue
          );
          queue.dispatch = hook;
          return [passthrough, hook];
        },
        useMemoCache,
        useCacheRefresh: function() {
          return mountWorkInProgressHook().memoizedState = refreshCache.bind(
            null,
            currentlyRenderingFiber
          );
        },
        useEffectEvent: function(callback) {
          var hook = mountWorkInProgressHook(), ref = { impl: callback };
          hook.memoizedState = ref;
          return function() {
            if (0 !== (executionContext & 2))
              throw Error(formatProdErrorMessage(440));
            return ref.impl.apply(void 0, arguments);
          };
        }
      };
      var HooksDispatcherOnUpdate = {
        readContext,
        use,
        useCallback: updateCallback,
        useContext: readContext,
        useEffect: updateEffect,
        useImperativeHandle: updateImperativeHandle,
        useInsertionEffect: updateInsertionEffect,
        useLayoutEffect: updateLayoutEffect,
        useMemo: updateMemo,
        useReducer: updateReducer,
        useRef: updateRef,
        useState: function() {
          return updateReducer(basicStateReducer);
        },
        useDebugValue: mountDebugValue,
        useDeferredValue: function(value, initialValue) {
          var hook = updateWorkInProgressHook();
          return updateDeferredValueImpl(
            hook,
            currentHook.memoizedState,
            value,
            initialValue
          );
        },
        useTransition: function() {
          var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
          return [
            "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
            start
          ];
        },
        useSyncExternalStore: updateSyncExternalStore,
        useId: updateId,
        useHostTransitionStatus,
        useFormState: updateActionState,
        useActionState: updateActionState,
        useOptimistic: function(passthrough, reducer) {
          var hook = updateWorkInProgressHook();
          return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
        },
        useMemoCache,
        useCacheRefresh: updateRefresh,
        useEffectEvent: updateEvent
      };
      var HooksDispatcherOnRerender = {
        readContext,
        use,
        useCallback: updateCallback,
        useContext: readContext,
        useEffect: updateEffect,
        useImperativeHandle: updateImperativeHandle,
        useInsertionEffect: updateInsertionEffect,
        useLayoutEffect: updateLayoutEffect,
        useMemo: updateMemo,
        useReducer: rerenderReducer,
        useRef: updateRef,
        useState: function() {
          return rerenderReducer(basicStateReducer);
        },
        useDebugValue: mountDebugValue,
        useDeferredValue: function(value, initialValue) {
          var hook = updateWorkInProgressHook();
          return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(
            hook,
            currentHook.memoizedState,
            value,
            initialValue
          );
        },
        useTransition: function() {
          var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
          return [
            "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
            start
          ];
        },
        useSyncExternalStore: updateSyncExternalStore,
        useId: updateId,
        useHostTransitionStatus,
        useFormState: rerenderActionState,
        useActionState: rerenderActionState,
        useOptimistic: function(passthrough, reducer) {
          var hook = updateWorkInProgressHook();
          if (null !== currentHook)
            return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
          hook.baseState = passthrough;
          return [passthrough, hook.queue.dispatch];
        },
        useMemoCache,
        useCacheRefresh: updateRefresh,
        useEffectEvent: updateEvent
      };
      function applyDerivedStateFromProps(workInProgress2, ctor, getDerivedStateFromProps, nextProps) {
        ctor = workInProgress2.memoizedState;
        getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
        getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
        workInProgress2.memoizedState = getDerivedStateFromProps;
        0 === workInProgress2.lanes && (workInProgress2.updateQueue.baseState = getDerivedStateFromProps);
      }
      var classComponentUpdater = {
        enqueueSetState: function(inst, payload, callback) {
          inst = inst._reactInternals;
          var lane = requestUpdateLane(), update = createUpdate(lane);
          update.payload = payload;
          void 0 !== callback && null !== callback && (update.callback = callback);
          payload = enqueueUpdate(inst, update, lane);
          null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
        },
        enqueueReplaceState: function(inst, payload, callback) {
          inst = inst._reactInternals;
          var lane = requestUpdateLane(), update = createUpdate(lane);
          update.tag = 1;
          update.payload = payload;
          void 0 !== callback && null !== callback && (update.callback = callback);
          payload = enqueueUpdate(inst, update, lane);
          null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
        },
        enqueueForceUpdate: function(inst, callback) {
          inst = inst._reactInternals;
          var lane = requestUpdateLane(), update = createUpdate(lane);
          update.tag = 2;
          void 0 !== callback && null !== callback && (update.callback = callback);
          callback = enqueueUpdate(inst, update, lane);
          null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
        }
      };
      function checkShouldComponentUpdate(workInProgress2, ctor, oldProps, newProps, oldState, newState, nextContext) {
        workInProgress2 = workInProgress2.stateNode;
        return "function" === typeof workInProgress2.shouldComponentUpdate ? workInProgress2.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : true;
      }
      function callComponentWillReceiveProps(workInProgress2, instance, newProps, nextContext) {
        workInProgress2 = instance.state;
        "function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
        "function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
        instance.state !== workInProgress2 && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
      }
      function resolveClassComponentProps(Component, baseProps) {
        var newProps = baseProps;
        if ("ref" in baseProps) {
          newProps = {};
          for (var propName in baseProps)
            "ref" !== propName && (newProps[propName] = baseProps[propName]);
        }
        if (Component = Component.defaultProps) {
          newProps === baseProps && (newProps = assign({}, newProps));
          for (var propName$77 in Component)
            void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
        }
        return newProps;
      }
      function defaultOnUncaughtError(error) {
        reportGlobalError(error);
      }
      function defaultOnCaughtError(error) {
        console.error(error);
      }
      function defaultOnRecoverableError(error) {
        reportGlobalError(error);
      }
      function logUncaughtError(root2, errorInfo) {
        try {
          var onUncaughtError = root2.onUncaughtError;
          onUncaughtError(errorInfo.value, { componentStack: errorInfo.stack });
        } catch (e$78) {
          setTimeout(function() {
            throw e$78;
          });
        }
      }
      function logCaughtError(root2, boundary, errorInfo) {
        try {
          var onCaughtError = root2.onCaughtError;
          onCaughtError(errorInfo.value, {
            componentStack: errorInfo.stack,
            errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
          });
        } catch (e$79) {
          setTimeout(function() {
            throw e$79;
          });
        }
      }
      function createRootErrorUpdate(root2, errorInfo, lane) {
        lane = createUpdate(lane);
        lane.tag = 3;
        lane.payload = { element: null };
        lane.callback = function() {
          logUncaughtError(root2, errorInfo);
        };
        return lane;
      }
      function createClassErrorUpdate(lane) {
        lane = createUpdate(lane);
        lane.tag = 3;
        return lane;
      }
      function initializeClassErrorUpdate(update, root2, fiber, errorInfo) {
        var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
        if ("function" === typeof getDerivedStateFromError) {
          var error = errorInfo.value;
          update.payload = function() {
            return getDerivedStateFromError(error);
          };
          update.callback = function() {
            logCaughtError(root2, fiber, errorInfo);
          };
        }
        var inst = fiber.stateNode;
        null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
          logCaughtError(root2, fiber, errorInfo);
          "function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
          var stack = errorInfo.stack;
          this.componentDidCatch(errorInfo.value, {
            componentStack: null !== stack ? stack : ""
          });
        });
      }
      function throwException(root2, returnFiber, sourceFiber, value, rootRenderLanes) {
        sourceFiber.flags |= 32768;
        if (null !== value && "object" === typeof value && "function" === typeof value.then) {
          returnFiber = sourceFiber.alternate;
          null !== returnFiber && propagateParentContextChanges(
            returnFiber,
            sourceFiber,
            rootRenderLanes,
            true
          );
          sourceFiber = suspenseHandlerStackCursor.current;
          if (null !== sourceFiber) {
            switch (sourceFiber.tag) {
              case 31:
              case 13:
              case 19:
                return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root2, value, rootRenderLanes)), false;
              case 22:
                return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
                  transitions: null,
                  markerInstances: null,
                  retryQueue: /* @__PURE__ */ new Set([value])
                }, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root2, value, rootRenderLanes)), false;
            }
            throw Error(formatProdErrorMessage(435, sourceFiber.tag));
          }
          attachPingListener(root2, value, rootRenderLanes);
          renderDidSuspendDelayIfPossible();
          return false;
        }
        if (isHydrating)
          return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root2 = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root2, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), {
            cause: value
          }), queueHydrationError(
            createCapturedValueAtFiber(returnFiber, sourceFiber)
          )), root2 = root2.current.alternate, root2.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root2.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(
            root2.stateNode,
            value,
            rootRenderLanes
          ), enqueueCapturedUpdate(root2, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), false;
        var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
        wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
        null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
        4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
        if (null === returnFiber) return true;
        value = createCapturedValueAtFiber(value, sourceFiber);
        sourceFiber = returnFiber;
        do {
          switch (sourceFiber.tag) {
            case 3:
              return sourceFiber.flags |= 65536, root2 = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root2, root2 = createRootErrorUpdate(sourceFiber.stateNode, value, root2), enqueueCapturedUpdate(sourceFiber, root2), false;
            case 1:
              returnFiber = sourceFiber.type;
              wrapperError = sourceFiber.stateNode;
              if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError))))
                return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(
                  rootRenderLanes,
                  root2,
                  sourceFiber,
                  value
                ), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), false;
              break;
            case 22:
              if (null !== sourceFiber.memoizedState)
                return sourceFiber.flags |= 65536, false;
          }
          sourceFiber = sourceFiber.return;
        } while (null !== sourceFiber);
        return false;
      }
      var SelectiveHydrationException = Error(formatProdErrorMessage(461));
      var didReceiveUpdate = false;
      function reconcileChildren(current, workInProgress2, nextChildren, renderLanes2) {
        workInProgress2.child = null === current ? mountChildFibers(workInProgress2, null, nextChildren, renderLanes2) : reconcileChildFibers(
          workInProgress2,
          current.child,
          nextChildren,
          renderLanes2
        );
      }
      function updateForwardRef(current, workInProgress2, Component, nextProps, renderLanes2) {
        Component = Component.render;
        var ref = workInProgress2.ref;
        if ("ref" in nextProps) {
          var propsWithoutRef = {};
          for (var key in nextProps)
            "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
        } else propsWithoutRef = nextProps;
        prepareToReadContext(workInProgress2);
        nextProps = renderWithHooks(
          current,
          workInProgress2,
          Component,
          propsWithoutRef,
          ref,
          renderLanes2
        );
        key = checkDidRenderIdHook();
        if (null !== current && !didReceiveUpdate)
          return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
        isHydrating && key && pushMaterializedTreeId(workInProgress2);
        workInProgress2.flags |= 1;
        reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
        return workInProgress2.child;
      }
      function updateMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
        if (null === current) {
          var type = Component.type;
          if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare)
            return workInProgress2.tag = 15, workInProgress2.type = type, updateSimpleMemoComponent(
              current,
              workInProgress2,
              type,
              nextProps,
              renderLanes2
            );
          current = createFiberFromTypeAndProps(
            Component.type,
            null,
            nextProps,
            workInProgress2,
            workInProgress2.mode,
            renderLanes2
          );
          current.ref = workInProgress2.ref;
          current.return = workInProgress2;
          return workInProgress2.child = current;
        }
        type = current.child;
        if (!checkScheduledUpdateOrContext(current, renderLanes2)) {
          var prevProps = type.memoizedProps;
          Component = Component.compare;
          Component = null !== Component ? Component : shallowEqual;
          if (Component(prevProps, nextProps) && current.ref === workInProgress2.ref)
            return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
        }
        workInProgress2.flags |= 1;
        current = createWorkInProgress(type, nextProps);
        current.ref = workInProgress2.ref;
        current.return = workInProgress2;
        return workInProgress2.child = current;
      }
      function updateSimpleMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
        if (null !== current) {
          var prevProps = current.memoizedProps;
          if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress2.ref)
            if (didReceiveUpdate = false, workInProgress2.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes2))
              0 !== (current.flags & 131072) && (didReceiveUpdate = true);
            else
              return workInProgress2.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
        }
        return updateFunctionComponent(
          current,
          workInProgress2,
          Component,
          nextProps,
          renderLanes2
        );
      }
      function updateOffscreenComponent(current, workInProgress2, renderLanes2, nextProps) {
        var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
        null === current && null === workInProgress2.stateNode && (workInProgress2.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        });
        if ("hidden" === nextProps.mode) {
          if (0 !== (workInProgress2.flags & 128)) {
            prevState = null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2;
            if (null !== current) {
              nextProps = workInProgress2.child = current.child;
              for (nextChildren = 0; null !== nextProps; )
                nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
              nextProps = nextChildren & ~prevState;
            } else nextProps = 0, workInProgress2.child = null;
            return deferHiddenOffscreenComponent(
              current,
              workInProgress2,
              prevState,
              renderLanes2,
              nextProps
            );
          }
          if (0 !== (renderLanes2 & 536870912))
            workInProgress2.memoizedState = { baseLanes: 0, cachePool: null }, null !== current && pushTransition(
              workInProgress2,
              null !== prevState ? prevState.cachePool : null
            ), null !== prevState ? pushHiddenContext(workInProgress2, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress2);
          else
            return nextProps = workInProgress2.lanes = 536870912, deferHiddenOffscreenComponent(
              current,
              workInProgress2,
              null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2,
              renderLanes2,
              nextProps
            );
        } else
          null !== prevState ? (pushTransition(workInProgress2, prevState.cachePool), pushHiddenContext(workInProgress2, prevState), reuseSuspenseHandlerOnStack(), workInProgress2.memoizedState = null) : (null !== current && pushTransition(workInProgress2, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
        reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
        return workInProgress2.child;
      }
      function bailoutOffscreenComponent(current, workInProgress2) {
        null !== current && 22 === current.tag || null !== workInProgress2.stateNode || (workInProgress2.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        });
        return workInProgress2.sibling;
      }
      function deferHiddenOffscreenComponent(current, workInProgress2, nextBaseLanes, renderLanes2, remainingChildLanes) {
        var JSCompiler_inline_result = peekCacheFromPool();
        JSCompiler_inline_result = null === JSCompiler_inline_result ? null : { parent: CacheContext._currentValue, pool: JSCompiler_inline_result };
        workInProgress2.memoizedState = {
          baseLanes: nextBaseLanes,
          cachePool: JSCompiler_inline_result
        };
        null !== current && pushTransition(workInProgress2, null);
        reuseHiddenContextOnStack();
        pushOffscreenSuspenseHandler(workInProgress2);
        null !== current && propagateParentContextChanges(current, workInProgress2, renderLanes2, true);
        workInProgress2.childLanes = remainingChildLanes;
        return null;
      }
      function mountActivityChildren(workInProgress2, nextProps) {
        nextProps = mountWorkInProgressOffscreenFiber(
          { mode: nextProps.mode, children: nextProps.children },
          workInProgress2.mode
        );
        nextProps.ref = workInProgress2.ref;
        workInProgress2.child = nextProps;
        nextProps.return = workInProgress2;
        return nextProps;
      }
      function retryActivityComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
        reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
        current = mountActivityChildren(workInProgress2, workInProgress2.pendingProps);
        current.flags |= 2;
        popSuspenseHandler(workInProgress2);
        workInProgress2.memoizedState = null;
        return current;
      }
      function updateActivityComponent(current, workInProgress2, renderLanes2) {
        var nextProps = workInProgress2.pendingProps, didSuspend = 0 !== (workInProgress2.flags & 128);
        workInProgress2.flags &= -129;
        if (null === current) {
          if (isHydrating) {
            if ("hidden" === nextProps.mode)
              return current = mountActivityChildren(workInProgress2, nextProps), workInProgress2.lanes = 536870912, current.memoizedState = { baseLanes: 0, cachePool: null }, bailoutOffscreenComponent(null, current);
            pushDehydratedActivitySuspenseHandler(workInProgress2);
            (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
              current,
              rootOrSingletonContext
            ), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress2.memoizedState = {
              dehydrated: current,
              treeContext: null !== treeContextProvider ? { id: treeContextId, overflow: treeContextOverflow } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null;
            if (null === current) throw throwOnHydrationMismatch(workInProgress2);
            workInProgress2.lanes = 536870912;
            return null;
          }
          return mountActivityChildren(workInProgress2, nextProps);
        }
        var prevState = current.memoizedState;
        if (null !== prevState) {
          var dehydrated = prevState.dehydrated;
          pushDehydratedActivitySuspenseHandler(workInProgress2);
          if (didSuspend)
            if (workInProgress2.flags & 256)
              workInProgress2.flags &= -257, workInProgress2 = retryActivityComponentWithoutHydrating(
                current,
                workInProgress2,
                renderLanes2
              );
            else if (null !== workInProgress2.memoizedState)
              workInProgress2.child = current.child, workInProgress2.flags |= 128, workInProgress2 = null;
            else throw Error(formatProdErrorMessage(558));
          else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, false), didSuspend = 0 !== (renderLanes2 & current.childLanes), didReceiveUpdate || didSuspend) {
            if (null === currentTreeHiddenStackCursor.current) {
              nextProps = workInProgressRoot;
              if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes2), 0 !== dehydrated && dehydrated !== prevState.retryLane))
                throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
              renderDidSuspendDelayIfPossible();
            }
            workInProgress2 = retryActivityComponentWithoutHydrating(
              current,
              workInProgress2,
              renderLanes2
            );
          } else
            current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress2, isHydrating = true, hydrationErrors = null, rootOrSingletonContext = false, null !== current && restoreSuspendedTreeContext(workInProgress2, current), workInProgress2 = mountActivityChildren(workInProgress2, nextProps), workInProgress2.flags |= 134221824;
          return workInProgress2;
        }
        current = createWorkInProgress(current.child, {
          mode: nextProps.mode,
          children: nextProps.children
        });
        current.ref = workInProgress2.ref;
        workInProgress2.child = current;
        current.return = workInProgress2;
        return current;
      }
      function markRef(current, workInProgress2) {
        var ref = workInProgress2.ref;
        if (null === ref)
          null !== current && null !== current.ref && (workInProgress2.flags |= 4194816);
        else {
          if ("function" !== typeof ref && "object" !== typeof ref)
            throw Error(formatProdErrorMessage(284));
          if (null === current || current.ref !== ref)
            workInProgress2.flags |= 4194816;
        }
      }
      function updateFunctionComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
        prepareToReadContext(workInProgress2);
        Component = renderWithHooks(
          current,
          workInProgress2,
          Component,
          nextProps,
          void 0,
          renderLanes2
        );
        nextProps = checkDidRenderIdHook();
        if (null !== current && !didReceiveUpdate)
          return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
        isHydrating && nextProps && pushMaterializedTreeId(workInProgress2);
        workInProgress2.flags |= 1;
        reconcileChildren(current, workInProgress2, Component, renderLanes2);
        return workInProgress2.child;
      }
      function replayFunctionComponent(current, workInProgress2, nextProps, Component, secondArg, renderLanes2) {
        prepareToReadContext(workInProgress2);
        workInProgress2.updateQueue = null;
        nextProps = renderWithHooksAgain(
          workInProgress2,
          Component,
          nextProps,
          secondArg
        );
        finishRenderingHooks(current);
        Component = checkDidRenderIdHook();
        if (null !== current && !didReceiveUpdate)
          return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
        isHydrating && Component && pushMaterializedTreeId(workInProgress2);
        workInProgress2.flags |= 1;
        reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
        return workInProgress2.child;
      }
      function updateClassComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
        prepareToReadContext(workInProgress2);
        if (null === workInProgress2.stateNode) {
          var context = emptyContextObject, contextType = Component.contextType;
          "object" === typeof contextType && null !== contextType && (context = readContext(contextType));
          context = new Component(nextProps, context);
          workInProgress2.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
          context.updater = classComponentUpdater;
          workInProgress2.stateNode = context;
          context._reactInternals = workInProgress2;
          context = workInProgress2.stateNode;
          context.props = nextProps;
          context.state = workInProgress2.memoizedState;
          context.refs = {};
          initializeUpdateQueue(workInProgress2);
          contextType = Component.contextType;
          context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
          context.state = workInProgress2.memoizedState;
          contextType = Component.getDerivedStateFromProps;
          "function" === typeof contextType && (applyDerivedStateFromProps(
            workInProgress2,
            Component,
            contextType,
            nextProps
          ), context.state = workInProgress2.memoizedState);
          "function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress2.memoizedState);
          "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308);
          nextProps = true;
        } else if (null === current) {
          context = workInProgress2.stateNode;
          var unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
          context.props = oldProps;
          var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
          contextType = emptyContextObject;
          "object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
          var getDerivedStateFromProps = Component.getDerivedStateFromProps;
          contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
          unresolvedOldProps = workInProgress2.pendingProps !== unresolvedOldProps;
          contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(
            workInProgress2,
            context,
            nextProps,
            contextType
          );
          hasForceUpdate = false;
          var oldState = workInProgress2.memoizedState;
          context.state = oldState;
          processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
          suspendIfUpdateReadFromEntangledAsyncAction();
          oldContext = workInProgress2.memoizedState;
          unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(
            workInProgress2,
            Component,
            getDerivedStateFromProps,
            nextProps
          ), oldContext = workInProgress2.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(
            workInProgress2,
            Component,
            oldProps,
            nextProps,
            oldState,
            oldContext,
            contextType
          )) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), nextProps = false);
        } else {
          context = workInProgress2.stateNode;
          cloneUpdateQueue(current, workInProgress2);
          contextType = workInProgress2.memoizedProps;
          contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
          context.props = contextType$jscomp$0;
          getDerivedStateFromProps = workInProgress2.pendingProps;
          oldState = context.context;
          oldContext = Component.contextType;
          oldProps = emptyContextObject;
          "object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
          unresolvedOldProps = Component.getDerivedStateFromProps;
          (oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(
            workInProgress2,
            context,
            nextProps,
            oldProps
          );
          hasForceUpdate = false;
          oldState = workInProgress2.memoizedState;
          context.state = oldState;
          processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
          suspendIfUpdateReadFromEntangledAsyncAction();
          var newState = workInProgress2.memoizedState;
          contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(
            workInProgress2,
            Component,
            unresolvedOldProps,
            nextProps
          ), newState = workInProgress2.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(
            workInProgress2,
            Component,
            contextType$jscomp$0,
            nextProps,
            oldState,
            newState,
            oldProps
          ) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(
            nextProps,
            newState,
            oldProps
          )), "function" === typeof context.componentDidUpdate && (workInProgress2.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress2.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), nextProps = false);
        }
        context = nextProps;
        markRef(current, workInProgress2);
        nextProps = 0 !== (workInProgress2.flags & 128);
        context || nextProps ? (context = workInProgress2.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress2.flags |= 1, null !== current && nextProps ? (workInProgress2.child = reconcileChildFibers(
          workInProgress2,
          current.child,
          null,
          renderLanes2
        ), workInProgress2.child = reconcileChildFibers(
          workInProgress2,
          null,
          Component,
          renderLanes2
        )) : reconcileChildren(current, workInProgress2, Component, renderLanes2), workInProgress2.memoizedState = context.state, current = workInProgress2.child) : current = bailoutOnAlreadyFinishedWork(
          current,
          workInProgress2,
          renderLanes2
        );
        return current;
      }
      function mountHostRootWithoutHydrating(current, workInProgress2, nextChildren, renderLanes2) {
        resetHydrationState();
        workInProgress2.flags |= 256;
        reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
        return workInProgress2.child;
      }
      var SUSPENDED_MARKER = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
      };
      function mountSuspenseOffscreenState(renderLanes2) {
        return { baseLanes: renderLanes2, cachePool: getSuspendedCache() };
      }
      function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes2) {
        current = null !== current ? current.childLanes & ~renderLanes2 : 0;
        primaryTreeDidDefer && (current |= workInProgressDeferredLane);
        return current;
      }
      function updateSuspenseComponent(current, workInProgress2, renderLanes2) {
        var nextProps = workInProgress2.pendingProps, showFallback = false, didSuspend = 0 !== (workInProgress2.flags & 128), JSCompiler_temp;
        (JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? false : 0 !== (suspenseStackCursor.current & 2));
        JSCompiler_temp && (showFallback = true, workInProgress2.flags &= -129);
        JSCompiler_temp = 0 !== (workInProgress2.flags & 32);
        workInProgress2.flags &= -33;
        if (null === current) {
          if (isHydrating) {
            showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress2) : reuseSuspenseHandlerOnStack();
            (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
              current,
              rootOrSingletonContext
            ), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress2.memoizedState = {
              dehydrated: current,
              treeContext: null !== treeContextProvider ? { id: treeContextId, overflow: treeContextOverflow } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null;
            if (null === current) throw throwOnHydrationMismatch(workInProgress2);
            isSuspenseInstanceFallback(current) ? workInProgress2.lanes = 32 : workInProgress2.lanes = 536870912;
            return null;
          }
          didSuspend = nextProps.children;
          nextProps = nextProps.fallback;
          if (showFallback)
            return reuseSuspenseHandlerOnStack(), showFallback = workInProgress2.mode, didSuspend = mountWorkInProgressOffscreenFiber(
              { mode: "hidden", children: didSuspend },
              showFallback
            ), nextProps = createFiberFromFragment(
              nextProps,
              showFallback,
              renderLanes2,
              null
            ), didSuspend.return = workInProgress2, nextProps.return = workInProgress2, didSuspend.sibling = nextProps, workInProgress2.child = didSuspend, nextProps = workInProgress2.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2), nextProps.childLanes = getRemainingWorkInPrimaryTree(
              current,
              JSCompiler_temp,
              renderLanes2
            ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
          pushPrimaryTreeSuspenseHandler(workInProgress2);
          return mountSuspensePrimaryChildren(workInProgress2, didSuspend);
        }
        var prevState = current.memoizedState;
        if (null !== prevState) {
          var dehydrated$96 = prevState.dehydrated;
          if (null !== dehydrated$96)
            return updateDehydratedSuspenseComponent(
              current,
              workInProgress2,
              didSuspend,
              JSCompiler_temp,
              nextProps,
              dehydrated$96,
              prevState,
              renderLanes2
            );
        }
        if (showFallback)
          return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress2.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
            mode: "hidden",
            children: nextProps.children
          }), nextProps.subtreeFlags = prevState.subtreeFlags & 1206910976, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(
            showFallback,
            didSuspend,
            renderLanes2,
            null
          ), showFallback.flags |= 2), showFallback.return = workInProgress2, nextProps.return = workInProgress2, nextProps.sibling = showFallback, workInProgress2.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress2.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes2) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? { parent: prevState, pool: prevState } : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
            baseLanes: showFallback.baseLanes | renderLanes2,
            cachePool: didSuspend
          }), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(
            current,
            JSCompiler_temp,
            renderLanes2
          ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
        pushPrimaryTreeSuspenseHandler(workInProgress2);
        renderLanes2 = current.child;
        current = renderLanes2.sibling;
        renderLanes2 = createWorkInProgress(renderLanes2, {
          mode: "visible",
          children: nextProps.children
        });
        renderLanes2.return = workInProgress2;
        renderLanes2.sibling = null;
        null !== current && (JSCompiler_temp = workInProgress2.deletions, null === JSCompiler_temp ? (workInProgress2.deletions = [current], workInProgress2.flags |= 16) : JSCompiler_temp.push(current));
        workInProgress2.child = renderLanes2;
        workInProgress2.memoizedState = null;
        return renderLanes2;
      }
      function mountSuspensePrimaryChildren(workInProgress2, primaryChildren) {
        primaryChildren = mountWorkInProgressOffscreenFiber(
          { mode: "visible", children: primaryChildren },
          workInProgress2.mode
        );
        primaryChildren.return = workInProgress2;
        return workInProgress2.child = primaryChildren;
      }
      function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
        offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
        offscreenProps.lanes = 0;
        return offscreenProps;
      }
      function retrySuspenseComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
        reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
        current = mountSuspensePrimaryChildren(
          workInProgress2,
          workInProgress2.pendingProps.children
        );
        current.flags |= 2;
        workInProgress2.memoizedState = null;
        return current;
      }
      function updateDehydratedSuspenseComponent(current, workInProgress2, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes2) {
        if (didSuspend) {
          if (workInProgress2.flags & 256)
            return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags &= -257, retrySuspenseComponentWithoutHydrating(
              current,
              workInProgress2,
              renderLanes2
            );
          if (null !== workInProgress2.memoizedState)
            return reuseSuspenseHandlerOnStack(), workInProgress2.child = current.child, workInProgress2.flags |= 128, null;
          reuseSuspenseHandlerOnStack();
          suspenseInstance = nextProps.fallback;
          suspenseState = workInProgress2.mode;
          nextProps = mountWorkInProgressOffscreenFiber(
            { mode: "visible", children: nextProps.children },
            suspenseState
          );
          suspenseInstance = createFiberFromFragment(
            suspenseInstance,
            suspenseState,
            renderLanes2,
            null
          );
          suspenseInstance.flags |= 2;
          nextProps.return = workInProgress2;
          suspenseInstance.return = workInProgress2;
          nextProps.sibling = suspenseInstance;
          workInProgress2.child = nextProps;
          reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
          nextProps = workInProgress2.child;
          nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2);
          nextProps.childLanes = getRemainingWorkInPrimaryTree(
            current,
            didPrimaryChildrenDefer,
            renderLanes2
          );
          workInProgress2.memoizedState = SUSPENDED_MARKER;
          return bailoutOffscreenComponent(null, nextProps);
        }
        pushPrimaryTreeSuspenseHandler(workInProgress2);
        if (isSuspenseInstanceFallback(suspenseInstance)) {
          didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
          if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
          didPrimaryChildrenDefer = digest;
          "" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({ value: nextProps, source: null, stack: null }));
          return retrySuspenseComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        }
        didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, false);
        didPrimaryChildrenDefer = 0 !== (renderLanes2 & current.childLanes);
        if (didReceiveUpdate || didPrimaryChildrenDefer) {
          if (null !== currentTreeHiddenStackCursor.current)
            return retrySuspenseComponentWithoutHydrating(
              current,
              workInProgress2,
              renderLanes2
            );
          didPrimaryChildrenDefer = workInProgressRoot;
          if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(
            didPrimaryChildrenDefer,
            renderLanes2
          ), 0 !== nextProps && nextProps !== suspenseState.retryLane))
            throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
          isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
          return retrySuspenseComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        }
        if (isSuspenseInstancePending(suspenseInstance))
          return workInProgress2.flags |= 192, workInProgress2.child = current.child, null;
        current = suspenseState.treeContext;
        nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
        hydrationParentFiber = workInProgress2;
        isHydrating = true;
        hydrationErrors = null;
        rootOrSingletonContext = false;
        null !== current && restoreSuspendedTreeContext(workInProgress2, current);
        workInProgress2 = mountSuspensePrimaryChildren(
          workInProgress2,
          nextProps.children
        );
        workInProgress2.flags |= 134221824;
        return workInProgress2;
      }
      function scheduleSuspenseWorkOnFiber(fiber, renderLanes2, propagationRoot) {
        fiber.lanes |= renderLanes2;
        var alternate = fiber.alternate;
        null !== alternate && (alternate.lanes |= renderLanes2);
        scheduleContextWorkOnParentPath(fiber.return, renderLanes2, propagationRoot);
      }
      function findLastContentRow(firstChild) {
        for (var lastContentRow = null; null !== firstChild; ) {
          var currentRow = firstChild.alternate;
          null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
          firstChild = firstChild.sibling;
        }
        return lastContentRow;
      }
      function initSuspenseListRenderState(workInProgress2, isBackwards, tail, lastContentRow, tailMode, treeForkCount2) {
        var renderState = workInProgress2.memoizedState;
        null === renderState ? workInProgress2.memoizedState = {
          isBackwards,
          rendering: null,
          renderingStartTime: 0,
          last: lastContentRow,
          tail,
          tailMode,
          treeForkCount: treeForkCount2
        } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount2);
      }
      function reverseChildren(fiber) {
        var row = fiber.child;
        for (fiber.child = null; null !== row; ) {
          var nextRow = row.sibling;
          row.sibling = fiber.child;
          fiber.child = row;
          row = nextRow;
        }
      }
      function updateSuspenseListComponent(current, workInProgress2, renderLanes2) {
        var nextProps = workInProgress2.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
        nextProps = nextProps.children;
        var suspenseContext = suspenseStackCursor.current;
        if (workInProgress2.flags & 128)
          return pushSuspenseListContext(workInProgress2, suspenseContext), null;
        var shouldForceFallback = 0 !== (suspenseContext & 2);
        shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress2.flags |= 128) : suspenseContext &= 1;
        pushSuspenseListContext(workInProgress2, suspenseContext);
        "backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress2, nextProps, renderLanes2), reverseChildren(current)) : reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
        nextProps = isHydrating ? treeForkCount : 0;
        if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128))
          a: for (current = workInProgress2.child; null !== current; ) {
            if (13 === current.tag)
              null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
            else if (19 === current.tag)
              scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
            else if (null !== current.child) {
              current.child.return = current;
              current = current.child;
              continue;
            }
            if (current === workInProgress2) break a;
            for (; null === current.sibling; ) {
              if (null === current.return || current.return === workInProgress2)
                break a;
              current = current.return;
            }
            current.sibling.return = current.return;
            current = current.sibling;
          }
        switch (revealOrder) {
          case "backwards":
            renderLanes2 = findLastContentRow(workInProgress2.child);
            null === renderLanes2 ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null, reverseChildren(workInProgress2));
            initSuspenseListRenderState(
              workInProgress2,
              true,
              revealOrder,
              null,
              tailMode,
              nextProps
            );
            break;
          case "unstable_legacy-backwards":
            renderLanes2 = null;
            revealOrder = workInProgress2.child;
            for (workInProgress2.child = null; null !== revealOrder; ) {
              current = revealOrder.alternate;
              if (null !== current && null === findFirstSuspended(current)) {
                workInProgress2.child = revealOrder;
                break;
              }
              current = revealOrder.sibling;
              revealOrder.sibling = renderLanes2;
              renderLanes2 = revealOrder;
              revealOrder = current;
            }
            initSuspenseListRenderState(
              workInProgress2,
              true,
              renderLanes2,
              null,
              tailMode,
              nextProps
            );
            break;
          case "together":
            initSuspenseListRenderState(
              workInProgress2,
              false,
              null,
              null,
              void 0,
              nextProps
            );
            break;
          case "independent":
            workInProgress2.memoizedState = null;
            break;
          default:
            renderLanes2 = findLastContentRow(workInProgress2.child), null === renderLanes2 ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null), initSuspenseListRenderState(
              workInProgress2,
              false,
              revealOrder,
              renderLanes2,
              tailMode,
              nextProps
            );
        }
        return workInProgress2.child;
      }
      function updateContextProvider(current, workInProgress2, renderLanes2) {
        var newProps = workInProgress2.pendingProps;
        pushProvider(workInProgress2, workInProgress2.type, newProps.value);
        reconcileChildren(current, workInProgress2, newProps.children, renderLanes2);
        return workInProgress2.child;
      }
      function bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2) {
        null !== current && (workInProgress2.dependencies = current.dependencies);
        workInProgressRootSkippedLanes |= workInProgress2.lanes;
        if (0 === (renderLanes2 & workInProgress2.childLanes))
          if (null !== current) {
            if (propagateParentContextChanges(
              current,
              workInProgress2,
              renderLanes2,
              false
            ), 0 === (renderLanes2 & workInProgress2.childLanes))
              return null;
          } else return null;
        if (null !== current && workInProgress2.child !== current.child)
          throw Error(formatProdErrorMessage(153));
        if (null !== workInProgress2.child) {
          current = workInProgress2.child;
          renderLanes2 = createWorkInProgress(current, current.pendingProps);
          workInProgress2.child = renderLanes2;
          for (renderLanes2.return = workInProgress2; null !== current.sibling; )
            current = current.sibling, renderLanes2 = renderLanes2.sibling = createWorkInProgress(current, current.pendingProps), renderLanes2.return = workInProgress2;
          renderLanes2.sibling = null;
        }
        return workInProgress2.child;
      }
      function checkScheduledUpdateOrContext(current, renderLanes2) {
        if (0 !== (current.lanes & renderLanes2)) return true;
        current = current.dependencies;
        return null !== current && checkIfContextChanged(current) ? true : false;
      }
      function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress2, renderLanes2) {
        switch (workInProgress2.tag) {
          case 3:
            pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
            pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
            resetHydrationState();
            break;
          case 27:
          case 5:
            pushHostContext(workInProgress2);
            break;
          case 4:
            pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
            break;
          case 10:
            pushProvider(
              workInProgress2,
              workInProgress2.type,
              workInProgress2.memoizedProps.value
            );
            break;
          case 31:
            if (null !== workInProgress2.memoizedState)
              return workInProgress2.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress2), null;
            break;
          case 13:
            var state$108 = workInProgress2.memoizedState;
            if (null !== state$108) {
              if (null !== state$108.dehydrated)
                return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags |= 128, null;
              state$108 = propagateParentContextChanges(
                current,
                workInProgress2,
                renderLanes2,
                false
              );
              var primaryChildLanes = workInProgress2.child.childLanes;
              if (state$108 || 0 !== (renderLanes2 & primaryChildLanes))
                return updateSuspenseComponent(current, workInProgress2, renderLanes2);
              pushPrimaryTreeSuspenseHandler(workInProgress2);
              current = bailoutOnAlreadyFinishedWork(
                current,
                workInProgress2,
                renderLanes2
              );
              return null !== current ? current.sibling : null;
            }
            pushPrimaryTreeSuspenseHandler(workInProgress2);
            break;
          case 19:
            if (workInProgress2.flags & 128)
              return updateSuspenseListComponent(
                current,
                workInProgress2,
                renderLanes2
              );
            primaryChildLanes = 0 !== (current.flags & 128);
            state$108 = 0 !== (renderLanes2 & workInProgress2.childLanes);
            state$108 || (propagateParentContextChanges(
              current,
              workInProgress2,
              renderLanes2,
              false
            ), state$108 = 0 !== (renderLanes2 & workInProgress2.childLanes));
            if (primaryChildLanes) {
              if (state$108)
                return updateSuspenseListComponent(
                  current,
                  workInProgress2,
                  renderLanes2
                );
              workInProgress2.flags |= 128;
            }
            primaryChildLanes = workInProgress2.memoizedState;
            null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
            pushSuspenseListContext(workInProgress2, suspenseStackCursor.current);
            if (state$108) break;
            else return null;
          case 22:
            return workInProgress2.lanes = 0, updateOffscreenComponent(
              current,
              workInProgress2,
              renderLanes2,
              workInProgress2.pendingProps
            );
          case 24:
            pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
        }
        return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
      }
      function beginWork(current, workInProgress2, renderLanes2) {
        if (null !== current)
          if (current.memoizedProps !== workInProgress2.pendingProps)
            didReceiveUpdate = true;
          else {
            if (!checkScheduledUpdateOrContext(current, renderLanes2) && 0 === (workInProgress2.flags & 128))
              return didReceiveUpdate = false, attemptEarlyBailoutIfNoScheduledUpdate(
                current,
                workInProgress2,
                renderLanes2
              );
            didReceiveUpdate = 0 !== (current.flags & 131072) ? true : false;
          }
        else
          didReceiveUpdate = false, isHydrating && 0 !== (workInProgress2.flags & 1048576) && pushTreeId(workInProgress2, treeForkCount, workInProgress2.index);
        workInProgress2.lanes = 0;
        switch (workInProgress2.tag) {
          case 16:
            a: {
              var props = workInProgress2.pendingProps;
              current = resolveLazy(workInProgress2.elementType);
              workInProgress2.type = current;
              if ("function" === typeof current)
                shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress2.tag = 1, workInProgress2 = updateClassComponent(
                  null,
                  workInProgress2,
                  current,
                  props,
                  renderLanes2
                )) : (workInProgress2.tag = 0, workInProgress2 = updateFunctionComponent(
                  null,
                  workInProgress2,
                  current,
                  props,
                  renderLanes2
                ));
              else {
                if (void 0 !== current && null !== current) {
                  var $$typeof = current.$$typeof;
                  if ($$typeof === REACT_FORWARD_REF_TYPE) {
                    workInProgress2.tag = 11;
                    workInProgress2 = updateForwardRef(
                      null,
                      workInProgress2,
                      current,
                      props,
                      renderLanes2
                    );
                    break a;
                  } else if ($$typeof === REACT_MEMO_TYPE) {
                    workInProgress2.tag = 14;
                    workInProgress2 = updateMemoComponent(
                      null,
                      workInProgress2,
                      current,
                      props,
                      renderLanes2
                    );
                    break a;
                  } else if ($$typeof === REACT_CONTEXT_TYPE) {
                    workInProgress2.tag = 10;
                    workInProgress2.type = current;
                    workInProgress2 = updateContextProvider(
                      null,
                      workInProgress2,
                      renderLanes2
                    );
                    break a;
                  }
                }
                workInProgress2 = getComponentNameFromType(current) || current;
                throw Error(formatProdErrorMessage(306, workInProgress2, ""));
              }
            }
            return workInProgress2;
          case 0:
            return updateFunctionComponent(
              current,
              workInProgress2,
              workInProgress2.type,
              workInProgress2.pendingProps,
              renderLanes2
            );
          case 1:
            return props = workInProgress2.type, $$typeof = resolveClassComponentProps(
              props,
              workInProgress2.pendingProps
            ), updateClassComponent(
              current,
              workInProgress2,
              props,
              $$typeof,
              renderLanes2
            );
          case 3:
            a: {
              pushHostContainer(
                workInProgress2,
                workInProgress2.stateNode.containerInfo
              );
              if (null === current) throw Error(formatProdErrorMessage(387));
              props = workInProgress2.pendingProps;
              var prevState = workInProgress2.memoizedState;
              $$typeof = prevState.element;
              cloneUpdateQueue(current, workInProgress2);
              processUpdateQueue(workInProgress2, props, null, renderLanes2);
              var nextState = workInProgress2.memoizedState;
              props = nextState.cache;
              pushProvider(workInProgress2, CacheContext, props);
              props !== prevState.cache && propagateContextChanges(
                workInProgress2,
                [CacheContext],
                renderLanes2,
                true
              );
              suspendIfUpdateReadFromEntangledAsyncAction();
              props = nextState.element;
              if (prevState.isDehydrated)
                if (prevState = {
                  element: props,
                  isDehydrated: false,
                  cache: nextState.cache
                }, workInProgress2.updateQueue.baseState = prevState, workInProgress2.memoizedState = prevState, workInProgress2.flags & 256) {
                  workInProgress2 = mountHostRootWithoutHydrating(
                    current,
                    workInProgress2,
                    props,
                    renderLanes2
                  );
                  break a;
                } else if (props !== $$typeof) {
                  $$typeof = createCapturedValueAtFiber(
                    Error(formatProdErrorMessage(424)),
                    workInProgress2
                  );
                  queueHydrationError($$typeof);
                  workInProgress2 = mountHostRootWithoutHydrating(
                    current,
                    workInProgress2,
                    props,
                    renderLanes2
                  );
                  break a;
                } else {
                  current = workInProgress2.stateNode.containerInfo;
                  switch (current.nodeType) {
                    case 9:
                      current = current.body;
                      break;
                    default:
                      current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
                  }
                  nextHydratableInstance = getNextHydratable(current.firstChild);
                  hydrationParentFiber = workInProgress2;
                  isHydrating = true;
                  hydrationErrors = null;
                  rootOrSingletonContext = true;
                  renderLanes2 = mountChildFibers(
                    workInProgress2,
                    null,
                    props,
                    renderLanes2
                  );
                  for (workInProgress2.child = renderLanes2; renderLanes2; )
                    renderLanes2.flags = renderLanes2.flags & -3 | 134221824, renderLanes2 = renderLanes2.sibling;
                }
              else {
                resetHydrationState();
                if (props === $$typeof) {
                  workInProgress2 = bailoutOnAlreadyFinishedWork(
                    current,
                    workInProgress2,
                    renderLanes2
                  );
                  break a;
                }
                reconcileChildren(current, workInProgress2, props, renderLanes2);
              }
              workInProgress2 = workInProgress2.child;
            }
            return workInProgress2;
          case 26:
            return markRef(current, workInProgress2), null === current ? (renderLanes2 = getResource(
              workInProgress2.type,
              null,
              workInProgress2.pendingProps,
              null
            )) ? workInProgress2.memoizedState = renderLanes2 : isHydrating || (workInProgress2.stateNode = createHoistableInstance(
              workInProgress2.type,
              workInProgress2.pendingProps,
              rootInstanceStackCursor.current,
              workInProgress2
            )) : workInProgress2.memoizedState = getResource(
              workInProgress2.type,
              current.memoizedProps,
              workInProgress2.pendingProps,
              current.memoizedState
            ), null;
          case 27:
            return pushHostContext(workInProgress2), null === current && isHydrating && (props = workInProgress2.stateNode = resolveSingletonInstance(
              workInProgress2.type,
              workInProgress2.pendingProps,
              rootInstanceStackCursor.current
            ), hydrationParentFiber = workInProgress2, rootOrSingletonContext = true, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress2.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(
              current,
              workInProgress2,
              workInProgress2.pendingProps.children,
              renderLanes2
            ), markRef(current, workInProgress2), null === current && (workInProgress2.flags |= 4194304), workInProgress2.child;
          case 5:
            if (null === current && isHydrating) {
              if ($$typeof = props = nextHydratableInstance)
                props = canHydrateInstance(
                  props,
                  workInProgress2.type,
                  workInProgress2.pendingProps,
                  rootOrSingletonContext
                ), null !== props ? (workInProgress2.stateNode = props, hydrationParentFiber = workInProgress2, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = false, $$typeof = true) : $$typeof = false;
              $$typeof || throwOnHydrationMismatch(workInProgress2);
            }
            pushHostContext(workInProgress2);
            $$typeof = workInProgress2.type;
            prevState = workInProgress2.pendingProps;
            nextState = null !== current ? current.memoizedProps : null;
            props = prevState.children;
            shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress2.flags |= 32);
            null !== workInProgress2.memoizedState && ($$typeof = renderWithHooks(
              current,
              workInProgress2,
              TransitionAwareHostComponent,
              null,
              null,
              renderLanes2
            ), HostTransitionContext._currentValue = $$typeof);
            markRef(current, workInProgress2);
            reconcileChildren(current, workInProgress2, props, renderLanes2);
            return workInProgress2.child;
          case 6:
            if (null === current && isHydrating) {
              if (current = renderLanes2 = nextHydratableInstance)
                renderLanes2 = canHydrateTextInstance(
                  renderLanes2,
                  workInProgress2.pendingProps,
                  rootOrSingletonContext
                ), null !== renderLanes2 ? (workInProgress2.stateNode = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null, current = true) : current = false;
              current || throwOnHydrationMismatch(workInProgress2);
            }
            return null;
          case 13:
            return updateSuspenseComponent(current, workInProgress2, renderLanes2);
          case 4:
            return pushHostContainer(
              workInProgress2,
              workInProgress2.stateNode.containerInfo
            ), props = workInProgress2.pendingProps, null === current ? workInProgress2.child = reconcileChildFibers(
              workInProgress2,
              null,
              props,
              renderLanes2
            ) : reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
          case 11:
            return updateForwardRef(
              current,
              workInProgress2,
              workInProgress2.type,
              workInProgress2.pendingProps,
              renderLanes2
            );
          case 7:
            return props = workInProgress2.pendingProps, markRef(current, workInProgress2), reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
          case 8:
            return reconcileChildren(
              current,
              workInProgress2,
              workInProgress2.pendingProps.children,
              renderLanes2
            ), workInProgress2.child;
          case 12:
            return reconcileChildren(
              current,
              workInProgress2,
              workInProgress2.pendingProps.children,
              renderLanes2
            ), workInProgress2.child;
          case 10:
            return updateContextProvider(current, workInProgress2, renderLanes2);
          case 9:
            return $$typeof = workInProgress2.type._context, props = workInProgress2.pendingProps.children, prepareToReadContext(workInProgress2), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
          case 14:
            return updateMemoComponent(
              current,
              workInProgress2,
              workInProgress2.type,
              workInProgress2.pendingProps,
              renderLanes2
            );
          case 15:
            return updateSimpleMemoComponent(
              current,
              workInProgress2,
              workInProgress2.type,
              workInProgress2.pendingProps,
              renderLanes2
            );
          case 19:
            return updateSuspenseListComponent(current, workInProgress2, renderLanes2);
          case 31:
            return updateActivityComponent(current, workInProgress2, renderLanes2);
          case 22:
            return updateOffscreenComponent(
              current,
              workInProgress2,
              renderLanes2,
              workInProgress2.pendingProps
            );
          case 24:
            return prepareToReadContext(workInProgress2), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes2), $$typeof = prevState), workInProgress2.memoizedState = { parent: props, cache: $$typeof }, initializeUpdateQueue(workInProgress2), pushProvider(workInProgress2, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes2) && (cloneUpdateQueue(current, workInProgress2), processUpdateQueue(workInProgress2, null, null, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress2.memoizedState, $$typeof.parent !== props ? ($$typeof = { parent: props, cache: props }, workInProgress2.memoizedState = $$typeof, 0 === workInProgress2.lanes && (workInProgress2.memoizedState = workInProgress2.updateQueue.baseState = $$typeof), pushProvider(workInProgress2, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress2, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(
              workInProgress2,
              [CacheContext],
              renderLanes2,
              true
            ))), reconcileChildren(
              current,
              workInProgress2,
              workInProgress2.pendingProps.children,
              renderLanes2
            ), workInProgress2.child;
          case 30:
            return null === workInProgress2.stateNode && (workInProgress2.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null
            }), props = workInProgress2.pendingProps, null != props.name && "auto" !== props.name ? workInProgress2.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress2), null !== current && current.memoizedProps.name !== props.name ? workInProgress2.flags |= 4194816 : markRef(current, workInProgress2), reconcileChildren(current, workInProgress2, props.children, renderLanes2), workInProgress2.child;
          case 29:
            throw workInProgress2.pendingProps;
        }
        throw Error(formatProdErrorMessage(156, workInProgress2.tag));
      }
      function markUpdate(workInProgress2) {
        workInProgress2.flags |= 4;
      }
      function preloadInstanceAndSuspendIfNeeded(workInProgress2, type, oldProps, newProps, renderLanes2) {
        var JSCompiler_temp;
        if (JSCompiler_temp = 0 !== (workInProgress2.mode & 32))
          JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
        if (JSCompiler_temp) {
          if (workInProgress2.flags |= 16777216, (renderLanes2 & 335544128) === renderLanes2)
            if (workInProgress2.stateNode.complete) workInProgress2.flags |= 8192;
            else if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
            else
              throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
        } else workInProgress2.flags &= -16777217;
      }
      function preloadResourceAndSuspendIfNeeded(workInProgress2, resource) {
        if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4))
          workInProgress2.flags &= -16777217;
        else if (workInProgress2.flags |= 16777216, !preloadResource(resource))
          if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
          else
            throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
      }
      function scheduleRetryEffect(workInProgress2, retryQueue) {
        null !== retryQueue && (workInProgress2.flags |= 4);
        workInProgress2.flags & 16384 && (retryQueue = 22 !== workInProgress2.tag ? claimNextRetryLane() : 536870912, workInProgress2.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
      }
      function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
        if (!isHydrating)
          switch (renderState.tailMode) {
            case "visible":
              break;
            case "collapsed":
              for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode; )
                null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
              null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
              break;
            default:
              hasRenderedATailFallback = renderState.tail;
              for (tailNode = null; null !== hasRenderedATailFallback; )
                null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
              null === tailNode ? renderState.tail = null : tailNode.sibling = null;
          }
      }
      function bubbleProperties(completedWork) {
        var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
        if (didBailout)
          for (var child$113 = completedWork.child; null !== child$113; )
            newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 1206910976, subtreeFlags |= child$113.flags & 1206910976, child$113.return = completedWork, child$113 = child$113.sibling;
        else
          for (child$113 = completedWork.child; null !== child$113; )
            newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
        completedWork.subtreeFlags |= subtreeFlags;
        completedWork.childLanes = newChildLanes;
        return didBailout;
      }
      function completeWork(current, workInProgress2, renderLanes2) {
        var newProps = workInProgress2.pendingProps;
        popTreeContext(workInProgress2);
        switch (workInProgress2.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return bubbleProperties(workInProgress2), null;
          case 1:
            return bubbleProperties(workInProgress2), null;
          case 3:
            renderLanes2 = workInProgress2.stateNode;
            newProps = null;
            null !== current && (newProps = current.memoizedState.cache);
            workInProgress2.memoizedState.cache !== newProps && (workInProgress2.flags |= 2048);
            popProvider(CacheContext);
            popHostContainer();
            renderLanes2.pendingContext && (renderLanes2.context = renderLanes2.pendingContext, renderLanes2.pendingContext = null);
            if (null === current || null === current.child)
              popHydrationState(workInProgress2) ? markUpdate(workInProgress2) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress2.flags & 256) || (workInProgress2.flags |= 1024, upgradeHydrationErrorsToRecoverable());
            bubbleProperties(workInProgress2);
            return null;
          case 26:
            var type = workInProgress2.type, nextResource = workInProgress2.memoizedState;
            null === current ? (markUpdate(workInProgress2), null !== nextResource ? (bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
              workInProgress2,
              type,
              null,
              newProps,
              renderLanes2
            ))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
              workInProgress2,
              type,
              current,
              newProps,
              renderLanes2
            ));
            return null;
          case 27:
            popHostContext(workInProgress2);
            renderLanes2 = rootInstanceStackCursor.current;
            type = workInProgress2.type;
            if (null !== current && null != workInProgress2.stateNode)
              current.memoizedProps !== newProps && markUpdate(workInProgress2);
            else {
              if (!newProps) {
                if (null === workInProgress2.stateNode)
                  throw Error(formatProdErrorMessage(166));
                bubbleProperties(workInProgress2);
                workInProgress2.subtreeFlags &= -33554433;
                return null;
              }
              current = contextStackCursor.current;
              popHydrationState(workInProgress2) ? prepareToHydrateHostInstance(workInProgress2, current) : (current = resolveSingletonInstance(type, newProps, renderLanes2), workInProgress2.stateNode = current, markUpdate(workInProgress2));
            }
            bubbleProperties(workInProgress2);
            workInProgress2.subtreeFlags &= -33554433;
            return null;
          case 5:
            popHostContext(workInProgress2);
            type = workInProgress2.type;
            if (null !== current && null != workInProgress2.stateNode)
              current.memoizedProps !== newProps && markUpdate(workInProgress2);
            else {
              if (!newProps) {
                if (null === workInProgress2.stateNode)
                  throw Error(formatProdErrorMessage(166));
                bubbleProperties(workInProgress2);
                workInProgress2.subtreeFlags &= -33554433;
                return null;
              }
              nextResource = contextStackCursor.current;
              if (popHydrationState(workInProgress2))
                prepareToHydrateHostInstance(workInProgress2, nextResource);
              else {
                var ownerDocument = getOwnerDocumentFromRootContainer(
                  rootInstanceStackCursor.current
                );
                switch (nextResource) {
                  case 1:
                    nextResource = ownerDocument.createElementNS(
                      "http://www.w3.org/2000/svg",
                      type
                    );
                    break;
                  case 2:
                    nextResource = ownerDocument.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      type
                    );
                    break;
                  default:
                    switch (type) {
                      case "svg":
                        nextResource = ownerDocument.createElementNS(
                          "http://www.w3.org/2000/svg",
                          type
                        );
                        break;
                      case "math":
                        nextResource = ownerDocument.createElementNS(
                          "http://www.w3.org/1998/Math/MathML",
                          type
                        );
                        break;
                      case "script":
                        nextResource = ownerDocument.createElement("div");
                        nextResource.innerHTML = "<script><\/script>";
                        nextResource = nextResource.removeChild(
                          nextResource.firstChild
                        );
                        break;
                      case "select":
                        nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", {
                          is: newProps.is
                        }) : ownerDocument.createElement("select");
                        newProps.multiple ? nextResource.multiple = true : newProps.size && (nextResource.size = newProps.size);
                        break;
                      default:
                        nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
                    }
                }
                nextResource[internalInstanceKey] = workInProgress2;
                nextResource[internalPropsKey] = newProps;
                a: for (ownerDocument = workInProgress2.child; null !== ownerDocument; ) {
                  if (5 === ownerDocument.tag || 6 === ownerDocument.tag)
                    nextResource.appendChild(ownerDocument.stateNode);
                  else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
                    ownerDocument.child.return = ownerDocument;
                    ownerDocument = ownerDocument.child;
                    continue;
                  }
                  if (ownerDocument === workInProgress2) break a;
                  for (; null === ownerDocument.sibling; ) {
                    if (null === ownerDocument.return || ownerDocument.return === workInProgress2)
                      break a;
                    ownerDocument = ownerDocument.return;
                  }
                  ownerDocument.sibling.return = ownerDocument.return;
                  ownerDocument = ownerDocument.sibling;
                }
                workInProgress2.stateNode = nextResource;
                a: switch (setInitialProperties(nextResource, type, newProps), type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    newProps = !!newProps.autoFocus;
                    break a;
                  case "img":
                    newProps = true;
                    break a;
                  default:
                    newProps = false;
                }
                newProps && markUpdate(workInProgress2);
              }
            }
            bubbleProperties(workInProgress2);
            workInProgress2.subtreeFlags &= -33554433;
            preloadInstanceAndSuspendIfNeeded(
              workInProgress2,
              workInProgress2.type,
              null === current ? null : current.memoizedProps,
              workInProgress2.pendingProps,
              renderLanes2
            );
            return null;
          case 6:
            if (current && null != workInProgress2.stateNode)
              current.memoizedProps !== newProps && markUpdate(workInProgress2);
            else {
              if ("string" !== typeof newProps && null === workInProgress2.stateNode)
                throw Error(formatProdErrorMessage(166));
              current = rootInstanceStackCursor.current;
              if (popHydrationState(workInProgress2)) {
                current = workInProgress2.stateNode;
                renderLanes2 = workInProgress2.memoizedProps;
                newProps = null;
                type = hydrationParentFiber;
                if (null !== type)
                  switch (type.tag) {
                    case 27:
                    case 5:
                      newProps = type.memoizedProps;
                  }
                current[internalInstanceKey] = workInProgress2;
                current = current.nodeValue === renderLanes2 || null !== newProps && true === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes2) ? true : false;
                current || throwOnHydrationMismatch(workInProgress2, true);
              } else
                current = getOwnerDocumentFromRootContainer(current).createTextNode(
                  newProps
                ), current[internalInstanceKey] = workInProgress2, workInProgress2.stateNode = current;
            }
            bubbleProperties(workInProgress2);
            return null;
          case 31:
            renderLanes2 = workInProgress2.memoizedState;
            if (null === current || null !== current.memoizedState) {
              newProps = popHydrationState(workInProgress2);
              if (null !== renderLanes2) {
                if (null === current) {
                  if (!newProps) throw Error(formatProdErrorMessage(318));
                  current = workInProgress2.memoizedState;
                  current = null !== current ? current.dehydrated : null;
                  if (!current) throw Error(formatProdErrorMessage(557));
                  current[internalInstanceKey] = workInProgress2;
                } else
                  resetHydrationState(), 0 === (workInProgress2.flags & 128) && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
                bubbleProperties(workInProgress2);
                current = false;
              } else
                renderLanes2 = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes2), current = true;
              if (!current) {
                if (workInProgress2.flags & 256)
                  return popSuspenseHandler(workInProgress2), workInProgress2;
                popSuspenseHandler(workInProgress2);
                return null;
              }
              if (0 !== (workInProgress2.flags & 128))
                throw Error(formatProdErrorMessage(558));
            }
            bubbleProperties(workInProgress2);
            return null;
          case 13:
            newProps = workInProgress2.memoizedState;
            if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
              type = popHydrationState(workInProgress2);
              if (null !== newProps && null !== newProps.dehydrated) {
                if (null === current) {
                  if (!type) throw Error(formatProdErrorMessage(318));
                  type = workInProgress2.memoizedState;
                  type = null !== type ? type.dehydrated : null;
                  if (!type) throw Error(formatProdErrorMessage(317));
                  type[internalInstanceKey] = workInProgress2;
                } else
                  resetHydrationState(), 0 === (workInProgress2.flags & 128) && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
                bubbleProperties(workInProgress2);
                type = false;
              } else
                type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = true;
              if (!type) {
                if (workInProgress2.flags & 256)
                  return popSuspenseHandler(workInProgress2), workInProgress2;
                popSuspenseHandler(workInProgress2);
                return null;
              }
            }
            popSuspenseHandler(workInProgress2);
            if (0 !== (workInProgress2.flags & 128))
              return workInProgress2.lanes = renderLanes2, workInProgress2;
            renderLanes2 = null !== newProps;
            current = null !== current && null !== current.memoizedState;
            renderLanes2 && (newProps = workInProgress2.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
            renderLanes2 !== current && renderLanes2 && (workInProgress2.child.flags |= 8192);
            scheduleRetryEffect(workInProgress2, workInProgress2.updateQueue);
            bubbleProperties(workInProgress2);
            return null;
          case 4:
            return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress2.stateNode.containerInfo), workInProgress2.flags |= 67108864, bubbleProperties(workInProgress2), null;
          case 10:
            return popProvider(workInProgress2.type), bubbleProperties(workInProgress2), null;
          case 19:
            popSuspenseListContext(workInProgress2);
            newProps = workInProgress2.memoizedState;
            if (null === newProps) return bubbleProperties(workInProgress2), null;
            type = 0 !== (workInProgress2.flags & 128);
            nextResource = newProps.rendering;
            if (null === nextResource)
              if (type) cutOffTailIfNeeded(newProps, false);
              else {
                if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128))
                  for (current = workInProgress2.child; null !== current; ) {
                    nextResource = findFirstSuspended(current);
                    if (null !== nextResource) {
                      workInProgress2.flags |= 128;
                      cutOffTailIfNeeded(newProps, false);
                      current = nextResource.updateQueue;
                      workInProgress2.updateQueue = current;
                      scheduleRetryEffect(workInProgress2, current);
                      workInProgress2.subtreeFlags = 0;
                      current = renderLanes2;
                      for (renderLanes2 = workInProgress2.child; null !== renderLanes2; )
                        resetWorkInProgress(renderLanes2, current), renderLanes2 = renderLanes2.sibling;
                      pushSuspenseListContext(
                        workInProgress2,
                        suspenseStackCursor.current & 1 | 2
                      );
                      isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount);
                      return workInProgress2.child;
                    }
                    current = current.sibling;
                  }
                null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress2.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress2.lanes = 4194304);
              }
            else {
              if (!type)
                if (current = findFirstSuspended(nextResource), null !== current) {
                  if (workInProgress2.flags |= 128, type = true, current = current.updateQueue, workInProgress2.updateQueue = current, scheduleRetryEffect(workInProgress2, current), cutOffTailIfNeeded(newProps, true), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating)
                    return bubbleProperties(workInProgress2), null;
                } else
                  2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes2 && (workInProgress2.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress2.lanes = 4194304);
              newProps.isBackwards ? (nextResource.sibling = workInProgress2.child, workInProgress2.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress2.child = nextResource, newProps.last = nextResource);
            }
            if (null !== newProps.tail) {
              current = newProps.tail;
              a: {
                for (renderLanes2 = current; null !== renderLanes2; ) {
                  if (null !== renderLanes2.alternate) {
                    renderLanes2 = false;
                    break a;
                  }
                  renderLanes2 = renderLanes2.sibling;
                }
                renderLanes2 = true;
              }
              newProps.rendering = current;
              newProps.tail = current.sibling;
              newProps.renderingStartTime = now();
              current.sibling = null;
              nextResource = suspenseStackCursor.current;
              nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
              "visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes2 || isHydrating ? pushSuspenseListContext(workInProgress2, nextResource) : (renderLanes2 = nextResource, push(suspenseHandlerStackCursor, workInProgress2), push(suspenseStackCursor, renderLanes2), null === shellBoundary && (shellBoundary = workInProgress2));
              isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount);
              return current;
            }
            bubbleProperties(workInProgress2);
            return null;
          case 22:
          case 23:
            return popSuspenseHandler(workInProgress2), popHiddenContext(), newProps = null !== workInProgress2.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress2.flags |= 8192) : newProps && (workInProgress2.flags |= 8192), newProps ? 0 !== (renderLanes2 & 536870912) && 0 === (workInProgress2.flags & 128) && (bubbleProperties(workInProgress2), workInProgress2.subtreeFlags & 6 && (workInProgress2.flags |= 8192)) : bubbleProperties(workInProgress2), renderLanes2 = workInProgress2.updateQueue, null !== renderLanes2 && scheduleRetryEffect(workInProgress2, renderLanes2.retryQueue), renderLanes2 = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes2 = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress2.memoizedState && null !== workInProgress2.memoizedState.cachePool && (newProps = workInProgress2.memoizedState.cachePool.pool), newProps !== renderLanes2 && (workInProgress2.flags |= 2048), null !== current && pop(resumedCache), null;
          case 24:
            return renderLanes2 = null, null !== current && (renderLanes2 = current.memoizedState.cache), workInProgress2.memoizedState.cache !== renderLanes2 && (workInProgress2.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress2), null;
          case 25:
            return null;
          case 30:
            return workInProgress2.flags |= 33554432, bubbleProperties(workInProgress2), null;
        }
        throw Error(formatProdErrorMessage(156, workInProgress2.tag));
      }
      function unwindWork(current, workInProgress2) {
        popTreeContext(workInProgress2);
        switch (workInProgress2.tag) {
          case 1:
            return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
          case 3:
            return popProvider(CacheContext), popHostContainer(), current = workInProgress2.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
          case 26:
          case 27:
          case 5:
            return popHostContext(workInProgress2), null;
          case 31:
            if (null !== workInProgress2.memoizedState) {
              popSuspenseHandler(workInProgress2);
              if (null === workInProgress2.alternate)
                throw Error(formatProdErrorMessage(340));
              resetHydrationState();
            }
            current = workInProgress2.flags;
            return current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
          case 13:
            popSuspenseHandler(workInProgress2);
            current = workInProgress2.memoizedState;
            if (null !== current && null !== current.dehydrated) {
              if (null === workInProgress2.alternate)
                throw Error(formatProdErrorMessage(340));
              resetHydrationState();
            }
            current = workInProgress2.flags;
            return current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
          case 19:
            return popSuspenseListContext(workInProgress2), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, current = workInProgress2.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress2.flags |= 4, workInProgress2) : null;
          case 4:
            return popHostContainer(), null;
          case 10:
            return popProvider(workInProgress2.type), null;
          case 22:
          case 23:
            return popSuspenseHandler(workInProgress2), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
          case 24:
            return popProvider(CacheContext), null;
          case 25:
            return null;
          default:
            return null;
        }
      }
      function unwindInterruptedWork(current, interruptedWork) {
        popTreeContext(interruptedWork);
        switch (interruptedWork.tag) {
          case 3:
            popProvider(CacheContext);
            popHostContainer();
            break;
          case 26:
          case 27:
          case 5:
            popHostContext(interruptedWork);
            break;
          case 4:
            popHostContainer();
            break;
          case 31:
            null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
            break;
          case 13:
            popSuspenseHandler(interruptedWork);
            break;
          case 19:
            popSuspenseListContext(interruptedWork);
            break;
          case 10:
            popProvider(interruptedWork.type);
            break;
          case 22:
          case 23:
            popSuspenseHandler(interruptedWork);
            popHiddenContext();
            null !== current && pop(resumedCache);
            break;
          case 24:
            popProvider(CacheContext);
        }
      }
      function commitHookEffectListMount(flags, finishedWork) {
        try {
          var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
          if (null !== lastEffect) {
            var firstEffect = lastEffect.next;
            updateQueue = firstEffect;
            do {
              if ((updateQueue.tag & flags) === flags) {
                lastEffect = void 0;
                var create = updateQueue.create, inst = updateQueue.inst;
                lastEffect = create();
                inst.destroy = lastEffect;
              }
              updateQueue = updateQueue.next;
            } while (updateQueue !== firstEffect);
          }
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
        try {
          var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
          if (null !== lastEffect) {
            var firstEffect = lastEffect.next;
            updateQueue = firstEffect;
            do {
              if ((updateQueue.tag & flags) === flags) {
                var inst = updateQueue.inst, destroy = inst.destroy;
                if (void 0 !== destroy) {
                  inst.destroy = void 0;
                  lastEffect = finishedWork;
                  var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
                  try {
                    destroy_();
                  } catch (error) {
                    captureCommitPhaseError(
                      lastEffect,
                      nearestMountedAncestor,
                      error
                    );
                  }
                }
              }
              updateQueue = updateQueue.next;
            } while (updateQueue !== firstEffect);
          }
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      function commitClassCallbacks(finishedWork) {
        var updateQueue = finishedWork.updateQueue;
        if (null !== updateQueue) {
          var instance = finishedWork.stateNode;
          try {
            commitCallbacks(updateQueue, instance);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
      }
      function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
        instance.props = resolveClassComponentProps(
          current.type,
          current.memoizedProps
        );
        instance.state = current.memoizedState;
        try {
          instance.componentWillUnmount();
        } catch (error) {
          captureCommitPhaseError(current, nearestMountedAncestor, error);
        }
      }
      function safelyAttachRef(current, nearestMountedAncestor) {
        try {
          var ref = current.ref;
          if (null !== ref) {
            switch (current.tag) {
              case 26:
              case 27:
              case 5:
                var instanceToUse = current.stateNode;
                break;
              case 30:
                var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
                if (null === instance.ref || instance.ref.name !== name)
                  instance.ref = createViewTransitionInstance(name);
                instanceToUse = instance.ref;
                break;
              case 7:
                if (null === current.stateNode) {
                  var fragmentInstance = new FragmentInstance(current);
                  traverseVisibleInstancesAndTextInstances(
                    current.child,
                    false,
                    addFragmentHandleToFiber,
                    fragmentInstance,
                    void 0,
                    void 0
                  );
                  current.stateNode = fragmentInstance;
                }
                instanceToUse = current.stateNode;
                break;
              default:
                instanceToUse = current.stateNode;
            }
            "function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
          }
        } catch (error) {
          captureCommitPhaseError(current, nearestMountedAncestor, error);
        }
      }
      function safelyDetachRef(current, nearestMountedAncestor) {
        var ref = current.ref, refCleanup = current.refCleanup;
        if (null !== ref)
          if ("function" === typeof refCleanup)
            try {
              refCleanup();
            } catch (error) {
              captureCommitPhaseError(current, nearestMountedAncestor, error);
            } finally {
              current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
            }
          else if ("function" === typeof ref)
            try {
              ref(null);
            } catch (error$148) {
              captureCommitPhaseError(current, nearestMountedAncestor, error$148);
            }
          else ref.current = null;
      }
      function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
        if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances)
          for (var i = 0; i < parentFragmentInstances.length; i++)
            commitNewChildToFragmentInstance(
              fiber.stateNode,
              parentFragmentInstances[i]
            );
      }
      function commitFragmentInstanceInsertionEffects(fiber) {
        for (var parent = fiber.return; null !== parent; ) {
          isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
          if (isFragmentInstanceHostBoundary(parent)) break;
          parent = parent.return;
        }
      }
      function commitFragmentInstanceDeletionEffects(fiber) {
        for (var parent = fiber.return; null !== parent; ) {
          isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
          if (isFragmentInstanceHostBoundary(parent)) break;
          parent = parent.return;
        }
      }
      function isFragmentInstanceHostBoundary(fiber) {
        return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
      }
      function isFragmentInstanceParent(fiber) {
        return fiber && 7 === fiber.tag && null !== fiber.stateNode;
      }
      function commitHostMount(finishedWork) {
        var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
        try {
          a: switch (type) {
            case "button":
            case "input":
            case "select":
            case "textarea":
              props.autoFocus && instance.focus();
              break a;
            case "img":
              props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
          }
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      function commitHostUpdate(finishedWork, newProps, oldProps) {
        try {
          var domElement = finishedWork.stateNode;
          updateProperties(domElement, finishedWork.type, oldProps, newProps);
          domElement[internalPropsKey] = newProps;
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      function isHostParent(fiber) {
        return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
      }
      function getHostSibling(fiber) {
        a: for (; ; ) {
          for (; null === fiber.sibling; ) {
            if (null === fiber.return || isHostParent(fiber.return)) return null;
            fiber = fiber.return;
          }
          fiber.sibling.return = fiber.return;
          for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag; ) {
            if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
            if (fiber.flags & 2) continue a;
            if (null === fiber.child || 4 === fiber.tag) continue a;
            else fiber.child.return = fiber, fiber = fiber.child;
          }
          if (!(fiber.flags & 2)) return fiber.stateNode;
        }
      }
      function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
        var tag = node.tag;
        if (5 === tag || 6 === tag)
          tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = true;
        else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node))
          for (insertOrAppendPlacementNodeIntoContainer(
            node,
            before,
            parent,
            parentFragmentInstances
          ), node = node.sibling; null !== node; )
            insertOrAppendPlacementNodeIntoContainer(
              node,
              before,
              parent,
              parentFragmentInstances
            ), node = node.sibling;
      }
      function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
        var tag = node.tag;
        if (5 === tag || 6 === tag)
          tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = true;
        else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node))
          for (insertOrAppendPlacementNode(
            node,
            before,
            parent,
            parentFragmentInstances
          ), node = node.sibling; null !== node; )
            insertOrAppendPlacementNode(
              node,
              before,
              parent,
              parentFragmentInstances
            ), node = node.sibling;
      }
      function commitHostSingletonAcquisition(finishedWork) {
        var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
        try {
          for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length; )
            singleton.removeAttributeNode(attributes[0]);
          setInitialProperties(singleton, type, props);
          singleton[internalInstanceKey] = finishedWork;
          singleton[internalPropsKey] = props;
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      var shouldStartViewTransition = false;
      var appearingViewTransitions = null;
      function trackEnterViewTransitions(placement) {
        if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432))
          shouldStartViewTransition = true;
      }
      var viewTransitionCancelableChildren = null;
      function pushViewTransitionCancelableScope() {
        var prevChildren = viewTransitionCancelableChildren;
        viewTransitionCancelableChildren = null;
        return prevChildren;
      }
      var viewTransitionHostInstanceIdx = 0;
      function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
        viewTransitionHostInstanceIdx = 0;
        return applyViewTransitionToHostInstancesRecursive(
          fiber.child,
          name,
          className,
          collectMeasurements,
          stopAtNestedViewTransitions
        );
      }
      function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
        for (var inViewport = false; null !== child; ) {
          if (5 === child.tag) {
            var instance = child.stateNode;
            if (null !== collectMeasurements) {
              var measurement = measureInstance(instance);
              collectMeasurements.push(measurement);
              measurement.view && (inViewport = true);
            } else
              inViewport || measureInstance(instance).view && (inViewport = true);
            shouldStartViewTransition = true;
            applyViewTransitionName(
              instance,
              0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx,
              className
            );
            viewTransitionHostInstanceIdx++;
          } else if (22 !== child.tag || null === child.memoizedState)
            30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(
              child.child,
              name,
              className,
              collectMeasurements,
              stopAtNestedViewTransitions
            ) && (inViewport = true);
          child = child.sibling;
        }
        return inViewport;
      }
      function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
        for (; null !== child; ) {
          if (5 === child.tag)
            restoreViewTransitionName(child.stateNode, child.memoizedProps);
          else if (22 !== child.tag || null === child.memoizedState)
            30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(
              child.child,
              stopAtNestedViewTransitions
            );
          child = child.sibling;
        }
      }
      function commitAppearingPairViewTransitions(placement) {
        if (0 !== (placement.subtreeFlags & 18874368))
          for (placement = placement.child; null !== placement; ) {
            if (22 !== placement.tag || null === placement.memoizedState) {
              if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
                var props = placement.memoizedProps;
                if (null == props.name || "auto" === props.name)
                  throw Error(formatProdErrorMessage(544));
                var name = props.name;
                props = getViewTransitionClassName(props.default, props.share);
                "none" !== props && (applyViewTransitionToHostInstances(
                  placement,
                  name,
                  props,
                  null,
                  false
                ) || restoreViewTransitionOnHostInstances(placement.child, false));
              }
            }
            placement = placement.sibling;
          }
      }
      function commitEnterViewTransitions(placement, gesture) {
        if (30 === placement.tag) {
          var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
            props.default,
            state.paired ? props.share : props.enter
          );
          "none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, false) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, false) : commitAppearingPairViewTransitions(placement);
        } else if (0 !== (placement.subtreeFlags & 33554432))
          for (placement = placement.child; null !== placement; )
            commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
        else commitAppearingPairViewTransitions(placement);
      }
      function commitDeletedPairViewTransitions(deletion) {
        if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
          var pairs = appearingViewTransitions;
          if (0 !== (deletion.subtreeFlags & 18874368))
            for (deletion = deletion.child; null !== deletion; ) {
              if (22 !== deletion.tag || null === deletion.memoizedState) {
                if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
                  var props = deletion.memoizedProps, name = props.name;
                  if (null != name && "auto" !== name) {
                    var pair = pairs.get(name);
                    if (void 0 !== pair) {
                      var className = getViewTransitionClassName(
                        props.default,
                        props.share
                      );
                      "none" !== className && (applyViewTransitionToHostInstances(
                        deletion,
                        name,
                        className,
                        null,
                        false
                      ) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, false));
                      pairs.delete(name);
                      if (0 === pairs.size) break;
                    }
                  }
                }
                commitDeletedPairViewTransitions(deletion);
              }
              deletion = deletion.sibling;
            }
        }
      }
      function commitExitViewTransitions(deletion) {
        if (30 === deletion.tag) {
          var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(
            props.default,
            void 0 !== pair ? props.share : props.exit
          );
          "none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, false) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, false));
          null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
        } else if (0 !== (deletion.subtreeFlags & 33554432))
          for (deletion = deletion.child; null !== deletion; )
            commitExitViewTransitions(deletion), deletion = deletion.sibling;
        else
          null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
      }
      function commitNestedViewTransitions(changedParent) {
        for (changedParent = changedParent.child; null !== changedParent; ) {
          if (30 === changedParent.tag) {
            var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
            props = getViewTransitionClassName(props.default, props.update);
            changedParent.flags &= -5;
            "none" !== props && applyViewTransitionToHostInstances(
              changedParent,
              name,
              props,
              changedParent.memoizedState = [],
              false
            );
          } else
            0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
          changedParent = changedParent.sibling;
        }
      }
      function restorePairedViewTransitions(parent) {
        if (0 !== (parent.subtreeFlags & 18874368))
          for (parent = parent.child; null !== parent; ) {
            if (22 !== parent.tag || null === parent.memoizedState) {
              if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
                var instance = parent.stateNode;
                null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, false));
              }
              restorePairedViewTransitions(parent);
            }
            parent = parent.sibling;
          }
      }
      function restoreEnterOrExitViewTransitions(fiber) {
        if (30 === fiber.tag)
          fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, false), restorePairedViewTransitions(fiber);
        else if (0 !== (fiber.subtreeFlags & 33554432))
          for (fiber = fiber.child; null !== fiber; )
            restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
        else restorePairedViewTransitions(fiber);
      }
      function restoreNestedViewTransitions(changedParent) {
        for (changedParent = changedParent.child; null !== changedParent; )
          30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, false) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
      }
      function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
        for (var inViewport = false; null !== child; ) {
          if (5 === child.tag) {
            var instance = child.stateNode;
            if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
              var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
              if (previousMeasurement.view || nextMeasurement.view) inViewport = true;
              var JSCompiler_temp;
              if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4))
                if (nextMeasurement.clip) JSCompiler_temp = true;
                else {
                  JSCompiler_temp = previousMeasurement.rect;
                  var newRect = nextMeasurement.rect;
                  JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
                }
              JSCompiler_temp && (parentViewTransition.flags |= 4);
              nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
              nextMeasurement && (parentViewTransition.flags |= 32);
            } else parentViewTransition.flags |= 32;
            0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(
              instance,
              0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx,
              className
            );
            inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(
              instance,
              0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx,
              child.memoizedProps
            ));
            viewTransitionHostInstanceIdx++;
          } else if (22 !== child.tag || null === child.memoizedState)
            30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(
              parentViewTransition,
              child.child,
              newName,
              oldName,
              className,
              previousMeasurements,
              stopAtNestedViewTransitions
            ) && (inViewport = true);
          child = child.sibling;
        }
        return inViewport;
      }
      function measureNestedViewTransitions(changedParent, gesture) {
        for (changedParent = changedParent.child; null !== changedParent; ) {
          if (30 === changedParent.tag) {
            var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
            if (gesture) {
              state = state.clones;
              var previousMeasurements = null === state ? null : state.map(measureClonedInstance);
            } else
              previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
            state = changedParent;
            var child = changedParent.child;
            viewTransitionHostInstanceIdx = 0;
            name = measureViewTransitionHostInstancesRecursive(
              state,
              child,
              name,
              name,
              className,
              previousMeasurements,
              false
            );
            0 !== (changedParent.flags & 4) && name && (gesture || scheduleViewTransitionEvent(changedParent, props.onUpdate));
          } else
            0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent, gesture);
          changedParent = changedParent.sibling;
        }
      }
      var offscreenSubtreeIsHidden = false;
      var offscreenSubtreeWasHidden = false;
      var offscreenDirectParentIsHidden = false;
      var needsFormReset = false;
      var PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set;
      var nextEffect = null;
      var viewTransitionContextChanged = false;
      var inUpdateViewTransition = false;
      var rootViewTransitionAffected = false;
      var rootViewTransitionNameCanceled = false;
      function commitBeforeMutationEffects(root2, firstChild, committedLanes) {
        root2 = root2.containerInfo;
        eventsEnabled = _enabled;
        root2 = getActiveElementDeep(root2);
        if (hasSelectionCapabilities(root2)) {
          if ("selectionStart" in root2)
            var JSCompiler_temp = {
              start: root2.selectionStart,
              end: root2.selectionEnd
            };
          else
            a: {
              JSCompiler_temp = (JSCompiler_temp = root2.ownerDocument) && JSCompiler_temp.defaultView || window;
              var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
              if (selection && 0 !== selection.rangeCount) {
                JSCompiler_temp = selection.anchorNode;
                var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
                selection = selection.focusOffset;
                try {
                  JSCompiler_temp.nodeType, focusNode.nodeType;
                } catch (e$21) {
                  JSCompiler_temp = null;
                  break a;
                }
                var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root2, parentNode = null;
                b: for (; ; ) {
                  for (var next; ; ) {
                    node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
                    node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
                    3 === node.nodeType && (length += node.nodeValue.length);
                    if (null === (next = node.firstChild)) break;
                    parentNode = node;
                    node = next;
                  }
                  for (; ; ) {
                    if (node === root2) break b;
                    parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
                    parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
                    if (null !== (next = node.nextSibling)) break;
                    node = parentNode;
                    parentNode = node.parentNode;
                  }
                  node = next;
                }
                JSCompiler_temp = -1 === start || -1 === end ? null : { start, end };
              } else JSCompiler_temp = null;
            }
          JSCompiler_temp = JSCompiler_temp || { start: 0, end: 0 };
        } else JSCompiler_temp = null;
        selectionInformation = { focusedElem: root2, selectionRange: JSCompiler_temp };
        _enabled = false;
        committedLanes = (committedLanes & 335544064) === committedLanes;
        nextEffect = firstChild;
        for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect; ) {
          root2 = nextEffect;
          if (committedLanes && (JSCompiler_temp = root2.deletions, null !== JSCompiler_temp))
            for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++)
              committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
          if (null === root2.alternate && 0 !== (root2.flags & 2))
            committedLanes && trackEnterViewTransitions(root2), commitBeforeMutationEffects_complete(committedLanes);
          else {
            if (22 === root2.tag) {
              if (JSCompiler_temp = root2.alternate, null !== root2.memoizedState) {
                null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
                commitBeforeMutationEffects_complete(committedLanes);
                continue;
              } else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
                committedLanes && trackEnterViewTransitions(root2);
                commitBeforeMutationEffects_complete(committedLanes);
                continue;
              }
            }
            JSCompiler_temp = root2.child;
            0 !== (root2.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root2, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root2), commitBeforeMutationEffects_complete(committedLanes));
          }
        }
        appearingViewTransitions = null;
      }
      function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
        for (; null !== nextEffect; ) {
          var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
          switch (fiber.tag) {
            case 0:
            case 11:
            case 15:
              break;
            case 1:
              if (0 !== (flags & 1024) && null !== current) {
                isViewTransitionEligible = void 0;
                flags = current.memoizedProps;
                current = current.memoizedState;
                var instance = fiber.stateNode;
                try {
                  var resolvedPrevProps = resolveClassComponentProps(
                    fiber.type,
                    flags
                  );
                  isViewTransitionEligible = instance.getSnapshotBeforeUpdate(
                    resolvedPrevProps,
                    current
                  );
                  instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
                } catch (error) {
                  captureCommitPhaseError(fiber, fiber.return, error);
                }
              }
              break;
            case 3:
              if (0 !== (flags & 1024)) {
                if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible)
                  clearContainerSparingly(current);
                else if (1 === isViewTransitionEligible)
                  switch (current.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      clearContainerSparingly(current);
                      break;
                    default:
                      current.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            case 30:
              isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(
                current.memoizedProps,
                current.stateNode
              ), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(
                current,
                isViewTransitionEligible,
                flags,
                current.memoizedState = [],
                true
              ));
              break;
            default:
              if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
          }
          current = fiber.sibling;
          if (null !== current) {
            current.return = fiber.return;
            nextEffect = current;
            break;
          }
          nextEffect = fiber.return;
        }
      }
      function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
        var flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 15:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            flags & 4 && commitHookEffectListMount(5, finishedWork);
            break;
          case 1:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            if (flags & 4)
              if (finishedRoot = finishedWork.stateNode, null === current)
                try {
                  finishedRoot.componentDidMount();
                } catch (error) {
                  captureCommitPhaseError(finishedWork, finishedWork.return, error);
                }
              else {
                var prevProps = resolveClassComponentProps(
                  finishedWork.type,
                  current.memoizedProps
                );
                current = current.memoizedState;
                try {
                  finishedRoot.componentDidUpdate(
                    prevProps,
                    current,
                    finishedRoot.__reactInternalSnapshotBeforeUpdate
                  );
                } catch (error$146) {
                  captureCommitPhaseError(
                    finishedWork,
                    finishedWork.return,
                    error$146
                  );
                }
              }
            flags & 64 && commitClassCallbacks(finishedWork);
            flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 3:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
              current = null;
              if (null !== finishedWork.child)
                switch (finishedWork.child.tag) {
                  case 27:
                  case 5:
                    current = finishedWork.child.stateNode;
                    break;
                  case 1:
                    current = finishedWork.child.stateNode;
                }
              try {
                commitCallbacks(finishedRoot, current);
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            }
            break;
          case 27:
            null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
          case 26:
          case 5:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            null === current && flags & 4 && commitHostMount(finishedWork);
            flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 12:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            break;
          case 31:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
            break;
          case 13:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
            flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(
              null,
              finishedWork
            ), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
            break;
          case 22:
            flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
            if (!flags) {
              var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
              current = offscreenSubtreeIsHidden;
              prevProps = offscreenSubtreeWasHidden;
              offscreenSubtreeIsHidden = flags;
              (offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                flags
              )) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
              offscreenSubtreeIsHidden = current;
              offscreenSubtreeWasHidden = prevProps;
            }
            break;
          case 30:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
            flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 7:
            flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
          default:
            recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        }
      }
      function hideOrUnhideAllChildren(parentFiber, isHidden) {
        for (parentFiber = parentFiber.child; null !== parentFiber; )
          hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
      }
      function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
        switch (fiber.tag) {
          case 5:
          case 26:
            try {
              var instance = fiber.stateNode;
              if (isHidden) {
                var style2 = instance.style;
                "function" === typeof style2.setProperty ? style2.setProperty("display", "none", "important") : style2.display = "none";
              } else {
                var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
                instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
              }
            } catch (error) {
              captureCommitPhaseError(fiber, fiber.return, error);
            }
            hideOrUnhideNearestPortals(fiber, isHidden);
            break;
          case 6:
            try {
              fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = true;
            } catch (error) {
              captureCommitPhaseError(fiber, fiber.return, error);
            }
            break;
          case 18:
            try {
              var instance$jscomp$1 = fiber.stateNode;
              isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, true) : hideOrUnhideDehydratedBoundary(fiber.stateNode, false);
            } catch (error) {
              captureCommitPhaseError(fiber, fiber.return, error);
            }
            break;
          case 22:
          case 23:
            null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
            break;
          default:
            hideOrUnhideAllChildren(fiber, isHidden);
        }
      }
      function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
        if (parentFiber.subtreeFlags & 67108864)
          for (parentFiber = parentFiber.child; null !== parentFiber; ) {
            a: {
              var fiber = parentFiber, isHidden = isHidden$jscomp$0;
              switch (fiber.tag) {
                case 4:
                  hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
                  break a;
                case 22:
                  null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
                  break a;
                default:
                  hideOrUnhideNearestPortals(fiber, isHidden);
              }
            }
            parentFiber = parentFiber.sibling;
          }
      }
      function detachFiberAfterEffects(fiber) {
        var alternate = fiber.alternate;
        null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
        fiber.child = null;
        fiber.deletions = null;
        fiber.sibling = null;
        5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
        fiber.stateNode = null;
        fiber.return = null;
        fiber.dependencies = null;
        fiber.memoizedProps = null;
        fiber.memoizedState = null;
        fiber.pendingProps = null;
        fiber.stateNode = null;
        fiber.updateQueue = null;
      }
      var hostParent = null;
      var hostParentIsContainer = false;
      function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
        for (parent = parent.child; null !== parent; )
          commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
      }
      function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
        if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount)
          try {
            injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
          } catch (err) {
          }
        switch (deletedFiber.tag) {
          case 26:
            offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
            break;
          case 27:
            offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
            commitFragmentInstanceDeletionEffects(deletedFiber);
            var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
            isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = false);
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            releaseSingletonInstance(
              deletedFiber.stateNode,
              deletedFiber.type,
              deletedFiber.memoizedProps
            );
            hostParent = prevHostParent;
            hostParentIsContainer = prevHostParentIsContainer;
            break;
          case 5:
            offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
          case 6:
            6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
            prevHostParent = hostParent;
            prevHostParentIsContainer = hostParentIsContainer;
            hostParent = null;
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            hostParent = prevHostParent;
            hostParentIsContainer = prevHostParentIsContainer;
            if (null !== hostParent)
              if (hostParentIsContainer)
                try {
                  (9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = true;
                } catch (error) {
                  captureCommitPhaseError(
                    deletedFiber,
                    nearestMountedAncestor,
                    error
                  );
                }
              else
                try {
                  hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = true;
                } catch (error) {
                  captureCommitPhaseError(
                    deletedFiber,
                    nearestMountedAncestor,
                    error
                  );
                }
            break;
          case 18:
            null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(
              9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot,
              deletedFiber.stateNode
            ), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
            break;
          case 4:
            prevHostParent = hostParent;
            prevHostParentIsContainer = hostParentIsContainer;
            hostParent = deletedFiber.stateNode.containerInfo;
            hostParentIsContainer = true;
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            hostParent = prevHostParent;
            hostParentIsContainer = prevHostParentIsContainer;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
            offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            break;
          case 1:
            offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(
              deletedFiber,
              nearestMountedAncestor,
              prevHostParent
            ));
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            break;
          case 21:
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            break;
          case 22:
            offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            offscreenSubtreeWasHidden = prevHostParent;
            break;
          case 30:
            safelyDetachRef(deletedFiber, nearestMountedAncestor);
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            break;
          case 7:
            offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
            break;
          default:
            recursivelyTraverseDeletionEffects(
              finishedRoot,
              nearestMountedAncestor,
              deletedFiber
            );
        }
      }
      function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
        if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
          finishedRoot = finishedRoot.dehydrated;
          try {
            retryIfBlockedOn(finishedRoot);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
      }
      function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
        if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot))))
          try {
            retryIfBlockedOn(finishedRoot);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
      }
      function getRetryCache(finishedWork) {
        switch (finishedWork.tag) {
          case 31:
          case 13:
          case 19:
            var retryCache = finishedWork.stateNode;
            null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
            return retryCache;
          case 22:
            return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
          default:
            throw Error(formatProdErrorMessage(435, finishedWork.tag));
        }
      }
      function attachSuspenseRetryListeners(finishedWork, wakeables) {
        var retryCache = getRetryCache(finishedWork);
        wakeables.forEach(function(wakeable) {
          if (!retryCache.has(wakeable)) {
            retryCache.add(wakeable);
            var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
            wakeable.then(retry, retry);
          }
        });
      }
      function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
        var deletions = parentFiber.deletions;
        if (null !== deletions)
          for (var i = 0; i < deletions.length; i++) {
            var childToDelete = deletions[i], root2 = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
            a: for (; null !== parent; ) {
              switch (parent.tag) {
                case 27:
                  if (isSingletonScope(parent.type)) {
                    hostParent = parent.stateNode;
                    hostParentIsContainer = false;
                    break a;
                  }
                  break;
                case 5:
                  hostParent = parent.stateNode;
                  hostParentIsContainer = false;
                  break a;
                case 3:
                case 4:
                  hostParent = parent.stateNode.containerInfo;
                  hostParentIsContainer = true;
                  break a;
              }
              parent = parent.return;
            }
            if (null === hostParent) throw Error(formatProdErrorMessage(160));
            commitDeletionEffectsOnFiber(root2, returnFiber, childToDelete);
            hostParent = null;
            hostParentIsContainer = false;
            root2 = childToDelete.alternate;
            null !== root2 && (root2.return = null);
            childToDelete.return = null;
          }
        if (parentFiber.subtreeFlags & 13886)
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
      }
      var currentHoistableRoot = null;
      function commitMutationEffectsOnFiber(finishedWork, root2, lanes) {
        var current = finishedWork.alternate, flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current))
              for (var ii = 0; ii < current.length; ii++) {
                var _eventPayloads$ii2 = current[ii];
                _eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
              }
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
            break;
          case 1:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
            flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root2 = finishedWork.callbacks, null !== root2 && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root2 : lanes.concat(root2))));
            break;
          case 26:
            ii = currentHoistableRoot;
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
            if (flags & 4)
              if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current)
                if (null === lanes)
                  if (null === finishedWork.stateNode)
                    if (offscreenSubtreeIsHidden)
                      finishedWork.stateNode = createHoistableInstance(
                        finishedWork.type,
                        finishedWork.memoizedProps,
                        root2.containerInfo,
                        finishedWork
                      );
                    else {
                      a: {
                        root2 = finishedWork.type;
                        lanes = finishedWork.memoizedProps;
                        flags = ii.ownerDocument || ii;
                        b: switch (root2) {
                          case "title":
                            current = flags.getElementsByTagName("title")[0];
                            if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop"))
                              current = flags.createElement(root2), flags.head.insertBefore(
                                current,
                                flags.querySelector("head > title")
                              );
                            setInitialProperties(current, root2, lanes);
                            current[internalInstanceKey] = finishedWork;
                            markNodeAsHoistable(current);
                            root2 = current;
                            break a;
                          case "link":
                            if (ii = getHydratableHoistableCache(
                              "link",
                              "href",
                              flags
                            ).get(root2 + (lanes.href || ""))) {
                              for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++)
                                if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
                                  ii.splice(_eventPayloads$ii2, 1);
                                  break b;
                                }
                            }
                            current = flags.createElement(root2);
                            setInitialProperties(current, root2, lanes);
                            flags.head.appendChild(current);
                            break;
                          case "meta":
                            if (ii = getHydratableHoistableCache(
                              "meta",
                              "content",
                              flags
                            ).get(root2 + (lanes.content || ""))) {
                              for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++)
                                if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
                                  ii.splice(_eventPayloads$ii2, 1);
                                  break b;
                                }
                            }
                            current = flags.createElement(root2);
                            setInitialProperties(current, root2, lanes);
                            flags.head.appendChild(current);
                            break;
                          default:
                            throw Error(formatProdErrorMessage(468, root2));
                        }
                        current[internalInstanceKey] = finishedWork;
                        markNodeAsHoistable(current);
                        root2 = current;
                      }
                      finishedWork.stateNode = root2;
                    }
                  else
                    offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
                else
                  finishedWork.stateNode = acquireResource(
                    ii,
                    lanes,
                    finishedWork.memoizedProps
                  );
              else
                flags !== lanes ? (null === flags ? (root2 = current.stateNode, null === root2 || offscreenSubtreeWasHidden || root2.parentNode.removeChild(root2)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(
                  finishedWork,
                  finishedWork.memoizedProps,
                  current.memoizedProps
                );
            break;
          case 27:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
            null !== current && flags & 4 && commitHostUpdate(
              finishedWork,
              finishedWork.memoizedProps,
              current.memoizedProps
            );
            break;
          case 5:
            ii = offscreenDirectParentIsHidden;
            offscreenDirectParentIsHidden = false;
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            offscreenDirectParentIsHidden = ii;
            commitReconciliationEffects(finishedWork);
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
            if (finishedWork.flags & 32) {
              root2 = finishedWork.stateNode;
              try {
                setTextContent(root2, ""), viewTransitionMutationContext = true;
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            }
            flags & 4 && null != finishedWork.stateNode && (root2 = finishedWork.memoizedProps, commitHostUpdate(
              finishedWork,
              root2,
              null !== current ? current.memoizedProps : root2
            ));
            flags & 1024 && (needsFormReset = true);
            break;
          case 6:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            if (flags & 4) {
              if (null === finishedWork.stateNode)
                throw Error(formatProdErrorMessage(162));
              root2 = finishedWork.memoizedProps;
              lanes = finishedWork.stateNode;
              try {
                lanes.nodeValue = root2, viewTransitionMutationContext = true;
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            }
            break;
          case 3:
            viewTransitionMutationContext = false;
            tagCaches = null;
            ii = currentHoistableRoot;
            currentHoistableRoot = getHoistableRoot(root2.containerInfo);
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            currentHoistableRoot = ii;
            commitReconciliationEffects(finishedWork);
            if (flags & 4 && null !== current && current.memoizedState.isDehydrated)
              try {
                retryIfBlockedOn(root2.containerInfo);
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            needsFormReset && (needsFormReset = false, recursivelyResetForms(finishedWork));
            viewTransitionMutationContext = false;
            break;
          case 4:
            flags = offscreenDirectParentIsHidden;
            offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
            current = pushMutationContext();
            ii = currentHoistableRoot;
            currentHoistableRoot = getHoistableRoot(
              finishedWork.stateNode.containerInfo
            );
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            currentHoistableRoot = ii;
            viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = true);
            viewTransitionMutationContext = current;
            offscreenDirectParentIsHidden = flags;
            break;
          case 12:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            break;
          case 31:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
            break;
          case 13:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
            flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
            break;
          case 22:
            ii = null !== finishedWork.memoizedState;
            _eventPayloads$ii2 = null !== current && null !== current.memoizedState;
            var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
            offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
            offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
            offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
            offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
            offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
            commitReconciliationEffects(finishedWork);
            flags & 8192 && (root2 = finishedWork.stateNode, root2._visibility = ii ? root2._visibility & -2 : root2._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root2 = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root2, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
            flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (lanes = root2.retryQueue, null !== lanes && (root2.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
            break;
          case 19:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
            break;
          case 30:
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
            flags = pushMutationContext();
            ii = inUpdateViewTransition;
            _eventPayloads$ii2 = (lanes & 335544064) === lanes;
            prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
            inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(
              prevOffscreenSubtreeIsHidden.default,
              prevOffscreenSubtreeIsHidden.update
            );
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
            commitReconciliationEffects(finishedWork);
            _eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
            inUpdateViewTransition = ii;
            viewTransitionMutationContext = flags;
            break;
          case 21:
            break;
          case 7:
            flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
          default:
            recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork);
        }
      }
      function commitReconciliationEffects(finishedWork) {
        var flags = finishedWork.flags;
        if (flags & 2) {
          try {
            for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber; ) {
              if (isHostParent(parentFiber)) {
                hostParentFiber = parentFiber;
                break;
              }
              parentFiber = parentFiber.return;
            }
            parentFiber = null;
            for (var parent = finishedWork.return; null !== parent; ) {
              if (isFragmentInstanceParent(parent)) {
                var fragmentInstance = parent.stateNode;
                null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
              }
              if (isFragmentInstanceHostBoundary(parent)) break;
              parent = parent.return;
            }
            var JSCompiler_inline_result = parentFiber;
            if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
            switch (hostParentFiber.tag) {
              case 27:
                var parent$jscomp$0 = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
                insertOrAppendPlacementNode(
                  finishedWork,
                  before,
                  parent$jscomp$0,
                  JSCompiler_inline_result
                );
                break;
              case 5:
                var parent$149 = hostParentFiber.stateNode;
                hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
                var before$150 = getHostSibling(finishedWork);
                insertOrAppendPlacementNode(
                  finishedWork,
                  before$150,
                  parent$149,
                  JSCompiler_inline_result
                );
                break;
              case 3:
              case 4:
                var parent$151 = hostParentFiber.stateNode.containerInfo, before$152 = getHostSibling(finishedWork);
                insertOrAppendPlacementNodeIntoContainer(
                  finishedWork,
                  before$152,
                  parent$151,
                  JSCompiler_inline_result
                );
                break;
              default:
                throw Error(formatProdErrorMessage(161));
            }
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
          finishedWork.flags &= -3;
        }
        flags & 4096 && (finishedWork.flags &= -4097);
      }
      function recursivelyResetForms(parentFiber) {
        if (parentFiber.subtreeFlags & 1024)
          for (parentFiber = parentFiber.child; null !== parentFiber; ) {
            var fiber = parentFiber;
            recursivelyResetForms(fiber);
            5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = true, fiber.reset(), _enabled = false);
            parentFiber = parentFiber.sibling;
          }
      }
      function recursivelyTraverseAfterMutationEffects(root2, parentFiber) {
        if (parentFiber.subtreeFlags & 9270)
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            commitAfterMutationEffectsOnFiber(parentFiber, root2), parentFiber = parentFiber.sibling;
        else measureNestedViewTransitions(parentFiber, false);
      }
      function commitAfterMutationEffectsOnFiber(finishedWork, root2) {
        var current = finishedWork.alternate;
        if (null === current) commitEnterViewTransitions(finishedWork, false);
        else
          switch (finishedWork.tag) {
            case 3:
              rootViewTransitionNameCanceled = viewTransitionContextChanged = false;
              pushViewTransitionCancelableScope();
              recursivelyTraverseAfterMutationEffects(root2, finishedWork);
              if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
                finishedWork = viewTransitionCancelableChildren;
                if (null !== finishedWork)
                  for (var i = 0; i < finishedWork.length; i += 3) {
                    current = finishedWork[i];
                    var oldName = finishedWork[i + 1];
                    restoreViewTransitionName(current, finishedWork[i + 2]);
                    current = current.ownerDocument.documentElement;
                    null !== current && current.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + oldName + ")"
                      }
                    );
                  }
                finishedWork = root2.containerInfo;
                finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
                null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)"
                  }
                ), finishedWork.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition"
                  }
                ));
                rootViewTransitionNameCanceled = true;
              }
              viewTransitionCancelableChildren = null;
              break;
            case 5:
              recursivelyTraverseAfterMutationEffects(root2, finishedWork);
              break;
            case 4:
              i = viewTransitionContextChanged;
              viewTransitionContextChanged = false;
              recursivelyTraverseAfterMutationEffects(root2, finishedWork);
              viewTransitionContextChanged && (rootViewTransitionAffected = true);
              viewTransitionContextChanged = i;
              break;
            case 22:
              null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, false) : recursivelyTraverseAfterMutationEffects(root2, finishedWork));
              break;
            case 30:
              i = viewTransitionContextChanged;
              oldName = pushViewTransitionCancelableScope();
              viewTransitionContextChanged = false;
              recursivelyTraverseAfterMutationEffects(root2, finishedWork);
              viewTransitionContextChanged && (finishedWork.flags |= 4);
              var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
              root2 = getViewTransitionName(props, state);
              state = getViewTransitionName(current.memoizedProps, state);
              var className = getViewTransitionClassName(props.default, props.update);
              "none" === className ? root2 = false : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root2 = measureViewTransitionHostInstancesRecursive(
                finishedWork,
                current,
                root2,
                state,
                className,
                props,
                true
              ), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
              0 !== (finishedWork.flags & 4) && root2 ? (scheduleViewTransitionEvent(
                finishedWork,
                finishedWork.memoizedProps.onUpdate
              ), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
              viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? true : i;
              break;
            default:
              recursivelyTraverseAfterMutationEffects(root2, finishedWork);
          }
      }
      function recursivelyTraverseLayoutEffects(root2, parentFiber) {
        if (parentFiber.subtreeFlags & 8772)
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            commitLayoutEffectOnFiber(root2, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
      }
      function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
        for (parentFiber = parentFiber.child; null !== parentFiber; ) {
          var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
          switch (finishedWork.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 1:
              safelyDetachRef(finishedWork, finishedWork.return);
              var instance = finishedWork.stateNode;
              "function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(
                finishedWork,
                finishedWork.return,
                instance
              );
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 27:
              0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(
                finishedWork.stateNode,
                finishedWork.type,
                finishedWork.memoizedProps
              );
            case 5:
              safelyDetachRef(finishedWork, finishedWork.return);
              5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 6:
              commitFragmentInstanceDeletionEffects(finishedWork);
              break;
            case 26:
              safelyDetachRef(finishedWork, finishedWork.return);
              instance = finishedWork.stateNode;
              null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 22:
              null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 30:
              safelyDetachRef(finishedWork, finishedWork.return);
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 7:
              safelyDetachRef(finishedWork, finishedWork.return);
            default:
              recursivelyTraverseDisappearLayoutEffects(
                finishedWork,
                layoutEffectTraversalFlags
              );
          }
          parentFiber = parentFiber.sibling;
        }
      }
      function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
        layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
        for (parentFiber = parentFiber.child; null !== parentFiber; ) {
          var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
          switch (finishedWork.tag) {
            case 0:
            case 11:
            case 15:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              commitHookEffectListMount(4, finishedWork);
              break;
            case 1:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              current = finishedWork;
              finishedRoot = current.stateNode;
              if ("function" === typeof finishedRoot.componentDidMount)
                try {
                  finishedRoot.componentDidMount();
                } catch (error) {
                  captureCommitPhaseError(current, current.return, error);
                }
              current = finishedWork;
              finishedRoot = current.updateQueue;
              if (null !== finishedRoot) {
                var instance = current.stateNode;
                try {
                  var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
                  if (null !== hiddenCallbacks)
                    for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++)
                      callCallback(hiddenCallbacks[finishedRoot], instance);
                } catch (error) {
                  captureCommitPhaseError(current, current.return, error);
                }
              }
              includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
              safelyAttachRef(finishedWork, finishedWork.return);
              break;
            case 27:
              0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
            case 5:
              5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
              safelyAttachRef(finishedWork, finishedWork.return);
              break;
            case 6:
              commitFragmentInstanceInsertionEffects(finishedWork);
              break;
            case 26:
              instance = finishedWork.stateNode;
              null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(
                getHoistableRoot(instance.ownerDocument),
                finishedWork.type,
                instance
              );
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
              safelyAttachRef(finishedWork, finishedWork.return);
              break;
            case 12:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              break;
            case 31:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
              break;
            case 13:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
              break;
            case 22:
              null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              safelyAttachRef(finishedWork, finishedWork.return);
              break;
            case 30:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
              safelyAttachRef(finishedWork, finishedWork.return);
              break;
            case 7:
              safelyAttachRef(finishedWork, finishedWork.return);
            default:
              recursivelyTraverseReappearLayoutEffects(
                finishedRoot,
                finishedWork,
                layoutEffectTraversalFlags
              );
          }
          parentFiber = parentFiber.sibling;
        }
      }
      function commitOffscreenPassiveMountEffects(current, finishedWork) {
        var previousCache = null;
        null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
        current = null;
        null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
        current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
      }
      function commitCachePassiveMountEffect(current, finishedWork) {
        current = null;
        null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
        finishedWork = finishedWork.memoizedState.cache;
        finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
      }
      function recursivelyTraversePassiveMountEffects(root2, parentFiber, committedLanes, committedTransitions) {
        var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
        if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256))
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            commitPassiveMountOnFiber(
              root2,
              parentFiber,
              committedLanes,
              committedTransitions
            ), parentFiber = parentFiber.sibling;
        else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
      }
      function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
        var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
        isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
        var flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 15:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            flags & 2048 && commitHookEffectListMount(9, finishedWork);
            break;
          case 1:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            break;
          case 3:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
            flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
            break;
          case 12:
            if (flags & 2048) {
              recursivelyTraversePassiveMountEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions
              );
              flags = finishedWork.stateNode;
              try {
                var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
                "function" === typeof onPostCommit && onPostCommit(
                  id,
                  null === finishedWork.alternate ? "mount" : "update",
                  flags.passiveEffectDuration,
                  -0
                );
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            } else
              recursivelyTraversePassiveMountEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions
              );
            break;
          case 31:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            break;
          case 13:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            break;
          case 23:
            break;
          case 22:
            _finishedWork$memoize2 = finishedWork.stateNode;
            id = finishedWork.alternate;
            null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            ) : recursivelyTraverseAtomicPassiveEffects(
              finishedRoot,
              finishedWork
            )) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            ) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              0 !== (finishedWork.subtreeFlags & 10256) || false
            )));
            flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
            break;
          case 24:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
            break;
          case 30:
            isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, true), restoreViewTransitionOnHostInstances(finishedWork.child, true)));
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
            break;
          default:
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
        }
      }
      function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
        includeWorkInProgressEffects = includeWorkInProgressEffects && (0 !== (parentFiber.subtreeFlags & 10256) || false);
        for (parentFiber = parentFiber.child; null !== parentFiber; ) {
          var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
          switch (finishedWork.tag) {
            case 0:
            case 11:
            case 15:
              recursivelyTraverseReconnectPassiveEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions,
                includeWorkInProgressEffects
              );
              commitHookEffectListMount(8, finishedWork);
              break;
            case 23:
              break;
            case 22:
              var instance = finishedWork.stateNode;
              null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions,
                includeWorkInProgressEffects
              ) : recursivelyTraverseAtomicPassiveEffects(
                finishedRoot,
                finishedWork
              ) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions,
                includeWorkInProgressEffects
              ));
              includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(
                finishedWork.alternate,
                finishedWork
              );
              break;
            case 24:
              recursivelyTraverseReconnectPassiveEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions,
                includeWorkInProgressEffects
              );
              includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
              break;
            default:
              recursivelyTraverseReconnectPassiveEffects(
                finishedRoot,
                finishedWork,
                committedLanes,
                committedTransitions,
                includeWorkInProgressEffects
              );
          }
          parentFiber = parentFiber.sibling;
        }
      }
      function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
        if (parentFiber.subtreeFlags & 10256)
          for (parentFiber = parentFiber.child; null !== parentFiber; ) {
            var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
            switch (finishedWork.tag) {
              case 22:
                recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
                flags & 2048 && commitOffscreenPassiveMountEffects(
                  finishedWork.alternate,
                  finishedWork
                );
                break;
              case 24:
                recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
                flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
                break;
              default:
                recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
            }
            parentFiber = parentFiber.sibling;
          }
      }
      var suspenseyCommitFlag = 8192;
      function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
        if (parentFiber.subtreeFlags & suspenseyCommitFlag)
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            accumulateSuspenseyCommitOnFiber(
              parentFiber,
              committedLanes,
              suspendedState
            ), parentFiber = parentFiber.sibling;
      }
      function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
        switch (fiber.tag) {
          case 26:
            recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            );
            fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(
              suspendedState,
              currentHoistableRoot,
              fiber.memoizedState,
              fiber.memoizedProps
            ) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
            break;
          case 5:
            recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            );
            fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
            break;
          case 3:
          case 4:
            var previousHoistableRoot = currentHoistableRoot;
            currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
            recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            );
            currentHoistableRoot = previousHoistableRoot;
            break;
          case 22:
            null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            ), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            ));
            break;
          case 30:
            if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
              var state = fiber.stateNode;
              state.paired = null;
              null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
              appearingViewTransitions.set(previousHoistableRoot, state);
            }
            recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            );
            break;
          default:
            recursivelyAccumulateSuspenseyCommit(
              fiber,
              committedLanes,
              suspendedState
            );
        }
      }
      function detachAlternateSiblings(parentFiber) {
        var previousFiber = parentFiber.alternate;
        if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
          previousFiber.child = null;
          do
            previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
          while (null !== parentFiber);
        }
      }
      function recursivelyTraversePassiveUnmountEffects(parentFiber) {
        var deletions = parentFiber.deletions;
        if (0 !== (parentFiber.flags & 16)) {
          if (null !== deletions)
            for (var i = 0; i < deletions.length; i++) {
              var childToDelete = deletions[i];
              nextEffect = childToDelete;
              commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
                childToDelete,
                parentFiber
              );
            }
          detachAlternateSiblings(parentFiber);
        }
        if (parentFiber.subtreeFlags & 10256)
          for (parentFiber = parentFiber.child; null !== parentFiber; )
            commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
      }
      function commitPassiveUnmountOnFiber(finishedWork) {
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 15:
            recursivelyTraversePassiveUnmountEffects(finishedWork);
            finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
            break;
          case 3:
            recursivelyTraversePassiveUnmountEffects(finishedWork);
            break;
          case 12:
            recursivelyTraversePassiveUnmountEffects(finishedWork);
            break;
          case 22:
            var instance = finishedWork.stateNode;
            null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
            break;
          default:
            recursivelyTraversePassiveUnmountEffects(finishedWork);
        }
      }
      function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
        var deletions = parentFiber.deletions;
        if (0 !== (parentFiber.flags & 16)) {
          if (null !== deletions)
            for (var i = 0; i < deletions.length; i++) {
              var childToDelete = deletions[i];
              nextEffect = childToDelete;
              commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
                childToDelete,
                parentFiber
              );
            }
          detachAlternateSiblings(parentFiber);
        }
        for (parentFiber = parentFiber.child; null !== parentFiber; ) {
          deletions = parentFiber;
          switch (deletions.tag) {
            case 0:
            case 11:
            case 15:
              commitHookEffectListUnmount(8, deletions, deletions.return);
              recursivelyTraverseDisconnectPassiveEffects(deletions);
              break;
            case 22:
              i = deletions.stateNode;
              i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
              break;
            default:
              recursivelyTraverseDisconnectPassiveEffects(deletions);
          }
          parentFiber = parentFiber.sibling;
        }
      }
      function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
        for (; null !== nextEffect; ) {
          var fiber = nextEffect;
          switch (fiber.tag) {
            case 0:
            case 11:
            case 15:
              commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
              break;
            case 23:
            case 22:
              if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
                var cache = fiber.memoizedState.cachePool.pool;
                null != cache && cache.refCount++;
              }
              break;
            case 24:
              releaseCache(fiber.memoizedState.cache);
          }
          cache = fiber.child;
          if (null !== cache) cache.return = fiber, nextEffect = cache;
          else
            a: for (fiber = deletedSubtreeRoot; null !== nextEffect; ) {
              cache = nextEffect;
              var sibling = cache.sibling, returnFiber = cache.return;
              detachFiberAfterEffects(cache);
              if (cache === fiber) {
                nextEffect = null;
                break a;
              }
              if (null !== sibling) {
                sibling.return = returnFiber;
                nextEffect = sibling;
                break a;
              }
              nextEffect = returnFiber;
            }
        }
      }
      var DefaultAsyncDispatcher = {
        getCacheForType: function(resourceType) {
          var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
          void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
          return cacheForType;
        },
        cacheSignal: function() {
          return readContext(CacheContext).controller.signal;
        }
      };
      var PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map;
      var executionContext = 0;
      var workInProgressRoot = null;
      var workInProgress = null;
      var workInProgressRootRenderLanes = 0;
      var workInProgressSuspendedReason = 0;
      var workInProgressThrownValue = null;
      var workInProgressRootDidSkipSuspendedSiblings = false;
      var workInProgressRootIsPrerendering = false;
      var workInProgressRootDidAttachPingListener = false;
      var entangledRenderLanes = 0;
      var workInProgressRootExitStatus = 0;
      var workInProgressRootSkippedLanes = 0;
      var workInProgressRootInterleavedUpdatedLanes = 0;
      var workInProgressRootPingedLanes = 0;
      var workInProgressDeferredLane = 0;
      var workInProgressSuspendedRetryLanes = 0;
      var workInProgressRootConcurrentErrors = null;
      var workInProgressRootRecoverableErrors = null;
      var workInProgressRootDidIncludeRecursiveRenderUpdate = false;
      var globalMostRecentFallbackTime = 0;
      var globalMostRecentTransitionTime = 0;
      var workInProgressRootRenderTargetTime = Infinity;
      var workInProgressTransitions = null;
      var legacyErrorBoundariesThatAlreadyFailed = null;
      var pendingEffectsStatus = 0;
      var pendingEffectsRoot = null;
      var pendingFinishedWork = null;
      var pendingEffectsLanes = 0;
      var pendingEffectsRemainingLanes = 0;
      var pendingPassiveTransitions = null;
      var pendingRecoverableErrors = null;
      var pendingViewTransition = null;
      var pendingViewTransitionEvents = null;
      var pendingTransitionTypes = null;
      var nestedUpdateCount = 0;
      var rootWithNestedUpdates = null;
      function requestUpdateLane() {
        return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
      }
      function requestDeferredLane() {
        if (0 === workInProgressDeferredLane)
          if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
            var lane = nextTransitionDeferredLane;
            nextTransitionDeferredLane <<= 1;
            0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
            workInProgressDeferredLane = lane;
          } else workInProgressDeferredLane = 536870912;
        lane = suspenseHandlerStackCursor.current;
        null !== lane && (lane.flags |= 32);
        return workInProgressDeferredLane;
      }
      function scheduleViewTransitionEvent(fiber, callback) {
        if (null != callback) {
          var state = fiber.stateNode, instance = state.ref;
          null === instance && (instance = state.ref = createViewTransitionInstance(
            getViewTransitionName(fiber.memoizedProps, state)
          ));
          null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
          pendingViewTransitionEvents.push(callback.bind(null, instance));
        }
      }
      function scheduleUpdateOnFiber(root2, fiber, lane) {
        if (root2 === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
          prepareFreshStack(root2, 0), markRootSuspended(
            root2,
            workInProgressRootRenderLanes,
            workInProgressDeferredLane,
            false
          );
        markRootUpdated$1(root2, lane);
        if (0 === (executionContext & 2) || root2 !== workInProgressRoot)
          root2 === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(
            root2,
            workInProgressRootRenderLanes,
            workInProgressDeferredLane,
            false
          )), ensureRootIsScheduled(root2);
      }
      function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
        if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
        var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, true), renderWasConcurrent = shouldTimeSlice;
        do {
          if (0 === exitStatus) {
            workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, false);
            break;
          } else {
            forceSync = root$jscomp$0.current.alternate;
            if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
              exitStatus = renderRootSync(root$jscomp$0, lanes, false);
              renderWasConcurrent = false;
              continue;
            }
            if (2 === exitStatus) {
              renderWasConcurrent = lanes;
              if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent)
                var JSCompiler_inline_result = 0;
              else
                JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
              if (0 !== JSCompiler_inline_result) {
                lanes = JSCompiler_inline_result;
                a: {
                  var root2 = root$jscomp$0;
                  exitStatus = workInProgressRootConcurrentErrors;
                  var wasRootDehydrated = root2.current.memoizedState.isDehydrated;
                  wasRootDehydrated && (prepareFreshStack(root2, JSCompiler_inline_result).flags |= 256);
                  JSCompiler_inline_result = renderRootSync(
                    root2,
                    JSCompiler_inline_result,
                    false
                  );
                  if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
                    if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
                      root2.errorRecoveryDisabledLanes |= renderWasConcurrent;
                      workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
                      exitStatus = 4;
                      break a;
                    }
                    renderWasConcurrent = workInProgressRootRecoverableErrors;
                    workInProgressRootRecoverableErrors = exitStatus;
                    null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(
                      workInProgressRootRecoverableErrors,
                      renderWasConcurrent
                    ));
                  }
                  exitStatus = JSCompiler_inline_result;
                }
                renderWasConcurrent = false;
                if (2 !== exitStatus) continue;
              }
            }
            if (1 === exitStatus) {
              prepareFreshStack(root$jscomp$0, 0);
              markRootSuspended(root$jscomp$0, lanes, 0, true);
              break;
            }
            a: {
              shouldTimeSlice = root$jscomp$0;
              renderWasConcurrent = exitStatus;
              switch (renderWasConcurrent) {
                case 0:
                case 1:
                  throw Error(formatProdErrorMessage(345));
                case 4:
                  if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes)
                    break;
                case 6:
                  markRootSuspended(
                    shouldTimeSlice,
                    lanes,
                    workInProgressDeferredLane,
                    !workInProgressRootDidSkipSuspendedSiblings
                  );
                  break a;
                case 2:
                  workInProgressRootRecoverableErrors = null;
                  break;
                case 3:
                case 5:
                  break;
                default:
                  throw Error(formatProdErrorMessage(329));
              }
              if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
                markRootSuspended(
                  shouldTimeSlice,
                  lanes,
                  workInProgressDeferredLane,
                  !workInProgressRootDidSkipSuspendedSiblings
                );
                if (0 !== getNextLanes(shouldTimeSlice, 0, true)) break a;
                pendingEffectsLanes = lanes;
                shouldTimeSlice.timeoutHandle = scheduleTimeout(
                  completeRootWhenReady.bind(
                    null,
                    shouldTimeSlice,
                    forceSync,
                    workInProgressRootRecoverableErrors,
                    workInProgressTransitions,
                    workInProgressRootDidIncludeRecursiveRenderUpdate,
                    lanes,
                    workInProgressDeferredLane,
                    workInProgressRootInterleavedUpdatedLanes,
                    workInProgressSuspendedRetryLanes,
                    workInProgressRootDidSkipSuspendedSiblings,
                    renderWasConcurrent,
                    "Throttled",
                    -0,
                    0
                  ),
                  exitStatus
                );
                break a;
              }
              completeRootWhenReady(
                shouldTimeSlice,
                forceSync,
                workInProgressRootRecoverableErrors,
                workInProgressTransitions,
                workInProgressRootDidIncludeRecursiveRenderUpdate,
                lanes,
                workInProgressDeferredLane,
                workInProgressRootInterleavedUpdatedLanes,
                workInProgressSuspendedRetryLanes,
                workInProgressRootDidSkipSuspendedSiblings,
                renderWasConcurrent,
                null,
                -0,
                0
              );
            }
          }
          break;
        } while (1);
        ensureRootIsScheduled(root$jscomp$0);
      }
      function completeRootWhenReady(root2, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
        root2.timeoutHandle = -1;
        var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
        suspendedCommitReason = null;
        if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
          if (suspendedCommitReason = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: true,
            waitingForViewTransition: false,
            unsuspend: noop$1
          }, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(
            finishedWork,
            lanes,
            suspendedCommitReason
          ), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root2.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = true, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(
            suspendedCommitReason,
            subtreeFlags
          ), null !== subtreeFlags) {
            pendingEffectsLanes = lanes;
            root2.cancelPendingCommit = subtreeFlags(
              completeRoot.bind(
                null,
                root2,
                finishedWork,
                lanes,
                recoverableErrors,
                transitions,
                didIncludeRenderPhaseUpdate,
                spawnedLane,
                updatedLanes,
                suspendedRetryLanes,
                didSkipSuspendedSiblings,
                exitStatus,
                suspendedCommitReason,
                null,
                completedRenderStartTime,
                completedRenderEndTime
              )
            );
            markRootSuspended(root2, lanes, spawnedLane, !didSkipSuspendedSiblings);
            return;
          }
        }
        completeRoot(
          root2,
          finishedWork,
          lanes,
          recoverableErrors,
          transitions,
          didIncludeRenderPhaseUpdate,
          spawnedLane,
          updatedLanes,
          suspendedRetryLanes,
          didSkipSuspendedSiblings,
          exitStatus,
          suspendedCommitReason
        );
      }
      function isRenderConsistentWithExternalStores(finishedWork) {
        for (var node = finishedWork; ; ) {
          var tag = node.tag;
          if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag)))
            for (var i = 0; i < tag.length; i++) {
              var check = tag[i], getSnapshot = check.getSnapshot;
              check = check.value;
              try {
                if (!objectIs(getSnapshot(), check)) return false;
              } catch (error) {
                return false;
              }
            }
          tag = node.child;
          if (node.subtreeFlags & 16384 && null !== tag)
            tag.return = node, node = tag;
          else {
            if (node === finishedWork) break;
            for (; null === node.sibling; ) {
              if (null === node.return || node.return === finishedWork) return true;
              node = node.return;
            }
            node.sibling.return = node.return;
            node = node.sibling;
          }
        }
        return true;
      }
      function markRootSuspended(root2, suspendedLanes, spawnedLane, didAttemptEntireTree) {
        suspendedLanes = getEntangledLanes(root2, suspendedLanes);
        suspendedLanes &= ~workInProgressRootPingedLanes;
        suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
        root2.suspendedLanes |= suspendedLanes;
        root2.pingedLanes &= ~suspendedLanes;
        didAttemptEntireTree && (root2.warmLanes |= suspendedLanes);
        didAttemptEntireTree = root2.expirationTimes;
        for (var lanes = suspendedLanes; 0 < lanes; ) {
          var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
          didAttemptEntireTree[index$6] = -1;
          lanes &= ~lane;
        }
        0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, suspendedLanes);
      }
      function flushSyncWork$1() {
        return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0, false), false) : true;
      }
      function resetWorkInProgressStack() {
        if (null !== workInProgress) {
          if (0 === workInProgressSuspendedReason)
            var interruptedWork = workInProgress.return;
          else
            interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
          for (; null !== interruptedWork; )
            unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
          workInProgress = null;
        }
      }
      function prepareFreshStack(root2, lanes) {
        var timeoutHandle = root2.timeoutHandle;
        -1 !== timeoutHandle && (root2.timeoutHandle = -1, cancelTimeout(timeoutHandle));
        timeoutHandle = root2.cancelPendingCommit;
        null !== timeoutHandle && (root2.cancelPendingCommit = null, timeoutHandle());
        pendingEffectsLanes = 0;
        resetWorkInProgressStack();
        workInProgressRoot = root2;
        workInProgress = timeoutHandle = createWorkInProgress(root2.current, null);
        workInProgressRootRenderLanes = lanes;
        workInProgressSuspendedReason = 0;
        workInProgressThrownValue = null;
        workInProgressRootDidSkipSuspendedSiblings = false;
        workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes);
        workInProgressRootDidAttachPingListener = false;
        workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
        workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
        workInProgressRootDidIncludeRecursiveRenderUpdate = false;
        entangledRenderLanes = getEntangledLanes(root2, lanes);
        finishQueueingConcurrentUpdates();
        return timeoutHandle;
      }
      function handleThrow(root2, thrownValue) {
        currentlyRenderingFiber = null;
        ReactSharedInternals.H = ContextOnlyDispatcher;
        thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
        workInProgressThrownValue = thrownValue;
        null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(
          root2,
          createCapturedValueAtFiber(thrownValue, root2.current)
        ));
      }
      function shouldRemainOnPreviousScreen() {
        var handler = suspenseHandlerStackCursor.current;
        return null === handler ? true : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? true : false : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : false;
      }
      function pushDispatcher() {
        var prevDispatcher = ReactSharedInternals.H;
        ReactSharedInternals.H = ContextOnlyDispatcher;
        return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
      }
      function pushAsyncDispatcher() {
        var prevAsyncDispatcher = ReactSharedInternals.A;
        ReactSharedInternals.A = DefaultAsyncDispatcher;
        return prevAsyncDispatcher;
      }
      function renderDidSuspendDelayIfPossible() {
        workInProgressRootExitStatus = 4;
        workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = true);
        0 === (workInProgressRootSkippedLanes & 134217727) && 0 === (workInProgressRootInterleavedUpdatedLanes & 134217727) || null === workInProgressRoot || markRootSuspended(
          workInProgressRoot,
          workInProgressRootRenderLanes,
          workInProgressDeferredLane,
          false
        );
      }
      function renderRootSync(root2, lanes, shouldYieldForPrerendering) {
        var prevExecutionContext = executionContext;
        executionContext |= 2;
        var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
        if (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes)
          workInProgressTransitions = null, prepareFreshStack(root2, lanes);
        lanes = false;
        var exitStatus = workInProgressRootExitStatus;
        a: do
          try {
            if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
              var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
              switch (workInProgressSuspendedReason) {
                case 8:
                  resetWorkInProgressStack();
                  exitStatus = 6;
                  break a;
                case 3:
                case 2:
                case 9:
                case 6:
                  null === suspenseHandlerStackCursor.current && (lanes = true);
                  var reason = workInProgressSuspendedReason;
                  workInProgressSuspendedReason = 0;
                  workInProgressThrownValue = null;
                  throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
                  if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
                    exitStatus = 0;
                    break a;
                  }
                  break;
                default:
                  reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
              }
            }
            workLoopSync();
            exitStatus = workInProgressRootExitStatus;
            break;
          } catch (thrownValue$184) {
            handleThrow(root2, thrownValue$184);
          }
        while (1);
        lanes && root2.shellSuspendCounter++;
        lastContextDependency = currentlyRenderingFiber$1 = null;
        executionContext = prevExecutionContext;
        ReactSharedInternals.H = prevDispatcher;
        ReactSharedInternals.A = prevAsyncDispatcher;
        null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
        return exitStatus;
      }
      function workLoopSync() {
        for (; null !== workInProgress; ) performUnitOfWork(workInProgress);
      }
      function renderRootConcurrent(root2, lanes) {
        var prevExecutionContext = executionContext;
        executionContext |= 2;
        var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
        workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root2, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(
          root2,
          lanes
        );
        a: do
          try {
            if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
              lanes = workInProgress;
              var thrownValue = workInProgressThrownValue;
              b: switch (workInProgressSuspendedReason) {
                case 1:
                  workInProgressSuspendedReason = 0;
                  workInProgressThrownValue = null;
                  throwAndUnwindWorkLoop(root2, lanes, thrownValue, 1);
                  break;
                case 2:
                case 9:
                  if (isThenableResolved(thrownValue)) {
                    workInProgressSuspendedReason = 0;
                    workInProgressThrownValue = null;
                    replaySuspendedUnitOfWork(lanes);
                    break;
                  }
                  lanes = function() {
                    2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root2 || (workInProgressSuspendedReason = 7);
                    ensureRootIsScheduled(root2);
                  };
                  thrownValue.then(lanes, lanes);
                  break a;
                case 3:
                  workInProgressSuspendedReason = 7;
                  break a;
                case 4:
                  workInProgressSuspendedReason = 5;
                  break a;
                case 7:
                  isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 7));
                  break;
                case 5:
                  var resource = null;
                  switch (workInProgress.tag) {
                    case 26:
                      resource = workInProgress.memoizedState;
                    case 5:
                    case 27:
                      var hostFiber = workInProgress;
                      if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
                        workInProgressSuspendedReason = 0;
                        workInProgressThrownValue = null;
                        var sibling = hostFiber.sibling;
                        if (null !== sibling) workInProgress = sibling;
                        else {
                          var returnFiber = hostFiber.return;
                          null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                        }
                        break b;
                      }
                  }
                  workInProgressSuspendedReason = 0;
                  workInProgressThrownValue = null;
                  throwAndUnwindWorkLoop(root2, lanes, thrownValue, 5);
                  break;
                case 6:
                  workInProgressSuspendedReason = 0;
                  workInProgressThrownValue = null;
                  throwAndUnwindWorkLoop(root2, lanes, thrownValue, 6);
                  break;
                case 8:
                  resetWorkInProgressStack();
                  workInProgressRootExitStatus = 6;
                  break a;
                default:
                  throw Error(formatProdErrorMessage(462));
              }
            }
            workLoopConcurrentByScheduler();
            break;
          } catch (thrownValue$186) {
            handleThrow(root2, thrownValue$186);
          }
        while (1);
        lastContextDependency = currentlyRenderingFiber$1 = null;
        ReactSharedInternals.H = prevDispatcher;
        ReactSharedInternals.A = prevAsyncDispatcher;
        executionContext = prevExecutionContext;
        if (null !== workInProgress) return 0;
        workInProgressRoot = null;
        workInProgressRootRenderLanes = 0;
        finishQueueingConcurrentUpdates();
        return workInProgressRootExitStatus;
      }
      function workLoopConcurrentByScheduler() {
        for (; null !== workInProgress && !shouldYield(); )
          performUnitOfWork(workInProgress);
      }
      function performUnitOfWork(unitOfWork) {
        var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
        unitOfWork.memoizedProps = unitOfWork.pendingProps;
        null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
      }
      function replaySuspendedUnitOfWork(unitOfWork) {
        var next = unitOfWork;
        var current = next.alternate;
        switch (next.tag) {
          case 15:
          case 0:
            next = replayFunctionComponent(
              current,
              next,
              next.pendingProps,
              next.type,
              void 0,
              workInProgressRootRenderLanes
            );
            break;
          case 11:
            next = replayFunctionComponent(
              current,
              next,
              next.pendingProps,
              next.type.render,
              next.ref,
              workInProgressRootRenderLanes
            );
            break;
          case 5:
            resetHooksOnUnwind(next);
            var fiber = next;
            fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = true));
          default:
            unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
        }
        unitOfWork.memoizedProps = unitOfWork.pendingProps;
        null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
      }
      function throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, suspendedReason) {
        lastContextDependency = currentlyRenderingFiber$1 = null;
        resetHooksOnUnwind(unitOfWork);
        thenableState$1 = null;
        thenableIndexCounter$1 = 0;
        var returnFiber = unitOfWork.return;
        try {
          if (throwException(
            root2,
            returnFiber,
            unitOfWork,
            thrownValue,
            workInProgressRootRenderLanes
          )) {
            workInProgressRootExitStatus = 1;
            logUncaughtError(
              root2,
              createCapturedValueAtFiber(thrownValue, root2.current)
            );
            workInProgress = null;
            return;
          }
        } catch (error) {
          if (null !== returnFiber) throw workInProgress = returnFiber, error;
          workInProgressRootExitStatus = 1;
          logUncaughtError(
            root2,
            createCapturedValueAtFiber(thrownValue, root2.current)
          );
          workInProgress = null;
          return;
        }
        if (unitOfWork.flags & 32768) {
          if (isHydrating || 1 === suspendedReason) root2 = true;
          else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912))
            root2 = false;
          else if (workInProgressRootDidSkipSuspendedSiblings = root2 = true, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason)
            suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
          unwindUnitOfWork(unitOfWork, root2);
        } else completeUnitOfWork(unitOfWork);
      }
      function completeUnitOfWork(unitOfWork) {
        var completedWork = unitOfWork;
        do {
          if (0 !== (completedWork.flags & 32768)) {
            unwindUnitOfWork(
              completedWork,
              workInProgressRootDidSkipSuspendedSiblings
            );
            return;
          }
          unitOfWork = completedWork.return;
          var next = completeWork(
            completedWork.alternate,
            completedWork,
            entangledRenderLanes
          );
          if (null !== next) {
            workInProgress = next;
            return;
          }
          completedWork = completedWork.sibling;
          if (null !== completedWork) {
            workInProgress = completedWork;
            return;
          }
          workInProgress = completedWork = unitOfWork;
        } while (null !== completedWork);
        0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
      }
      function unwindUnitOfWork(unitOfWork, skipSiblings) {
        do {
          var next = unwindWork(unitOfWork.alternate, unitOfWork);
          if (null !== next) {
            next.flags &= 32767;
            workInProgress = next;
            return;
          }
          next = unitOfWork.return;
          null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
          if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
            workInProgress = unitOfWork;
            return;
          }
          workInProgress = unitOfWork = next;
        } while (null !== unitOfWork);
        workInProgressRootExitStatus = 6;
        workInProgress = null;
      }
      function completeRoot(root2, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
        root2.cancelPendingCommit = null;
        do
          flushPendingEffects();
        while (0 !== pendingEffectsStatus);
        if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
        if (null !== finishedWork) {
          if (finishedWork === root2.current) throw Error(formatProdErrorMessage(177));
          root2 === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
          pendingFinishedWork = finishedWork;
          pendingEffectsRoot = root2;
          pendingEffectsLanes = lanes;
          pendingPassiveTransitions = transitions;
          pendingRecoverableErrors = recoverableErrors;
          commitRoot(
            root2,
            finishedWork,
            lanes,
            spawnedLane,
            updatedLanes,
            suspendedRetryLanes,
            suspendedState
          );
        }
      }
      function commitRoot(root2, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
        var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
        pendingEffectsRemainingLanes = remainingLanes;
        remainingLanes |= concurrentlyUpdatedLanes;
        markRootFinished(
          root2,
          lanes,
          remainingLanes,
          spawnedLane,
          updatedLanes,
          suspendedRetryLanes
        );
        pendingViewTransitionEvents = null;
        (lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root2), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
        0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root2.callbackNode = null, root2.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
          flushPassiveEffects();
          return null;
        })) : (root2.callbackNode = null, root2.callbackPriority = 0);
        shouldStartViewTransition = false;
        spawnedLane = 0 !== (finishedWork.flags & 13878);
        if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
          spawnedLane = ReactSharedInternals.T;
          ReactSharedInternals.T = null;
          updatedLanes = ReactDOMSharedInternals.p;
          ReactDOMSharedInternals.p = 2;
          suspendedRetryLanes = executionContext;
          executionContext |= 4;
          try {
            commitBeforeMutationEffects(root2, finishedWork, lanes);
          } finally {
            executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
          }
        }
        pendingEffectsStatus = 1;
        shouldStartViewTransition ? pendingViewTransition = startViewTransition(
          suspendedState,
          root2.containerInfo,
          pendingTransitionTypes,
          flushMutationEffects,
          flushLayoutEffects,
          flushAfterMutationEffects,
          flushSpawnedWork,
          flushPassiveEffects,
          reportViewTransitionError,
          null,
          null
        ) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
      }
      function reportViewTransitionError(error) {
        if (0 !== pendingEffectsStatus) {
          var onRecoverableError = pendingEffectsRoot.onRecoverableError;
          onRecoverableError(error, { componentStack: null });
        }
      }
      function flushAfterMutationEffects() {
        3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
      }
      function flushMutationEffects() {
        if (1 === pendingEffectsStatus) {
          pendingEffectsStatus = 0;
          var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
          if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
            rootMutationHasEffect = ReactSharedInternals.T;
            ReactSharedInternals.T = null;
            var previousPriority = ReactDOMSharedInternals.p;
            ReactDOMSharedInternals.p = 2;
            var prevExecutionContext = executionContext;
            executionContext |= 4;
            try {
              inUpdateViewTransition = rootViewTransitionAffected = false;
              commitMutationEffectsOnFiber(finishedWork, root2, lanes);
              lanes = selectionInformation;
              var curFocusedElem = getActiveElementDeep(root2.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
              if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(
                priorFocusedElem.ownerDocument.documentElement,
                priorFocusedElem
              )) {
                if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
                  var start = priorSelectionRange.start, end = priorSelectionRange.end;
                  void 0 === end && (end = start);
                  if ("selectionStart" in priorFocusedElem)
                    priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(
                      end,
                      priorFocusedElem.value.length
                    );
                  else {
                    var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
                    if (win.getSelection) {
                      var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
                      !selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
                      var startMarker = getNodeForCharacterOffset(
                        priorFocusedElem,
                        start$jscomp$0
                      ), endMarker = getNodeForCharacterOffset(
                        priorFocusedElem,
                        end$jscomp$0
                      );
                      if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
                        var range = doc.createRange();
                        range.setStart(startMarker.node, startMarker.offset);
                        selection.removeAllRanges();
                        start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
                      }
                    }
                  }
                }
                doc = [];
                for (selection = priorFocusedElem; selection = selection.parentNode; )
                  1 === selection.nodeType && doc.push({
                    element: selection,
                    left: selection.scrollLeft,
                    top: selection.scrollTop
                  });
                "function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
                for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
                  var info = doc[priorFocusedElem];
                  info.element.scrollLeft = info.left;
                  info.element.scrollTop = info.top;
                }
              }
              _enabled = !!eventsEnabled;
              selectionInformation = eventsEnabled = null;
            } finally {
              executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
            }
          }
          root2.current = finishedWork;
          pendingEffectsStatus = 2;
        }
      }
      function flushLayoutEffects() {
        if (2 === pendingEffectsStatus) {
          pendingEffectsStatus = 0;
          var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
          if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
            rootHasLayoutEffect = ReactSharedInternals.T;
            ReactSharedInternals.T = null;
            var previousPriority = ReactDOMSharedInternals.p;
            ReactDOMSharedInternals.p = 2;
            var prevExecutionContext = executionContext;
            executionContext |= 4;
            try {
              commitLayoutEffectOnFiber(root2, finishedWork.alternate, finishedWork);
            } finally {
              executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
            }
          }
          pendingEffectsStatus = 3;
        }
      }
      function flushSpawnedWork() {
        if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
          pendingEffectsStatus = 0;
          var committedViewTransition = pendingViewTransition;
          pendingViewTransition = null;
          requestPaint();
          var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
          0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root2, root2.pendingLanes));
          passiveSubtreeMask = root2.pendingLanes;
          0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
          lanesToEventPriority(lanes);
          finishedWork = finishedWork.stateNode;
          if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot)
            try {
              injectedHook.onCommitFiberRoot(
                rendererID,
                finishedWork,
                void 0,
                128 === (finishedWork.current.flags & 128)
              );
            } catch (err) {
            }
          if (null !== recoverableErrors) {
            finishedWork = ReactSharedInternals.T;
            passiveSubtreeMask = ReactDOMSharedInternals.p;
            ReactDOMSharedInternals.p = 2;
            ReactSharedInternals.T = null;
            try {
              for (var onRecoverableError = root2.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
                var recoverableError = recoverableErrors[i];
                onRecoverableError(recoverableError.value, {
                  componentStack: recoverableError.stack
                });
              }
            } finally {
              ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
            }
          }
          recoverableErrors = pendingViewTransitionEvents;
          onRecoverableError = pendingTransitionTypes;
          pendingTransitionTypes = null;
          if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition))
            for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++)
              finishedWork = (0, recoverableErrors[recoverableError])(
                onRecoverableError
              ), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
          0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
          ensureRootIsScheduled(root2);
          passiveSubtreeMask = root2.pendingLanes;
          0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root2 === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root2) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
          flushSyncWorkAcrossRoots_impl(0, false);
        }
      }
      function releaseRootPooledCache(root2, remainingLanes) {
        0 === (root2.pooledCacheLanes &= remainingLanes) && (remainingLanes = root2.pooledCache, null != remainingLanes && (root2.pooledCache = null, releaseCache(remainingLanes)));
      }
      function flushPendingEffects() {
        null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
        flushMutationEffects();
        flushLayoutEffects();
        flushSpawnedWork();
        return flushPassiveEffects();
      }
      function flushPassiveEffects() {
        if (5 !== pendingEffectsStatus) return false;
        var root2 = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
        pendingEffectsRemainingLanes = 0;
        var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
        try {
          ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
          ReactSharedInternals.T = null;
          renderPriority = pendingPassiveTransitions;
          pendingPassiveTransitions = null;
          var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
          pendingEffectsStatus = 0;
          pendingFinishedWork = pendingEffectsRoot = null;
          pendingEffectsLanes = 0;
          if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
          var prevExecutionContext = executionContext;
          executionContext |= 4;
          commitPassiveUnmountOnFiber(root$jscomp$0.current);
          commitPassiveMountOnFiber(
            root$jscomp$0,
            root$jscomp$0.current,
            lanes,
            renderPriority
          );
          executionContext = prevExecutionContext;
          flushSyncWorkAcrossRoots_impl(0, false);
          if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot)
            try {
              injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
            } catch (err) {
            }
          return true;
        } finally {
          ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root2, remainingLanes);
        }
      }
      function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
        sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
        sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
        rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
        null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
      }
      function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
        if (3 === sourceFiber.tag)
          captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
        else
          for (; null !== nearestMountedAncestor; ) {
            if (3 === nearestMountedAncestor.tag) {
              captureCommitPhaseErrorOnRoot(
                nearestMountedAncestor,
                sourceFiber,
                error
              );
              break;
            } else if (1 === nearestMountedAncestor.tag) {
              var instance = nearestMountedAncestor.stateNode;
              if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
                sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
                error = createClassErrorUpdate(2);
                instance = enqueueUpdate(nearestMountedAncestor, error, 2);
                null !== instance && (initializeClassErrorUpdate(
                  error,
                  instance,
                  nearestMountedAncestor,
                  sourceFiber
                ), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
                break;
              }
            }
            nearestMountedAncestor = nearestMountedAncestor.return;
          }
      }
      function attachPingListener(root2, wakeable, lanes) {
        var pingCache = root2.pingCache;
        if (null === pingCache) {
          pingCache = root2.pingCache = new PossiblyWeakMap();
          var threadIDs = /* @__PURE__ */ new Set();
          pingCache.set(wakeable, threadIDs);
        } else
          threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
        threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = true, threadIDs.add(lanes), root2 = pingSuspendedRoot.bind(null, root2, wakeable, lanes), wakeable.then(root2, root2));
      }
      function pingSuspendedRoot(root2, wakeable, pingedLanes) {
        var pingCache = root2.pingCache;
        null !== pingCache && pingCache.delete(wakeable);
        root2.pingedLanes |= root2.suspendedLanes & pingedLanes;
        root2.warmLanes &= ~pingedLanes;
        workInProgressRoot === root2 && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root2, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
        ensureRootIsScheduled(root2);
      }
      function retryTimedOutBoundary(boundaryFiber, retryLane) {
        0 === retryLane && (retryLane = claimNextRetryLane());
        boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
        null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
      }
      function retryDehydratedSuspenseBoundary(boundaryFiber) {
        var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
        null !== suspenseState && (retryLane = suspenseState.retryLane);
        retryTimedOutBoundary(boundaryFiber, retryLane);
      }
      function resolveRetryWakeable(boundaryFiber, wakeable) {
        var retryLane = 0;
        switch (boundaryFiber.tag) {
          case 31:
          case 13:
            var retryCache = boundaryFiber.stateNode;
            var suspenseState = boundaryFiber.memoizedState;
            null !== suspenseState && (retryLane = suspenseState.retryLane);
            break;
          case 19:
            retryCache = boundaryFiber.stateNode;
            break;
          case 22:
            retryCache = boundaryFiber.stateNode._retryCache;
            break;
          default:
            throw Error(formatProdErrorMessage(314));
        }
        null !== retryCache && retryCache.delete(wakeable);
        retryTimedOutBoundary(boundaryFiber, retryLane);
      }
      function scheduleCallback$1(priorityLevel, callback) {
        return scheduleCallback$3(priorityLevel, callback);
      }
      var firstScheduledRoot = null;
      var lastScheduledRoot = null;
      var didScheduleMicrotask = false;
      var mightHavePendingSyncWork = false;
      var isFlushingWork = false;
      var currentEventTransitionLane = 0;
      function ensureRootIsScheduled(root2) {
        root2 !== lastScheduledRoot && null === root2.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root2 : lastScheduledRoot = lastScheduledRoot.next = root2);
        mightHavePendingSyncWork = true;
        didScheduleMicrotask || (didScheduleMicrotask = true, scheduleImmediateRootScheduleTask());
      }
      function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
        if (!isFlushingWork && mightHavePendingSyncWork) {
          isFlushingWork = true;
          do {
            var didPerformSomeWork = false;
            for (var root$190 = firstScheduledRoot; null !== root$190; ) {
              if (!onlyLegacy)
                if (0 !== syncTransitionLanes) {
                  var pendingLanes = root$190.pendingLanes;
                  if (0 === pendingLanes) var JSCompiler_inline_result = 0;
                  else {
                    var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
                    JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
                    JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
                    JSCompiler_inline_result = JSCompiler_inline_result & 201326741 ? JSCompiler_inline_result & 201326741 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
                  }
                  0 !== JSCompiler_inline_result && (didPerformSomeWork = true, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
                } else
                  JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(
                    root$190,
                    root$190 === workInProgressRoot ? JSCompiler_inline_result : 0,
                    null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle
                  ), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = true, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
              root$190 = root$190.next;
            }
          } while (didPerformSomeWork);
          isFlushingWork = false;
        }
      }
      function processRootScheduleInImmediateTask() {
        processRootScheduleInMicrotask();
      }
      function processRootScheduleInMicrotask() {
        mightHavePendingSyncWork = didScheduleMicrotask = false;
        var syncTransitionLanes = 0;
        0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
        for (var currentTime = now(), prev = null, root2 = firstScheduledRoot; null !== root2; ) {
          var next = root2.next, nextLanes = scheduleTaskForRootDuringMicrotask(root2, currentTime);
          if (0 === nextLanes)
            root2.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
          else if (prev = root2, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3))
            mightHavePendingSyncWork = true;
          root2 = next;
        }
        0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, false);
        0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
      }
      function scheduleTaskForRootDuringMicrotask(root2, currentTime) {
        for (var suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes, expirationTimes = root2.expirationTimes, lanes = root2.pendingLanes & -62914561; 0 < lanes; ) {
          var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
          if (-1 === expirationTime) {
            if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes))
              expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
          } else expirationTime <= currentTime && (root2.expiredLanes |= lane);
          lanes &= ~lane;
        }
        currentTime = workInProgressRoot;
        suspendedLanes = workInProgressRootRenderLanes;
        suspendedLanes = getNextLanes(
          root2,
          root2 === currentTime ? suspendedLanes : 0,
          null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
        );
        pingedLanes = root2.callbackNode;
        if (0 === suspendedLanes || root2 === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
          return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root2.callbackNode = null, root2.callbackPriority = 0;
        if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root2, suspendedLanes)) {
          currentTime = suspendedLanes & -suspendedLanes;
          if (currentTime === root2.callbackPriority) return currentTime;
          null !== pingedLanes && cancelCallback$1(pingedLanes);
          switch (lanesToEventPriority(suspendedLanes)) {
            case 2:
            case 8:
              suspendedLanes = UserBlockingPriority;
              break;
            case 32:
              suspendedLanes = NormalPriority$1;
              break;
            case 268435456:
              suspendedLanes = IdlePriority;
              break;
            default:
              suspendedLanes = NormalPriority$1;
          }
          pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root2);
          suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
          root2.callbackPriority = currentTime;
          root2.callbackNode = suspendedLanes;
          return currentTime;
        }
        null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
        root2.callbackPriority = 2;
        root2.callbackNode = null;
        return 2;
      }
      function performWorkOnRootViaSchedulerTask(root2, didTimeout) {
        if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus)
          return root2.callbackNode = null, root2.callbackPriority = 0, null;
        var originalCallbackNode = root2.callbackNode;
        if (flushPendingEffects() && root2.callbackNode !== originalCallbackNode)
          return null;
        var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
        workInProgressRootRenderLanes$jscomp$0 = getNextLanes(
          root2,
          root2 === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0,
          null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
        );
        if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
        performWorkOnRoot(root2, workInProgressRootRenderLanes$jscomp$0, didTimeout);
        scheduleTaskForRootDuringMicrotask(root2, now());
        return null != root2.callbackNode && root2.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root2) : null;
      }
      function performSyncWorkOnRoot(root2, lanes) {
        if (flushPendingEffects()) return null;
        performWorkOnRoot(root2, lanes, true);
      }
      function scheduleImmediateRootScheduleTask() {
        scheduleMicrotask(function() {
          0 !== (executionContext & 6) ? scheduleCallback$3(
            ImmediatePriority,
            processRootScheduleInImmediateTask
          ) : processRootScheduleInMicrotask();
        });
      }
      function requestTransitionLane() {
        if (0 === currentEventTransitionLane) {
          var actionScopeLane = currentEntangledLane;
          0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
          currentEventTransitionLane = actionScopeLane;
        }
        return currentEventTransitionLane;
      }
      function coerceFormActionProp(actionProp) {
        return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
      }
      function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
        if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
          var action = coerceFormActionProp(
            (nativeEventTarget[internalPropsKey] || null).action
          ), submitter = nativeEvent.submitter;
          submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
          var event = new SyntheticEvent(
            "action",
            "action",
            null,
            nativeEvent,
            nativeEventTarget
          );
          dispatchQueue.push({
            event,
            listeners: [
              {
                instance: null,
                listener: function() {
                  if (nativeEvent.defaultPrevented) {
                    if (0 !== currentEventTransitionLane) {
                      var formData = new FormData(nativeEventTarget, submitter);
                      startHostTransition(
                        maybeTargetInst,
                        {
                          pending: true,
                          data: formData,
                          method: nativeEventTarget.method,
                          action
                        },
                        null,
                        formData
                      );
                    }
                  } else
                    "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(
                      maybeTargetInst,
                      {
                        pending: true,
                        data: formData,
                        method: nativeEventTarget.method,
                        action
                      },
                      action,
                      formData
                    ));
                },
                currentTarget: nativeEventTarget
              }
            ]
          });
        }
      }
      for (i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
        eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667], domEventName$jscomp$inline_1669 = eventName$jscomp$inline_1668.toLowerCase(), capitalizedEvent$jscomp$inline_1670 = eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1);
        registerSimpleEvent(
          domEventName$jscomp$inline_1669,
          "on" + capitalizedEvent$jscomp$inline_1670
        );
      }
      var eventName$jscomp$inline_1668;
      var domEventName$jscomp$inline_1669;
      var capitalizedEvent$jscomp$inline_1670;
      var i$jscomp$inline_1667;
      registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
      registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
      registerSimpleEvent(ANIMATION_START, "onAnimationStart");
      registerSimpleEvent("dblclick", "onDoubleClick");
      registerSimpleEvent("focusin", "onFocus");
      registerSimpleEvent("focusout", "onBlur");
      registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
      registerSimpleEvent(TRANSITION_START, "onTransitionStart");
      registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
      registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
      registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
      registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
      registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
      registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
      registerTwoPhaseEvent(
        "onChange",
        "change click focusin focusout input keydown keyup selectionchange".split(" ")
      );
      registerTwoPhaseEvent(
        "onSelect",
        "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
          " "
        )
      );
      registerTwoPhaseEvent("onBeforeInput", [
        "compositionend",
        "keypress",
        "textInput",
        "paste"
      ]);
      registerTwoPhaseEvent(
        "onCompositionEnd",
        "compositionend focusout keydown keypress keyup mousedown".split(" ")
      );
      registerTwoPhaseEvent(
        "onCompositionStart",
        "compositionstart focusout keydown keypress keyup mousedown".split(" ")
      );
      registerTwoPhaseEvent(
        "onCompositionUpdate",
        "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
      );
      var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      );
      var nonDelegatedEvents = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes)
      );
      function processDispatchQueue(dispatchQueue, eventSystemFlags) {
        eventSystemFlags = 0 !== (eventSystemFlags & 4);
        for (var i = 0; i < dispatchQueue.length; i++) {
          var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
          _dispatchQueue$i = _dispatchQueue$i.listeners;
          a: {
            var previousInstance = void 0;
            if (eventSystemFlags)
              for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
                var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
                _dispatchListeners$i = _dispatchListeners$i.listener;
                if (instance !== previousInstance && event.isPropagationStopped())
                  break a;
                previousInstance = _dispatchListeners$i;
                event.currentTarget = currentTarget;
                try {
                  previousInstance(event);
                } catch (error) {
                  reportGlobalError(error);
                }
                event.currentTarget = null;
                previousInstance = instance;
              }
            else
              for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
                _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
                instance = _dispatchListeners$i.instance;
                currentTarget = _dispatchListeners$i.currentTarget;
                _dispatchListeners$i = _dispatchListeners$i.listener;
                if (instance !== previousInstance && event.isPropagationStopped())
                  break a;
                previousInstance = _dispatchListeners$i;
                event.currentTarget = currentTarget;
                try {
                  previousInstance(event);
                } catch (error) {
                  reportGlobalError(error);
                }
                event.currentTarget = null;
                previousInstance = instance;
              }
          }
        }
      }
      function listenToNonDelegatedEvent(domEventName, targetElement) {
        var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
        void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
        var listenerSetKey = domEventName + "__bubble";
        JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, false), JSCompiler_inline_result.add(listenerSetKey));
      }
      function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
        var eventSystemFlags = 0;
        isCapturePhaseListener && (eventSystemFlags |= 4);
        addTrappedEventListener(
          target,
          domEventName,
          eventSystemFlags,
          isCapturePhaseListener
        );
      }
      var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
      function listenToAllSupportedEvents(rootContainerElement) {
        if (!rootContainerElement[listeningMarker]) {
          rootContainerElement[listeningMarker] = true;
          allNativeEvents.forEach(function(domEventName) {
            "selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, false, rootContainerElement), listenToNativeEvent(domEventName, true, rootContainerElement));
          });
          var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
          null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = true, listenToNativeEvent("selectionchange", false, ownerDocument));
        }
      }
      function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
        switch (getEventPriority(domEventName)) {
          case 2:
            var listenerWrapper = dispatchDiscreteEvent;
            break;
          case 8:
            listenerWrapper = dispatchContinuousEvent;
            break;
          default:
            listenerWrapper = dispatchEvent;
        }
        eventSystemFlags = listenerWrapper.bind(
          null,
          domEventName,
          eventSystemFlags,
          targetContainer
        );
        listenerWrapper = void 0;
        !passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = true);
        isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
          capture: true,
          passive: listenerWrapper
        }) : targetContainer.addEventListener(domEventName, eventSystemFlags, true) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
          passive: listenerWrapper
        }) : targetContainer.addEventListener(domEventName, eventSystemFlags, false);
      }
      function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
        var ancestorInst = targetInst$jscomp$0;
        if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0)
          a: for (; ; ) {
            if (null === targetInst$jscomp$0) return;
            var nodeTag = targetInst$jscomp$0.tag;
            if (3 === nodeTag || 4 === nodeTag) {
              var container = targetInst$jscomp$0.stateNode.containerInfo;
              if (container === targetContainer) break;
              if (4 === nodeTag)
                for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag; ) {
                  var grandTag = nodeTag.tag;
                  if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer)
                    return;
                  nodeTag = nodeTag.return;
                }
              for (; null !== container; ) {
                nodeTag = getClosestInstanceFromNode(container);
                if (null === nodeTag) return;
                grandTag = nodeTag.tag;
                if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
                  targetInst$jscomp$0 = ancestorInst = nodeTag;
                  continue a;
                }
                container = container.parentNode;
              }
            }
            targetInst$jscomp$0 = targetInst$jscomp$0.return;
          }
        batchedUpdates$1(function() {
          var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
          a: {
            var reactName = topLevelEventsToReactNames.get(domEventName);
            if (void 0 !== reactName) {
              var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
              switch (domEventName) {
                case "keypress":
                  if (0 === getEventCharCode(nativeEvent)) break a;
                case "keydown":
                case "keyup":
                  SyntheticEventCtor = SyntheticKeyboardEvent;
                  break;
                case "focusin":
                  reactEventType = "focus";
                  SyntheticEventCtor = SyntheticFocusEvent;
                  break;
                case "focusout":
                  reactEventType = "blur";
                  SyntheticEventCtor = SyntheticFocusEvent;
                  break;
                case "beforeblur":
                case "afterblur":
                  SyntheticEventCtor = SyntheticFocusEvent;
                  break;
                case "click":
                  if (2 === nativeEvent.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  SyntheticEventCtor = SyntheticMouseEvent;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  SyntheticEventCtor = SyntheticDragEvent;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  SyntheticEventCtor = SyntheticTouchEvent;
                  break;
                case ANIMATION_END:
                case ANIMATION_ITERATION:
                case ANIMATION_START:
                  SyntheticEventCtor = SyntheticAnimationEvent;
                  break;
                case TRANSITION_END:
                  SyntheticEventCtor = SyntheticTransitionEvent;
                  break;
                case "scroll":
                case "scrollend":
                  SyntheticEventCtor = SyntheticUIEvent;
                  break;
                case "wheel":
                  SyntheticEventCtor = SyntheticWheelEvent;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  SyntheticEventCtor = SyntheticClipboardEvent;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  SyntheticEventCtor = SyntheticPointerEvent;
                  break;
                case "submit":
                  SyntheticEventCtor = SyntheticSubmitEvent;
                  break;
                case "toggle":
                case "beforetoggle":
                  SyntheticEventCtor = SyntheticToggleEvent;
              }
              var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
              inCapturePhase = [];
              for (var instance = targetInst, lastHostComponent; null !== instance; ) {
                var _instance = instance;
                lastHostComponent = _instance.stateNode;
                _instance = _instance.tag;
                5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(
                  createDispatchListener(instance, _instance, lastHostComponent)
                ));
                if (accumulateTargetOnly) break;
                instance = instance.return;
              }
              0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(
                reactName,
                reactEventType,
                null,
                nativeEvent,
                nativeEventTarget
              ), dispatchQueue.push({ event: reactName, listeners: inCapturePhase }));
            }
          }
          if (0 === (eventSystemFlags & 7)) {
            a: {
              SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
              reactName = "mouseout" === domEventName || "pointerout" === domEventName;
              if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey]))
                break a;
              if (reactName || SyntheticEventCtor) {
                reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
                if (reactName) {
                  if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase))
                    SyntheticEventCtor = null;
                } else reactName = null, SyntheticEventCtor = targetInst;
                if (reactName !== SyntheticEventCtor) {
                  inCapturePhase = SyntheticMouseEvent;
                  _instance = "onMouseLeave";
                  reactEventName = "onMouseEnter";
                  instance = "mouse";
                  if ("pointerout" === domEventName || "pointerover" === domEventName)
                    inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
                  accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
                  lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
                  reactEventType = new inCapturePhase(
                    _instance,
                    instance + "leave",
                    reactName,
                    nativeEvent,
                    nativeEventTarget
                  );
                  reactEventType.target = accumulateTargetOnly;
                  reactEventType.relatedTarget = lastHostComponent;
                  _instance = null;
                  getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(
                    reactEventName,
                    instance + "enter",
                    SyntheticEventCtor,
                    nativeEvent,
                    nativeEventTarget
                  ), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
                  accumulateTargetOnly = _instance;
                  inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(
                    reactName,
                    SyntheticEventCtor,
                    getParent
                  ) : null;
                  null !== reactName && accumulateEnterLeaveListenersForEvent(
                    dispatchQueue,
                    reactEventType,
                    reactName,
                    inCapturePhase,
                    false
                  );
                  null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(
                    dispatchQueue,
                    accumulateTargetOnly,
                    SyntheticEventCtor,
                    inCapturePhase,
                    true
                  );
                }
              }
            }
            a: {
              reactName = targetInst ? getNodeFromInstance(targetInst) : window;
              SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
              if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type)
                var getTargetInstFunc = getTargetInstForChangeEvent;
              else if (isTextInputElement(reactName))
                if (isInputEventSupported)
                  getTargetInstFunc = getTargetInstForInputOrChangeEvent;
                else {
                  getTargetInstFunc = getTargetInstForInputEventPolyfill;
                  var handleEventFunc = handleEventsForInputEventPolyfill;
                }
              else
                SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
              if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
                createAndAccumulateChangeEvent(
                  dispatchQueue,
                  getTargetInstFunc,
                  nativeEvent,
                  nativeEventTarget
                );
                break a;
              }
              handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
            }
            handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
            switch (domEventName) {
              case "focusin":
                if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable)
                  activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
                break;
              case "focusout":
                lastSelection = activeElementInst = activeElement = null;
                break;
              case "mousedown":
                mouseDown = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                mouseDown = false;
                constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
                break;
              case "selectionchange":
                if (skipSelectionChangeEvent) break;
              case "keydown":
              case "keyup":
                constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
            }
            var fallbackData;
            if (canUseCompositionEvent)
              b: {
                switch (domEventName) {
                  case "compositionstart":
                    var eventType = "onCompositionStart";
                    break b;
                  case "compositionend":
                    eventType = "onCompositionEnd";
                    break b;
                  case "compositionupdate":
                    eventType = "onCompositionUpdate";
                    break b;
                }
                eventType = void 0;
              }
            else
              isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
            eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = true)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(
              eventType,
              domEventName,
              null,
              nativeEvent,
              nativeEventTarget
            ), dispatchQueue.push({ event: eventType, listeners: handleEventFunc }), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
            if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent))
              eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent(
                "onBeforeInput",
                "beforeinput",
                null,
                nativeEvent,
                nativeEventTarget
              ), dispatchQueue.push({
                event: handleEventFunc,
                listeners: eventType
              }), handleEventFunc.data = fallbackData);
            extractEvents$1(
              dispatchQueue,
              domEventName,
              targetInst,
              nativeEvent,
              nativeEventTarget
            );
          }
          processDispatchQueue(dispatchQueue, eventSystemFlags);
        });
      }
      function createDispatchListener(instance, listener, currentTarget) {
        return {
          instance,
          listener,
          currentTarget
        };
      }
      function accumulateTwoPhaseListeners(targetFiber, reactName) {
        for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber; ) {
          var _instance2 = targetFiber, stateNode = _instance2.stateNode;
          _instance2 = _instance2.tag;
          5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(
            createDispatchListener(targetFiber, _instance2, stateNode)
          ), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(
            createDispatchListener(targetFiber, _instance2, stateNode)
          ));
          if (3 === targetFiber.tag) return listeners;
          targetFiber = targetFiber.return;
        }
        return [];
      }
      function getParent(inst) {
        if (null === inst) return null;
        do
          inst = inst.return;
        while (inst && 5 !== inst.tag && 27 !== inst.tag);
        return inst ? inst : null;
      }
      function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
        for (var registrationName = event._reactName, listeners = []; null !== target && target !== common; ) {
          var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
          _instance3 = _instance3.tag;
          if (null !== alternate && alternate === common) break;
          5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(
            createDispatchListener(target, stateNode, alternate)
          )) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(
            createDispatchListener(target, stateNode, alternate)
          )));
          target = target.return;
        }
        0 !== listeners.length && dispatchQueue.push({ event, listeners });
      }
      var NORMALIZE_NEWLINES_REGEX = /\r\n?/g;
      var NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
      function normalizeMarkupForTextOrAttribute(markup) {
        return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
      }
      function checkForUnmatchedText(serverText, clientText) {
        clientText = normalizeMarkupForTextOrAttribute(clientText);
        return normalizeMarkupForTextOrAttribute(serverText) === clientText ? true : false;
      }
      function setProp(domElement, tag, key, value, props, prevValue) {
        switch (key) {
          case "children":
            if ("string" === typeof value)
              "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
            else if ("number" === typeof value || "bigint" === typeof value)
              "body" !== tag && setTextContent(domElement, "" + value);
            else return;
            break;
          case "className":
            setValueForKnownAttribute(domElement, "class", value);
            break;
          case "tabIndex":
            setValueForKnownAttribute(domElement, "tabindex", value);
            break;
          case "dir":
          case "role":
          case "viewBox":
          case "width":
          case "height":
            setValueForKnownAttribute(domElement, key, value);
            break;
          case "style":
            setValueForStyles(domElement, value, prevValue);
            return;
          case "data":
            if ("object" !== tag) {
              setValueForKnownAttribute(domElement, "data", value);
              break;
            }
          case "src":
          case "href":
            if ("" === value && ("a" !== tag || "href" !== key)) {
              domElement.removeAttribute(key);
              break;
            }
            if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
              domElement.removeAttribute(key);
              break;
            }
            value = sanitizeURL(value);
            domElement.setAttribute(key, value);
            break;
          case "action":
          case "formAction":
            if ("function" === typeof value) {
              domElement.setAttribute(
                key,
                "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
              );
              break;
            } else
              "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(
                domElement,
                tag,
                "formEncType",
                props.formEncType,
                props,
                null
              ), setProp(
                domElement,
                tag,
                "formMethod",
                props.formMethod,
                props,
                null
              ), setProp(
                domElement,
                tag,
                "formTarget",
                props.formTarget,
                props,
                null
              )) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
            if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
              domElement.removeAttribute(key);
              break;
            }
            value = sanitizeURL(value);
            domElement.setAttribute(key, value);
            break;
          case "onClick":
            null != value && (domElement.onclick = noop$1);
            return;
          case "onScroll":
            null != value && listenToNonDelegatedEvent("scroll", domElement);
            return;
          case "onScrollEnd":
            null != value && listenToNonDelegatedEvent("scrollend", domElement);
            return;
          case "dangerouslySetInnerHTML":
            if (null != value) {
              if ("object" !== typeof value || !("__html" in value))
                throw Error(formatProdErrorMessage(61));
              key = value.__html;
              if (null != key) {
                if (null != props.children) throw Error(formatProdErrorMessage(60));
                (null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
              }
            }
            break;
          case "multiple":
            domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
            break;
          case "muted":
            domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
            break;
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "defaultValue":
          case "defaultChecked":
          case "innerHTML":
          case "ref":
            break;
          case "autoFocus":
            break;
          case "xlinkHref":
            if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
              domElement.removeAttribute("xlink:href");
              break;
            }
            key = sanitizeURL(value);
            domElement.setAttributeNS(
              "http://www.w3.org/1999/xlink",
              "xlink:href",
              key
            );
            break;
          case "contentEditable":
          case "spellCheck":
          case "draggable":
          case "value":
          case "autoReverse":
          case "externalResourcesRequired":
          case "focusable":
          case "preserveAlpha":
            null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
            break;
          case "inert":
          case "allowFullScreen":
          case "async":
          case "autoPlay":
          case "controls":
          case "credentialless":
          case "default":
          case "defer":
          case "disabled":
          case "disablePictureInPicture":
          case "disableRemotePlayback":
          case "formNoValidate":
          case "hidden":
          case "loop":
          case "noModule":
          case "noValidate":
          case "open":
          case "playsInline":
          case "readOnly":
          case "required":
          case "reversed":
          case "scoped":
          case "seamless":
          case "itemScope":
            value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
            break;
          case "capture":
          case "download":
            true === value ? domElement.setAttribute(key, "") : false !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
            break;
          case "cols":
          case "rows":
          case "size":
          case "span":
            null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
            break;
          case "rowSpan":
          case "start":
            null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
            break;
          case "popover":
            listenToNonDelegatedEvent("beforetoggle", domElement);
            listenToNonDelegatedEvent("toggle", domElement);
            setValueForAttribute(domElement, "popover", value);
            break;
          case "xlinkActuate":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:actuate",
              value
            );
            break;
          case "xlinkArcrole":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:arcrole",
              value
            );
            break;
          case "xlinkRole":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:role",
              value
            );
            break;
          case "xlinkShow":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:show",
              value
            );
            break;
          case "xlinkTitle":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:title",
              value
            );
            break;
          case "xlinkType":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/1999/xlink",
              "xlink:type",
              value
            );
            break;
          case "xmlBase":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/XML/1998/namespace",
              "xml:base",
              value
            );
            break;
          case "xmlLang":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/XML/1998/namespace",
              "xml:lang",
              value
            );
            break;
          case "xmlSpace":
            setValueForNamespacedAttribute(
              domElement,
              "http://www.w3.org/XML/1998/namespace",
              "xml:space",
              value
            );
            break;
          case "is":
            setValueForAttribute(domElement, "is", value);
            break;
          case "innerText":
          case "textContent":
            return;
          default:
            if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1])
              key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
            else return;
        }
        viewTransitionMutationContext = true;
      }
      function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
        switch (key) {
          case "style":
            setValueForStyles(domElement, value, prevValue);
            return;
          case "dangerouslySetInnerHTML":
            if (null != value) {
              if ("object" !== typeof value || !("__html" in value))
                throw Error(formatProdErrorMessage(61));
              key = value.__html;
              if (null != key) {
                if (null != props.children) throw Error(formatProdErrorMessage(60));
                (null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
              }
            }
            break;
          case "children":
            if ("string" === typeof value) setTextContent(domElement, value);
            else if ("number" === typeof value || "bigint" === typeof value)
              setTextContent(domElement, "" + value);
            else return;
            break;
          case "onScroll":
            null != value && listenToNonDelegatedEvent("scroll", domElement);
            return;
          case "onScrollEnd":
            null != value && listenToNonDelegatedEvent("scrollend", domElement);
            return;
          case "onClick":
            null != value && (domElement.onclick = noop$1);
            return;
          case "suppressContentEditableWarning":
          case "suppressHydrationWarning":
          case "innerHTML":
          case "ref":
            return;
          case "innerText":
          case "textContent":
            return;
          default:
            if (!registrationNameDependencies.hasOwnProperty(key))
              a: {
                if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
                  "function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
                  domElement.addEventListener(prevValue, value, props);
                  break a;
                }
                viewTransitionMutationContext = true;
                key in domElement ? domElement[key] = value : true === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
              }
            return;
        }
        viewTransitionMutationContext = true;
      }
      function setInitialProperties(domElement, tag, props) {
        switch (tag) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "img":
            listenToNonDelegatedEvent("error", domElement);
            listenToNonDelegatedEvent("load", domElement);
            var hasSrc = false, hasSrcSet = false, propKey;
            for (propKey in props)
              if (props.hasOwnProperty(propKey)) {
                var propValue = props[propKey];
                if (null != propValue)
                  switch (propKey) {
                    case "src":
                      hasSrc = true;
                      break;
                    case "srcSet":
                      hasSrcSet = true;
                      break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                      throw Error(formatProdErrorMessage(137, tag));
                    default:
                      setProp(domElement, tag, propKey, propValue, props, null);
                  }
              }
            hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
            hasSrc && setProp(domElement, tag, "src", props.src, props, null);
            return;
          case "input":
            listenToNonDelegatedEvent("invalid", domElement);
            var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
            for (hasSrc in props)
              if (props.hasOwnProperty(hasSrc)) {
                var propValue$204 = props[hasSrc];
                if (null != propValue$204)
                  switch (hasSrc) {
                    case "name":
                      hasSrcSet = propValue$204;
                      break;
                    case "type":
                      propValue = propValue$204;
                      break;
                    case "checked":
                      checked = propValue$204;
                      break;
                    case "defaultChecked":
                      defaultChecked = propValue$204;
                      break;
                    case "value":
                      propKey = propValue$204;
                      break;
                    case "defaultValue":
                      defaultValue = propValue$204;
                      break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                      if (null != propValue$204)
                        throw Error(formatProdErrorMessage(137, tag));
                      break;
                    default:
                      setProp(domElement, tag, hasSrc, propValue$204, props, null);
                  }
              }
            initInput(
              domElement,
              propKey,
              defaultValue,
              checked,
              defaultChecked,
              propValue,
              hasSrcSet,
              false
            );
            return;
          case "select":
            listenToNonDelegatedEvent("invalid", domElement);
            hasSrc = propValue = propKey = null;
            for (hasSrcSet in props)
              if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue))
                switch (hasSrcSet) {
                  case "value":
                    propKey = defaultValue;
                    break;
                  case "defaultValue":
                    propValue = defaultValue;
                    break;
                  case "multiple":
                    hasSrc = defaultValue;
                  default:
                    setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
                }
            tag = propKey;
            props = propValue;
            domElement.multiple = !!hasSrc;
            null != tag ? updateOptions(domElement, !!hasSrc, tag, false) : null != props && updateOptions(domElement, !!hasSrc, props, true);
            return;
          case "textarea":
            listenToNonDelegatedEvent("invalid", domElement);
            propKey = hasSrcSet = hasSrc = null;
            for (propValue in props)
              if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue))
                switch (propValue) {
                  case "value":
                    hasSrc = defaultValue;
                    break;
                  case "defaultValue":
                    hasSrcSet = defaultValue;
                    break;
                  case "children":
                    propKey = defaultValue;
                    break;
                  case "dangerouslySetInnerHTML":
                    if (null != defaultValue) throw Error(formatProdErrorMessage(91));
                    break;
                  default:
                    setProp(domElement, tag, propValue, defaultValue, props, null);
                }
            initTextarea(domElement, hasSrc, hasSrcSet, propKey);
            return;
          case "option":
            for (checked in props)
              if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc))
                switch (checked) {
                  case "selected":
                    domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
                    break;
                  default:
                    setProp(domElement, tag, checked, hasSrc, props, null);
                }
            return;
          case "dialog":
            listenToNonDelegatedEvent("beforetoggle", domElement);
            listenToNonDelegatedEvent("toggle", domElement);
            listenToNonDelegatedEvent("cancel", domElement);
            listenToNonDelegatedEvent("close", domElement);
            break;
          case "iframe":
          case "object":
            listenToNonDelegatedEvent("load", domElement);
            break;
          case "video":
          case "audio":
            for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++)
              listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
            break;
          case "image":
            listenToNonDelegatedEvent("error", domElement);
            listenToNonDelegatedEvent("load", domElement);
            break;
          case "details":
            listenToNonDelegatedEvent("toggle", domElement);
            break;
          case "embed":
          case "source":
          case "link":
            listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
          case "area":
          case "base":
          case "br":
          case "col":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "track":
          case "wbr":
          case "menuitem":
            for (defaultChecked in props)
              if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc))
                switch (defaultChecked) {
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(formatProdErrorMessage(137, tag));
                  default:
                    setProp(domElement, tag, defaultChecked, hasSrc, props, null);
                }
            return;
          default:
            if (isCustomElement(tag)) {
              for (propValue$204 in props)
                props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(
                  domElement,
                  tag,
                  propValue$204,
                  hasSrc,
                  props,
                  void 0
                ));
              return;
            }
        }
        for (defaultValue in props)
          props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
      }
      var emptyProps = {};
      function updateProperties(domElement, tag, lastProps, nextProps) {
        switch (tag) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "input":
            var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
            for (propKey in lastProps) {
              var lastProp = lastProps[propKey];
              if (lastProps.hasOwnProperty(propKey) && null != lastProp)
                switch (propKey) {
                  case "checked":
                    break;
                  case "value":
                    break;
                  case "defaultValue":
                    lastDefaultValue = lastProp;
                  default:
                    nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
                }
            }
            for (var propKey$221 in nextProps) {
              var propKey = nextProps[propKey$221];
              lastProp = lastProps[propKey$221];
              if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp))
                switch (propKey$221) {
                  case "type":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    type = propKey;
                    break;
                  case "name":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    name = propKey;
                    break;
                  case "checked":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    checked = propKey;
                    break;
                  case "defaultChecked":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    defaultChecked = propKey;
                    break;
                  case "value":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    value = propKey;
                    break;
                  case "defaultValue":
                    propKey !== lastProp && (viewTransitionMutationContext = true);
                    defaultValue = propKey;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (null != propKey)
                      throw Error(formatProdErrorMessage(137, tag));
                    break;
                  default:
                    propKey !== lastProp && setProp(
                      domElement,
                      tag,
                      propKey$221,
                      propKey,
                      nextProps,
                      lastProp
                    );
                }
            }
            updateInput(
              domElement,
              value,
              defaultValue,
              lastDefaultValue,
              checked,
              defaultChecked,
              type,
              name
            );
            return;
          case "select":
            propKey = value = defaultValue = propKey$221 = null;
            for (type in lastProps)
              if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue)
                switch (type) {
                  case "value":
                    break;
                  case "multiple":
                    propKey = lastDefaultValue;
                  default:
                    nextProps.hasOwnProperty(type) || setProp(
                      domElement,
                      tag,
                      type,
                      null,
                      nextProps,
                      lastDefaultValue
                    );
                }
            for (name in nextProps)
              if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue))
                switch (name) {
                  case "value":
                    type !== lastDefaultValue && (viewTransitionMutationContext = true);
                    propKey$221 = type;
                    break;
                  case "defaultValue":
                    type !== lastDefaultValue && (viewTransitionMutationContext = true);
                    defaultValue = type;
                    break;
                  case "multiple":
                    type !== lastDefaultValue && (viewTransitionMutationContext = true), value = type;
                  default:
                    type !== lastDefaultValue && setProp(
                      domElement,
                      tag,
                      name,
                      type,
                      nextProps,
                      lastDefaultValue
                    );
                }
            tag = defaultValue;
            lastProps = value;
            nextProps = propKey;
            null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, false) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, true) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", false));
            return;
          case "textarea":
            propKey = propKey$221 = null;
            for (defaultValue in lastProps)
              if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue))
                switch (defaultValue) {
                  case "value":
                    break;
                  case "children":
                    break;
                  default:
                    setProp(domElement, tag, defaultValue, null, nextProps, name);
                }
            for (value in nextProps)
              if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type))
                switch (value) {
                  case "value":
                    name !== type && (viewTransitionMutationContext = true);
                    propKey$221 = name;
                    break;
                  case "defaultValue":
                    name !== type && (viewTransitionMutationContext = true);
                    propKey = name;
                    break;
                  case "children":
                    break;
                  case "dangerouslySetInnerHTML":
                    if (null != name) throw Error(formatProdErrorMessage(91));
                    break;
                  default:
                    name !== type && setProp(domElement, tag, value, name, nextProps, type);
                }
            updateTextarea(domElement, propKey$221, propKey);
            return;
          case "option":
            for (var propKey$237 in lastProps)
              if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237))
                switch (propKey$237) {
                  case "selected":
                    domElement.selected = false;
                    break;
                  default:
                    setProp(
                      domElement,
                      tag,
                      propKey$237,
                      null,
                      nextProps,
                      propKey$221
                    );
                }
            for (lastDefaultValue in nextProps)
              if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey))
                switch (lastDefaultValue) {
                  case "selected":
                    propKey$221 !== propKey && (viewTransitionMutationContext = true);
                    domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
                    break;
                  default:
                    setProp(
                      domElement,
                      tag,
                      lastDefaultValue,
                      propKey$221,
                      nextProps,
                      propKey
                    );
                }
            return;
          case "img":
          case "link":
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
          case "menuitem":
            for (var propKey$242 in lastProps)
              propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
            for (checked in nextProps)
              if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey))
                switch (checked) {
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (null != propKey$221)
                      throw Error(formatProdErrorMessage(137, tag));
                    break;
                  default:
                    setProp(
                      domElement,
                      tag,
                      checked,
                      propKey$221,
                      nextProps,
                      propKey
                    );
                }
            return;
          default:
            if (isCustomElement(tag)) {
              for (var propKey$247 in lastProps)
                propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(
                  domElement,
                  tag,
                  propKey$247,
                  void 0,
                  nextProps,
                  propKey$221
                );
              for (defaultChecked in nextProps)
                propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(
                  domElement,
                  tag,
                  defaultChecked,
                  propKey$221,
                  nextProps,
                  propKey
                );
              return;
            }
        }
        for (var propKey$252 in lastProps)
          propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
        for (lastProp in nextProps)
          propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
      }
      function isLikelyStaticResource(initiatorType) {
        switch (initiatorType) {
          case "css":
          case "script":
          case "font":
          case "img":
          case "image":
          case "input":
          case "link":
            return true;
          default:
            return false;
        }
      }
      function estimateBandwidth() {
        if ("function" === typeof performance.getEntriesByType) {
          for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
            var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
            if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
              initiatorType = 0;
              duration = entry.responseEnd;
              for (i += 1; i < resourceEntries.length; i++) {
                var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
                if (overlapStartTime > duration) break;
                var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
                overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
              }
              --i;
              bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
              count++;
              if (10 < count) break;
            }
          }
          if (0 < count) return bits / count / 1e6;
        }
        return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
      }
      var eventsEnabled = null;
      var selectionInformation = null;
      function getOwnerDocumentFromRootContainer(rootContainerElement) {
        return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
      }
      function getOwnHostContext(namespaceURI) {
        switch (namespaceURI) {
          case "http://www.w3.org/2000/svg":
            return 1;
          case "http://www.w3.org/1998/Math/MathML":
            return 2;
          default:
            return 0;
        }
      }
      function getChildHostContextProd(parentNamespace, type) {
        if (0 === parentNamespace)
          switch (type) {
            case "svg":
              return 1;
            case "math":
              return 2;
            default:
              return 0;
          }
        return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
      }
      function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
        rootContainerInstance = getOwnerDocumentFromRootContainer(
          rootContainerInstance
        ).createElement(type);
        rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
        rootContainerInstance[internalPropsKey] = props;
        setInitialProperties(rootContainerInstance, type, props);
        markNodeAsHoistable(rootContainerInstance);
        return rootContainerInstance;
      }
      function shouldSetTextContent(type, props) {
        return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
      }
      var currentPopstateTransitionEvent = null;
      function shouldAttemptEagerTransition() {
        var event = window.event;
        if (event && "popstate" === event.type) {
          if (event === currentPopstateTransitionEvent) return false;
          currentPopstateTransitionEvent = event;
          return true;
        }
        currentPopstateTransitionEvent = null;
        return false;
      }
      var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0;
      var cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var localPromise = "function" === typeof Promise ? Promise : void 0;
      var localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout;
      var scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
        return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
      } : scheduleTimeout;
      function handleErrorInNextTick(error) {
        setTimeout(function() {
          throw error;
        });
      }
      function isSingletonScope(type) {
        return "head" === type;
      }
      function clearHydrationBoundary(parentInstance, hydrationInstance) {
        var node = hydrationInstance, depth = 0;
        do {
          var nextNode = node.nextSibling;
          parentInstance.removeChild(node);
          if (nextNode && 8 === nextNode.nodeType)
            if (node = nextNode.data, "/$" === node || "/&" === node) {
              if (0 === depth) {
                parentInstance.removeChild(nextNode);
                retryIfBlockedOn(hydrationInstance);
                return;
              }
              depth--;
            } else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node)
              depth++;
            else if ("html" === node)
              clearSingletonPreambleContribution(
                parentInstance.ownerDocument.documentElement
              );
            else if ("head" === node) {
              node = parentInstance.ownerDocument.head;
              clearSingletonPreambleContribution(node);
              for (var node$jscomp$0 = node.firstChild; node$jscomp$0; ) {
                var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
                node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
                node$jscomp$0 = nextNode$jscomp$0;
              }
            } else
              "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
          node = nextNode;
        } while (node);
        retryIfBlockedOn(hydrationInstance);
      }
      function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
        var node = suspenseInstance;
        suspenseInstance = 0;
        do {
          var nextNode = node.nextSibling;
          1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
          if (nextNode && 8 === nextNode.nodeType)
            if (node = nextNode.data, "/$" === node)
              if (0 === suspenseInstance) break;
              else suspenseInstance--;
            else
              "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
          node = nextNode;
        } while (node);
      }
      function applyViewTransitionName(instance, name, className) {
        name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
        instance.style.viewTransitionName = name;
        null != className && (instance.style.viewTransitionClass = className);
        className = getComputedStyle(instance);
        if ("inline" === className.display) {
          name = instance.getClientRects();
          if (1 === name.length) var JSCompiler_inline_result = 1;
          else
            for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
              var rect = name[i];
              0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
            }
          1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
        }
      }
      function restoreViewTransitionName(instance, props) {
        instance = instance.style;
        props = props.style;
        var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
        instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
        viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
        instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
        "inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
      }
      function createMeasurement(rect, computedStyle, element) {
        element = element.ownerDocument.defaultView;
        return {
          rect,
          abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
          clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
          view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
        };
      }
      function measureInstance(instance) {
        var rect = instance.getBoundingClientRect(), computedStyle = getComputedStyle(instance);
        return createMeasurement(rect, computedStyle, instance);
      }
      function measureClonedInstance(instance) {
        var measuredRect = instance.getBoundingClientRect();
        measuredRect = new DOMRect(
          measuredRect.x + 2e4,
          measuredRect.y + 2e4,
          measuredRect.width,
          measuredRect.height
        );
        var computedStyle = getComputedStyle(instance);
        return createMeasurement(measuredRect, computedStyle, instance);
      }
      function forceLayout(ownerDocument) {
        return ownerDocument.documentElement.clientHeight;
      }
      function waitForImageToLoad(resolve) {
        this.addEventListener("load", resolve);
        this.addEventListener("error", resolve);
      }
      function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
        var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
        try {
          var transition = ownerDocument.startViewTransition({
            update: function() {
              var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
              mutationCallback();
              var blockingPromises = [];
              "loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
              previousFontLoadingStatus = blockingPromises.length;
              if (null !== suspendedState)
                for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
                  var suspenseyImage = suspenseyImages[i];
                  if (!suspenseyImage.complete) {
                    var rect = suspenseyImage.getBoundingClientRect();
                    if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
                      imgBytes += estimateImageBytes(suspenseyImage);
                      if (imgBytes > estimatedBytesWithinLimit) {
                        blockingPromises.length = previousFontLoadingStatus;
                        break;
                      }
                      suspenseyImage = new Promise(
                        waitForImageToLoad.bind(suspenseyImage)
                      );
                      blockingPromises.push(suspenseyImage);
                    }
                  }
                }
              if (0 < blockingPromises.length)
                return ownerWindow = Promise.race([
                  Promise.all(blockingPromises),
                  new Promise(function(resolve) {
                    return setTimeout(resolve, 500);
                  })
                ]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
              layoutCallback();
              if (pendingNavigation)
                return pendingNavigation.finished.then(
                  afterMutationCallback,
                  afterMutationCallback
                );
              afterMutationCallback();
            },
            types: transitionTypes
          });
          ownerDocument.__reactViewTransition = transition;
          var viewTransitionAnimations = [];
          transition.ready.then(
            function() {
              for (var animations = ownerDocument.documentElement.getAnimations({
                subtree: true
              }), i = 0; i < animations.length; i++) {
                var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
                if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
                  viewTransitionAnimations.push(animation);
                  animation = effect.getKeyframes();
                  for (var height = pseudoElement = void 0, unchangedDimensions = true, j = 0; j < animation.length; j++) {
                    var keyframe = animation[j], w = keyframe.width;
                    if (void 0 === pseudoElement) pseudoElement = w;
                    else if (pseudoElement !== w) {
                      unchangedDimensions = false;
                      break;
                    }
                    w = keyframe.height;
                    if (void 0 === height) height = w;
                    else if (height !== w) {
                      unchangedDimensions = false;
                      break;
                    }
                    delete keyframe.width;
                    delete keyframe.height;
                    "none" === keyframe.transform && delete keyframe.transform;
                  }
                  unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(
                    effect.target,
                    effect.pseudoElement
                  ), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
                }
              }
              spawnedWorkCallback();
            },
            function(error) {
              ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
              try {
                if ("object" === typeof error && null !== error)
                  switch (error.name) {
                    case "InvalidStateError":
                      if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message)
                        error = null;
                  }
                null !== error && errorCallback(error);
              } finally {
                mutationCallback(), layoutCallback(), spawnedWorkCallback();
              }
            }
          );
          transition.finished.finally(function() {
            for (var i = 0; i < viewTransitionAnimations.length; i++)
              viewTransitionAnimations[i].cancel();
            ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
            passiveCallback();
          });
          return transition;
        } catch (x) {
          return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
        }
      }
      function ViewTransitionPseudoElement(pseudo, name) {
        this._scope = document.documentElement;
        this._selector = "::view-transition-" + pseudo + "(" + name + ")";
      }
      ViewTransitionPseudoElement.prototype.animate = function(keyframes, options2) {
        options2 = "number" === typeof options2 ? { duration: options2 } : assign({}, options2);
        options2.pseudoElement = this._selector;
        return this._scope.animate(keyframes, options2);
      };
      ViewTransitionPseudoElement.prototype.getAnimations = function() {
        for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: true }), result = [], i = 0; i < animations.length; i++) {
          var effect = animations[i].effect;
          null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
        }
        return result;
      };
      ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
        return getComputedStyle(this._scope, this._selector);
      };
      function createViewTransitionInstance(name) {
        return {
          name,
          group: new ViewTransitionPseudoElement("group", name),
          imagePair: new ViewTransitionPseudoElement("image-pair", name),
          old: new ViewTransitionPseudoElement("old", name),
          new: new ViewTransitionPseudoElement("new", name)
        };
      }
      function FragmentInstance(fragmentFiber) {
        this._fragmentFiber = fragmentFiber;
        this._observers = this._eventListeners = null;
      }
      FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
        var signal = null, cleanup = null;
        if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted))
          return;
        null === this._eventListeners && (this._eventListeners = []);
        var listeners = this._eventListeners;
        if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
          var fragmentInstance = this, attachedListener = listener;
          null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && true === optionsOrUseCapture.once && (attachedListener = function(event) {
            fragmentInstance.removeEventListener(
              type,
              listener,
              optionsOrUseCapture
            );
            "function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
          });
          null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(
            fragmentInstance,
            type,
            listener,
            optionsOrUseCapture
          ), signal.addEventListener("abort", cleanup, { once: true }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
          signal = getAttachOptions(optionsOrUseCapture);
          listeners.push({
            type,
            listener,
            optionsOrUseCapture,
            attachedListener,
            cleanup
          });
          traverseVisibleInstancesAndTextInstances(
            this._fragmentFiber.child,
            false,
            addEventListenerToChild,
            type,
            attachedListener,
            signal
          );
        }
        this._eventListeners = listeners;
      };
      function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
        getInstanceFromHostFiber(child).addEventListener(
          type,
          listener,
          optionsOrUseCapture
        );
        return false;
      }
      FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
        var listeners = this._eventListeners;
        if (null !== listeners && (listener = indexOfEventListener(
          listeners,
          type,
          listener,
          optionsOrUseCapture
        ), -1 !== listener)) {
          var _listeners$index = listeners[listener];
          optionsOrUseCapture = _listeners$index.attachedListener;
          var cleanup = _listeners$index.cleanup;
          _listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
          traverseVisibleInstancesAndTextInstances(
            this._fragmentFiber.child,
            false,
            removeEventListenerFromChild,
            type,
            optionsOrUseCapture,
            _listeners$index
          );
          listeners.splice(listener, 1);
          null !== cleanup && cleanup();
        }
      };
      function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
        getInstanceFromHostFiber(child).removeEventListener(
          type,
          listener,
          optionsOrUseCapture
        );
        return false;
      }
      function getAttachOptions(opts) {
        return null != opts && "boolean" !== typeof opts && (true === opts.once || opts.signal instanceof AbortSignal) ? { capture: opts.capture, passive: opts.passive } : opts;
      }
      function normalizeListenerOptions(opts) {
        return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
      }
      function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
        if (0 === eventListeners.length) return -1;
        optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
        for (var i = 0; i < eventListeners.length; i++) {
          var item = eventListeners[i];
          if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture)
            return i;
        }
        return -1;
      }
      FragmentInstance.prototype.dispatchEvent = function(event) {
        var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
          this._fragmentFiber
        );
        if (null === parentHostFiber) return true;
        parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
        var eventListeners = this._eventListeners;
        if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
          var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
          if (eventListeners)
            for (var i = 0; i < eventListeners.length; i++) {
              var _eventListeners$i = eventListeners[i];
              temp.addEventListener(
                _eventListeners$i.type,
                _eventListeners$i.attachedListener,
                getAttachOptions(_eventListeners$i.optionsOrUseCapture)
              );
            }
          parentHostFiber.appendChild(temp);
          event = temp.dispatchEvent(event);
          if (eventListeners)
            for (i = 0; i < eventListeners.length; i++)
              _eventListeners$i = eventListeners[i], temp.removeEventListener(
                _eventListeners$i.type,
                _eventListeners$i.attachedListener,
                getAttachOptions(_eventListeners$i.optionsOrUseCapture)
              );
          parentHostFiber.removeChild(temp);
          return event;
        }
        return parentHostFiber.dispatchEvent(event);
      };
      FragmentInstance.prototype.focus = function(focusOptions) {
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          true,
          setFocusOnFiberIfFocusable,
          focusOptions,
          void 0,
          void 0
        );
      };
      function setFocusOnFiberIfFocusable(fiber, focusOptions) {
        if (6 === fiber.tag) return false;
        fiber = getInstanceFromHostFiber(fiber);
        return setFocusIfFocusable(fiber, focusOptions);
      }
      FragmentInstance.prototype.focusLast = function(focusOptions) {
        var children = [];
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          true,
          collectChildren,
          children,
          void 0,
          void 0
        );
        for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--) ;
      };
      function collectChildren(child, collection) {
        collection.push(child);
        return false;
      }
      FragmentInstance.prototype.blur = function() {
        var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
          this._fragmentFiber
        );
        null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          false,
          blurActiveElementWithinFragment,
          parentHostFiber,
          void 0,
          void 0
        ));
      };
      function blurActiveElementWithinFragment(child, activeElement2) {
        if (6 === child.tag) return false;
        child = getInstanceFromHostFiber(child);
        return child === activeElement2 || child.contains(activeElement2) ? (activeElement2.blur(), true) : false;
      }
      FragmentInstance.prototype.observeUsing = function(observer) {
        null === this._observers && (this._observers = /* @__PURE__ */ new Set());
        this._observers.add(observer);
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          false,
          observeChild,
          observer,
          void 0,
          void 0
        );
      };
      function observeChild(child, observer) {
        if (6 === child.tag) return false;
        child = getInstanceFromHostFiber(child);
        observer.observe(child);
        return false;
      }
      FragmentInstance.prototype.unobserveUsing = function(observer) {
        var observers = this._observers;
        if (null !== observers && observers.has(observer)) {
          observers.delete(observer);
          traverseVisibleInstancesAndTextInstances(
            this._fragmentFiber.child,
            false,
            unobserveChild,
            observer,
            void 0,
            void 0
          );
          for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
            var pending = pendingIntersectionUnobserves[i];
            pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
          }
          pendingIntersectionUnobserves.length = observers;
        }
      };
      function unobserveChild(child, observer) {
        if (6 === child.tag) return false;
        child = getInstanceFromHostFiber(child);
        observer.unobserve(child);
        return false;
      }
      var pendingIntersectionUnobserves = [];
      var intersectionUnobserveScheduled = false;
      function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
        pendingIntersectionUnobserves.push({
          fragmentInstance,
          observer,
          instance
        });
        intersectionUnobserveScheduled || (intersectionUnobserveScheduled = true, requestPostPaintCallback(function() {
          intersectionUnobserveScheduled = false;
          var pending = pendingIntersectionUnobserves;
          pendingIntersectionUnobserves = [];
          for (var i = 0; i < pending.length; i++) {
            var item = pending[i];
            item.observer.unobserve(item.instance);
          }
        }));
      }
      FragmentInstance.prototype.getClientRects = function() {
        var rects = [];
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          false,
          collectClientRects,
          rects,
          void 0,
          void 0
        );
        return rects;
      };
      function collectClientRects(child, rects) {
        if (6 === child.tag) {
          child = child.stateNode;
          var range = child.ownerDocument.createRange();
          range.selectNodeContents(child);
          rects.push.apply(rects, range.getClientRects());
        } else
          child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
        return false;
      }
      FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
        var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
          this._fragmentFiber
        );
        return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
      };
      FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
        var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
          this._fragmentFiber
        );
        if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var children = [];
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          false,
          collectChildren,
          children,
          void 0,
          void 0
        );
        var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
        if (0 === children.length) {
          children = parentHostInstance;
          if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
            a: {
              for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber; ) {
                if (4 === parentHostFiber.tag) {
                  parentHostFiber = parentHostFiber.stateNode.containerInfo;
                  break a;
                }
                if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag)
                  break;
                parentHostFiber = parentHostFiber.return;
              }
              parentHostFiber = null;
            }
            null != parentHostFiber && (children = parentHostFiber);
          }
          parentHostFiber = this._fragmentFiber;
          var result = parentHostInstance = children.compareDocumentPosition(otherNode);
          children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(
            otherNode
          ), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
          return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
        }
        parentHostFiber = getInstanceFromHostFiber(children[0]);
        result = getInstanceFromHostFiber(children[children.length - 1]);
        var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
        if (null == parentHostInstanceFromDOM)
          return Node.DOCUMENT_POSITION_DISCONNECTED;
        parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
        lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
        parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
        return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(
          parentHostFiber,
          this._fragmentFiber,
          children[0],
          children[children.length - 1],
          otherNode
        ) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      };
      function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
        var otherFiber = getClosestInstanceFromNode(otherNode);
        if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
          if (precedingBoundaryFiber = !!otherFiber)
            a: {
              for (; null !== otherFiber; ) {
                if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
                  precedingBoundaryFiber = true;
                  break a;
                }
                otherFiber = otherFiber.return;
              }
              precedingBoundaryFiber = false;
            }
          return precedingBoundaryFiber;
        }
        if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
          if (null === otherFiber)
            return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
          a: {
            otherFiber = fragmentFiber;
            for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber; ) {
              if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
                otherFiber = true;
                break a;
              }
              otherFiber = otherFiber.return;
            }
            otherFiber = false;
          }
          return otherFiber;
        }
        return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(
          precedingBoundaryFiber,
          otherFiber,
          getParentForFragmentAncestors
        ), null === fragmentFiber ? fragmentFiber = false : (traverseVisibleInstancesAndTextInstances(
          fragmentFiber,
          true,
          isFiberPrecedingCheck,
          otherFiber,
          precedingBoundaryFiber
        ), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(
          followingBoundaryFiber,
          otherFiber,
          getParentForFragmentAncestors
        ), null === fragmentFiber ? fragmentFiber = false : (traverseVisibleInstancesAndTextInstances(
          fragmentFiber,
          true,
          isFiberFollowingCheck,
          otherFiber,
          followingBoundaryFiber
        ), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : false;
      }
      function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
        var range = textNode.ownerDocument.createRange();
        range.selectNodeContents(textNode);
        textNode = range.getBoundingClientRect();
        window.scrollTo(
          window.scrollX + textNode.left,
          resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight
        );
      }
      FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
        if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
        var children = [];
        traverseVisibleInstancesAndTextInstances(
          this._fragmentFiber.child,
          false,
          collectChildren,
          children,
          void 0,
          void 0
        );
        var resolvedAlignToTop = false !== alignToTop;
        if (0 === children.length) {
          var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(
            this._fragmentFiber
          );
          hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
          if (null === hostSiblings) return;
          if (6 === hostSiblings.tag) {
            alignToTop = getInstanceFromHostFiber(hostSiblings);
            scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
            return;
          }
          hostSiblings = getInstanceFromHostFiber(hostSiblings);
          if (9 !== hostSiblings.nodeType) {
            if (11 === hostSiblings.nodeType) {
              resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
              null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
              return;
            }
            hostSiblings.scrollIntoView(alignToTop);
          }
        }
        for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length); ) {
          var child = children[hostSiblings];
          6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
          hostSiblings += resolvedAlignToTop ? -1 : 1;
        }
      };
      function addFragmentHandleToFiber(child, fragmentInstance) {
        child = getInstanceFromHostFiber(child);
        addFragmentHandleToInstance(child, fragmentInstance);
        return false;
      }
      function addFragmentHandleToInstance(instance, fragmentInstance) {
        null == instance.reactFragments && (instance.reactFragments = /* @__PURE__ */ new Set());
        instance.reactFragments.add(fragmentInstance);
      }
      function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
        var eventListeners = fragmentInstance._eventListeners;
        if (null !== eventListeners)
          for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
            var _eventListeners$i3 = eventListeners[i$jscomp$0];
            childInstance.addEventListener(
              _eventListeners$i3.type,
              _eventListeners$i3.attachedListener,
              getAttachOptions(_eventListeners$i3.optionsOrUseCapture)
            );
          }
        3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
          for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
            var pending = pendingIntersectionUnobserves[i];
            if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance)
              pendingIntersectionUnobserves[writeIdx++] = pending;
          }
          pendingIntersectionUnobserves.length = writeIdx;
          observer.observe(childInstance);
        }), addFragmentHandleToInstance(childInstance, fragmentInstance));
      }
      function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
        var eventListeners = fragmentInstance._eventListeners;
        if (null !== eventListeners)
          for (var i = 0; i < eventListeners.length; i++) {
            var _eventListeners$i4 = eventListeners[i];
            childInstance.removeEventListener(
              _eventListeners$i4.type,
              _eventListeners$i4.attachedListener,
              getAttachOptions(_eventListeners$i4.optionsOrUseCapture)
            );
          }
        3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
          "string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(
            fragmentInstance,
            observer,
            childInstance
          ) : observer.unobserve(childInstance);
        }), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
      }
      function clearContainerSparingly(container) {
        var nextNode = container.firstChild;
        nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
        for (; nextNode; ) {
          var node = nextNode;
          nextNode = nextNode.nextSibling;
          switch (node.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
              clearContainerSparingly(node);
              detachDeletedInstance(node);
              continue;
            case "SCRIPT":
            case "STYLE":
              continue;
            case "LINK":
              if ("stylesheet" === node.rel.toLowerCase()) continue;
          }
          container.removeChild(node);
        }
      }
      function canHydrateInstance(instance, type, props, inRootOrSingleton) {
        for (; 1 === instance.nodeType; ) {
          var anyProps = props;
          if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
            if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type))
              break;
          } else if (!inRootOrSingleton)
            if ("input" === type && "hidden" === instance.type) {
              var name = null == anyProps.name ? null : "" + anyProps.name;
              if ("hidden" === anyProps.type && instance.getAttribute("name") === name)
                return instance;
            } else return instance;
          else if (!instance[internalHoistableMarker])
            switch (type) {
              case "meta":
                if (!instance.hasAttribute("itemprop")) break;
                return instance;
              case "link":
                name = instance.getAttribute("rel");
                if ("stylesheet" === name && instance.hasAttribute("data-precedence"))
                  break;
                else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title))
                  break;
                return instance;
              case "style":
                if (instance.hasAttribute("data-precedence")) break;
                return instance;
              case "script":
                name = instance.getAttribute("src");
                if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop"))
                  break;
                return instance;
              default:
                return instance;
            }
          instance = getNextHydratable(instance.nextSibling);
          if (null === instance) break;
        }
        return null;
      }
      function canHydrateTextInstance(instance, text2, inRootOrSingleton) {
        if ("" === text2) return null;
        for (; 3 !== instance.nodeType; ) {
          if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton)
            return null;
          instance = getNextHydratable(instance.nextSibling);
          if (null === instance) return null;
        }
        return instance;
      }
      function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
        for (; 8 !== instance.nodeType; ) {
          if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton)
            return null;
          instance = getNextHydratable(instance.nextSibling);
          if (null === instance) return null;
        }
        return instance;
      }
      function isSuspenseInstancePending(instance) {
        return "$?" === instance.data || "$~" === instance.data;
      }
      function isSuspenseInstanceFallback(instance) {
        return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
      }
      function registerSuspenseInstanceRetry(instance, callback) {
        var ownerDocument = instance.ownerDocument;
        if ("$~" === instance.data) instance._reactRetry = callback;
        else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState)
          callback();
        else {
          var listener = function() {
            callback();
            ownerDocument.removeEventListener("DOMContentLoaded", listener);
          };
          ownerDocument.addEventListener("DOMContentLoaded", listener);
          instance._reactRetry = listener;
        }
      }
      function getNextHydratable(node) {
        for (; null != node; node = node.nextSibling) {
          var nodeType = node.nodeType;
          if (1 === nodeType || 3 === nodeType) break;
          if (8 === nodeType) {
            nodeType = node.data;
            if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType)
              break;
            if ("/$" === nodeType || "/&" === nodeType) return null;
          }
        }
        return node;
      }
      var previousHydratableOnEnteringScopedSingleton = null;
      function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
        hydrationInstance = hydrationInstance.nextSibling;
        for (var depth = 0; hydrationInstance; ) {
          if (8 === hydrationInstance.nodeType) {
            var data = hydrationInstance.data;
            if ("/$" === data || "/&" === data) {
              if (0 === depth)
                return getNextHydratable(hydrationInstance.nextSibling);
              depth--;
            } else
              "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
          }
          hydrationInstance = hydrationInstance.nextSibling;
        }
        return null;
      }
      function getParentHydrationBoundary(targetInstance) {
        targetInstance = targetInstance.previousSibling;
        for (var depth = 0; targetInstance; ) {
          if (8 === targetInstance.nodeType) {
            var data = targetInstance.data;
            if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
              if (0 === depth) return targetInstance;
              depth--;
            } else "/$" !== data && "/&" !== data || depth++;
          }
          targetInstance = targetInstance.previousSibling;
        }
        return null;
      }
      function setFocusIfFocusable(node, focusOptions) {
        function handleFocus() {
          didFocus = true;
        }
        if (node.ownerDocument.activeElement === node) return true;
        var didFocus = false;
        try {
          node.ownerDocument.addEventListener("focus", handleFocus, true), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
        } finally {
          node.ownerDocument.removeEventListener("focus", handleFocus, true);
        }
        return didFocus;
      }
      function requestPostPaintCallback(callback) {
        localRequestAnimationFrame(function() {
          localRequestAnimationFrame(function(time) {
            return callback(time);
          });
        });
      }
      function resolveSingletonInstance(type, props, rootContainerInstance) {
        props = getOwnerDocumentFromRootContainer(rootContainerInstance);
        switch (type) {
          case "html":
            type = props.documentElement;
            if (!type) throw Error(formatProdErrorMessage(452));
            return type;
          case "head":
            type = props.head;
            if (!type) throw Error(formatProdErrorMessage(453));
            return type;
          case "body":
            type = props.body;
            if (!type) throw Error(formatProdErrorMessage(454));
            return type;
          default:
            throw Error(formatProdErrorMessage(451));
        }
      }
      function releaseSingletonInstance(instance, type, props) {
        for (var propKey in props) {
          var propValue = props[propKey];
          props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
        }
        null != props.dangerouslySetInnerHTML && (instance.textContent = "");
        instance.onclick === noop$1 && (instance.onclick = null);
        detachDeletedInstance(instance);
      }
      function clearSingletonPreambleContribution(instance) {
        for (var attributes = instance.attributes; attributes.length; )
          instance.removeAttributeNode(attributes[0]);
        detachDeletedInstance(instance);
      }
      var preloadPropsMap = /* @__PURE__ */ new Map();
      var preconnectsSet = /* @__PURE__ */ new Set();
      function getHoistableRoot(container) {
        if ("function" === typeof container.getRootNode) {
          var rootNode = container.getRootNode();
          if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
        }
        return 9 === container.nodeType ? container : container.ownerDocument;
      }
      var previousDispatcher = ReactDOMSharedInternals.d;
      ReactDOMSharedInternals.d = {
        f: flushSyncWork,
        r: requestFormReset,
        D: prefetchDNS,
        C: preconnect,
        L: preload,
        m: preloadModule,
        X: preinitScript,
        S: preinitStyle,
        M: preinitModuleScript
      };
      function flushSyncWork() {
        var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
        return previousWasRendering || wasRendering;
      }
      function requestFormReset(form) {
        var formInst = getInstanceFromNode(form);
        null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
      }
      var globalDocument = "undefined" === typeof document ? null : document;
      function preconnectAs(rel, href, crossOrigin) {
        var ownerDocument = globalDocument;
        if (ownerDocument && "string" === typeof href && href) {
          var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
          limitedEscapedHref = 'link[rel="' + rel + '"][href="' + limitedEscapedHref + '"]';
          "string" === typeof crossOrigin && (limitedEscapedHref += '[crossorigin="' + crossOrigin + '"]');
          preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = { rel, crossOrigin, href }, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
        }
      }
      function prefetchDNS(href) {
        previousDispatcher.D(href);
        preconnectAs("dns-prefetch", href, null);
      }
      function preconnect(href, crossOrigin) {
        previousDispatcher.C(href, crossOrigin);
        preconnectAs("preconnect", href, crossOrigin);
      }
      function preload(href, as, options2) {
        previousDispatcher.L(href, as, options2);
        var ownerDocument = globalDocument;
        if (ownerDocument && href && as) {
          var preloadSelector = 'link[rel="preload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"]';
          "image" === as ? options2 && options2.imageSrcSet ? (preloadSelector += '[imagesrcset="' + escapeSelectorAttributeValueInsideDoubleQuotes(
            options2.imageSrcSet
          ) + '"]', "string" === typeof options2.imageSizes && (preloadSelector += '[imagesizes="' + escapeSelectorAttributeValueInsideDoubleQuotes(
            options2.imageSizes
          ) + '"]')) : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]' : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]';
          var key = preloadSelector;
          switch (as) {
            case "style":
              key = getStyleKey(href);
              break;
            case "script":
              key = getScriptKey(href);
          }
          if (!(preloadPropsMap.has(key) || (href = assign(
            {
              rel: "preload",
              href: "image" === as && options2 && options2.imageSrcSet ? void 0 : href,
              as
            },
            options2
          ), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
            var instance = ownerDocument.createElement("link");
            setInitialProperties(instance, "link", href);
            "style" === as && (instance[internalLoadPendingKey] = true, instance.onload = instance.onerror = function() {
              clearPendingLoadOnNode(instance);
            });
            markNodeAsHoistable(instance);
            ownerDocument.head.appendChild(instance);
          }
        }
      }
      function preloadModule(href, options2) {
        previousDispatcher.m(href, options2);
        var ownerDocument = globalDocument;
        if (ownerDocument && href) {
          var as = options2 && "string" === typeof options2.as ? options2.as : "script", preloadSelector = 'link[rel="modulepreload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"][href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]', key = preloadSelector;
          switch (as) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              key = getScriptKey(href);
          }
          if (!preloadPropsMap.has(key) && (href = assign({ rel: "modulepreload", href }, options2), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
            switch (as) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
                  return;
            }
            as = ownerDocument.createElement("link");
            setInitialProperties(as, "link", href);
            markNodeAsHoistable(as);
            ownerDocument.head.appendChild(as);
          }
        }
      }
      function preinitStyle(href, precedence, options2) {
        previousDispatcher.S(href, precedence, options2);
        var ownerDocument = globalDocument;
        if (ownerDocument && href) {
          var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
          precedence = precedence || "default";
          var resource = styles.get(key);
          if (!resource) {
            var state = { loading: 0, preload: null };
            if (resource = ownerDocument.querySelector(
              getStylesheetSelectorFromKey(key)
            ))
              state.loading = 5;
            else {
              href = assign(
                { rel: "stylesheet", href, "data-precedence": precedence },
                options2
              );
              (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options2);
              var link = resource = ownerDocument.createElement("link");
              markNodeAsHoistable(link);
              setInitialProperties(link, "link", href);
              link._p = new Promise(function(resolve, reject) {
                link.onload = resolve;
                link.onerror = reject;
              });
              link.addEventListener("load", function() {
                state.loading |= 1;
              });
              link.addEventListener("error", function() {
                state.loading |= 2;
              });
              state.loading |= 4;
              insertStylesheet(resource, precedence, ownerDocument);
            }
            resource = {
              type: "stylesheet",
              instance: resource,
              count: 1,
              state
            };
            styles.set(key, resource);
          }
        }
      }
      function preinitScript(src, options2) {
        previousDispatcher.X(src, options2);
        var ownerDocument = globalDocument;
        if (ownerDocument && src) {
          var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
          resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
            type: "script",
            instance: resource,
            count: 1,
            state: null
          }, scripts.set(key, resource));
        }
      }
      function preinitModuleScript(src, options2) {
        previousDispatcher.M(src, options2);
        var ownerDocument = globalDocument;
        if (ownerDocument && src) {
          var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
          resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true, type: "module" }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
            type: "script",
            instance: resource,
            count: 1,
            state: null
          }, scripts.set(key, resource));
        }
      }
      function getResource(type, currentProps, pendingProps, currentResource) {
        var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
        if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
        switch (type) {
          case "meta":
          case "title":
            return null;
          case "style":
            return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(
              JSCompiler_inline_result
            ).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
              type: "style",
              instance: null,
              count: 0,
              state: null
            }, currentProps.set(pendingProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
          case "link":
            if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
              type = getStyleKey(pendingProps.href);
              var styles$268 = getResourcesFromRoot(
                JSCompiler_inline_result
              ).hoistableStyles, resource$269 = styles$268.get(type);
              resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null }
              }, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(
                getStylesheetSelectorFromKey(type)
              )) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
                rel: "preload",
                as: "style",
                href: pendingProps.href,
                crossOrigin: pendingProps.crossOrigin,
                integrity: pendingProps.integrity,
                media: pendingProps.media,
                hrefLang: pendingProps.hrefLang,
                referrerPolicy: pendingProps.referrerPolicy
              }, preloadPropsMap.set(type, styles$268)), preloadStylesheet(
                JSCompiler_inline_result,
                type,
                styles$268,
                resource$269.state
              )));
              if (currentProps && null === currentResource)
                throw Error(formatProdErrorMessage(528, ""));
              return resource$269;
            }
            if (currentProps && null !== currentResource)
              throw Error(formatProdErrorMessage(529, ""));
            return null;
          case "script":
            return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(
              JSCompiler_inline_result
            ).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
              type: "script",
              instance: null,
              count: 0,
              state: null
            }, currentProps.set(pendingProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
          default:
            throw Error(formatProdErrorMessage(444, type));
        }
      }
      function getStyleKey(href) {
        return 'href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"';
      }
      function getStylesheetSelectorFromKey(key) {
        return 'link[rel="stylesheet"][' + key + "]";
      }
      function stylesheetPropsFromRawProps(rawProps) {
        return assign({}, rawProps, {
          "data-precedence": rawProps.precedence,
          precedence: null
        });
      }
      function preloadStylesheet(ownerDocument, key, preloadProps, state) {
        if (key = ownerDocument.querySelector(
          'link[rel="preload"][as="style"][' + key + "]"
        )) {
          if (true !== key[internalLoadPendingKey]) {
            state.loading = 1;
            return;
          }
        } else
          key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = true, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
        state.preload = key;
        key.addEventListener("load", function() {
          return state.loading |= 1;
        });
        key.addEventListener("error", function() {
          return state.loading |= 2;
        });
      }
      function getScriptKey(src) {
        return '[src="' + escapeSelectorAttributeValueInsideDoubleQuotes(src) + '"]';
      }
      function getScriptSelectorFromKey(key) {
        return "script[async]" + key;
      }
      function acquireResource(hoistableRoot, resource, props) {
        resource.count++;
        if (null === resource.instance)
          switch (resource.type) {
            case "style":
              var instance = hoistableRoot.querySelector(
                'style[data-href~="' + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + '"]'
              );
              if (instance)
                return resource.instance = instance, markNodeAsHoistable(instance), instance;
              var styleProps = assign({}, props, {
                "data-href": props.href,
                "data-precedence": props.precedence,
                href: null,
                precedence: null
              });
              instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement(
                "style"
              );
              markNodeAsHoistable(instance);
              setInitialProperties(instance, "style", styleProps);
              insertStylesheet(instance, props.precedence, hoistableRoot);
              return resource.instance = instance;
            case "stylesheet":
              styleProps = getStyleKey(props.href);
              var instance$274 = hoistableRoot.querySelector(
                getStylesheetSelectorFromKey(styleProps)
              );
              if (instance$274)
                return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
              instance = stylesheetPropsFromRawProps(props);
              (styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
              instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
              markNodeAsHoistable(instance$274);
              var linkInstance = instance$274;
              linkInstance._p = new Promise(function(resolve, reject) {
                linkInstance.onload = resolve;
                linkInstance.onerror = reject;
              });
              setInitialProperties(instance$274, "link", instance);
              resource.state.loading |= 4;
              insertStylesheet(instance$274, props.precedence, hoistableRoot);
              return resource.instance = instance$274;
            case "script":
              instance$274 = getScriptKey(props.src);
              if (styleProps = hoistableRoot.querySelector(
                getScriptSelectorFromKey(instance$274)
              ))
                return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
              instance = props;
              if (styleProps = preloadPropsMap.get(instance$274))
                instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
              hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
              styleProps = hoistableRoot.createElement("script");
              markNodeAsHoistable(styleProps);
              setInitialProperties(styleProps, "link", instance);
              hoistableRoot.head.appendChild(styleProps);
              return resource.instance = styleProps;
            case "void":
              return null;
            default:
              throw Error(formatProdErrorMessage(443, resource.type));
          }
        else
          "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
        return resource.instance;
      }
      function insertStylesheet(instance, precedence, root2) {
        for (var nodes = root2.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if (node.dataset.precedence === precedence) prior = node;
          else if (prior !== last) break;
        }
        prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root2.nodeType ? root2.head : root2, precedence.insertBefore(instance, precedence.firstChild));
      }
      function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
        null == stylesheetProps.crossOrigin && (stylesheetProps.crossOrigin = preloadProps.crossOrigin);
        null == stylesheetProps.referrerPolicy && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy);
        null == stylesheetProps.title && (stylesheetProps.title = preloadProps.title);
      }
      function adoptPreloadPropsForScript(scriptProps, preloadProps) {
        null == scriptProps.crossOrigin && (scriptProps.crossOrigin = preloadProps.crossOrigin);
        null == scriptProps.referrerPolicy && (scriptProps.referrerPolicy = preloadProps.referrerPolicy);
        null == scriptProps.integrity && (scriptProps.integrity = preloadProps.integrity);
      }
      var tagCaches = null;
      function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
        if (null === tagCaches) {
          var cache = /* @__PURE__ */ new Map();
          var caches = tagCaches = /* @__PURE__ */ new Map();
          caches.set(ownerDocument, cache);
        } else
          caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
        if (cache.has(type)) return cache;
        cache.set(type, null);
        ownerDocument = ownerDocument.getElementsByTagName(type);
        for (caches = 0; caches < ownerDocument.length; caches++) {
          var node = ownerDocument[caches];
          if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
            var nodeKey = node.getAttribute(keyAttribute) || "";
            nodeKey = type + nodeKey;
            var existing = cache.get(nodeKey);
            existing ? existing.push(node) : cache.set(nodeKey, [node]);
          }
        }
        return cache;
      }
      function mountHoistable(hoistableRoot, type, instance) {
        hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
        hoistableRoot.head.insertBefore(
          instance,
          "title" === type ? hoistableRoot.querySelector("head > title") : null
        );
      }
      function isHostHoistableType(type, props, hostContext) {
        if (1 === hostContext || null != props.itemProp) return false;
        switch (type) {
          case "meta":
          case "title":
            return true;
          case "style":
            if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href)
              break;
            return true;
          case "link":
            if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError)
              break;
            switch (props.rel) {
              case "stylesheet":
                return type = props.disabled, "string" === typeof props.precedence && null == type;
              default:
                return true;
            }
          case "script":
            if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src)
              return true;
        }
        return false;
      }
      function maySuspendCommit(type, props) {
        return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
      }
      function preloadResource(resource) {
        return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? false : true;
      }
      function estimateImageBytes(instance) {
        return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * 0.25;
      }
      function suspendInstance(state, instance) {
        "function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
      }
      function suspendResource(state, hoistableRoot, resource, props) {
        if ("stylesheet" === resource.type && ("string" !== typeof props.media || false !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
          if (null === resource.instance) {
            var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(
              getStylesheetSelectorFromKey(key)
            );
            if (instance) {
              hoistableRoot = instance._p;
              null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
              resource.state.loading |= 4;
              resource.instance = instance;
              markNodeAsHoistable(instance);
              return;
            }
            instance = hoistableRoot.ownerDocument || hoistableRoot;
            props = stylesheetPropsFromRawProps(props);
            (key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
            instance = instance.createElement("link");
            markNodeAsHoistable(instance);
            var linkInstance = instance;
            linkInstance._p = new Promise(function(resolve, reject) {
              linkInstance.onload = resolve;
              linkInstance.onerror = reject;
            });
            setInitialProperties(instance, "link", props);
            resource.instance = instance;
          }
          null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
          state.stylesheets.set(resource, hoistableRoot);
          (hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
        }
      }
      var estimatedBytesWithinLimit = 0;
      function waitForCommitToBeReady(state, timeoutOffset) {
        state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
        return 0 < state.count || 0 < state.imgCount ? function(commit) {
          var stylesheetTimer = setTimeout(function() {
            state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
            if (state.unsuspend) {
              var unsuspend = state.unsuspend;
              state.unsuspend = null;
              unsuspend();
            }
          }, 6e4 + timeoutOffset);
          0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
          var imgTimer = setTimeout(
            function() {
              state.waitingForImages = false;
              if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
                var unsuspend = state.unsuspend;
                state.unsuspend = null;
                unsuspend();
              }
            },
            (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset
          );
          state.unsuspend = commit;
          return function() {
            state.unsuspend = null;
            clearTimeout(stylesheetTimer);
            clearTimeout(imgTimer);
          };
        } : null;
      }
      function checkIfFullyUnsuspended(state) {
        if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
          if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
          else if (state.unsuspend) {
            var unsuspend = state.unsuspend;
            state.unsuspend = null;
            unsuspend();
          }
        }
      }
      function onUnsuspend() {
        this.count--;
        checkIfFullyUnsuspended(this);
      }
      function onUnsuspendImg() {
        this.imgCount--;
        checkIfFullyUnsuspended(this);
      }
      var precedencesByRoot = null;
      function insertSuspendedStylesheets(state, resources) {
        state.stylesheets = null;
        null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
      }
      function insertStylesheetIntoRoot(root2, resource) {
        if (!(resource.state.loading & 4)) {
          var precedences = precedencesByRoot.get(root2);
          if (precedences) var last = precedences.get(null);
          else {
            precedences = /* @__PURE__ */ new Map();
            precedencesByRoot.set(root2, precedences);
            for (var nodes = root2.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ), i = 0; i < nodes.length; i++) {
              var node = nodes[i];
              if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media"))
                precedences.set(node.dataset.precedence, node), last = node;
            }
            last && precedences.set(null, last);
          }
          nodes = resource.instance;
          node = nodes.getAttribute("data-precedence");
          i = precedences.get(node) || last;
          i === last && precedences.set(null, nodes);
          precedences.set(node, nodes);
          this.count++;
          last = onUnsuspend.bind(this);
          nodes.addEventListener("load", last);
          nodes.addEventListener("error", last);
          i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root2 = 9 === root2.nodeType ? root2.head : root2, root2.insertBefore(nodes, root2.firstChild));
          resource.state.loading |= 4;
        }
      }
      var HostTransitionContext = {
        $$typeof: REACT_CONTEXT_TYPE,
        Provider: null,
        Consumer: null,
        _currentValue: sharedNotPendingObject,
        _currentValue2: sharedNotPendingObject,
        _threadCount: 0
      };
      function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
        this.tag = 1;
        this.containerInfo = containerInfo;
        this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
        this.callbackPriority = 0;
        this.expirationTimes = createLaneMap(-1);
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = createLaneMap(0);
        this.hiddenUpdates = createLaneMap(null);
        this.identifierPrefix = identifierPrefix;
        this.onUncaughtError = onUncaughtError;
        this.onCaughtError = onCaughtError;
        this.onRecoverableError = onRecoverableError;
        this.pooledCache = null;
        this.pooledCacheLanes = 0;
        this.formState = formState;
        this.transitionTypes = null;
        this.incompleteTransitions = /* @__PURE__ */ new Map();
      }
      function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
        containerInfo = new FiberRootNode(
          containerInfo,
          tag,
          hydrate,
          identifierPrefix,
          onUncaughtError,
          onCaughtError,
          onRecoverableError,
          onDefaultTransitionIndicator,
          formState
        );
        tag = 1;
        true === isStrictMode && (tag |= 24);
        isStrictMode = createFiberImplClass(3, null, null, tag);
        containerInfo.current = isStrictMode;
        isStrictMode.stateNode = containerInfo;
        tag = createCache();
        tag.refCount++;
        containerInfo.pooledCache = tag;
        tag.refCount++;
        isStrictMode.memoizedState = {
          element: initialChildren,
          isDehydrated: hydrate,
          cache: tag
        };
        initializeUpdateQueue(isStrictMode);
        return containerInfo;
      }
      function getContextForSubtree(parentComponent) {
        if (!parentComponent) return emptyContextObject;
        parentComponent = emptyContextObject;
        return parentComponent;
      }
      function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
        parentComponent = getContextForSubtree(parentComponent);
        null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
        container = createUpdate(lane);
        container.payload = { element };
        callback = void 0 === callback ? null : callback;
        null !== callback && (container.callback = callback);
        element = enqueueUpdate(rootFiber, container, lane);
        null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
      }
      function markRetryLaneImpl(fiber, retryLane) {
        fiber = fiber.memoizedState;
        if (null !== fiber && null !== fiber.dehydrated) {
          var a = fiber.retryLane;
          fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
        }
      }
      function markRetryLaneIfNotHydrated(fiber, retryLane) {
        markRetryLaneImpl(fiber, retryLane);
        (fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
      }
      function attemptContinuousHydration(fiber) {
        if (13 === fiber.tag || 31 === fiber.tag) {
          var root2 = enqueueConcurrentRenderForLane(fiber, 67108864);
          null !== root2 && scheduleUpdateOnFiber(root2, fiber, 67108864);
          markRetryLaneIfNotHydrated(fiber, 67108864);
        }
      }
      function attemptHydrationAtCurrentPriority(fiber) {
        if (13 === fiber.tag || 31 === fiber.tag) {
          var lane = requestUpdateLane();
          lane = getBumpedLaneForHydrationByLane(lane);
          var root2 = enqueueConcurrentRenderForLane(fiber, lane);
          null !== root2 && scheduleUpdateOnFiber(root2, fiber, lane);
          markRetryLaneIfNotHydrated(fiber, lane);
        }
      }
      var _enabled = true;
      function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
        var prevTransition = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        try {
          ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
        } finally {
          ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
        }
      }
      function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
        var prevTransition = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        try {
          ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
        } finally {
          ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
        }
      }
      function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
        if (_enabled) {
          var blockedOn = findInstanceBlockingEvent(nativeEvent);
          if (null === blockedOn)
            dispatchEventForPluginEventSystem(
              domEventName,
              eventSystemFlags,
              nativeEvent,
              return_targetInst,
              targetContainer
            ), clearIfContinuousEvent(domEventName, nativeEvent);
          else if (queueIfContinuousEvent(
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          ))
            nativeEvent.stopPropagation();
          else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
            for (; null !== blockedOn; ) {
              var fiber = getInstanceFromNode(blockedOn);
              if (null !== fiber)
                switch (fiber.tag) {
                  case 3:
                    fiber = fiber.stateNode;
                    if (fiber.current.memoizedState.isDehydrated) {
                      var lanes = getHighestPriorityLanes(fiber.pendingLanes);
                      if (0 !== lanes) {
                        var root2 = fiber;
                        root2.pendingLanes |= 2;
                        for (root2.entangledLanes |= 2; lanes; ) {
                          var lane = 1 << 31 - clz32(lanes);
                          root2.entanglements[1] |= lane;
                          lanes &= ~lane;
                        }
                        ensureRootIsScheduled(fiber);
                        0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, false));
                      }
                    }
                    break;
                  case 31:
                  case 13:
                    root2 = enqueueConcurrentRenderForLane(fiber, 2), null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
                }
              fiber = findInstanceBlockingEvent(nativeEvent);
              null === fiber && dispatchEventForPluginEventSystem(
                domEventName,
                eventSystemFlags,
                nativeEvent,
                return_targetInst,
                targetContainer
              );
              if (fiber === blockedOn) break;
              blockedOn = fiber;
            }
            null !== blockedOn && nativeEvent.stopPropagation();
          } else
            dispatchEventForPluginEventSystem(
              domEventName,
              eventSystemFlags,
              nativeEvent,
              null,
              targetContainer
            );
        }
      }
      function findInstanceBlockingEvent(nativeEvent) {
        nativeEvent = getEventTarget(nativeEvent);
        return findInstanceBlockingTarget(nativeEvent);
      }
      var return_targetInst = null;
      function findInstanceBlockingTarget(targetNode) {
        return_targetInst = null;
        targetNode = getClosestInstanceFromNode(targetNode);
        if (null !== targetNode) {
          var nearestMounted = getNearestMountedFiber(targetNode);
          if (null === nearestMounted) targetNode = null;
          else {
            var tag = nearestMounted.tag;
            if (13 === tag) {
              targetNode = getSuspenseInstanceFromFiber(nearestMounted);
              if (null !== targetNode) return targetNode;
              targetNode = null;
            } else if (31 === tag) {
              targetNode = getActivityInstanceFromFiber(nearestMounted);
              if (null !== targetNode) return targetNode;
              targetNode = null;
            } else if (3 === tag) {
              if (nearestMounted.stateNode.current.memoizedState.isDehydrated)
                return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
              targetNode = null;
            } else nearestMounted !== targetNode && (targetNode = null);
          }
        }
        return_targetInst = targetNode;
        return null;
      }
      function getEventPriority(domEventName) {
        switch (domEventName) {
          case "beforetoggle":
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "seeked":
          case "submit":
          case "toggle":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "fullscreenerror":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 2;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "resize":
          case "scroll":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 8;
          case "message":
            switch (getCurrentPriorityLevel()) {
              case ImmediatePriority:
                return 2;
              case UserBlockingPriority:
                return 8;
              case NormalPriority$1:
              case LowPriority:
                return 32;
              case IdlePriority:
                return 268435456;
              default:
                return 32;
            }
          default:
            return 32;
        }
      }
      var hasScheduledReplayAttempt = false;
      var queuedFocus = null;
      var queuedDrag = null;
      var queuedMouse = null;
      var queuedPointers = /* @__PURE__ */ new Map();
      var queuedPointerCaptures = /* @__PURE__ */ new Map();
      var queuedExplicitHydrationTargets = [];
      var discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
      function clearIfContinuousEvent(domEventName, nativeEvent) {
        switch (domEventName) {
          case "focusin":
          case "focusout":
            queuedFocus = null;
            break;
          case "dragenter":
          case "dragleave":
            queuedDrag = null;
            break;
          case "mouseover":
          case "mouseout":
            queuedMouse = null;
            break;
          case "pointerover":
          case "pointerout":
            queuedPointers.delete(nativeEvent.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            queuedPointerCaptures.delete(nativeEvent.pointerId);
        }
      }
      function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
        if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent)
          return existingQueuedEvent = {
            blockedOn,
            domEventName,
            eventSystemFlags,
            nativeEvent,
            targetContainers: [targetContainer]
          }, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
        existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
        blockedOn = existingQueuedEvent.targetContainers;
        null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
        return existingQueuedEvent;
      }
      function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
        switch (domEventName) {
          case "focusin":
            return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(
              queuedFocus,
              blockedOn,
              domEventName,
              eventSystemFlags,
              targetContainer,
              nativeEvent
            ), true;
          case "dragenter":
            return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(
              queuedDrag,
              blockedOn,
              domEventName,
              eventSystemFlags,
              targetContainer,
              nativeEvent
            ), true;
          case "mouseover":
            return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(
              queuedMouse,
              blockedOn,
              domEventName,
              eventSystemFlags,
              targetContainer,
              nativeEvent
            ), true;
          case "pointerover":
            var pointerId = nativeEvent.pointerId;
            queuedPointers.set(
              pointerId,
              accumulateOrCreateContinuousQueuedReplayableEvent(
                queuedPointers.get(pointerId) || null,
                blockedOn,
                domEventName,
                eventSystemFlags,
                targetContainer,
                nativeEvent
              )
            );
            return true;
          case "gotpointercapture":
            return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(
              pointerId,
              accumulateOrCreateContinuousQueuedReplayableEvent(
                queuedPointerCaptures.get(pointerId) || null,
                blockedOn,
                domEventName,
                eventSystemFlags,
                targetContainer,
                nativeEvent
              )
            ), true;
        }
        return false;
      }
      function attemptExplicitHydrationTarget(queuedTarget) {
        var targetInst = getClosestInstanceFromNode(queuedTarget.target);
        if (null !== targetInst) {
          var nearestMounted = getNearestMountedFiber(targetInst);
          if (null !== nearestMounted) {
            if (targetInst = nearestMounted.tag, 13 === targetInst) {
              if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
                queuedTarget.blockedOn = targetInst;
                runWithPriority(queuedTarget.priority, function() {
                  attemptHydrationAtCurrentPriority(nearestMounted);
                });
                return;
              }
            } else if (31 === targetInst) {
              if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
                queuedTarget.blockedOn = targetInst;
                runWithPriority(queuedTarget.priority, function() {
                  attemptHydrationAtCurrentPriority(nearestMounted);
                });
                return;
              }
            } else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
              queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
              return;
            }
          }
        }
        queuedTarget.blockedOn = null;
      }
      function attemptReplayContinuousQueuedEvent(queuedEvent) {
        if (null !== queuedEvent.blockedOn) return false;
        for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length; ) {
          var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
          if (null === nextBlockedOn) {
            nextBlockedOn = queuedEvent.nativeEvent;
            var nativeEventClone = new nextBlockedOn.constructor(
              nextBlockedOn.type,
              nextBlockedOn
            );
            currentReplayingEvent = nativeEventClone;
            nextBlockedOn.target.dispatchEvent(nativeEventClone);
            currentReplayingEvent = null;
          } else
            return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, false;
          targetContainers.shift();
        }
        return true;
      }
      function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
        attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
      }
      function replayUnblockedEvents() {
        hasScheduledReplayAttempt = false;
        null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
        null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
        null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
        queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
        queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
      }
      function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
        queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = true, Scheduler.unstable_scheduleCallback(
          Scheduler.unstable_NormalPriority,
          replayUnblockedEvents
        )));
      }
      var lastScheduledReplayQueue = null;
      function scheduleReplayQueueIfNeeded(formReplayingQueue) {
        lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(
          Scheduler.unstable_NormalPriority,
          function() {
            lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
            for (var i = 0; i < formReplayingQueue.length; i += 3) {
              var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
              if ("function" !== typeof submitterOrAction)
                if (null === findInstanceBlockingTarget(submitterOrAction || form))
                  continue;
                else break;
              var formInst = getInstanceFromNode(form);
              null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(
                formInst,
                {
                  pending: true,
                  data: formData,
                  method: form.method,
                  action: submitterOrAction
                },
                submitterOrAction,
                formData
              ));
            }
          }
        ));
      }
      function retryIfBlockedOn(unblocked) {
        function unblock(queuedEvent) {
          return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
        }
        null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
        null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
        null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
        queuedPointers.forEach(unblock);
        queuedPointerCaptures.forEach(unblock);
        for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
          var queuedTarget = queuedExplicitHydrationTargets[i];
          queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
        }
        for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn); )
          attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
        i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
        if (null != i)
          for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
            var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
            if ("function" === typeof submitterOrAction)
              formProps || scheduleReplayQueueIfNeeded(i);
            else if (formProps) {
              var action = null;
              if (submitterOrAction && submitterOrAction.hasAttribute("formAction"))
                if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null)
                  action = formProps.formAction;
                else {
                  if (null !== findInstanceBlockingTarget(form)) continue;
                }
              else action = formProps.action;
              "function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
              scheduleReplayQueueIfNeeded(i);
            }
          }
      }
      function defaultOnDefaultTransitionIndicator() {
        function handleNavigate(event) {
          event.canIntercept && "react-transition" === event.info && event.intercept({
            handler: function() {
              return new Promise(function(resolve) {
                return pendingResolve = resolve;
              });
            },
            focusReset: "manual",
            scroll: "manual"
          });
        }
        function handleNavigateComplete() {
          null !== pendingResolve && (pendingResolve(), pendingResolve = null);
          isCancelled || setTimeout(startFakeNavigation, 20);
        }
        function startFakeNavigation() {
          if (!isCancelled && !navigation.transition) {
            var currentEntry = navigation.currentEntry;
            currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
              state: currentEntry.getState(),
              info: "react-transition",
              history: "replace"
            });
          }
        }
        if ("object" === typeof navigation) {
          var isCancelled = false, pendingResolve = null;
          navigation.addEventListener("navigate", handleNavigate);
          navigation.addEventListener("navigatesuccess", handleNavigateComplete);
          navigation.addEventListener("navigateerror", handleNavigateComplete);
          setTimeout(startFakeNavigation, 100);
          return function() {
            isCancelled = true;
            navigation.removeEventListener("navigate", handleNavigate);
            navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
            navigation.removeEventListener("navigateerror", handleNavigateComplete);
            null !== pendingResolve && (pendingResolve(), pendingResolve = null);
          };
        }
      }
      function ReactDOMRoot(internalRoot) {
        this._internalRoot = internalRoot;
      }
      ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
        var root2 = this._internalRoot;
        if (null === root2) throw Error(formatProdErrorMessage(409));
        var current = root2.current, lane = requestUpdateLane();
        updateContainerImpl(current, lane, children, root2, null, null);
      };
      ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
        var root2 = this._internalRoot;
        if (null !== root2) {
          this._internalRoot = null;
          var container = root2.containerInfo;
          updateContainerImpl(root2.current, 2, null, root2, null, null);
          flushSyncWork$1();
          container[internalContainerInstanceKey] = null;
        }
      };
      function ReactDOMHydrationRoot(internalRoot) {
        this._internalRoot = internalRoot;
      }
      ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
        if (target) {
          var updatePriority = resolveUpdatePriority();
          target = { blockedOn: null, target, priority: updatePriority };
          for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++) ;
          queuedExplicitHydrationTargets.splice(i, 0, target);
          0 === i && attemptExplicitHydrationTarget(target);
        }
      };
      var isomorphicReactPackageVersion$jscomp$inline_2043 = React5.version;
      if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043)
        throw Error(
          formatProdErrorMessage(
            527,
            isomorphicReactPackageVersion$jscomp$inline_2043,
            "19.3.1"
          )
        );
      ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
        var fiber = componentOrElement._reactInternals;
        if (void 0 === fiber) {
          if ("function" === typeof componentOrElement.render)
            throw Error(formatProdErrorMessage(188));
          componentOrElement = Object.keys(componentOrElement).join(",");
          throw Error(formatProdErrorMessage(268, componentOrElement));
        }
        componentOrElement = findCurrentFiberUsingSlowPath(fiber);
        componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
        componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
        return componentOrElement;
      };
      var internals$jscomp$inline_2586 = {
        bundleType: 0,
        version: "19.3.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: ReactSharedInternals,
        reconcilerVersion: "19.3.1"
      };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber)
          try {
            rendererID = hook$jscomp$inline_2587.inject(
              internals$jscomp$inline_2586
            ), injectedHook = hook$jscomp$inline_2587;
          } catch (err) {
          }
      }
      var hook$jscomp$inline_2587;
      exports.createRoot = function(container, options2) {
        if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
        var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
        null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError));
        options2 = createFiberRoot(
          container,
          1,
          false,
          null,
          null,
          isStrictMode,
          identifierPrefix,
          null,
          onUncaughtError,
          onCaughtError,
          onRecoverableError,
          defaultOnDefaultTransitionIndicator
        );
        container[internalContainerInstanceKey] = options2.current;
        listenToAllSupportedEvents(container);
        return new ReactDOMRoot(options2);
      };
      exports.hydrateRoot = function(container, initialChildren, options2) {
        if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
        var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, formState = null;
        null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError), void 0 !== options2.formState && (formState = options2.formState));
        initialChildren = createFiberRoot(
          container,
          1,
          true,
          initialChildren,
          null != options2 ? options2 : null,
          isStrictMode,
          identifierPrefix,
          formState,
          onUncaughtError,
          onCaughtError,
          onRecoverableError,
          defaultOnDefaultTransitionIndicator
        );
        initialChildren.context = getContextForSubtree(null);
        options2 = initialChildren.current;
        isStrictMode = requestUpdateLane();
        isStrictMode = getBumpedLaneForHydrationByLane(isStrictMode);
        identifierPrefix = createUpdate(isStrictMode);
        identifierPrefix.callback = null;
        enqueueUpdate(options2, identifierPrefix, isStrictMode);
        options2 = isStrictMode;
        initialChildren.current.lanes = options2;
        markRootUpdated$1(initialChildren, options2);
        ensureRootIsScheduled(initialChildren);
        container[internalContainerInstanceKey] = initialChildren.current;
        listenToAllSupportedEvents(container);
        return new ReactDOMHydrationRoot(initialChildren);
      };
      exports.version = "19.3.1";
    }
  });

  // ../frontend/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../frontend/node_modules/react-dom/client.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_client_production();
      } else {
        module.exports = null;
      }
    }
  });

  // src/demo.jsx
  var import_react4 = __toESM(require_react(), 1);
  var import_client = __toESM(require_client(), 1);

  // src/core/questions.js
  var SECTIONS = [
    { id: "s01", name: "\u751F\u610F", description: "\u5B83\u5230\u5E95\u9760\u4EC0\u4E48\u8D5A\u94B1\uFF0C\u94B1\u662F\u4E0D\u662F\u771F\u7684" },
    { id: "s02", name: "\u884C\u4E1A", description: "\u8D5B\u9053\u5F80\u54EA\u8D70\uFF0C\u7ADE\u4E89\u683C\u5C40\u597D\u4E0D\u597D" },
    { id: "s03", name: "\u62A4\u57CE\u6CB3", description: "\u51ED\u4EC0\u4E48\u5B83\u80FD\u6301\u7EED\u8D5A\uFF0C\u522B\u4EBA\u62A2\u4E0D\u8D70" },
    { id: "s04", name: "\u8D22\u52A1", description: "\u5229\u6DA6\u662F\u4E0D\u662F\u771F\u94B1\uFF0C\u8D44\u4EA7\u8D1F\u503A\u8868\u6709\u6CA1\u6709\u96F7" },
    { id: "s05", name: "\u6210\u957F", description: "\u672A\u6765\u7684\u589E\u957F\u4ECE\u54EA\u91CC\u6765\uFF0C\u8981\u82B1\u591A\u5C11\u94B1" },
    { id: "s06", name: "\u6CBB\u7406", description: "\u8C01\u5728\u638C\u8235\uFF0C\u4F1A\u4E0D\u4F1A\u5751\u5C0F\u80A1\u4E1C" },
    { id: "s07", name: "\u4F30\u503C", description: "\u503C\u591A\u5C11\u94B1\uFF0C\u4E70\u4EF7\u6709\u6CA1\u6709\u5B89\u5168\u8FB9\u9645" },
    { id: "s08", name: "\u98CE\u9669", description: "\u6211\u4F1A\u600E\u4E48\u4E8F\uFF0C\u53CD\u65B9\u600E\u4E48\u8BF4" },
    { id: "s09", name: "\u4ED3\u4F4D", description: "\u8FD9\u7B14\u94B1\u8BE5\u600E\u4E48\u653E\uFF0C\u6700\u574F\u60C5\u51B5\u625B\u4E0D\u625B\u5F97\u4F4F" },
    { id: "s10", name: "\u51B3\u7B56", description: "\u4E70/\u4E0D\u4E70/\u5356\u7684\u6761\u4EF6\u5199\u6E05\u695A\u4E86\u6CA1\u6709" }
  ];
  var QUESTIONS = [
    { id: "q01", index: 1, section: 0, text: "\u7528\u4E00\u53E5\u8BDD\u8BF4\u6E05\uFF1A\u516C\u53F8\u9760\u4EC0\u4E48\u4EA7\u54C1/\u670D\u52A1\uFF0C\u5411\u8C01\u6536\u94B1\uFF1F", why: "\u8BF4\u4E0D\u6E05\u5C31\u662F\u6CA1\u770B\u61C2", requiresNote: true, badAnswer: null },
    { id: "q02", index: 2, section: 0, text: "\u6536\u5165\u662F\u4E00\u6B21\u6027\u7684\uFF0C\u8FD8\u662F\u53EF\u91CD\u590D\u7684\uFF1F\u8001\u5BA2\u6237\u4F1A\u6BCF\u5E74\u56DE\u6765\u5417\uFF1F", why: "\u91CD\u590D\u6536\u5165\u51B3\u5B9A\u751F\u610F\u7684\u53EF\u9884\u6D4B\u6027", requiresNote: false, badAnswer: null },
    { id: "q03", index: 3, section: 0, text: "\u524D\u4E94\u5927\u5BA2\u6237\u5360\u6536\u5165\u591A\u5C11\uFF1F\u5931\u53BB\u6700\u5927\u5BA2\u6237\u4F1A\u600E\u6837\uFF1F", why: "\u5BA2\u6237\u96C6\u4E2D\u5EA6\u662F\u5229\u6DA6\u7684\u6697\u7901", requiresNote: false, badAnswer: null },
    { id: "q04", index: 4, section: 0, text: "\u4EA7\u54C1\u662F\u521A\u9700\u8FD8\u662F\u53EF\u9009\uFF1F\u7ECF\u6D4E\u4E0B\u884C\u65F6\uFF0C\u5BA2\u6237\u4F1A\u5148\u780D\u6389\u5B83\u5417\uFF1F", why: "\u9700\u6C42\u5F39\u6027\u51B3\u5B9A\u5468\u671F\u91CC\u7684\u6297\u8DCC\u6027", requiresNote: false, badAnswer: null },
    { id: "q05", index: 5, section: 0, text: "\u8FC7\u53BB 5 \u5E74\uFF0C\u516C\u53F8\u9760\u63D0\u4EF7\u8FD8\u662F\u9760\u8D70\u91CF\u589E\u957F\uFF1F\u5404\u8D21\u732E\u591A\u5C11\uFF1F", why: "\u5206\u6E05\u589E\u957F\u7684\u8D28\u91CF", requiresNote: false, badAnswer: null },
    { id: "q06", index: 6, section: 0, text: "\u6210\u672C\u91CC\u6700\u5927\u7684\u4E00\u9879\u662F\u4EC0\u4E48\uFF1F\u5B83\u5BF9\u54EA\u79CD\u4EF7\u683C\u6700\u654F\u611F\uFF1F", why: "\u627E\u5230\u5229\u6DA6\u7684\u547D\u95E8", requiresNote: false, badAnswer: null },
    { id: "q07", index: 7, section: 0, text: "\u7EF4\u6301\u73B0\u6709\u4EA7\u80FD\uFF0C\u6BCF\u5E74\u5FC5\u987B\u6295\u5165\u591A\u5C11\u8D44\u672C\u5F00\u652F\uFF1F", why: "\u9AD8\u8D44\u672C\u5F00\u652F\u4F1A\u5403\u6389\u81EA\u7531\u73B0\u91D1\u6D41", requiresNote: false, badAnswer: null },
    { id: "q08", index: 8, section: 0, text: "\u5E94\u6536\u8D26\u6B3E\u548C\u5B58\u8D27\u5360\u6536\u5165\u7684\u6BD4\u4F8B\uFF0C\u8FC7\u53BB 3 \u5E74\u662F\u5426\u6301\u7EED\u4E0A\u5347\uFF1F", why: "\u589E\u957F\u662F\u4E0D\u662F\u9760\u8D4A\u9500\u548C\u538B\u8D27\u5806\u51FA\u6765\u7684", requiresNote: false, badAnswer: "yes" },
    { id: "q09", index: 9, section: 0, text: "\u5229\u6DA6\u91CC\u6709\u591A\u5C11\u6765\u81EA\u4E3B\u8425\uFF0C\u591A\u5C11\u6765\u81EA\u8865\u8D34\u3001\u6295\u8D44\u6536\u76CA\u3001\u8D44\u4EA7\u5904\u7F6E\uFF1F", why: "\u975E\u7ECF\u5E38\u6027\u635F\u76CA\u4E0D\u53EF\u6301\u7EED", requiresNote: false, badAnswer: null },
    { id: "q10", index: 10, section: 0, text: "\u5982\u679C\u660E\u5929\u4E3B\u8981\u5BF9\u624B\u964D\u4EF7 20%\uFF0C\u516C\u53F8\u8DDF\u4E0D\u8DDF\uFF1F\u8DDF\u4E86\u4F1A\u600E\u6837\uFF1F", why: "\u6D4B\u8BD5\u6210\u672C\u97E7\u6027\u548C\u7ADE\u4E89\u683C\u5C40", requiresNote: true, badAnswer: null },
    { id: "q11", index: 11, section: 1, text: "\u884C\u4E1A\u8FC7\u53BB 5 \u5E74\u589E\u901F\u591A\u5C11\uFF1F\u672A\u6765 3 \u5E74\u9760\u4EC0\u4E48\u589E\u957F\uFF1F", why: "\u5148\u770B\u6C60\u5B50\uFF0C\u518D\u770B\u9C7C", requiresNote: false, badAnswer: null },
    { id: "q12", index: 12, section: 1, text: "\u884C\u4E1A CR5 \u5728\u63D0\u5347\u8FD8\u662F\u4E0B\u964D\uFF1F\u4E3A\u4EC0\u4E48\uFF1F", why: "\u96C6\u4E2D\u5EA6\u51B3\u5B9A\u9F99\u5934\u7684\u5B9A\u4EF7\u6743", requiresNote: false, badAnswer: null },
    { id: "q13", index: 13, section: 1, text: "\u516C\u53F8\u662F\u4EF7\u683C\u5236\u5B9A\u8005\u3001\u4EF7\u683C\u63A5\u53D7\u8005\uFF0C\u8FD8\u662F\u653F\u7B56\u5B9A\u4EF7\u7684\u63A5\u53D7\u8005\uFF1F", why: "\u5B9A\u4EF7\u6743\u662F\u5229\u6DA6\u7387\u7684\u6E90\u5934", requiresNote: false, badAnswer: null },
    { id: "q14", index: 14, section: 1, text: "\u6700\u5F3A\u7684\u4E09\u4E2A\u5BF9\u624B\u662F\u8C01\uFF1F\u5404\u81EA\u7684\u6210\u672C\u3001\u6E20\u9053\u3001\u6280\u672F\u4F18\u52BF\u662F\u4EC0\u4E48\uFF1F", why: "\u7ADE\u4E89\u683C\u5C40\u4E0D\u80FD\u53EA\u770B\u516C\u53F8\u81EA\u5DF1", requiresNote: false, badAnswer: null },
    { id: "q15", index: 15, section: 1, text: "\u65B0\u8FDB\u5165\u8005\u8981\u8DE8\u8FC7\u4EC0\u4E48\u95E8\u69DB\uFF1F\u6700\u8FD1 3 \u5E74\u6709\u6CA1\u6709\u4EBA\u6210\u529F\u8FDB\u5165\uFF1F", why: "\u95E8\u69DB\u662F\u771F\u7684\u8FD8\u662F\u6545\u4E8B", requiresNote: false, badAnswer: null },
    { id: "q16", index: 16, section: 1, text: "\u4E0A\u6E38\u548C\u4E0B\u6E38\uFF0C\u8C01\u66F4\u6709\u8BAE\u4EF7\u6743\uFF1F\u5E94\u4ED8\u8D26\u6B3E\u548C\u9884\u6536\u6B3E\u8BF4\u660E\u4E86\u4EC0\u4E48\uFF1F", why: "\u4EA7\u4E1A\u94FE\u5730\u4F4D\u4F1A\u5199\u5728\u8425\u8FD0\u8D44\u672C\u91CC", requiresNote: false, badAnswer: null },
    { id: "q17", index: 17, section: 1, text: "\u884C\u4E1A\u53D7\u54EA\u4E9B\u653F\u7B56\u7EA6\u675F\uFF08\u7535\u4EF7\u3001\u836F\u4EF7\u3001\u8FD0\u4EF7\u3001\u8865\u8D34\u3001\u73AF\u4FDD\uFF09\uFF1F", why: "\u653F\u7B56\u53D8\u91CF\u53EF\u80FD\u76F4\u63A5\u6539\u5199\u76C8\u5229\u6A21\u578B", requiresNote: false, badAnswer: null },
    { id: "q18", index: 18, section: 1, text: "\u6709\u6CA1\u6709\u66FF\u4EE3\u6280\u672F/\u66FF\u4EE3\u54C1\uFF1F\u5B83\u73B0\u5728\u5230\u4EC0\u4E48\u9636\u6BB5\uFF1F", why: "\u66FF\u4EE3\u4E0D\u662F\u4F1A\u4E0D\u4F1A\uFF0C\u800C\u662F\u591A\u5FEB", requiresNote: false, badAnswer: null },
    { id: "q19", index: 19, section: 1, text: "\u884C\u4E1A\u4EA7\u80FD\u5229\u7528\u7387\u591A\u5C11\uFF1F\u5728\u5EFA\u4EA7\u80FD\u591A\u4E0D\u591A\uFF1F", why: "\u4F9B\u7ED9\u7AEF\u51B3\u5B9A\u4E0B\u4E00\u8F6E\u4EF7\u683C\u6218", requiresNote: false, badAnswer: null },
    { id: "q20", index: 20, section: 1, text: "\u5341\u5E74\u540E\uFF0C\u8FD9\u95E8\u751F\u610F\u8FD8\u4F1A\u5B58\u5728\u5417\uFF1F\u4E3A\u4EC0\u4E48\u4F1A/\u4E0D\u4F1A\uFF1F", why: "\u957F\u671F\u4E3B\u4E49\u7684\u7B2C\u4E00\u9053\u95E8\u69DB", requiresNote: true, badAnswer: null },
    { id: "q21", index: 21, section: 2, text: "\u62A4\u57CE\u6CB3\u5177\u4F53\u662F\u54EA\u4E00\u79CD\uFF1A\u54C1\u724C\u3001\u6210\u672C\u3001\u7F51\u7EDC\u3001\u724C\u7167\u3001\u8F6C\u6362\u6210\u672C\u3001\u89C4\u6A21\uFF1F", why: "\u201C\u6709\u62A4\u57CE\u6CB3\u201D\u5FC5\u987B\u80FD\u843D\u5230\u4E00\u79CD\u673A\u5236", requiresNote: false, badAnswer: null },
    { id: "q22", index: 22, section: 2, text: "\u8FC7\u53BB 5 \u5E74\uFF0C\u516C\u53F8\u7684\u6BDB\u5229\u7387\u662F\u5426\u7A33\u5B9A\u9AD8\u4E8E\u540C\u4E1A\uFF1F\u51ED\u4EC0\u4E48\uFF1F", why: "\u6BDB\u5229\u7387\u662F\u62A4\u57CE\u6CB3\u6700\u76F4\u63A5\u7684\u8D22\u52A1\u8BC1\u636E\uFF1B\u770B\u76F8\u5BF9\u7A33\u5B9A\u6027\uFF0C\u4E0D\u53EA\u770B\u5355\u5E74\u9AD8\u4F4E", requiresNote: false, badAnswer: null },
    { id: "q23", index: 23, section: 2, text: "\u5BF9\u624B\u590D\u5236\u8FD9\u95E8\u751F\u610F\uFF0C\u9700\u8981\u82B1\u591A\u5C11\u94B1\u3001\u591A\u5C11\u5E74\uFF1F", why: "\u590D\u5236\u6210\u672C\u8D8A\u4F4E\uFF0C\u62A4\u57CE\u6CB3\u8D8A\u6D45", requiresNote: false, badAnswer: null },
    { id: "q24", index: 24, section: 2, text: "\u516C\u53F8\u7684\u5E02\u573A\u4EFD\u989D\u5728\u6269\u5927\u8FD8\u662F\u88AB\u8695\u98DF\uFF1F\u8BC1\u636E\u662F\u4EC0\u4E48\uFF1F", why: "\u4EFD\u989D\u662F\u6700\u8BDA\u5B9E\u7684\u6295\u7968", requiresNote: false, badAnswer: null },
    { id: "q25", index: 25, section: 2, text: "\u5BA2\u6237\u4E3A\u4EC0\u4E48\u9009\u5B83\uFF0C\u800C\u4E0D\u662F\u6700\u4FBF\u5B9C\u7684\u5BF9\u624B\uFF1F", why: "\u5BA2\u6237\u7406\u7531\u5C31\u662F\u62A4\u57CE\u6CB3\u7684\u5F62\u72B6", requiresNote: false, badAnswer: null },
    { id: "q26", index: 26, section: 2, text: "\u63D0\u4EF7\u4E4B\u540E\uFF0C\u5BA2\u6237\u6D41\u5931\u7387\u6709\u6CA1\u6709\u53D8\u5316\uFF1F", why: "\u63D0\u4EF7\u80FD\u529B\u662F\u62A4\u57CE\u6CB3\u7684\u8BD5\u91D1\u77F3", requiresNote: false, badAnswer: null },
    { id: "q27", index: 27, section: 2, text: "\u62A4\u57CE\u6CB3\u5728\u53D8\u5BBD\u8FD8\u662F\u53D8\u7A84\uFF1F\u6700\u5173\u952E\u7684\u8BC1\u636E\u662F\u4EC0\u4E48\uFF1F", why: "\u65B9\u5411\u6BD4\u7EDD\u5BF9\u503C\u91CD\u8981", requiresNote: false, badAnswer: null },
    { id: "q28", index: 28, section: 2, text: "\u7BA1\u7406\u5C42\u6709\u6CA1\u6709\u505A\u8FC7\u7834\u574F\u62A4\u57CE\u6CB3\u7684\u4E8B\uFF08\u76F2\u76EE\u591A\u5143\u5316\u3001\u4EF7\u683C\u6218\u3001\u8FC7\u5EA6\u6760\u6746\uFF09\uFF1F", why: "\u62A4\u57CE\u6CB3\u6700\u5BB9\u6613\u88AB\u81EA\u5DF1\u4EBA\u6316\u6389", requiresNote: false, badAnswer: null },
    { id: "q29", index: 29, section: 2, text: "\u5982\u679C\u884C\u4E1A\u53EA\u5269\u4E09\u5BB6\uFF0C\u516C\u53F8\u4F1A\u662F\u5176\u4E2D\u4E00\u5BB6\u5417\uFF1F\u4E3A\u4EC0\u4E48\uFF1F", why: "\u7EC8\u5C40\u601D\u7EF4", requiresNote: false, badAnswer: null },
    { id: "q30", index: 30, section: 2, text: "\u4EC0\u4E48\u4E8B\u4EF6\u4F1A\u8BA9\u62A4\u57CE\u6CB3\u5728\u4E00\u591C\u4E4B\u95F4\u6D88\u5931\uFF1F", why: "\u5148\u60F3\u6E05\u695A\u4EC0\u4E48\u4F1A\u6740\u6B7B\u5B83", requiresNote: true, badAnswer: null },
    { id: "q31", index: 31, section: 3, text: "\u8FC7\u53BB 5 \u5E74\uFF0C\u8425\u6536\u3001\u51C0\u5229\u6DA6\u3001\u7ECF\u8425\u73B0\u91D1\u6D41\u7684\u590D\u5408\u589E\u901F\u5404\u662F\u591A\u5C11\uFF1F\u4E09\u8005\u5339\u914D\u5417\uFF1F", why: "\u4E09\u5F20\u8868\u8981\u80FD\u4E92\u76F8\u5370\u8BC1", requiresNote: false, badAnswer: null },
    { id: "q32", index: 32, section: 3, text: "\u7ECF\u8425\u73B0\u91D1\u6D41 / \u51C0\u5229\u6DA6\uFF0C\u957F\u671F\u662F\u591A\u5C11\uFF1F\u5229\u6DA6\u542B\u91D1\u91CF\u591F\u5417\uFF1F", why: "\u5229\u6DA6\u662F\u89C2\u70B9\uFF0C\u73B0\u91D1\u662F\u4E8B\u5B9E", requiresNote: false, badAnswer: null },
    { id: "q33", index: 33, section: 3, text: "\u6BDB\u5229\u7387\u3001\u51C0\u5229\u7387\u3001ROE\u3001ROIC \u8FC7\u53BB 5 \u5E74\u7684\u8D8B\u52BF\u5982\u4F55\uFF1F", why: "\u770B\u8D8B\u52BF\uFF0C\u4E0D\u770B\u5355\u5E74", requiresNote: false, badAnswer: null },
    { id: "q34", index: 34, section: 3, text: "\u6709\u606F\u8D1F\u503A\u591A\u5C11\uFF1F\u5229\u606F\u4FDD\u969C\u500D\u6570\u591A\u5C11\uFF1F\u77ED\u503A\u80FD\u8986\u76D6\u5417\uFF1F", why: "\u6760\u6746\u662F\u5468\u671F\u7684\u653E\u5927\u5668", requiresNote: false, badAnswer: null },
    { id: "q35", index: 35, section: 3, text: "\u5E94\u6536\u8D26\u6B3E\u589E\u901F\u662F\u5426\u957F\u671F\u9AD8\u4E8E\u8425\u6536\u589E\u901F\uFF1F", why: "\u53EF\u80FD\u5728\u7528\u8D4A\u9500\u4E70\u589E\u957F", requiresNote: false, badAnswer: "yes" },
    { id: "q36", index: 36, section: 3, text: "\u5B58\u8D27\u5468\u8F6C\u5929\u6570\u5728\u53D8\u957F\u8FD8\u662F\u53D8\u77ED\uFF1F\u6709\u6CA1\u6709\u79EF\u538B\uFF1F", why: "\u5B58\u8D27\u662F\u5229\u6DA6\u7684\u7F13\u51B2\u533A\uFF0C\u4E5F\u662F\u96F7\u533A", requiresNote: false, badAnswer: null },
    { id: "q37", index: 37, section: 3, text: "\u8D44\u672C\u5F00\u652F / \u6298\u65E7\u644A\u9500\u662F\u591A\u5C11\uFF1F\u7EF4\u6301\u6027\u8D44\u672C\u5F00\u652F\u5927\u6982\u591A\u5C11\uFF1F", why: "\u533A\u5206\u201C\u7EF4\u6301\u201D\u4E0E\u201C\u6269\u5F20\u201D", requiresNote: false, badAnswer: null },
    { id: "q38", index: 38, section: 3, text: "\u8FC7\u53BB 5 \u5E74\u81EA\u7531\u73B0\u91D1\u6D41\u5408\u8BA1\u591A\u5C11\uFF1F\u5206\u7EA2\u5206\u6389\u4E86\u591A\u5C11\uFF1F", why: "\u81EA\u7531\u73B0\u91D1\u6D41\u624D\u662F\u771F\u56DE\u62A5", requiresNote: false, badAnswer: null },
    { id: "q39", index: 39, section: 3, text: "\u6709\u6CA1\u6709\u5927\u989D\u5546\u8A89\u3001\u957F\u671F\u80A1\u6743\u6295\u8D44\u3001\u8868\u5916\u8D1F\u503A\u6216\u62C5\u4FDD\uFF1F", why: "\u8D44\u4EA7\u8D1F\u503A\u8868\u5916\u7684\u96F7\u6700\u8D35", requiresNote: false, badAnswer: null },
    { id: "q40", index: 40, section: 3, text: "\u5BA1\u8BA1\u610F\u89C1\u662F\u5426\u6807\u51C6\u65E0\u4FDD\u7559\uFF1F\u6700\u8FD1 5 \u5E74\u6362\u8FC7\u4F1A\u8BA1\u5E08\u4E8B\u52A1\u6240\u5417\uFF1F", why: "\u5BA1\u8BA1\u610F\u89C1\u662F\u6700\u540E\u4E00\u9053\u9632\u7EBF", requiresNote: false, badAnswer: "no" },
    { id: "q41", index: 41, section: 4, text: "\u672A\u6765 3 \u5E74\u7684\u589E\u957F\uFF0C\u6765\u81EA\u91CF\u3001\u4EF7\u3001\u65B0\u4E1A\u52A1\uFF0C\u8FD8\u662F\u5E76\u8D2D\uFF1F", why: "\u589E\u957F\u6765\u6E90\u51B3\u5B9A\u53EF\u6301\u7EED\u6027", requiresNote: false, badAnswer: null },
    { id: "q42", index: 42, section: 4, text: "\u589E\u957F\u9700\u8981\u591A\u5C11\u8D44\u672C\u6295\u5165\uFF1F\u6295\u5165\u56DE\u62A5\u7387\u5927\u6982\u591A\u5C11\uFF1F", why: "\u6709\u589E\u957F\u4E0D\u7B49\u4E8E\u6709\u4EF7\u503C", requiresNote: false, badAnswer: null },
    { id: "q43", index: 43, section: 4, text: "\u516C\u53F8\u5904\u5728\u884C\u4E1A\u5468\u671F\u7684\u4EC0\u4E48\u4F4D\u7F6E\uFF1F\u7528\u4EC0\u4E48\u6307\u6807\u5224\u65AD\uFF1F", why: "\u5468\u671F\u80A1\u4E70\u9519\u4F4D\u7F6E\uFF0C\u65F6\u95F4\u4E0D\u662F\u670B\u53CB", requiresNote: false, badAnswer: null },
    { id: "q44", index: 44, section: 4, text: "\u4E0A\u4E00\u8F6E\u5468\u671F\u5E95\u90E8\uFF0C\u516C\u53F8\u5229\u6DA6\u8DCC\u4E86\u591A\u5C11\uFF1F\u6062\u590D\u7528\u4E86\u591A\u4E45\uFF1F", why: "\u5386\u53F2\u662F\u538B\u529B\u6D4B\u8BD5", requiresNote: false, badAnswer: null },
    { id: "q45", index: 45, section: 4, text: "\u4EA7\u80FD\u3001\u95E8\u5E97\u3001\u7528\u6237\u6570\u8DDD\u79BB\u5929\u82B1\u677F\u8FD8\u6709\u591A\u8FDC\uFF1F", why: "\u5929\u82B1\u677F\u51B3\u5B9A\u957F\u671F\u7A7A\u95F4", requiresNote: false, badAnswer: null },
    { id: "q46", index: 46, section: 4, text: "\u65B0\u4E1A\u52A1\u7684\u6536\u5165\u5360\u6BD4\u591A\u5C11\uFF1F\u76C8\u4E8F\u5E73\u8861\u70B9\u5728\u54EA\uFF1F", why: "\u65B0\u6545\u4E8B\u8981\u80FD\u7528\u6570\u5B57\u8BB2", requiresNote: false, badAnswer: null },
    { id: "q47", index: 47, section: 4, text: "\u589E\u957F\u662F\u5426\u4F9D\u8D56\u5355\u4E00\u5BA2\u6237\u3001\u5355\u4E00\u9879\u76EE\u6216\u5355\u4E00\u653F\u7B56\uFF1F", why: "\u5355\u70B9\u4F9D\u8D56\u5C31\u662F\u5355\u70B9\u6545\u969C", requiresNote: false, badAnswer: null },
    { id: "q48", index: 48, section: 4, text: "\u7BA1\u7406\u5C42\u8FC7\u53BB 3 \u5E74\u7684\u589E\u957F\u6307\u5F15\uFF0C\u5151\u73B0\u7387\u591A\u5C11\uFF1F", why: "\u542C\u5176\u8A00\uFF0C\u66F4\u8981\u89C2\u5176\u884C", requiresNote: false, badAnswer: null },
    { id: "q49", index: 49, section: 4, text: "\u5982\u679C\u884C\u4E1A\u96F6\u589E\u957F\uFF0C\u516C\u53F8\u8FD8\u80FD\u9760\u4EC0\u4E48\u589E\u957F\uFF1F", why: "\u4EFD\u989D\u63D0\u5347\u3001\u63D0\u4EF7\u3001\u54C1\u7C7B\u6269\u5F20", requiresNote: false, badAnswer: null },
    { id: "q50", index: 50, section: 4, text: "\u5F53\u524D\u5E02\u573A\u5BF9\u589E\u957F\u7684\u9884\u671F\u662F\u592A\u9AD8\u8FD8\u662F\u592A\u4F4E\uFF1F\u4F9D\u636E\u662F\u4EC0\u4E48\uFF1F", why: "\u9884\u671F\u5DEE\u624D\u662F\u6536\u76CA\u6765\u6E90", requiresNote: false, badAnswer: null },
    { id: "q51", index: 51, section: 5, text: "\u5927\u80A1\u4E1C\u662F\u8C01\uFF1F\u6301\u80A1\u591A\u5C11\uFF1F\u6709\u6CA1\u6709\u8D28\u62BC\u3001\u51BB\u7ED3\u6216\u5E73\u4ED3\u98CE\u9669\uFF1F", why: "\u5927\u80A1\u4E1C\u7684\u98CE\u9669\u4F1A\u4F20\u5BFC\u7ED9\u516C\u53F8", requiresNote: false, badAnswer: "yes" },
    { id: "q52", index: 52, section: 5, text: "\u8FC7\u53BB 3 \u5E74\uFF0C\u5927\u80A1\u4E1C/\u7BA1\u7406\u5C42\u6709\u6CA1\u6709\u51CF\u6301\uFF1F\u7406\u7531\u662F\u4EC0\u4E48\uFF1F", why: "\u51CF\u6301\u7406\u7531\u6BD4\u51CF\u6301\u6BD4\u4F8B\u66F4\u91CD\u8981", requiresNote: false, badAnswer: null },
    { id: "q53", index: 53, section: 5, text: "\u7BA1\u7406\u5C42\u85AA\u916C\u548C\u4E1A\u7EE9\u6302\u94A9\u5417\uFF1F\u8003\u6838\u6307\u6807\u662F\u4EC0\u4E48\uFF1F", why: "\u8003\u6838\u4EC0\u4E48\uFF0C\u5C31\u5F97\u5230\u4EC0\u4E48", requiresNote: false, badAnswer: null },
    { id: "q54", index: 54, section: 5, text: "\u6709\u6CA1\u6709\u80A1\u6743\u6FC0\u52B1\uFF1F\u884C\u6743\u6761\u4EF6\u662F\u5426\u5408\u7406\uFF1F", why: "\u6FC0\u52B1\u53EF\u4EE5\u662F\u52A8\u529B\uFF0C\u4E5F\u53EF\u4EE5\u662F\u5957\u5229", requiresNote: false, badAnswer: null },
    { id: "q55", index: 55, section: 5, text: "\u5173\u8054\u4EA4\u6613\u5360\u6536\u5165/\u6210\u672C\u591A\u5C11\uFF1F\u5B9A\u4EF7\u516C\u5141\u5417\uFF1F", why: "\u5173\u8054\u4EA4\u6613\u662F\u5229\u6DA6\u8F6C\u79FB\u7684\u901A\u9053", requiresNote: false, badAnswer: null },
    { id: "q56", index: 56, section: 5, text: "\u5206\u7EA2\u653F\u7B56\u7A33\u5B9A\u5417\uFF1F\u5206\u7EA2\u7387\u548C\u81EA\u7531\u73B0\u91D1\u6D41\u5339\u914D\u5417\uFF1F", why: "\u5206\u7EA2\u662F\u6CBB\u7406\u7684\u7167\u5996\u955C", requiresNote: false, badAnswer: null },
    { id: "q57", index: 57, section: 5, text: "\u6709\u6CA1\u6709\u8D22\u52A1\u9020\u5047\u3001\u8FDD\u89C4\u62C5\u4FDD\u3001\u8D44\u91D1\u5360\u7528\u7684\u5386\u53F2\uFF1F", why: "\u4E00\u6B21\u6C61\u70B9\uFF0C\u7EC8\u8EAB\u6298\u4EF7", requiresNote: false, badAnswer: "yes" },
    { id: "q58", index: 58, section: 5, text: "\u4E1A\u7EE9\u8BF4\u660E\u4F1A\u4E0A\uFF0C\u7BA1\u7406\u5C42\u662F\u5426\u56DE\u907F\u5173\u952E\u95EE\u9898\uFF1F", why: "\u56DE\u907F\u672C\u8EAB\u5C31\u662F\u4FE1\u606F", requiresNote: false, badAnswer: null },
    { id: "q59", index: 59, section: 5, text: "\u8D44\u672C\u914D\u7F6E\u8BB0\u5F55\uFF1A\u5E76\u8D2D\u3001\u56DE\u8D2D\u3001\u5206\u7EA2\u7684\u56DE\u62A5\u5982\u4F55\uFF1F", why: "\u7BA1\u7406\u5C42\u600E\u4E48\u82B1\u94B1\uFF0C\u51B3\u5B9A\u80A1\u4E1C\u56DE\u62A5", requiresNote: false, badAnswer: null },
    { id: "q60", index: 60, section: 5, text: "\u5982\u679C\u521B\u59CB\u4EBA/\u8463\u4E8B\u957F\u79BB\u5F00\uFF0C\u516C\u53F8\u8FD8\u80FD\u6B63\u5E38\u8FD0\u8F6C\u5417\uFF1F", why: "\u5173\u952E\u4EBA\u98CE\u9669", requiresNote: false, badAnswer: null },
    { id: "q61", index: 61, section: 6, text: "\u5F53\u524D PE\u3001PB\u3001PS\u3001\u80A1\u606F\u7387\uFF0C\u5404\u5904\u4E8E\u5386\u53F2\u4EC0\u4E48\u5206\u4F4D\uFF1F", why: "\u5148\u77E5\u9053\u8D35\u4E0D\u8D35", requiresNote: false, badAnswer: null },
    { id: "q62", index: 62, section: 6, text: "\u548C\u540C\u4E1A\u76F8\u6BD4\uFF0C\u4F30\u503C\u6EA2\u4EF7/\u6298\u4EF7\u5408\u7406\u5417\uFF1F\u4E3A\u4EC0\u4E48\uFF1F", why: "\u76F8\u5BF9\u4F30\u503C\u8981\u6709\u7406\u7531", requiresNote: false, badAnswer: null },
    { id: "q63", index: 63, section: 6, text: "\u7528\u4FDD\u5B88\u5047\u8BBE\u505A\u4E00\u904D\u81EA\u7531\u73B0\u91D1\u6D41\u6298\u73B0\uFF0C\u5185\u5728\u4EF7\u503C\u5927\u6982\u591A\u5C11\uFF1F", why: "\u4E0D\u6C42\u7CBE\u786E\uFF0C\u53EA\u6C42\u91CF\u7EA7", requiresNote: true, badAnswer: null },
    { id: "q64", index: 64, section: 6, text: "\u5982\u679C\u5229\u6DA6\u4E0B\u6ED1 30%\uFF0C\u5F53\u524D\u4EF7\u683C\u5BF9\u5E94\u591A\u5C11 PE\uFF1F", why: "\u538B\u529B\u6D4B\u8BD5\u4F30\u503C", requiresNote: false, badAnswer: null },
    { id: "q65", index: 65, section: 6, text: "\u5F53\u524D\u80A1\u606F\u7387\uFF0C\u8DB3\u591F\u8986\u76D6\u4F60\u7684\u673A\u4F1A\u6210\u672C\u5417\uFF1F", why: "\u80A1\u606F\u662F\u6301\u6709\u7684\u5E95\u6C14", requiresNote: false, badAnswer: null },
    { id: "q66", index: 66, section: 6, text: "\u5E02\u573A\u5F53\u524D\u9690\u542B\u7684\u9884\u671F\u662F\u4EC0\u4E48\uFF1F\u9690\u542B\u589E\u901F\u591A\u5C11\uFF1F", why: "\u4EF7\u683C\u91CC\u5DF2\u7ECF\u88C5\u4E86\u54EA\u4E9B\u597D\u6D88\u606F", requiresNote: false, badAnswer: null },
    { id: "q67", index: 67, section: 6, text: "\u5217\u51FA\u4E09\u4E2A\u60B2\u89C2\u60C5\u666F\uFF0C\u5206\u522B\u503C\u591A\u5C11\u94B1\uFF1F", why: "\u5148\u60F3\u4E0B\u9650\uFF0C\u518D\u60F3\u4E0A\u9650", requiresNote: true, badAnswer: null },
    { id: "q68", index: 68, section: 6, text: "\u4F60\u7684\u4E70\u5165\u4EF7\u4E0A\u9650\u662F\u591A\u5C11\uFF1F\u4E3A\u4EC0\u4E48\u662F\u8FD9\u4E2A\u6570\uFF1F", why: "\u6CA1\u6709\u4E0A\u9650\uFF0C\u5C31\u6CA1\u6709\u7EAA\u5F8B", requiresNote: true, badAnswer: null },
    { id: "q69", index: 69, section: 6, text: "\u4F60\u9700\u8981\u591A\u5927\u7684\u5B89\u5168\u8FB9\u9645\uFF1F\u8FD9\u4E2A\u6298\u4EF7\u5BF9\u5E94\u4EC0\u4E48\u98CE\u9669\uFF1F", why: "\u6298\u4EF7\u4E0D\u662F\u767D\u9001\u7684", requiresNote: false, badAnswer: null },
    { id: "q70", index: 70, section: 6, text: "\u5982\u679C\u4E70\u5165\u540E\u518D\u8DCC 30%\uFF0C\u4F60\u4F1A\u52A0\u4ED3\uFF0C\u8FD8\u662F\u6000\u7591\u81EA\u5DF1\u7684\u5224\u65AD\uFF1F", why: "\u4E0B\u8DCC\u662F\u89C2\u70B9\u7684\u8BD5\u91D1\u77F3", requiresNote: false, badAnswer: null },
    { id: "q71", index: 71, section: 7, text: "\u8FD9\u7B14\u6295\u8D44\u6700\u53EF\u80FD\u4E8F\u94B1\u7684\u4E09\u4E2A\u539F\u56E0\u662F\u4EC0\u4E48\uFF1F", why: "\u5148\u5199\u4E8F\u635F\u6E05\u5355", requiresNote: true, badAnswer: null },
    { id: "q72", index: 72, section: 7, text: "\u4F60\u6700\u53EF\u80FD\u9519\u5728\u54EA\u91CC\uFF1F\u4EC0\u4E48\u8BC1\u636E\u4F1A\u8BC1\u660E\u4F60\u9519\u4E86\uFF1F", why: "\u53EF\u8BC1\u4F2A\uFF0C\u624D\u53EB\u5224\u65AD", requiresNote: false, badAnswer: null },
    { id: "q73", index: 73, section: 7, text: "\u6709\u6CA1\u6709\u88AB\u4F60\u5FFD\u7565\u7684\u8D44\u4EA7\u8D1F\u503A\u8868\u98CE\u9669\uFF1F", why: "\u5229\u6DA6\u8868\u770B\u4E0D\u5230\u7684\uFF0C\u53EF\u80FD\u5728\u8868\u5916", requiresNote: false, badAnswer: "yes" },
    { id: "q74", index: 74, section: 7, text: "\u653F\u7B56/\u76D1\u7BA1\u53D8\u5316\u4F1A\u600E\u6837\u5F71\u54CD\u5B83\uFF1F", why: "\u653F\u7B56\u98CE\u9669\u8981\u91CF\u5316\u5230\u5229\u6DA6", requiresNote: false, badAnswer: null },
    { id: "q75", index: 75, section: 7, text: "\u516C\u53F8\u5BF9\u5355\u4E00\u5BA2\u6237\u3001\u5355\u4E00\u5730\u533A\u3001\u5355\u4E00\u8D44\u6E90\u7684\u4F9D\u8D56\u6709\u591A\u5927\uFF1F", why: "\u96C6\u4E2D\u5EA6\u662F\u8106\u5F31\u7684\u522B\u540D", requiresNote: false, badAnswer: null },
    { id: "q76", index: 76, section: 7, text: "\u9ED1\u5929\u9E45\u60C5\u666F\u4E0B\uFF0C\u6C38\u4E45\u6027\u8D44\u672C\u635F\u5931\u6709\u591A\u5927\uFF1F", why: "\u4E0D\u662F\u6CE2\u52A8\uFF0C\u662F\u6C38\u4E45\u635F\u5931", requiresNote: false, badAnswer: null },
    { id: "q77", index: 77, section: 7, text: "\u53CD\u65B9\u6700\u6709\u529B\u7684\u8BBA\u70B9\u662F\u4EC0\u4E48\uFF1F\u4F60\u600E\u4E48\u56DE\u5E94\uFF1F", why: "\u5199\u4E0D\u51FA\u53CD\u65B9\uFF0C\u5C31\u662F\u6CA1\u7814\u7A76\u900F", requiresNote: true, badAnswer: null },
    { id: "q78", index: 78, section: 7, text: "\u540C\u884C\u3001\u505A\u7A7A\u673A\u6784\u6216\u5A92\u4F53\uFF0C\u63D0\u51FA\u8FC7\u54EA\u4E9B\u8D28\u7591\uFF1F", why: "\u4E3B\u52A8\u627E\u574F\u6D88\u606F", requiresNote: false, badAnswer: null },
    { id: "q79", index: 79, section: 7, text: "\u8FD9\u7B14\u6295\u8D44\u548C\u4F60\u7684\u5176\u4ED6\u6301\u4ED3\uFF0C\u76F8\u5173\u6027\u6709\u591A\u9AD8\uFF1F", why: "\u76F8\u5173\u6027\u4F1A\u5728\u5371\u673A\u91CC\u54AC\u4EBA", requiresNote: false, badAnswer: null },
    { id: "q80", index: 80, section: 7, text: "\u51FA\u73B0\u4EC0\u4E48\u60C5\u51B5\uFF0C\u4F60\u4F1A\u7ACB\u5373\u5356\u51FA\uFF1F", why: "\u4E70\u5165\u524D\u5C31\u60F3\u597D\u5356\u51FA", requiresNote: true, badAnswer: null },
    { id: "q81", index: 81, section: 8, text: "\u8FD9\u7B14\u94B1\u591A\u4E45\u4E0D\u7528\uFF1F\u4F60\u80FD\u627F\u53D7\u591A\u5927\u56DE\u64A4\uFF1F", why: "\u671F\u9650\u9519\u914D\u662F\u6563\u6237\u6700\u5927\u7684\u98CE\u9669", requiresNote: false, badAnswer: null },
    { id: "q82", index: 82, section: 8, text: "\u4E70\u5165\u540E\uFF0C\u5B83\u5360\u603B\u4ED3\u4F4D\u591A\u5C11\uFF1F\u4E3A\u4EC0\u4E48\u662F\u8FD9\u4E2A\u6BD4\u4F8B\uFF1F", why: "\u4ED3\u4F4D\u662F\u89C2\u70B9\u7684\u91CD\u91CF", requiresNote: false, badAnswer: null },
    { id: "q83", index: 83, section: 8, text: "\u5982\u679C\u4E70\u5165\u540E\u8DCC 50%\uFF0C\u4F60\u8FD8\u6709\u591A\u5C11\u5B50\u5F39\uFF1F", why: "\u522B\u4E00\u6B21\u628A\u5B50\u5F39\u6253\u5149", requiresNote: false, badAnswer: null },
    { id: "q84", index: 84, section: 8, text: "\u8FD9\u7B14\u6295\u8D44\u548C\u4F60\u73B0\u6709\u6301\u4ED3\u7684\u76F8\u5173\u6027\u5982\u4F55\uFF1F\u4F1A\u53E0\u52A0\u4EC0\u4E48\u98CE\u9669\uFF1F", why: "\u7EC4\u5408\u89C6\u89D2\uFF0C\u4E0D\u662F\u5355\u7968\u89C6\u89D2", requiresNote: false, badAnswer: null },
    { id: "q85", index: 85, section: 8, text: "\u9884\u671F\u6536\u76CA\u662F\u591A\u5C11\uFF1F\u6982\u7387\u591A\u5927\uFF1F\u8D54\u7387\u591A\u5C11\uFF1F", why: "\u6A21\u7CCA\u7684\u6B63\u786E\u4E5F\u597D\u8FC7\u7CBE\u786E\u7684\u9519\u8BEF", requiresNote: false, badAnswer: null },
    { id: "q86", index: 86, section: 8, text: "\u6700\u574F\u60C5\u51B5\u4E0B\uFF0C\u5BF9\u603B\u8D44\u4EA7\u7684\u5F71\u54CD\u662F\u591A\u5C11\uFF1F", why: "\u5148\u7B97\u8F93\uFF0C\u518D\u7B97\u8D62", requiresNote: false, badAnswer: null },
    { id: "q87", index: 87, section: 8, text: "\u4E00\u6B21\u4E70\uFF0C\u8FD8\u662F\u5206\u6279\u4E70\uFF1F\u89E6\u53D1\u6761\u4EF6\u662F\u4EC0\u4E48\uFF1F", why: "\u628A\u201C\u60F3\u4E70\u201D\u53D8\u6210\u201C\u6309\u8BA1\u5212\u4E70\u201D", requiresNote: false, badAnswer: null },
    { id: "q88", index: 88, section: 8, text: "\u673A\u4F1A\u6210\u672C\uFF1A\u6709\u6CA1\u6709\u98CE\u9669\u6536\u76CA\u66F4\u597D\u7684\u6807\u7684\uFF1F", why: "\u94B1\u53EA\u6709\u4E00\u4EFD", requiresNote: false, badAnswer: null },
    { id: "q89", index: 89, section: 8, text: "\u4F60\u60F3\u4E70\uFF0C\u662F\u56E0\u4E3A\u770B\u61C2\u4E86\uFF0C\u8FD8\u662F\u56E0\u4E3A FOMO/\u6700\u8FD1\u6DA8\u5F97\u597D\uFF1F", why: "\u8BC6\u522B\u60C5\u7EEA", requiresNote: false, badAnswer: null },
    { id: "q90", index: 90, section: 8, text: "\u5982\u679C\u4ECA\u5929\u7A7A\u4ED3\uFF0C\u4F60\u8FD8\u4F1A\u4E70\u5B83\u5417\uFF1F", why: "\u6C89\u6CA1\u6210\u672C\u6D4B\u8BD5", requiresNote: false, badAnswer: null },
    { id: "q91", index: 91, section: 9, text: "\u7528\u4E09\u53E5\u8BDD\u5199\u4E0B\u4E70\u5165\u903B\u8F91\u3002", why: "\u8BF4\u4E0D\u6E05\u5C31\u4E0D\u4E70", requiresNote: true, badAnswer: null },
    { id: "q92", index: 92, section: 9, text: "\u8FD9\u7B14\u6295\u8D44\u7684\u5173\u952E\u53D8\u91CF\u662F\u54EA 1\u20132 \u4E2A\u6307\u6807\uFF1F", why: "\u53EA\u76EF\u6700\u91CD\u8981\u7684", requiresNote: true, badAnswer: null },
    { id: "q93", index: 93, section: 9, text: "\u4EC0\u4E48\u65F6\u95F4\u3001\u4EC0\u4E48\u4EF7\u683C\u3001\u4EC0\u4E48\u4E8B\u4EF6\u4F1A\u8BC1\u660E\u4F60\u9519\u4E86\uFF1F", why: "\u9884\u8BBE\u8BC1\u4F2A\u6761\u4EF6", requiresNote: true, badAnswer: null },
    { id: "q94", index: 94, section: 9, text: "\u6253\u7B97\u6301\u6709\u591A\u4E45\uFF1F\u8D5A\u7684\u662F\u80A1\u606F\u3001\u6210\u957F\uFF0C\u8FD8\u662F\u4F30\u503C\u4FEE\u590D\u7684\u94B1\uFF1F", why: "\u6301\u6709\u671F\u51B3\u5B9A\u4F30\u503C\u65B9\u6CD5", requiresNote: false, badAnswer: null },
    { id: "q95", index: 95, section: 9, text: "\u5356\u51FA\u6761\u4EF6\uFF1A\u57FA\u672C\u9762\u6076\u5316\u3001\u4F30\u503C\u8FC7\u9AD8\u3001\u66F4\u597D\u673A\u4F1A\uFF0C\u5206\u522B\u662F\u4EC0\u4E48\uFF1F", why: "\u4E09\u79CD\u5356\u51FA\uFF0C\u4E09\u79CD\u89C4\u5219", requiresNote: true, badAnswer: null },
    { id: "q96", index: 96, section: 9, text: "\u4E70\u5165\u540E\u591A\u4E45\u590D\u76D8\u4E00\u6B21\uFF1F\u770B\u54EA\u4E9B\u6570\u636E\uFF1F", why: "\u590D\u76D8\u4E0D\u662F\u770B\u80A1\u4EF7", requiresNote: false, badAnswer: null },
    { id: "q97", index: 97, section: 9, text: "\u8C01\u662F\u4F60\u8FD9\u7B14\u6295\u8D44\u7684\u53CD\u65B9\uFF1F\u4F60\u4E3B\u52A8\u627E\u4ED6\u4EEC\u804A\u8FC7\u5417\uFF1F", why: "\u4E3B\u52A8\u5BFB\u627E\u53CD\u5BF9\u610F\u89C1", requiresNote: true, badAnswer: null },
    { id: "q98", index: 98, section: 9, text: "\u5982\u679C\u8FD9\u7B14\u51B3\u7B56\u9519\u4E86\uFF0C\u4EE3\u4EF7\u662F\u4EC0\u4E48\uFF1F\u53EF\u9006\u5417\uFF1F", why: "\u5148\u7B97\u6700\u574F\u4EE3\u4EF7", requiresNote: true, badAnswer: null },
    { id: "q99", index: 99, section: 9, text: "\u4F60\u6709\u6CA1\u6709\u628A\u201C\u60F3\u4E70\u201D\u8BEF\u5F53\u6210\u201C\u770B\u61C2\u4E86\u201D\uFF1F", why: "\u6700\u540E\u4E00\u95EE\uFF0C\u95EE\u81EA\u5DF1", requiresNote: false, badAnswer: "yes" },
    { id: "q100", index: 100, section: 9, text: "\u51B7\u9759\u671F\u7ED3\u675F\u524D\uFF0C\u4F60\u8FD8\u60F3\u8865\u54EA 3 \u4E2A\u95EE\u9898\uFF1F", why: "\u7559\u4E00\u9053\u5F00\u653E\u9898", requiresNote: true, badAnswer: null }
  ];
  var QUESTION_BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
  var TOTAL = QUESTIONS.length;

  // src/core/logic.js
  var VERDICTS = [
    { id: "yes", label: "\u662F", key: "1" },
    { id: "no", label: "\u5426", key: "2" },
    { id: "unsure", label: "\u4E0D\u786E\u5B9A", key: "3" },
    { id: "na", label: "\u4E0D\u9002\u7528", key: "4" }
  ];
  var CONFIDENCE = [
    { id: "high", label: "\u9AD8" },
    { id: "medium", label: "\u4E2D" },
    { id: "low", label: "\u4F4E" }
  ];
  var MAX_NA = 10;
  var FINAL_CHECKS = [
    "\u5982\u679C\u660E\u5929\u8DCC 10%\uFF0C\u6211\u8FD8\u4F1A\u4E70\u5417\uFF1F",
    "\u8FD9\u7B14\u94B1 3 \u5E74\u5185\u4E0D\u7528\u5417\uFF1F",
    "\u6211\u662F\u5728\u4E70\u201C\u770B\u61C2\u201D\uFF0C\u8FD8\u662F\u5728\u4E70\u201C\u4E0A\u6DA8\u201D\uFF1F"
  ];
  function verdictLabel(id) {
    return VERDICTS.find((v) => v.id === id)?.label ?? "\u672A\u7B54";
  }
  function answerComplete(question, answer2) {
    if (question === void 0) return false;
    if (answer2 === void 0 || answer2 === null) return false;
    if (!VERDICTS.some((v) => v.id === answer2.verdict)) return false;
    if (question.requiresNote && String(answer2.note ?? "").trim() === "") return false;
    return true;
  }
  function answerIsRedFlag(question, answer2) {
    if (question === void 0 || question.badAnswer === null || question.badAnswer === void 0) return false;
    return answer2?.verdict === question.badAnswer;
  }
  function answerStatus(question, answer2) {
    if (answer2 === void 0 || answer2 === null || !VERDICTS.some((v) => v.id === answer2.verdict)) return "empty";
    if (answerIsRedFlag(question, answer2)) return "flag";
    if (!answerComplete(question, answer2)) return "draft";
    if (answer2.verdict === "na") return "na";
    if (String(answer2.note ?? "").trim() !== "" || String(answer2.evidence ?? "").trim() !== "") return "ev";
    return "ans";
  }
  function progressOf(subject) {
    const answers = subject?.answers ?? {};
    const sections = SECTIONS.map((section, index) => ({
      ...section,
      index,
      total: 10,
      answered: 0,
      flags: 0,
      evidence: 0
    }));
    let answered = 0;
    let evidence = 0;
    let unsure = 0;
    let na = 0;
    let drafts = 0;
    let flags = 0;
    const requiredMissing = [];
    const flagList = [];
    for (const question of QUESTIONS) {
      const answer2 = answers[question.id];
      const status = answerStatus(question, answer2);
      const section = sections[question.section];
      if (status === "draft") drafts += 1;
      if (status === "flag") {
        section.flags += 1;
        flags += 1;
        flagList.push({ question, answer: answer2 });
        if (answerComplete(question, answer2)) {
          answered += 1;
          section.answered += 1;
        }
        continue;
      }
      if (status === "empty") continue;
      if (!answerComplete(question, answer2)) continue;
      answered += 1;
      section.answered += 1;
      if (status === "ev") {
        evidence += 1;
        section.evidence += 1;
      }
      if (answer2.verdict === "na") na += 1;
      if (answer2.verdict === "unsure") unsure += 1;
    }
    for (const question of QUESTIONS) {
      if (!question.requiresNote) continue;
      const answer2 = answers[question.id];
      if (answer2?.verdict && String(answer2.note ?? "").trim() === "") requiredMissing.push(question.id);
    }
    return {
      total: TOTAL,
      answered,
      evidence,
      unsure,
      na,
      drafts,
      flags,
      flagList,
      requiredMissing,
      sections,
      remaining: Math.max(0, TOTAL - answered),
      isFull: answered === TOTAL && na <= MAX_NA && requiredMissing.length === 0
    };
  }
  function redFlagsOf(subject) {
    const answers = subject?.answers ?? {};
    return QUESTIONS.filter((q) => answerIsRedFlag(q, answers[q.id])).map((question) => ({
      question,
      answer: answers[question.id],
      explanation: String(answers[question.id]?.flagNote ?? "").trim(),
      explained: String(answers[question.id]?.flagNote ?? "").trim() !== ""
    }));
  }
  function decisionOf(subject) {
    return subject?.decision ?? {};
  }
  function decisionFieldCount(subject) {
    const decision = decisionOf(subject);
    let count = 0;
    if (String(decision.thesis ?? "").trim() !== "") count += 1;
    if (String(decision.maxPrice ?? "").trim() !== "") count += 1;
    if (Number(decision.positionPct) > 0 && String(decision.worstCase ?? "").trim() !== "") count += 1;
    const sells = Array.isArray(decision.sellRules) ? decision.sellRules : [];
    if (sells.filter((rule) => String(rule ?? "").trim() !== "").length === 3) count += 1;
    if (String(decision.counterView ?? "").trim() !== "") count += 1;
    return count;
  }
  function finalChecksCount(subject) {
    const checks = subject?.decision?.finalChecks;
    if (!Array.isArray(checks)) return 0;
    return checks.slice(0, 3).filter(Boolean).length;
  }
  function cooldownOf(subject, settings, now = Date.now()) {
    const hours = Number(settings?.cooldownHours);
    const fullAt = subject?.fullAt ? Date.parse(subject.fullAt) : NaN;
    if (!Number.isFinite(hours) || hours <= 0) return { hours: 0, passed: true, remainingMs: 0, dueAt: null };
    if (!Number.isFinite(fullAt)) return { hours, passed: false, remainingMs: null, dueAt: null };
    const dueAt = fullAt + hours * 3600 * 1e3;
    const remainingMs = Math.max(0, dueAt - now);
    return { hours, passed: remainingMs === 0, remainingMs, dueAt };
  }
  function gateOf(subject, settings, now = Date.now()) {
    const progress = progressOf(subject);
    const flags = redFlagsOf(subject);
    const fields = decisionFieldCount(subject);
    const checks = finalChecksCount(subject);
    const cooldown = cooldownOf(subject, settings, now);
    const status = subject?.decision?.status ?? "draft";
    const blockers = [];
    if (!progress.isFull) {
      if (progress.remaining > 0) blockers.push(`\u8FD8\u5DEE ${progress.remaining} \u95EE`);
      if (progress.na > MAX_NA) blockers.push(`\u201C\u4E0D\u9002\u7528\u201D\u8D85\u8FC7 ${MAX_NA} \u9898`);
      if (progress.requiredMissing.length > 0) blockers.push(`${progress.requiredMissing.length} \u9053\u5FC5\u5199\u9898\u8FD8\u6CA1\u6709\u4F9D\u636E`);
    }
    const unexplained = flags.filter((flag) => !flag.explained).length;
    if (unexplained > 0) blockers.push(`${unexplained} \u4E2A\u7EA2\u6807\u8FD8\u6CA1\u6709\u89E3\u91CA`);
    if (fields < 5) blockers.push(`\u51B3\u7B56\u5361\u8FD8\u5DEE ${5 - fields} \u4E2A\u5B57\u6BB5`);
    if (checks < 3) blockers.push(`\u6700\u540E\u4E09\u95EE\u8FD8\u5DEE ${3 - checks} \u9879`);
    if (!cooldown.passed) blockers.push("\u51B7\u9759\u671F\u8FD8\u6CA1\u6709\u8FC7");
    const canRecord = progress.isFull && unexplained === 0 && fields === 5 && checks === 3 && cooldown.passed;
    return {
      progress,
      flags,
      unexplained,
      fields,
      checks,
      cooldown,
      status,
      blockers,
      canRecord,
      isRecorded: status === "recorded",
      isAbandoned: status === "abandoned"
    };
  }
  function nextUnanswered(subject, fromId, filter = "all") {
    const answers = subject?.answers ?? {};
    const current = fromId ? QUESTION_BY_ID[fromId] : void 0;
    const start = current ? current.index : 0;
    const passes = (question) => {
      const answer2 = answers[question.id];
      const complete = answerComplete(question, answer2);
      if (filter === "flag") return answerIsRedFlag(question, answer2);
      if (filter === "unsure") return complete && answer2?.verdict === "unsure";
      if (filter === "draft") return answerStatus(question, answer2) === "draft";
      return !complete;
    };
    for (let offset = 1; offset <= TOTAL; offset += 1) {
      const index = (start + offset - 1) % TOTAL + 1;
      const question = QUESTIONS[index - 1];
      if (passes(question)) return question.id;
    }
    return null;
  }
  function currentQuestionId(subject, preferred) {
    if (preferred && QUESTION_BY_ID[preferred]) return preferred;
    if (subject?.lastQuestionId && QUESTION_BY_ID[subject.lastQuestionId]) return subject.lastQuestionId;
    return nextUnanswered(subject, "q00") ?? QUESTIONS[0].id;
  }
  function countToday(subject, now = /* @__PURE__ */ new Date()) {
    const key = localDateKey(now);
    const answers = subject?.answers ?? {};
    return Object.values(answers).filter((answer2) => answer2?.updatedAt && localDateKey(new Date(answer2.updatedAt)) === key).length;
  }
  function localDateKey(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  function weekStats(subjects, now = /* @__PURE__ */ new Date()) {
    const start = new Date(now);
    const day = start.getDay() === 0 ? 6 : start.getDay() - 1;
    start.setDate(start.getDate() - day);
    start.setHours(0, 0, 0, 0);
    const bars = [0, 0, 0, 0, 0, 0, 0];
    const days = /* @__PURE__ */ new Set();
    let total = 0;
    let full = 0;
    for (const subject of subjects) {
      if (progressOf(subject).isFull) full += 1;
      for (const answer2 of Object.values(subject.answers ?? {})) {
        if (!answer2?.updatedAt) continue;
        const date = new Date(answer2.updatedAt);
        if (Number.isNaN(date.getTime()) || date < start) continue;
        const index = date.getDay() === 0 ? 6 : date.getDay() - 1;
        if (index < 0 || index > 6) continue;
        bars[index] += 1;
        total += 1;
        days.add(localDateKey(date));
      }
    }
    return { bars, total, days: days.size, full };
  }
  function formatDate(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function formatTime(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }
  function formatDateTime(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return `${formatDate(date)} ${formatTime(date)}`;
  }
  function formatDuration(ms) {
    if (ms === null || ms === void 0) return "\u2014";
    if (ms <= 0) return "\u5DF2\u6EE1";
    const hours = Math.floor(ms / 36e5);
    const minutes = Math.floor(ms % 36e5 / 6e4);
    if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
    return `${minutes}m`;
  }
  function statusOf(subject, settings, now = Date.now()) {
    const progress = progressOf(subject);
    const status = subject?.decision?.status;
    if (status === "recorded") return { id: "decided", label: "\u5DF2\u51B3\u7B56", className: "green" };
    if (status === "abandoned") return { id: "abandoned", label: "\u5DF2\u653E\u5F03", className: "gray" };
    if (progress.answered === 0) return { id: "new", label: "\u521A\u6DFB\u52A0", className: "gray" };
    if (progress.isFull) {
      const cooldown = cooldownOf(subject, settings, now);
      return cooldown.passed ? { id: "full", label: "\u5F85\u51B3\u7B56", className: "violet" } : { id: "full", label: "\u51B7\u9759\u671F", className: "violet" };
    }
    return { id: "researching", label: "\u7814\u7A76\u4E2D", className: "blue" };
  }
  function decisionMarkdown(subject) {
    const decision = subject?.decision ?? {};
    const progress = progressOf(subject);
    const lines = [];
    lines.push(`# \u767E\u95EE\u51B3\u7B56\u5361 \xB7 ${subject?.name ?? ""}\uFF08${subject?.code ?? ""}\uFF09`);
    lines.push("");
    lines.push(`- \u6EE1\u767E\uFF1A${subject?.fullAt ? formatDate(subject.fullAt) : "\u2014"}`);
    lines.push(`- \u5DF2\u7B54\uFF1A${progress.answered} / ${progress.total}`);
    lines.push(`- \u6709\u636E\uFF1A${progress.evidence}`);
    lines.push(`- \u7EA2\u6807\uFF1A${progress.flags}`);
    lines.push("");
    lines.push("## \u4E00\u53E5\u8BDD\u903B\u8F91");
    lines.push(decision.thesis || "\u2014");
    lines.push("");
    lines.push("## \u4E70\u5165\u4EF7\u4E0A\u9650");
    lines.push(decision.maxPrice ? `\xA5 ${decision.maxPrice}` : "\u2014");
    lines.push("");
    lines.push("## \u4ED3\u4F4D\u4E0E\u6700\u574F\u60C5\u51B5");
    lines.push(`\u4ED3\u4F4D\uFF1A${decision.positionPct || 0}%`);
    lines.push(decision.worstCase || "\u2014");
    lines.push("");
    lines.push("## \u5356\u51FA\u6761\u4EF6");
    for (const rule of decision.sellRules ?? []) lines.push(`- ${rule || "\u2014"}`);
    lines.push("");
    lines.push("## \u53CD\u65B9\u89C2\u70B9");
    lines.push(decision.counterView || "\u2014");
    lines.push("");
    lines.push("## \u7EA2\u6807\u89E3\u91CA");
    const flags = redFlagsOf(subject);
    if (flags.length === 0) lines.push("\u65E0");
    for (const flag of flags) {
      lines.push(`### ${flag.question.id} ${flag.question.text}`);
      lines.push(`\u56DE\u7B54\uFF1A${verdictLabel(flag.answer?.verdict)}`);
      lines.push(flag.explanation || "\u2014");
      lines.push("");
    }
    lines.push("---");
    lines.push("\u7531\u300C\u767E\u95EE\u300D\u751F\u6210\u3002\u53EA\u8BB0\u5F55\u51B3\u7B56\uFF0C\u4E0D\u6784\u6210\u6295\u8D44\u5EFA\u8BAE\u3002");
    return lines.join("\n");
  }

  // src/core/store.js
  var STORE_VERSION = 1;
  var DEFAULT_SETTINGS = { cooldownHours: 24 };
  function newId(prefix = "s") {
    const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    return `${prefix}-${random}`;
  }
  function emptyStore() {
    return {
      version: STORE_VERSION,
      revision: 0,
      subjects: [],
      settings: { ...DEFAULT_SETTINGS },
      ui: { demoSeeded: false, activeId: null }
    };
  }
  function emptySubject({ code, name, tags = [], demo = false }) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    return {
      id: demo ? "s-601899-demo" : newId(),
      code,
      name,
      tags: tags.slice(0, 8),
      demo,
      createdAt: now,
      updatedAt: now,
      fullAt: null,
      lastQuestionId: null,
      answers: {},
      decision: {
        thesis: "",
        maxPrice: "",
        positionPct: 0,
        worstCase: "",
        sellRules: ["", "", ""],
        counterView: "",
        finalChecks: [false, false, false],
        status: "draft",
        recordedAt: null,
        previousDecision: null
      }
    };
  }
  var VERDICT_SET = /* @__PURE__ */ new Set(["yes", "no", "unsure", "na"]);
  var CONFIDENCE_SET = /* @__PURE__ */ new Set(["high", "medium", "low"]);
  function text(value, max = 4e3) {
    if (value === null || value === void 0) return "";
    return String(value).slice(0, max);
  }
  function iso(value) {
    if (typeof value !== "string" || value.trim() === "") return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  function sanitizeAnswer(value) {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return void 0;
    if (!VERDICT_SET.has(value.verdict)) return void 0;
    const answer2 = {
      verdict: value.verdict,
      note: text(value.note, 4e3),
      evidence: text(value.evidence, 600),
      confidence: CONFIDENCE_SET.has(value.confidence) ? value.confidence : "medium",
      flagNote: text(value.flagNote, 2e3),
      updatedAt: iso(value.updatedAt) ?? (/* @__PURE__ */ new Date()).toISOString()
    };
    return answer2;
  }
  function sanitizeDecision(value) {
    const source = value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
    const sells = Array.isArray(source.sellRules) ? source.sellRules.slice(0, 3).map((rule) => text(rule, 500)) : ["", "", ""];
    while (sells.length < 3) sells.push("");
    const checks = Array.isArray(source.finalChecks) ? source.finalChecks.slice(0, 3).map(Boolean) : [false, false, false];
    while (checks.length < 3) checks.push(false);
    const status = ["draft", "recorded", "abandoned"].includes(source.status) ? source.status : "draft";
    return {
      thesis: text(source.thesis, 4e3),
      maxPrice: text(source.maxPrice, 40),
      positionPct: Math.max(0, Math.min(100, Number(source.positionPct) || 0)),
      worstCase: text(source.worstCase, 1e3),
      sellRules: sells,
      counterView: text(source.counterView, 4e3),
      finalChecks: checks,
      status,
      recordedAt: iso(source.recordedAt),
      previousDecision: source.previousDecision && typeof source.previousDecision === "object" ? source.previousDecision : null
    };
  }
  function sanitizeSubject(value) {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return void 0;
    const code = text(value.code, 6).replace(/\D/g, "").slice(0, 6);
    if (code.length !== 6) return void 0;
    const id = text(value.id, 80) || newId();
    const answers = {};
    const source = value.answers !== null && typeof value.answers === "object" && !Array.isArray(value.answers) ? value.answers : {};
    for (const question of QUESTIONS) {
      const answer2 = sanitizeAnswer(source[question.id]);
      if (answer2 !== void 0) answers[question.id] = answer2;
    }
    return {
      id,
      code,
      name: text(value.name, 40) || code,
      tags: Array.isArray(value.tags) ? value.tags.slice(0, 8).map((tag) => text(tag, 20)).filter(Boolean) : [],
      demo: value.demo === true,
      createdAt: iso(value.createdAt) ?? (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: iso(value.updatedAt) ?? (/* @__PURE__ */ new Date()).toISOString(),
      fullAt: iso(value.fullAt),
      lastQuestionId: typeof value.lastQuestionId === "string" && /^q\d{2,3}$/.test(value.lastQuestionId) ? value.lastQuestionId : null,
      answers,
      decision: sanitizeDecision(value.decision)
    };
  }
  function sanitizeStore(value) {
    const base = emptyStore();
    if (value === null || typeof value !== "object" || Array.isArray(value)) return base;
    const subjects = Array.isArray(value.subjects) ? value.subjects.slice(0, 100).map(sanitizeSubject).filter(Boolean) : [];
    const settings = value.settings !== null && typeof value.settings === "object" ? value.settings : {};
    const cooldown = [0, 12, 24].includes(Number(settings.cooldownHours)) ? Number(settings.cooldownHours) : DEFAULT_SETTINGS.cooldownHours;
    const ui = value.ui !== null && typeof value.ui === "object" ? value.ui : {};
    return {
      version: STORE_VERSION,
      revision: Number.isFinite(Number(value.revision)) ? Math.max(0, Math.floor(Number(value.revision))) : 0,
      subjects,
      settings: { cooldownHours: cooldown },
      ui: {
        demoSeeded: ui.demoSeeded === true,
        activeId: typeof ui.activeId === "string" ? ui.activeId : null
      }
    };
  }
  function ago(hours, now = Date.now()) {
    return new Date(now - hours * 3600 * 1e3).toISOString();
  }
  function answer(verdict, note, options = {}) {
    return {
      verdict,
      note,
      evidence: options.evidence ?? "",
      confidence: options.confidence ?? "medium",
      flagNote: options.flagNote ?? "",
      updatedAt: options.updatedAt ?? ago(2)
    };
  }
  function createDemoSubject(now = Date.now()) {
    const subject = emptySubject({ code: "601899", name: "\u7D2B\u91D1\u77FF\u4E1A", tags: ["\u9EC4\u91D1", "\u94DC", "\u6709\u8272"], demo: true });
    subject.createdAt = ago(12 * 24, now);
    subject.updatedAt = ago(1, now);
    const answers = {};
    const put = (id, value) => {
      answers[id] = value;
    };
    put("q01", answer("yes", "\u793A\u4F8B\uFF1A\u7D2B\u91D1\u77FF\u4E1A\u4E3B\u8981\u9760\u77FF\u4EA7\u91D1\u3001\u77FF\u4EA7\u94DC\u548C\u51B6\u70BC\u52A0\u5DE5\u8D5A\u94B1\uFF1B\u77FF\u5C71\u4E1A\u52A1\u662F\u5229\u6DA6\u6838\u5FC3\uFF0C\u51B6\u70BC\u66F4\u63A5\u8FD1\u89C4\u6A21\u751F\u610F\u3002", { evidence: "\u793A\u4F8B\uFF1A\u516C\u53F8\u5E74\u62A5\u4E1A\u52A1\u5206\u90E8", updatedAt: ago(26, now) }));
    put("q02", answer("yes", "\u793A\u4F8B\uFF1A\u91D1\u3001\u94DC\u662F\u5468\u671F\u54C1\uFF0C\u6536\u5165\u968F\u4EF7\u683C\u6CE2\u52A8\uFF1B\u4F46\u77FF\u5C71\u6295\u4EA7\u540E\uFF0C\u4EA7\u91CF\u548C\u6210\u672C\u76F8\u5BF9\u53EF\u9884\u6D4B\u3002", { updatedAt: ago(26, now) }));
    put("q03", answer("no", "\u793A\u4F8B\uFF1A\u91D1/\u94DC\u662F\u6807\u51C6\u5316\u5546\u54C1\uFF0C\u5BA2\u6237\u96C6\u4E2D\u5EA6\u4E0D\u9AD8\uFF0C\u5355\u4E00\u5BA2\u6237\u98CE\u9669\u6709\u9650\u3002", { updatedAt: ago(26, now) }));
    put("q04", answer("yes", "\u793A\u4F8B\uFF1A\u9EC4\u91D1\u6709\u907F\u9669\u548C\u50A8\u5907\u5C5E\u6027\uFF0C\u94DC\u662F\u5DE5\u4E1A\u521A\u9700\uFF1B\u9700\u6C42\u5F39\u6027\u4E2D\u7B49\uFF0C\u4EF7\u683C\u5F39\u6027\u5927\u3002", { updatedAt: ago(25, now) }));
    put("q05", answer("yes", "\u793A\u4F8B\uFF1A\u8FC7\u53BB 5 \u5E74\u589E\u957F\u4E3B\u8981\u9760\u94DC\u91D1\u4EA7\u91CF\u6269\u5F20\uFF08\u5E76\u8D2D + \u6539\u6269\u5EFA\uFF09\uFF0C\u4E0D\u662F\u5355\u7EAF\u63D0\u4EF7\u3002", { updatedAt: ago(25, now) }));
    put("q06", answer("yes", "\u793A\u4F8B\uFF1A\u6210\u672C\u91CC\u6700\u5927\u7684\u662F\u91C7\u77FF\u3001\u9009\u77FF\u3001\u80FD\u6E90\u548C\u4EBA\u5DE5\uFF1B\u5BF9\u91D1\u94DC\u4EF7\u683C\u3001\u54C1\u4F4D\u3001\u6C47\u7387\u6700\u654F\u611F\u3002", { updatedAt: ago(25, now) }));
    put("q07", answer("unsure", "\u793A\u4F8B\uFF1A\u7EF4\u6301\u6027\u8D44\u672C\u5F00\u652F\u4E0D\u4F4E\uFF0C\u77FF\u5C71\u6DF1\u90E8\u5F00\u62D3\u548C\u73AF\u4FDD\u6295\u5165\u662F\u521A\u6027\u652F\u51FA\uFF0C\u5177\u4F53\u91D1\u989D\u5F85\u6838\u3002", { confidence: "low", updatedAt: ago(24, now) }));
    put("q08", answer("no", "\u793A\u4F8B\uFF1A\u5E94\u6536\u548C\u5B58\u8D27\u5360\u6536\u5165\u6BD4\u4F8B\u6CA1\u6709\u6301\u7EED\u4E0A\u5347\u3002", { updatedAt: ago(24, now) }));
    put("q09", answer("yes", "\u793A\u4F8B\uFF1A\u5229\u6DA6\u4E3B\u8981\u6765\u81EA\u77FF\u5C71\uFF1B\u51B6\u70BC/\u8D38\u6613\u8D21\u732E\u6536\u5165\u4F46\u6BDB\u5229\u7387\u4F4E\uFF0C\u6295\u8D44\u6536\u76CA\u5360\u6BD4\u4E0D\u9AD8\u3002", { updatedAt: ago(24, now) }));
    put("q10", answer("unsure", "\u793A\u4F8B\uFF1A\u5982\u679C\u91D1\u4EF7\u8DCC 20%\u3001\u94DC\u4EF7\u8DCC 15%\uFF0C\u516C\u53F8\u5927\u6982\u7387\u5148\u538B\u6210\u672C\u3001\u653E\u7F13\u4F4E\u54C1\u4F4D\u77FF\uFF0C\u800C\u4E0D\u662F\u6253\u4EF7\u683C\u6218\u3002", { confidence: "low", updatedAt: ago(23, now) }));
    const industry = [
      ["q11", "\u793A\u4F8B\uFF1A\u91D1\u94DC\u884C\u4E1A\u8FC7\u53BB 5 \u5E74\u53D7\u4EF7\u683C\u548C\u8D44\u672C\u5F00\u652F\u5468\u671F\u5F71\u54CD\uFF0C\u672A\u6765 3 \u5E74\u770B\u77FF\u4F01\u6269\u4EA7\u548C\u65B0\u80FD\u6E90\u7528\u94DC\u3002"],
      ["q12", "\u793A\u4F8B\uFF1A\u884C\u4E1A\u96C6\u4E2D\u5EA6\u5728\u63D0\u5347\uFF0C\u5934\u90E8\u77FF\u4F01\u901A\u8FC7\u5E76\u8D2D\u6269\u5F20\u3002"],
      ["q13", "\u793A\u4F8B\uFF1A\u91D1\u3001\u94DC\u90FD\u662F\u5168\u7403\u5B9A\u4EF7\uFF0C\u516C\u53F8\u662F\u4EF7\u683C\u63A5\u53D7\u8005\uFF0C\u4E0D\u662F\u4EF7\u683C\u5236\u5B9A\u8005\u3002"],
      ["q14", "\u793A\u4F8B\uFF1A\u5BF9\u624B\u5305\u62EC\u5168\u7403\u5934\u90E8\u91D1\u94DC\u77FF\u4F01\uFF1B\u7D2B\u91D1\u7684\u4F18\u52BF\u5728\u6210\u672C\u66F2\u7EBF\u548C\u5E76\u8D2D\u6574\u5408\u3002"],
      ["q15", "\u793A\u4F8B\uFF1A\u77FF\u6743\u3001\u54C1\u4F4D\u3001\u8D44\u672C\u5F00\u652F\u3001\u793E\u533A\u5173\u7CFB\u6784\u6210\u8FDB\u5165\u95E8\u69DB\uFF0C\u65B0\u8FDB\u5165\u8005\u5F88\u96BE\u5FEB\u901F\u590D\u5236\u3002"],
      ["q16", "\u793A\u4F8B\uFF1A\u5BF9\u4E0B\u6E38\u8BAE\u4EF7\u6743\u4E00\u822C\uFF0C\u5BF9\u8BBE\u5907/\u5DE5\u7A0B\u6B3E\u6709\u4E00\u5B9A\u8D26\u671F\uFF1B\u9700\u770B\u5E94\u4ED8\u8D26\u6B3E\u3002"],
      ["q17", "\u793A\u4F8B\uFF1A\u8D44\u6E90\u56FD\u7A0E\u6536\u3001\u73AF\u4FDD\u3001\u51FA\u53E3\u653F\u7B56\u662F\u4E3B\u8981\u7EA6\u675F\uFF0C\u6D77\u5916\u9879\u76EE\u5C24\u5176\u654F\u611F\u3002"],
      ["q18", "\u793A\u4F8B\uFF1A\u6682\u65E0\u76F4\u63A5\u66FF\u4EE3\u6280\u672F\uFF1B\u94DC\u5728\u7535\u7F51/\u65B0\u80FD\u6E90\u7684\u9700\u6C42\u8F83\u957F\u671F\u3002"],
      ["q19", "\u793A\u4F8B\uFF1A\u884C\u4E1A\u4EA7\u80FD\u5229\u7528\u7387\u9700\u6309\u54C1\u79CD\u62C6\u5206\uFF0C\u94DC\u77FF\u4F9B\u7ED9\u504F\u7D27\u3002"],
      ["q20", "\u793A\u4F8B\uFF1A\u5341\u5E74\u540E\u91D1\u94DC\u4ECD\u4F1A\u5B58\u5728\uFF0C\u4F46\u5177\u4F53\u77FF\u5C71\u7684\u54C1\u4F4D\u548C\u6210\u672C\u4F1A\u53D8\u5316\u3002"]
    ];
    industry.forEach(([id, note], index) => put(id, answer(index % 4 === 0 ? "unsure" : "yes", note, { confidence: index % 4 === 0 ? "low" : "medium", updatedAt: ago(22 - index * 0.4, now) })));
    put("q21", answer("yes", "\u793A\u4F8B\uFF1A\u62A4\u57CE\u6CB3\u662F\u8D44\u6E90\u7980\u8D4B\uFF08\u9AD8\u54C1\u4F4D\u77FF\u5C71\uFF09+ \u4F4E\u6210\u672C\u8FD0\u8425 + \u5E76\u8D2D\u6574\u5408\u80FD\u529B\uFF0C\u4E0D\u662F\u54C1\u724C\u3002", { evidence: "\u793A\u4F8B\uFF1A\u77FF\u5C71\u6210\u672C\u66F2\u7EBF", updatedAt: ago(18, now) }));
    put("q22", answer("yes", "\u793A\u4F8B\uFF1A2021\u20132025 \u5E74\u6BDB\u5229\u7387\u968F\u91D1\u94DC\u4EF7\u683C\u6CE2\u52A8\uFF0C\u4F46\u81EA\u4EA7\u77FF\u6BDB\u5229\u7387\u4E2D\u67A2\u9AD8\u4E8E\u540C\u4E1A\uFF0C\u6210\u672C\u66F2\u7EBF\u5728\u524D 1/4\uFF1B\u5177\u4F53\u6570\u5B57\u4EE5\u5E74\u62A5\u4E3A\u51C6\u3002", { evidence: "\u793A\u4F8B\uFF1A2025 \u5E74\u62A5 \xB7 \u6BDB\u5229\u7387\u4E0E\u540C\u4E1A\u5BF9\u6BD4", updatedAt: ago(1, now) }));
    put("q23", answer("yes", "\u793A\u4F8B\uFF1A\u590D\u5236\u540C\u7B49\u8D44\u6E90\u7980\u8D4B\u5F88\u96BE\uFF0C\u77FF\u6743\u3001\u54C1\u4F4D\u3001\u793E\u533A\u5173\u7CFB\u3001\u8D44\u672C\u5F00\u652F\u90FD\u662F\u95E8\u69DB\u3002", { updatedAt: ago(3, now) }));
    put("q24", answer("unsure", "\u793A\u4F8B\uFF1A\u4EFD\u989D\u968F\u5E76\u8D2D\u548C\u6269\u4EA7\u63D0\u5347\uFF0C\u9700\u6838\u5BF9\u4EA7\u91CF\u53E3\u5F84\u3002", { confidence: "low", updatedAt: ago(3, now) }));
    put("q25", answer("yes", "\u793A\u4F8B\uFF1A\u5BA2\u6237\u4E70\u7684\u662F\u6807\u51C6\u5316\u91D1/\u94DC\uFF0C\u9009\u5B83\u4E3B\u8981\u56E0\u4E3A\u6210\u672C\u3001\u4EA4\u4ED8\u548C\u5408\u89C4\uFF0C\u4E0D\u662F\u54C1\u724C\u5FE0\u8BDA\u3002", { updatedAt: ago(4, now) }));
    put("q26", answer("no", "\u793A\u4F8B\uFF1A\u91D1\u94DC\u662F\u4EF7\u683C\u63A5\u53D7\u8005\uFF0C\u63D0\u4EF7\u80FD\u529B\u5F31\uFF1B\u62A4\u57CE\u6CB3\u4F53\u73B0\u5728\u6210\u672C\uFF0C\u4E0D\u5728\u63D0\u4EF7\u3002", { updatedAt: ago(4, now) }));
    put("q27", answer("yes", "\u793A\u4F8B\uFF1A\u8D44\u6E90\u91CF/\u50A8\u91CF\u5728\u589E\u52A0\uFF0C\u6210\u672C\u66F2\u7EBF\u6CA1\u6709\u660E\u663E\u6076\u5316\uFF0C\u62A4\u57CE\u6CB3\u504F\u5BBD\uFF1B\u9700\u8DDF\u8E2A\u6D77\u5916\u9879\u76EE\u3002", { evidence: "\u793A\u4F8B\uFF1A\u50A8\u91CF\u4E0E\u4EA7\u91CF\u6307\u5F15", updatedAt: ago(5, now) }));
    put("q28", answer("unsure", "\u793A\u4F8B\uFF1A\u5E76\u8D2D\u6269\u5F20\u548C\u9AD8\u8D1F\u503A\u662F\u6F5C\u5728\u98CE\u9669\uFF1B\u76EE\u524D\u6CA1\u6709\u770B\u5230\u660E\u663E\u7834\u574F\u62A4\u57CE\u6CB3\u7684\u52A8\u4F5C\u3002", { confidence: "low", updatedAt: ago(5, now) }));
    put("q31", answer("yes", "\u793A\u4F8B\uFF1A\u8425\u6536/\u5229\u6DA6/\u7ECF\u8425\u73B0\u91D1\u6D41\u8FC7\u53BB 5 \u5E74\u6574\u4F53\u589E\u957F\uFF0C\u4E09\u8005\u9700\u6309\u5E74\u62A5\u6838\u5BF9\u3002", { evidence: "\u793A\u4F8B\uFF1A2021\u20132025 \u5E74\u62A5", updatedAt: ago(7, now) }));
    put("q32", answer("yes", "\u793A\u4F8B\uFF1A\u7ECF\u8425\u73B0\u91D1\u6D41/\u51C0\u5229\u6DA6\u5927\u4E8E 1 \u7684\u5E74\u4EFD\u5C45\u591A\uFF0C\u9700\u5254\u9664\u8D38\u6613\u4E1A\u52A1\u5F71\u54CD\u3002", { updatedAt: ago(7, now) }));
    put("q33", answer("yes", "\u793A\u4F8B\uFF1AROE \u968F\u91D1\u94DC\u4EF7\u683C\u6CE2\u52A8\uFF0C\u6210\u672C\u63A7\u5236\u662F\u4E3B\u8981\u53D8\u91CF\u3002", { updatedAt: ago(8, now) }));
    put("q34", answer("unsure", "\u793A\u4F8B\uFF1A\u6709\u606F\u8D1F\u503A\u548C\u77ED\u503A\u8986\u76D6\u9700\u6309\u6700\u65B0\u62A5\u8868\u6838\u5BF9\u3002", { confidence: "low", updatedAt: ago(8, now) }));
    put("q35", answer("yes", "\u793A\u4F8B\uFF1A\u5E94\u6536\u589E\u901F\u9AD8\u4E8E\u8425\u6536\uFF0C\u9700\u6838\u5BF9\u662F\u5426\u7531\u8D38\u6613/\u51B6\u70BC\u4E1A\u52A1\u6216\u5E76\u8868\u53D8\u5316\u5BFC\u81F4\u3002", { evidence: "\u793A\u4F8B\uFF1A2024 \u5E74\u62A5 \xB7 \u5E94\u6536/\u8425\u6536\u589E\u901F", confidence: "low", updatedAt: ago(9, now) }));
    put("q36", answer("no", "\u793A\u4F8B\uFF1A\u5B58\u8D27\u5468\u8F6C\u6CA1\u6709\u660E\u663E\u6076\u5316\u3002", { updatedAt: ago(9, now) }));
    put("q37", answer("yes", "\u793A\u4F8B\uFF1A\u8D44\u672C\u5F00\u652F/\u6298\u65E7\u8F83\u9AD8\uFF0C\u6269\u5F20\u671F\u8D44\u672C\u6295\u5165\u5927\u3002", { updatedAt: ago(10, now) }));
    put("q38", answer("yes", "\u793A\u4F8B\uFF1A\u81EA\u7531\u73B0\u91D1\u6D41\u53D7\u91D1\u94DC\u4EF7\u683C\u548C\u8D44\u672C\u5F00\u652F\u5F71\u54CD\uFF0C\u5206\u7EA2\u6BD4\u4F8B\u4E0D\u9AD8\u3002", { updatedAt: ago(10, now) }));
    put("q39", answer("unsure", "\u793A\u4F8B\uFF1A\u6D77\u5916\u5E76\u8D2D\u5E26\u6765\u5546\u8A89/\u65E0\u5F62\u8D44\u4EA7\uFF0C\u9700\u6838\u5BF9\u51CF\u503C\u98CE\u9669\u3002", { confidence: "low", updatedAt: ago(11, now) }));
    put("q40", answer("no", "\u793A\u4F8B\uFF1A\u5BA1\u8BA1\u610F\u89C1\u9700\u6838\u5B9E\uFF1B\u6B64\u5904\u6545\u610F\u7F6E\u4E3A\u7EA2\u6807\uFF0C\u7528\u6765\u6F14\u793A\u89E3\u91CA\u6D41\u7A0B\u3002", { confidence: "low", updatedAt: ago(11, now) }));
    [
      ["q41", "\u793A\u4F8B\uFF1A\u589E\u957F\u6765\u81EA\u94DC\u91D1\u4EA7\u91CF\u6269\u5F20\u3001\u6D77\u5916\u9879\u76EE\u6295\u4EA7\u548C\u8D44\u6E90\u91CF\u63D0\u5347\u3002"],
      ["q42", "\u793A\u4F8B\uFF1A\u589E\u957F\u9700\u8981\u8F83\u5927\u8D44\u672C\u6295\u5165\uFF0C\u56DE\u62A5\u7387\u53D6\u51B3\u4E8E\u9879\u76EE\u6210\u672C\u548C\u91D1\u94DC\u4EF7\u683C\u3002"],
      ["q43", "\u793A\u4F8B\uFF1A\u91D1\u94DC\u4EF7\u683C\u5904\u4E8E\u5386\u53F2\u4E2D\u9AD8\u4F4D\uFF0C\u5468\u671F\u4F4D\u7F6E\u9700\u7ED3\u5408\u5B9E\u9645\u5229\u7387\u548C\u4F9B\u9700\u5224\u65AD\u3002"],
      ["q44", "\u793A\u4F8B\uFF1A\u4E0A\u4E00\u8F6E\u5468\u671F\u5E95\u90E8\u5229\u6DA6\u56DE\u64A4\u8F83\u5927\uFF0C\u6062\u590D\u65F6\u95F4\u53D6\u51B3\u4E8E\u4EF7\u683C\u548C\u4EA7\u91CF\u3002"],
      ["q45", "\u793A\u4F8B\uFF1A\u8D44\u6E90\u91CF\u548C\u5728\u5EFA\u9879\u76EE\u4ECD\u6709\u7A7A\u95F4\uFF0C\u5929\u82B1\u677F\u53D6\u51B3\u4E8E\u52D8\u63A2\u548C\u5E76\u8D2D\u3002"]
    ].forEach(([id, note], index) => put(id, answer(index === 2 ? "unsure" : "yes", note, { confidence: index === 2 ? "low" : "medium", updatedAt: ago(13 + index, now) })));
    [
      ["q52", "\u793A\u4F8B\uFF1A\u8FC7\u53BB 3 \u5E74\u5927\u80A1\u4E1C/\u7BA1\u7406\u5C42\u51CF\u6301\u60C5\u51B5\u9700\u6838\u5BF9\u516C\u544A\u3002"],
      ["q53", "\u793A\u4F8B\uFF1A\u7BA1\u7406\u5C42\u85AA\u916C\u4E0E\u4E1A\u7EE9\u7684\u6302\u94A9\u65B9\u5F0F\u9700\u6838\u5BF9\u5E74\u62A5\u3002"],
      ["q54", "\u793A\u4F8B\uFF1A\u80A1\u6743\u6FC0\u52B1\u7684\u884C\u6743\u6761\u4EF6\u9700\u6838\u5BF9\u516C\u544A\u3002"]
    ].forEach(([id, note], index) => put(id, answer("unsure", note, { confidence: "low", updatedAt: ago(17 + index, now) })));
    put("q61", answer("unsure", "\u793A\u4F8B\uFF1A\u5F53\u524D PE/PB \u5904\u4E8E\u5386\u53F2\u4EC0\u4E48\u5206\u4F4D\uFF0C\u5F85\u63A5\u5165\u4F30\u503C\u6570\u636E\u540E\u8865\u5145\u3002", { confidence: "low", updatedAt: ago(20, now) }));
    put("q62", answer("unsure", "\u793A\u4F8B\uFF1A\u4E0E\u540C\u4E1A\u4F30\u503C\u5BF9\u6BD4\u9700\u6309\u91D1\u94DC\u8D44\u6E90\u548C\u6210\u957F\u6027\u62C6\u5206\u3002", { confidence: "low", updatedAt: ago(20, now) }));
    subject.answers = answers;
    subject.lastQuestionId = "q22";
    subject.updatedAt = ago(1, now);
    return subject;
  }
  function seedStore(now = Date.now()) {
    const store = emptyStore();
    const demo = createDemoSubject(now);
    store.subjects = [demo];
    store.ui.demoSeeded = true;
    store.ui.activeId = demo.id;
    return store;
  }
  function fillDemoSubject(subject, now = Date.now()) {
    if (!subject || subject.demo !== true) return subject;
    const next = JSON.parse(JSON.stringify(subject));
    for (const question of QUESTIONS) {
      if (answerComplete(question, next.answers[question.id])) continue;
      next.answers[question.id] = {
        verdict: "unsure",
        note: "\u793A\u4F8B\uFF1A\u5F85\u6838\u5B9E\uFF08\u6F14\u793A\u6570\u636E\uFF09\u3002",
        evidence: "",
        confidence: "low",
        flagNote: "",
        updatedAt: new Date(now).toISOString()
      };
    }
    next.fullAt = new Date(now - 25 * 3600 * 1e3).toISOString();
    next.updatedAt = new Date(now).toISOString();
    const decision = next.decision;
    if (!decision.thesis) decision.thesis = "\u793A\u4F8B\uFF1A\u4EE5\u5408\u7406\u4EF7\u683C\u4E70\u5165\u7D2B\u91D1\u77FF\u4E1A\u7684\u91D1\u94DC\u8D44\u6E90\u7EC4\u5408\uFF0C\u8D5A\u4EA7\u91CF\u589E\u957F\u548C\u6210\u672C\u4F18\u52BF\u7684\u94B1\uFF0C\u4E0D\u8D4C\u77ED\u671F\u91D1\u4EF7\u3002";
    if (!decision.maxPrice) decision.maxPrice = "18.50";
    if (!(Number(decision.positionPct) > 0)) decision.positionPct = 6;
    if (!decision.worstCase) decision.worstCase = "\u793A\u4F8B\uFF1A\u91D1\u94DC\u4EF7\u683C\u540C\u65F6\u4E0B\u884C 20%\uFF0C\u80A1\u4EF7\u56DE\u64A4 35%\uFF0C\u5BF9\u603B\u8D44\u4EA7\u5F71\u54CD\u7EA6 -2.1%\u3002";
    if (!decision.sellRules.some(Boolean)) decision.sellRules = ["\u91D1\u94DC\u4EF7\u683C\u4E2D\u67A2\u957F\u671F\u4E0B\u79FB\uFF0C\u4E14\u6210\u672C\u66F2\u7EBF\u6076\u5316", "\u77FF\u5C71\u54C1\u4F4D/\u4EA7\u91CF\u6307\u5F15\u8FDE\u7EED\u4E24\u5E74\u4E0D\u8FBE\u9884\u671F", "\u51FA\u73B0\u98CE\u9669\u6536\u76CA\u66F4\u597D\u7684\u6807\u7684"];
    if (!decision.counterView) decision.counterView = "\u793A\u4F8B\uFF1A\u91D1\u4EF7\u5DF2\u5904\u9AD8\u4F4D\uFF0C\u82E5\u5B9E\u9645\u5229\u7387\u4E0A\u884C\u3001\u7F8E\u5143\u8D70\u5F3A\uFF0C\u91D1\u4EF7\u56DE\u843D\u4F1A\u540C\u65F6\u538B\u7F29\u5229\u6DA6\u548C\u4F30\u503C\uFF1B\u6D77\u5916\u77FF\u5C71\u6709\u5730\u7F18\u653F\u6CBB\u98CE\u9669\u3002";
    return next;
  }
  function recordDecision(subject, now = Date.now()) {
    const next = JSON.parse(JSON.stringify(subject));
    next.decision.status = "recorded";
    next.decision.recordedAt = new Date(now).toISOString();
    next.updatedAt = new Date(now).toISOString();
    return next;
  }
  function reopenSubject(subject, now = Date.now()) {
    const next = JSON.parse(JSON.stringify(subject));
    if (next.decision.status === "recorded") {
      next.decision.previousDecision = {
        ...next.decision,
        previousDecision: null
      };
    }
    next.decision.status = "draft";
    next.decision.recordedAt = null;
    next.updatedAt = new Date(now).toISOString();
    return next;
  }
  function abandonSubject(subject, now = Date.now()) {
    const next = JSON.parse(JSON.stringify(subject));
    next.decision.status = "abandoned";
    next.decision.recordedAt = null;
    next.updatedAt = new Date(now).toISOString();
    return next;
  }

  // src/runtime.js
  var STORAGE_KEY = "dsh-baiwen:store";
  var STORE_ROUTE = "/dsh-baiwen/store";
  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }
  function nowIso(now) {
    return new Date(now).toISOString();
  }
  function browserStorage() {
    try {
      return {
        get: () => globalThis.localStorage?.getItem(STORAGE_KEY) ?? null,
        set: (value) => globalThis.localStorage?.setItem(STORAGE_KEY, value),
        remove: () => globalThis.localStorage?.removeItem(STORAGE_KEY)
      };
    } catch {
      return { get: () => null, set: () => {
      }, remove: () => {
      } };
    }
  }
  async function browserCopy(text2) {
    try {
      await globalThis.navigator?.clipboard?.writeText(text2);
      return true;
    } catch {
      return false;
    }
  }
  function browserDownload(filename, text2, mime = "text/markdown;charset=utf-8") {
    if (typeof document === "undefined") return false;
    const blob = new Blob([text2], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    return true;
  }
  function createRuntime(options = {}) {
    const storage2 = options.storage ?? browserStorage();
    const transport = options.transport ?? {
      get: async () => null,
      post: async (store) => ({ ok: true, store })
    };
    const copy = options.copy ?? browserCopy;
    const download = options.download ?? browserDownload;
    const clock = options.now ?? (() => Date.now());
    const composerRef = { current: null };
    const POST_DEBOUNCE = 350;
    let state = {
      ready: false,
      store: emptyStore(),
      view: "library",
      questionId: null,
      popoverOpen: false,
      deskOpen: false,
      anchor: null,
      modal: null,
      filter: "all",
      toast: null,
      saving: false,
      error: null,
      storagePath: null,
      revision: 0,
      demoFilling: false
    };
    const listeners = /* @__PURE__ */ new Set();
    let saveTimer = null;
    let toastTimer = null;
    let disposed = false;
    let saveChain = Promise.resolve();
    const getSnapshot = () => state;
    const subscribe = (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    };
    const emit = () => {
      if (disposed) return;
      for (const listener of listeners) {
        try {
          listener();
        } catch {
        }
      }
    };
    const update = (patch) => {
      state = { ...state, ...patch };
      emit();
    };
    const activeSubject = () => {
      const subjects = state.store.subjects ?? [];
      const activeId = state.store.ui?.activeId;
      return subjects.find((subject) => subject.id === activeId) ?? subjects[0] ?? null;
    };
    const subjectById = (id) => state.store.subjects.find((subject) => subject.id === id) ?? null;
    const currentSubjectId = () => activeSubject()?.id ?? null;
    const persistLocal = () => {
      try {
        storage2.set(JSON.stringify(state.store));
      } catch {
      }
    };
    const setStore = (next, save = true) => {
      state = { ...state, store: next, revision: next.revision ?? 0 };
      emit();
      if (save) {
        persistLocal();
        scheduleSave();
      }
    };
    const scheduleSave = () => {
      if (disposed) return;
      if (saveTimer !== null) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        void flush();
      }, POST_DEBOUNCE);
    };
    const flush = async () => {
      update({ saving: true });
      saveChain = saveChain.then(async () => {
        try {
          const snapshot = state.store;
          const baseRevision = snapshot.revision ?? 0;
          const result = await transport.post(snapshot, baseRevision);
          if (result?.ok === false && result?.error === "conflict") {
            update({
              saving: false,
              error: "\u6863\u6848\u5DF2\u5728\u53E6\u4E00\u4E2A\u7A97\u53E3\u66F4\u65B0\u3002\u5148\u5237\u65B0\uFF0C\u518D\u7EE7\u7EED\u3002",
              revision: result.store?.revision ?? state.revision
            });
            return;
          }
          if (result?.store?.revision) {
            state = {
              ...state,
              store: { ...state.store, revision: result.store.revision },
              revision: result.store.revision,
              saving: false,
              error: null
            };
            persistLocal();
            emit();
            return;
          }
          update({ saving: false, error: null });
        } catch (error) {
          update({
            saving: false,
            error: `\u5BBF\u4E3B\u6863\u6848\u6682\u4E0D\u53EF\u7528\uFF0C\u7B54\u6848\u5DF2\u4FDD\u5B58\u5728\u6D4F\u89C8\u5668\u3002${error?.message ? `\uFF08${error.message}\uFF09` : ""}`
          });
        }
      });
      return saveChain;
    };
    const mutateSubject = (id, mutator, { save = true } = {}) => {
      const next = clone(state.store);
      const index = next.subjects.findIndex((subject2) => subject2.id === id);
      if (index < 0) return null;
      const subject = next.subjects[index];
      mutator(subject, next);
      subject.updatedAt = nowIso(clock());
      next.ui.activeId = id;
      setStore(next, save);
      return subject;
    };
    const toast = (message, tone = "ok") => {
      if (toastTimer !== null) clearTimeout(toastTimer);
      const id = `${Date.now()}-${Math.random()}`;
      update({ toast: { id, message, tone } });
      toastTimer = setTimeout(() => {
        toastTimer = null;
        if (state.toast?.id === id) update({ toast: null });
      }, 2600);
    };
    const boot = async () => {
      let local = null;
      try {
        const raw = storage2.get();
        if (raw) {
          const parsed = JSON.parse(raw);
          local = sanitizeStore(parsed);
        }
      } catch {
        local = null;
      }
      let store = local;
      if (store === null) {
        store = seedStore(clock());
        store.revision = 0;
      } else if (!store.ui.demoSeeded) {
        if (store.subjects.length === 0) {
          store = seedStore(clock());
          store.revision = local.revision ?? 0;
        } else {
          store.ui.demoSeeded = true;
        }
      }
      const activeId = store.ui.activeId && store.subjects.some((s) => s.id === store.ui.activeId) ? store.ui.activeId : store.subjects[0]?.id ?? null;
      store.ui.activeId = activeId;
      state = { ...state, ready: true, store, revision: store.revision ?? 0, questionId: null };
      emit();
      persistLocal();
      try {
        const remote = await transport.get();
        if (remote?.path) state = { ...state, storagePath: remote.path };
        const remoteStore = remote?.store ? sanitizeStore(remote.store) : null;
        if (remoteStore !== null && remoteStore.revision > (local?.revision ?? -1)) {
          const remoteActive = remoteStore.ui.activeId && remoteStore.subjects.some((s) => s.id === remoteStore.ui.activeId) ? remoteStore.ui.activeId : remoteStore.subjects[0]?.id ?? null;
          remoteStore.ui.activeId = remoteActive;
          state = {
            ...state,
            store: remoteStore,
            revision: remoteStore.revision,
            questionId: null,
            error: null
          };
          persistLocal();
          emit();
        } else {
          await flush();
        }
      } catch (error) {
        update({ error: `\u5BBF\u4E3B\u6863\u6848\u6682\u4E0D\u53EF\u7528\uFF0C\u5F53\u524D\u4F7F\u7528\u6D4F\u89C8\u5668\u7F13\u5B58\u3002${error?.message ? `\uFF08${error.message}\uFF09` : ""}` });
      }
    };
    const setActive = (id, { save = true } = {}) => {
      const next = clone(state.store);
      if (!next.subjects.some((subject) => subject.id === id)) return;
      next.ui.activeId = id;
      setStore(next, save);
      update({ questionId: null });
    };
    const openDesk = (view = "library", id = null) => {
      if (id) setActive(id);
      const subject = activeSubject();
      let questionId = state.questionId;
      if (view === "question" && subject) {
        questionId = currentQuestionId(subject, questionId);
      }
      update({
        deskOpen: true,
        popoverOpen: false,
        modal: null,
        view,
        questionId: questionId ?? null
      });
    };
    const closeDesk = () => update({ deskOpen: false, modal: null });
    const openPopover = (anchor = null) => {
      const subject = activeSubject();
      const questionId = subject ? currentQuestionId(subject, state.questionId) : null;
      update({ popoverOpen: true, deskOpen: false, anchor, questionId });
    };
    const closePopover = () => update({ popoverOpen: false });
    const togglePopover = (anchor = null) => {
      if (state.popoverOpen) {
        update({ popoverOpen: false });
        return;
      }
      openPopover(anchor);
    };
    const setView = (view) => {
      const subject = activeSubject();
      let questionId = state.questionId;
      if (view === "question" && subject) questionId = currentQuestionId(subject, questionId);
      update({ view, questionId, modal: null });
    };
    const rememberQuestion = (qid) => {
      const current = activeSubject();
      if (!current || !QUESTION_BY_ID[qid] || current.lastQuestionId === qid) return;
      const next = clone(state.store);
      const subject = next.subjects.find((item) => item.id === current.id);
      if (!subject) return;
      subject.lastQuestionId = qid;
      setStore(next);
    };
    const openQuestion = (qid, subjectId = null) => {
      if (subjectId) setActive(subjectId);
      rememberQuestion(qid);
      update({ view: "question", questionId: qid, deskOpen: true, popoverOpen: false, modal: null });
    };
    const nextQuestion = ({ saveCurrent = false } = {}) => {
      const subject = activeSubject();
      if (!subject) return;
      if (saveCurrent) {
      }
      const next = nextUnanswered(subject, state.questionId);
      if (next === null) {
        const gate = gateOf(subject, state.store.settings, clock());
        if (gate.progress.isFull) {
          update({ view: "gate", questionId: null });
          return;
        }
        toast("100 \u95EE\u5DF2\u7ECF\u5168\u90E8\u6709\u5224\u65AD\u4E86\uFF0C\u4F46\u8FD8\u6709\u7EA2\u6807\u6216\u4F9D\u636E\u8981\u8865\u3002", "info");
        return;
      }
      update({ questionId: next, view: "question" });
    };
    const prevQuestion = () => {
      const current = QUESTION_BY_ID[state.questionId];
      if (!current) return;
      const index = (current.index - 2 + TOTAL) % TOTAL;
      update({ questionId: QUESTIONS[index].id });
    };
    const setQuestion = (qid) => {
      if (!QUESTION_BY_ID[qid]) return;
      rememberQuestion(qid);
      update({ questionId: qid, view: "question" });
    };
    const setAnswer = (qid, patch) => {
      const subject = activeSubject();
      if (!subject || !QUESTION_BY_ID[qid]) return;
      mutateSubject(subject.id, (next) => {
        const before = next.answers[qid] ?? {
          verdict: null,
          note: "",
          evidence: "",
          confidence: "medium",
          flagNote: ""
        };
        next.answers[qid] = {
          ...before,
          ...patch,
          updatedAt: nowIso(clock())
        };
        const progress = progressOf(next);
        if (!progress.isFull) next.fullAt = null;
        else if (!next.fullAt) next.fullAt = nowIso(clock());
      });
    };
    const setFlagNote = (qid, flagNote) => {
      const subject = activeSubject();
      if (!subject) return;
      mutateSubject(subject.id, (next) => {
        const before = next.answers[qid];
        if (!before) return;
        next.answers[qid] = { ...before, flagNote, updatedAt: nowIso(clock()) };
      });
    };
    const setDecisionField = (field, value) => {
      const subject = activeSubject();
      if (!subject) return;
      mutateSubject(subject.id, (next) => {
        if (field === "sellRule") return;
        next.decision[field] = value;
      });
    };
    const setSellRule = (index, value) => {
      const subject = activeSubject();
      if (!subject) return;
      mutateSubject(subject.id, (next) => {
        const rules = Array.isArray(next.decision.sellRules) ? next.decision.sellRules.slice(0, 3) : ["", "", ""];
        while (rules.length < 3) rules.push("");
        rules[index] = value;
        next.decision.sellRules = rules;
      });
    };
    const toggleFinalCheck = (index) => {
      const subject = activeSubject();
      if (!subject) return;
      mutateSubject(subject.id, (next) => {
        const checks = Array.isArray(next.decision.finalChecks) ? next.decision.finalChecks.slice(0, 3) : [false, false, false];
        while (checks.length < 3) checks.push(false);
        checks[index] = !checks[index];
        next.decision.finalChecks = checks;
      });
    };
    const addSubject = ({ code, name, tags = [] }) => {
      const cleanCode = String(code ?? "").trim();
      const cleanName = String(name ?? "").trim();
      if (!/^\d{6}$/.test(cleanCode)) {
        toast("\u80A1\u7968\u4EE3\u7801\u9700\u8981 6 \u4F4D\u6570\u5B57\u3002", "error");
        return null;
      }
      if (cleanName === "") {
        toast("\u7ED9\u8FD9\u53EA\u80A1\u7968\u4E00\u4E2A\u540D\u5B57\u3002", "error");
        return null;
      }
      if (state.store.subjects.some((subject2) => subject2.code === cleanCode)) {
        toast("\u8FD9\u53EA\u80A1\u7968\u5DF2\u7ECF\u5728\u7814\u7A76\u5BF9\u8C61\u91CC\u4E86\u3002", "error");
        return null;
      }
      const subject = emptySubject({ code: cleanCode, name: cleanName, tags });
      const next = clone(state.store);
      next.subjects.unshift(subject);
      next.ui.activeId = subject.id;
      setStore(next);
      update({ view: "question", questionId: "q01", deskOpen: true, popoverOpen: false, modal: null });
      toast(`\u5DF2\u6DFB\u52A0 ${cleanName}\uFF0C\u4ECE\u7B2C 1 \u95EE\u5F00\u59CB\u3002`);
      return subject;
    };
    const deleteSubject = (id) => {
      const next = clone(state.store);
      const index = next.subjects.findIndex((subject) => subject.id === id);
      if (index < 0) return;
      next.subjects.splice(index, 1);
      if (next.ui.activeId === id) next.ui.activeId = next.subjects[0]?.id ?? null;
      setStore(next);
      update({ questionId: null, view: "library", modal: null });
      toast("\u5DF2\u5220\u9664\u8FD9\u4E2A\u6807\u7684\u3002", "info");
    };
    const fillDemo = (id = currentSubjectId()) => {
      const subject = subjectById(id);
      if (!subject || subject.demo !== true) return;
      update({ demoFilling: true });
      const next = clone(state.store);
      const index = next.subjects.findIndex((item) => item.id === id);
      next.subjects[index] = fillDemoSubject(subject, clock());
      setStore(next);
      update({ demoFilling: false, view: "gate", questionId: null, modal: null });
      toast("\u6F14\u793A\u6863\u6848\u5DF2\u8865\u6EE1 100 \u95EE\u3002\u7EA2\u6807\u548C\u6700\u540E\u4E09\u95EE\u8FD8\u7B49\u4F60\u5904\u7406\u3002", "info");
    };
    const record = () => {
      const subject = activeSubject();
      if (!subject) return;
      const gate = gateOf(subject, state.store.settings, clock());
      if (!gate.canRecord) {
        toast(`\u8FD8\u5DEE\u4E00\u6B65\uFF1A${gate.blockers[0] ?? "\u6761\u4EF6\u672A\u6EE1\u8DB3"}\u3002`, "error");
        return;
      }
      const next = clone(state.store);
      const index = next.subjects.findIndex((item) => item.id === subject.id);
      next.subjects[index] = recordDecision(subject, clock());
      setStore(next);
      update({ view: "gate", questionId: null });
      toast("\u51B3\u7B56\u5361\u5DF2\u8BB0\u5F55\u3002\u5B83\u53EA\u5728\u672C\u673A\uFF0C\u4E0D\u4F1A\u4E0B\u5355\u3002");
    };
    const abandon = () => {
      const subject = activeSubject();
      if (!subject) return;
      const next = clone(state.store);
      const index = next.subjects.findIndex((item) => item.id === subject.id);
      next.subjects[index] = abandonSubject(subject, clock());
      setStore(next);
      update({ view: "gate", questionId: null, modal: null });
      toast("\u5DF2\u653E\u5F03\u8FD9\u6B21\u4E70\u5165\u3002\u5E95\u7A3F\u4FDD\u7559\u3002", "info");
    };
    const reopen = () => {
      const subject = activeSubject();
      if (!subject) return;
      const next = clone(state.store);
      const index = next.subjects.findIndex((item) => item.id === subject.id);
      next.subjects[index] = reopenSubject(subject, clock());
      setStore(next);
      update({ view: "question", questionId: currentQuestionId(next.subjects[index], null), modal: null });
      toast("\u5DF2\u91CD\u65B0\u6253\u5F00\u7814\u7A76\uFF0C\u65E7\u51B3\u7B56\u5361\u5DF2\u5F52\u6863\u3002");
    };
    const setCooldown = (hours) => {
      const next = clone(state.store);
      next.settings.cooldownHours = [0, 12, 24].includes(Number(hours)) ? Number(hours) : 24;
      setStore(next);
      toast("\u51B7\u9759\u671F\u5DF2\u66F4\u65B0\u3002");
    };
    const exportSubject = () => {
      const subject = activeSubject();
      if (!subject) return;
      const markdown = decisionMarkdown(subject);
      const ok = download(`\u767E\u95EE-${subject.name}-${subject.code}.md`, markdown);
      toast(ok ? "\u51B3\u7B56\u5361\u5DF2\u5BFC\u51FA Markdown\u3002" : "\u5F53\u524D\u73AF\u5883\u4E0D\u80FD\u4E0B\u8F7D\uFF0C\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002", ok ? "ok" : "info");
      if (!ok) void copy(markdown);
    };
    const exportAll = () => {
      const json = JSON.stringify(state.store, null, 2);
      const ok = download(`\u767E\u95EE-\u6863\u6848-${formatDate(clock())}.json`, json, "application/json;charset=utf-8");
      toast(ok ? "\u5168\u90E8\u6863\u6848\u5DF2\u5BFC\u51FA JSON\u3002" : "\u5F53\u524D\u73AF\u5883\u4E0D\u80FD\u4E0B\u8F7D\u3002", ok ? "ok" : "info");
      if (!ok) void copy(json);
    };
    const reloadFromHost = async () => {
      try {
        const remote = await transport.get();
        const remoteStore = remote?.store ? sanitizeStore(remote.store) : null;
        if (remoteStore === null) {
          toast("\u5BBF\u4E3B\u6863\u6848\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002", "info");
          return;
        }
        remoteStore.ui.activeId = remoteStore.ui.activeId && remoteStore.subjects.some((s) => s.id === remoteStore.ui.activeId) ? remoteStore.ui.activeId : remoteStore.subjects[0]?.id ?? null;
        state = {
          ...state,
          store: remoteStore,
          revision: remoteStore.revision,
          questionId: null,
          error: null
        };
        persistLocal();
        emit();
        toast("\u5DF2\u4ECE\u5BBF\u4E3B\u6863\u6848\u91CD\u65B0\u8F7D\u5165\u3002");
      } catch (error) {
        update({ error: `\u91CD\u65B0\u8F7D\u5165\u5931\u8D25\uFF1A${error?.message ?? error}` });
      }
    };
    const promptFor = (subject, qid) => {
      const question = QUESTION_BY_ID[qid];
      if (!subject || !question) return "";
      const section = SECTIONS[question.section]?.name ?? "";
      return [
        `\u6211\u5728\u505A ${subject.name}\uFF08${subject.code}\uFF09\u7684\u4E70\u5165\u524D\u7814\u7A76\u3002\u7B2C ${question.index} \u95EE\uFF1A${question.text}`,
        `\u8FD9\u4E00\u7EF4\u662F\u300C${section}\u300D\uFF0C\u5728\u95EE\uFF1A${SECTIONS[question.section]?.description ?? ""}\u3002`,
        "\u8BF7\u57FA\u4E8E\u516C\u5F00\u8D44\u6599\u7ED9\u6211\uFF1A",
        "1) 3 \u4E2A\u5173\u952E\u4E8B\u5B9E\uFF08\u5E26\u5E74\u4EFD/\u6570\u5B57\uFF09\uFF1B",
        "2) \u6700\u6709\u529B\u7684\u53CD\u65B9\u89C2\u70B9\uFF1B",
        "3) \u4F60\u4E0D\u786E\u5B9A\u3001\u9700\u8981\u6211\u81EA\u5DF1\u6838\u5B9E\u7684\u5730\u65B9\u3002",
        "\u4E0D\u8981\u7ED9\u4E70\u5356\u5EFA\u8BAE\uFF0C\u4E5F\u4E0D\u8981\u66FF\u6211\u4F5C\u7B54\u3002"
      ].join("\n");
    };
    const askDSH = async (qid = state.questionId) => {
      const subject = activeSubject();
      const prompt = promptFor(subject, qid);
      if (!prompt) return;
      const handle = composerRef.current;
      if (handle?.setDraft) {
        const current = typeof handle.readDraft === "function" ? handle.readDraft() : "";
        const nextDraft = current && current.trim() !== "" ? `${current.trimEnd()}

${prompt}` : prompt;
        handle.setDraft(nextDraft);
        toast("\u95EE\u9898\u5DF2\u63D2\u5165\u8F93\u5165\u6846\u3002\u53D1\u9001\u7531\u4F60\u51B3\u5B9A\u3002");
        return;
      }
      const ok = await copy(prompt);
      toast(ok ? "\u95EE\u9898\u5DF2\u590D\u5236\u3002\u7C98\u8D34\u5230\u5BF9\u8BDD\u91CC\u95EE DSH\u3002" : "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u3002", ok ? "ok" : "error");
    };
    const attachComposer = (handle) => {
      composerRef.current = handle;
    };
    const detachComposer = (handle) => {
      if (composerRef.current === handle) composerRef.current = null;
    };
    const openModal = (name, payload = null) => update({ modal: { name, payload } });
    const closeModal = () => update({ modal: null });
    const clearError = () => update({ error: null });
    const dispose = () => {
      disposed = true;
      if (saveTimer !== null) clearTimeout(saveTimer);
      if (toastTimer !== null) clearTimeout(toastTimer);
      listeners.clear();
    };
    return {
      // state
      subscribe,
      getSnapshot,
      activeSubject,
      subjectById,
      currentSubjectId,
      boot,
      dispose,
      // navigation
      setActive,
      openDesk,
      closeDesk,
      openPopover,
      closePopover,
      togglePopover,
      setView,
      openQuestion,
      setQuestion,
      nextQuestion,
      prevQuestion,
      // data
      setAnswer,
      setFlagNote,
      setDecisionField,
      setSellRule,
      toggleFinalCheck,
      addSubject,
      deleteSubject,
      fillDemo,
      record,
      abandon,
      reopen,
      setCooldown,
      exportSubject,
      exportAll,
      reloadFromHost,
      // ai
      askDSH,
      attachComposer,
      detachComposer,
      // modal / misc
      openModal,
      closeModal,
      clearError,
      toast,
      // derived
      progress: () => progressOf(activeSubject()),
      gate: () => gateOf(activeSubject(), state.store.settings, clock()),
      status: () => statusOf(activeSubject(), state.store.settings, clock()),
      todayCount: () => countToday(activeSubject(), new Date(clock())),
      redFlags: () => redFlagsOf(activeSubject()),
      // constants
      STORE_ROUTE
    };
  }

  // src/ui/app.jsx
  var import_react3 = __toESM(require_react(), 1);

  // src/ui/pages.jsx
  var import_react2 = __toESM(require_react(), 1);

  // src/ui/primitives.jsx
  var import_react = __toESM(require_react(), 1);
  var e = import_react.default.createElement;
  var cx = (...parts) => parts.filter(Boolean).join(" ");
  var ICON_PATHS = {
    search: ["M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z", "M16.2 16.2L21 21"],
    plus: ["M12 5v14", "M5 12h14"],
    sliders: ["M4 7h9", "M17 7h3", "M4 17h3", "M11 17h9", "M15 5v4", "M9 15v4"],
    close: ["M6 6l12 12", "M18 6L6 18"],
    left: ["M14.5 5.5L8 12l6.5 6.5"],
    right: ["M9.5 5.5L16 12l-6.5 6.5"],
    down: ["M6 9l6 6 6-6"],
    link: [
      "M10.5 13.5a4 4 0 0 0 5.7 0l2.4-2.4a4 4 0 0 0-5.7-5.7L11.6 6.7",
      "M13.5 10.5a4 4 0 0 0-5.7 0l-2.4 2.4a4 4 0 0 0 5.7 5.7l1.3-1.3"
    ],
    spark: [
      "M12 3.5l1.5 5.2 5.2 1.5-5.2 1.5L12 17l-1.5-5.3L5.3 10.2l5.2-1.5L12 3.5z",
      "M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z"
    ],
    check: ["M5 12.5l4.5 4.5L19 7"],
    alert: ["M12 4l9 15.5H3L12 4z", "M12 9.5v4", "M12 16.5v.1"],
    lock: ["M6 10h12v10H6z", "M8 10V7.5a4 4 0 0 1 8 0V10"],
    more: ["M5 12h.01", "M12 12h.01", "M19 12h.01"],
    doc: ["M6 3.5h8l4 4V20.5H6z", "M14 3.5v4h4", "M9 12h6", "M9 15.5h6"],
    grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
    arrow: ["M5 12h13", "M13 6.5l5.5 5.5L13 17.5"],
    upRight: ["M7 17L17 7", "M9 7h8v8"],
    trash: ["M4 7h16", "M9 7V5h6v2", "M6 7l1 14h10l1-14"],
    refresh: ["M20 12a8 8 0 1 1-2.3-5.6", "M20 4v5h-5"],
    download: ["M12 3v12", "M7 10l5 5 5-5", "M4 21h16"],
    book: [
      "M4 5.5h6a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 0 10 16.5H4z",
      "M20 5.5h-6A2.5 2.5 0 0 0 11.5 8v11a2.5 2.5 0 0 1 2.5-2.5h6z"
    ],
    clock: ["M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z", "M12 7.5V12l3 2"]
  };
  function Icon({ name, size = 16, className }) {
    const paths = ICON_PATHS[name] ?? ICON_PATHS.doc;
    return /* @__PURE__ */ import_react.default.createElement(
      "svg",
      {
        className: cx("bw-icon", className),
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: name === "more" ? 3 : 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true"
      },
      paths.map((d, index) => /* @__PURE__ */ import_react.default.createElement("path", { key: index, d }))
    );
  }
  function Ring({ value, size = 46, label, full = false }) {
    const percentage = Math.max(0, Math.min(100, Number(value) || 0));
    const isFull = full || percentage >= 100;
    return /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: cx("bw-ring", isFull && "full"),
        style: { "--p": percentage, "--size": `${size}px` }
      },
      /* @__PURE__ */ import_react.default.createElement("span", null, label ?? percentage)
    );
  }
  function Dots({ on = 0, total = 10, large = false }) {
    const items = [];
    for (let index = 0; index < total; index += 1) {
      items.push(/* @__PURE__ */ import_react.default.createElement("i", { key: index, className: index < on ? "on" : "" }));
    }
    return /* @__PURE__ */ import_react.default.createElement("div", { className: cx("bw-dots", large && "large") }, items);
  }
  function StatusChip({ status }) {
    return /* @__PURE__ */ import_react.default.createElement("span", { className: cx("bw-chip", status.className) }, status.label);
  }
  function MiniGrid({ subject }) {
    const answers = subject?.answers ?? {};
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-mini-grid" }, QUESTIONS.map((question) => {
      const status = answerStatus(question, answers[question.id]);
      const cls = status === "ev" ? "deep" : status === "flag" ? "warm" : status === "ans" || status === "na" || status === "draft" ? "on" : "";
      return /* @__PURE__ */ import_react.default.createElement("i", { key: question.id, className: cls, title: `${question.id} ${question.text}` });
    }));
  }
  function SectionStrip({ progress }) {
    const sections = progress?.sections ?? SECTIONS.map(() => ({ answered: 0 }));
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-strip" }, sections.map((section, index) => /* @__PURE__ */ import_react.default.createElement("i", { key: index, style: { "--h": `${Math.round((section.answered ?? 0) / 10 * 100)}%` } })));
  }
  function MapGrid({ subject, currentId, onPick }) {
    const answers = subject?.answers ?? {};
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-map" }, SECTIONS.map((section, row) => /* @__PURE__ */ import_react.default.createElement("div", { className: cx("bw-map-row", currentId && QUESTION_BY_ID[currentId]?.section === row && "current"), key: section.id }, /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-idx" }, String(row + 1).padStart(2, "0")), /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-nm" }, section.name), QUESTIONS.filter((question) => question.section === row).map((question) => {
      const status = answerStatus(question, answers[question.id]);
      return /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          key: question.id,
          type: "button",
          className: cx("bw-cell", status !== "empty" && status, question.id === currentId && "now"),
          title: `${question.id} \xB7 ${question.text}`,
          "aria-label": `${question.id} ${question.text}`,
          onClick: () => onPick(question.id)
        }
      );
    }))));
  }
  function Menu({ children, label = "\u66F4\u591A" }) {
    const [open, setOpen] = import_react.default.useState(false);
    const ref = import_react.default.useRef(null);
    import_react.default.useEffect(() => {
      if (!open) return void 0;
      const close = (event) => {
        if (ref.current && !ref.current.contains(event.target)) setOpen(false);
      };
      document.addEventListener("pointerdown", close);
      return () => document.removeEventListener("pointerdown", close);
    }, [open]);
    return /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-menu-wrap", ref }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "bw-icon-btn", "aria-label": label, "aria-haspopup": "menu", onClick: () => setOpen((value) => !value) }, /* @__PURE__ */ import_react.default.createElement(Icon, { name: "more", size: 16 })), open ? /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-menu", role: "menu" }, import_react.default.Children.map(
      children,
      (child) => import_react.default.isValidElement(child) ? import_react.default.cloneElement(child, {
        onClick: (event) => {
          setOpen(false);
          child.props.onClick?.(event);
        }
      }) : child
    )) : null);
  }
  function EmptyState({ title, text: text2, action, onAction }) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-empty" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "mark" }, /* @__PURE__ */ import_react.default.createElement(Icon, { name: "book", size: 24 })), /* @__PURE__ */ import_react.default.createElement("h3", null, title), /* @__PURE__ */ import_react.default.createElement("p", null, text2), action ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: onAction }, action) : null));
  }
  function SyncNote({ state, runtime: runtime2, compact = false }) {
    if (!state.error) {
      if (compact) {
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-saved" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-dot" }), state.saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u5DF2\u81EA\u52A8\u4FDD\u5B58");
      }
      return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-rail-foot" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "bw-dot" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u672C\u5730\u6863\u6848"), /* @__PURE__ */ import_react.default.createElement("span", null, state.saving ? "\u4FDD\u5B58\u4E2D\u2026" : `\u5DF2\u4FDD\u5B58 ${formatTime(/* @__PURE__ */ new Date())}`));
    }
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bw-sync error" }, state.error, /* @__PURE__ */ import_react.default.createElement("span", { className: "act", onClick: () => runtime2.reloadFromHost() }, "\u91CD\u65B0\u8F7D\u5165"));
  }

  // src/ui/pages.jsx
  var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function Topbar({ runtime: runtime2, state, subject, view }) {
    const progress = subject ? progressOf(subject) : null;
    const today = subject ? countToday(subject) : 0;
    const crumbs = [];
    if (view === "library") {
      crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-here", key: "here" }, "\u5DE5\u4F5C\u53F0"));
    } else {
      crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { key: "root" }, "\u7814\u7A76\u5BF9\u8C61"));
      crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-slash", key: "s1" }, "/"));
      crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { className: view === "question" ? "bw-here" : "", key: "name" }, subject?.name ?? "\u2014"));
      if (view === "gate") {
        crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-slash", key: "s2" }, "/"));
        crumbs.push(/* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-here", key: "gate" }, "\u6EE1\u767E\u51B3\u7B56"));
      }
    }
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-topbar" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-brand" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-brand-mark" }, "\u767E"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-brand-name" }, "\u767E\u95EE")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-brand-sep" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-crumbs" }, crumbs), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-topbar-spacer" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-topbar-right" }, view === "library" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-today-chip" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-dot" }), "\u4ECA\u65E5 ", today, " / 10") : view === "question" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-today-chip" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-dot" }), "\u4ECA\u65E5 +", today) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-today-chip green" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-dot" }), subject?.decision?.status === "recorded" ? `\u8BB0\u5F55\u4E8E ${formatDate(subject.decision.recordedAt)}` : subject?.decision?.status === "abandoned" ? "\u5DF2\u653E\u5F03" : subject?.fullAt ? `\u6EE1\u767E \xB7 ${formatDate(subject.fullAt)}` : `${progress?.answered ?? 0}/${TOTAL}`), view === "library" ? /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn-add", onClick: () => runtime2.openModal("add") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "plus", size: 13 }), "\u6DFB\u52A0\u6807\u7684") : null, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-icon-btn", "aria-label": "\u8BBE\u7F6E", onClick: () => runtime2.openModal("settings") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "sliders", size: 16 })), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-icon-btn", "aria-label": "\u5173\u95ED", onClick: () => runtime2.closeDesk() }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "close", size: 16 }))));
  }
  function DemoBanner({ runtime: runtime2, subject, progress, gate }) {
    if (!subject?.demo) return null;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-demo-note" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u793A\u4F8B\u6863\u6848"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u7D2B\u91D1\u77FF\u4E1A \xB7 \u6240\u6709\u5224\u65AD\u90FD\u662F\u6F14\u793A\u6570\u636E\uFF0C\u53EF\u968F\u65F6\u6539\u5199\u3002"), !progress.isFull ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "act", onClick: () => runtime2.fillDemo(subject.id) }, "\u6F14\u793A\uFF1A\u8865\u6EE1 100 \u95EE") : subject.decision?.status === "recorded" ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "act", onClick: () => runtime2.openDesk("gate", subject.id) }, "\u67E5\u770B\u51B3\u7B56\u5361") : /* @__PURE__ */ import_react2.default.createElement("span", { className: "act", onClick: () => runtime2.openDesk("gate", subject.id) }, "\u53BB\u6EE1\u767E\u51B3\u7B56"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "act", style: { color: "var(--red)" }, onClick: () => runtime2.openModal("delete", { id: subject.id }) }, "\u5220\u9664\u793A\u4F8B"));
  }
  function StockHeader({ runtime: runtime2, subject, view, progress }) {
    const today = countToday(subject);
    const badge = subject?.decision?.status === "recorded" ? "\u5DF2\u51B3\u7B56" : subject?.decision?.status === "abandoned" ? "\u5DF2\u653E\u5F03" : progress?.isFull ? "\u6EE1\u767E" : null;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stock-head" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-back", "aria-label": "\u8FD4\u56DE\u5DE5\u4F5C\u53F0", onClick: () => runtime2.setView("library") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "left", size: 15 })), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stock-name" }, subject.name, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code), badge ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-gate-badge" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "check", size: 12 }), badge) : null), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stock-sub" }, subject.tags.map((tag) => /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-tag", key: tag }, tag)), subject.demo ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-tag", style: { color: "var(--amber)" } }, "\u793A\u4F8B") : null, /* @__PURE__ */ import_react2.default.createElement("span", { style: { marginLeft: 4, fontSize: 9, color: "var(--faint)" } }, progress?.answered ?? 0, " / ", TOTAL, " \u95EE \xB7 \u4ECA\u5929 +", today))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stock-head-right" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-answered" }, /* @__PURE__ */ import_react2.default.createElement("b", null, progress?.answered ?? 0, " / ", TOTAL), /* @__PURE__ */ import_react2.default.createElement("span", null, progress?.isFull ? "\u5341\u7EF4\u5DF2\u6EE1" : `\u8FD8\u5DEE ${progress?.remaining ?? TOTAL} \u95EE`)), /* @__PURE__ */ import_react2.default.createElement(Ring, { value: progress?.answered ?? 0, size: 54, full: progress?.isFull }), /* @__PURE__ */ import_react2.default.createElement(Menu, { label: "\u66F4\u591A\u64CD\u4F5C" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", role: "menuitem", onClick: () => runtime2.openModal("bank") }, "\u95EE\u9898\u5E93"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", role: "menuitem", onClick: () => runtime2.openModal("settings") }, "\u8BBE\u7F6E"), subject?.decision?.status === "recorded" ? /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", role: "menuitem", onClick: () => runtime2.reopen() }, "\u91CD\u65B0\u7814\u7A76") : null, subject?.demo && !progress?.isFull ? /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", role: "menuitem", onClick: () => runtime2.fillDemo(subject.id) }, "\u6F14\u793A\uFF1A\u8865\u6EE1 100 \u95EE") : null, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", role: "menuitem", className: "danger", onClick: () => runtime2.openModal("delete", { id: subject.id }) }, "\u5220\u9664\u6807\u7684"))));
  }
  function LibraryRow({ subject, active, runtime: runtime2, settings }) {
    const progress = progressOf(subject);
    const status = statusOf(subject, settings);
    const currentQ = currentQuestionId(subject, null);
    const question = currentQ ? QUESTION_BY_ID[currentQ] : null;
    const section = question ? SECTIONS[question.section] : null;
    const open = () => {
      if (status.id === "decided" || status.id === "full" || status.id === "abandoned") runtime2.openDesk("gate", subject.id);
      else runtime2.openDesk("question", subject.id);
    };
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-row", active && "current", progress.isFull && "full"), onClick: open }, /* @__PURE__ */ import_react2.default.createElement(Ring, { value: progress.answered, full: progress.isFull }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-row-id" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-row-name" }, subject.name, " ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-tags" }, subject.tags.map((tag) => /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-tag", key: tag }, tag)), subject.demo ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-tag", style: { color: "var(--amber)" } }, "\u793A\u4F8B") : null)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-row-mid" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-row-meta" }, status.id === "decided" ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u5DF2\u51B3\u7B56"), /* @__PURE__ */ import_react2.default.createElement("span", null, formatDate(subject.decision.recordedAt), " \u8BB0\u5F55"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\xB7"), /* @__PURE__ */ import_react2.default.createElement("span", null, "100 \u95EE\u5E95\u7A3F\u4FDD\u7559")) : status.id === "abandoned" ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u5DF2\u653E\u5F03"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u5E95\u7A3F\u4FDD\u7559"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\xB7"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u53EF\u91CD\u65B0\u7814\u7A76")) : progress.isFull ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u6EE1\u767E"), /* @__PURE__ */ import_react2.default.createElement("span", null, "10 \u4E2A\u7EF4\u5EA6\u5168\u90E8\u5B8C\u6210"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\xB7"), /* @__PURE__ */ import_react2.default.createElement("span", null, progress.flags, " \u4E2A\u7EA2\u6807")) : question ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u7B2C ", question.index, " \u95EE"), /* @__PURE__ */ import_react2.default.createElement("span", null, section.name, " ", progress.sections[question.section].answered, "/10"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\xB7"), /* @__PURE__ */ import_react2.default.createElement("span", null, progress.evidence, " \u95EE\u6709\u636E")) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u8FD8\u6CA1\u6709\u5F00\u59CB"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u5148\u7B54\u7B2C 1 \u95EE\uFF0C\u4E0D\u7528\u4E00\u6B21\u7B54\u5B8C"))), /* @__PURE__ */ import_react2.default.createElement(SectionStrip, { progress })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-row-right" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-when" }, subject.updatedAt ? formatDate(subject.updatedAt) : "\u2014", /* @__PURE__ */ import_react2.default.createElement("br", null), subject.updatedAt ? formatTime(subject.updatedAt) : ""), /* @__PURE__ */ import_react2.default.createElement(StatusChip, { status }), /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        className: cx("bw-btn", status.id === "decided" ? "bw-btn-line" : status.id === "full" ? "bw-btn-soft" : progress.answered === 0 ? "bw-btn-line" : "bw-btn-soft"),
        onClick: (event) => {
          event.stopPropagation();
          open();
        }
      },
      status.id === "decided" ? "\u67E5\u770B\u5361\u7247" : status.id === "full" ? "\u53BB\u51B3\u7B56" : status.id === "abandoned" ? "\u91CD\u65B0\u770B" : progress.answered === 0 ? "\u5F00\u59CB" : "\u7EE7\u7EED"
    )));
  }
  function WeekCard({ store }) {
    const stats = weekStats(store.subjects);
    const max = Math.max(1, ...stats.bars);
    const today = (/* @__PURE__ */ new Date()).getDay() === 0 ? 6 : (/* @__PURE__ */ new Date()).getDay() - 1;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-title" }, "\u672C\u5468 ", /* @__PURE__ */ import_react2.default.createElement("span", null, formatWeekRange())), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-metrics" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-metric" }, /* @__PURE__ */ import_react2.default.createElement("b", null, stats.total), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u7B54\u4E86 ", stats.total, " \u95EE")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-metric" }, /* @__PURE__ */ import_react2.default.createElement("b", null, stats.days), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6709\u8BB0\u5F55 ", stats.days, " \u5929")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-metric" }, /* @__PURE__ */ import_react2.default.createElement("b", null, stats.full), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6EE1\u767E ", stats.full, " \u53EA"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-week" }, stats.bars.map((value, index) => /* @__PURE__ */ import_react2.default.createElement("i", { key: index, className: index === today ? "today" : value > 0 ? "on" : "", style: { "--h": `${Math.max(8, value / max * 100)}%` } }))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-week-labels" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E00"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E8C"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E09"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u56DB"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E94"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u516D"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u65E5")));
  }
  function formatWeekRange() {
    const now = /* @__PURE__ */ new Date();
    const day = now.getDay() === 0 ? 6 : now.getDay() - 1;
    const start = new Date(now);
    start.setDate(now.getDate() - day);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return `${formatDate(start).slice(5)} \u2013 ${formatDate(end).slice(5)}`;
  }
  function Library({ runtime: runtime2, state, subject, progress }) {
    const [filter, setFilter] = (0, import_react2.useState)("all");
    const store = state.store;
    const subjects = store.subjects;
    const settings = store.settings;
    const fullCount = subjects.filter((item) => progressOf(item).isFull).length;
    const totalAnswered = subjects.reduce((sum, item) => sum + progressOf(item).answered, 0);
    const recent = subjects.find((item) => item.decision?.status === "recorded");
    const today = subject ? countToday(subject) : 0;
    const sprintSubject = subject && subject.decision?.status !== "recorded" && subject.decision?.status !== "abandoned" ? subject : subjects.find((item) => item.decision?.status !== "recorded" && item.decision?.status !== "abandoned") ?? subject;
    const sprintProgress = sprintSubject ? progressOf(sprintSubject) : null;
    const sprintQid = sprintSubject ? currentQuestionId(sprintSubject, null) : null;
    const sprintQuestion = sprintQid ? QUESTION_BY_ID[sprintQid] : null;
    const sprintSection = sprintQuestion ? SECTIONS[sprintQuestion.section] : null;
    const sprintToday = sprintSubject ? countToday(sprintSubject) : 0;
    const filtered = subjects.filter((item) => {
      const progress2 = progressOf(item);
      const status = statusOf(item, settings);
      if (filter === "researching") return status.id === "researching" || status.id === "new";
      if (filter === "full") return progress2.isFull;
      if (filter === "decided") return status.id === "decided";
      return true;
    });
    const openSprint = () => {
      if (!sprintSubject) {
        runtime2.openModal("add");
        return;
      }
      if (sprintProgress?.isFull) runtime2.openDesk("gate", sprintSubject.id);
      else runtime2.openDesk("question", sprintSubject.id);
    };
    const cycleSubject = () => {
      if (subjects.length < 2) return;
      const index = subjects.findIndex((item) => item.id === subject?.id);
      const next = subjects[(index + 1) % subjects.length];
      runtime2.setActive(next.id);
    };
    const tasks = [];
    for (const item of subjects) {
      if (tasks.length >= 3) break;
      const p = progressOf(item);
      const s = statusOf(item, settings);
      if (s.id === "decided" || s.id === "abandoned") continue;
      tasks.push({ subject: item, progress: p, status: s });
    }
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-lib" }, /* @__PURE__ */ import_react2.default.createElement("nav", { className: "bw-nav" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-nav-label" }, "\u5DE5\u4F5C\u53F0"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-nav-item active" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "doc", size: 15 }), "\u7814\u7A76\u5BF9\u8C61", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, subjects.length)), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-nav-item", onClick: openSprint }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "grid", size: 15 }), "\u4ECA\u65E5 10 \u95EE", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, today, "/10")), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-nav-item", onClick: () => runtime2.openModal("bank") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "spark", size: 15 }), "\u95EE\u9898\u5E93", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, "100")), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-nav-item", onClick: () => runtime2.openModal("decisions") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "check", size: 15 }), "\u51B3\u7B56\u8BB0\u5F55", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, subjects.filter((item) => item.decision?.status === "recorded").length)), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-nav-item", onClick: () => runtime2.openModal("settings") }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "sliders", size: 15 }), "\u8BBE\u7F6E"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-nav-gap" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-nav-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-nav-card-title" }, "100 \u95EE ", /* @__PURE__ */ import_react2.default.createElement("span", null, "10 \u4E2A\u7EF4\u5EA6")), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u95EE\u591F\uFF0C\u518D\u4E0B\u624B\u3002\u6EE1\u767E\u624D\u89E3\u9501\u4E70\u5165\u51B3\u7B56\u5361\u3002"), /* @__PURE__ */ import_react2.default.createElement(MiniGrid, { subject }), /* @__PURE__ */ import_react2.default.createElement("a", { href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.openModal("bank");
    } }, "\u67E5\u770B\u95EE\u9898\u5E93")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-nav-foot" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-dot" }), "\u672C\u5730\u6863\u6848 \xB7 ", state.saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u5DF2\u4FDD\u5B58")), /* @__PURE__ */ import_react2.default.createElement("main", { className: "bw-lib-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-lib-head" }, /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("h1", { className: "bw-h1" }, "\u7814\u7A76\u5BF9\u8C61"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sub" }, subjects.length, " \u53EA\u80A1\u7968 \xB7 \u5DF2\u7B54 ", totalAnswered, " \u95EE \xB7 \u6EE1\u767E ", fullCount, " \u53EA")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-lib-head-right" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-tabs" }, [["all", "\u5168\u90E8", subjects.length], ["researching", "\u8FDB\u884C\u4E2D", subjects.filter((item) => ["researching", "new"].includes(statusOf(item, settings).id)).length], ["full", "\u5DF2\u6EE1\u767E", fullCount], ["decided", "\u5DF2\u51B3\u7B56", subjects.filter((item) => statusOf(item, settings).id === "decided").length]].map(([id, label, count]) => /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", key: id, className: cx("bw-tab", filter === id && "active"), onClick: () => setFilter(id) }, label, " ", /* @__PURE__ */ import_react2.default.createElement("b", null, count)))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sort" }, "\u6309\u6700\u8FD1\u66F4\u65B0", /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "down", size: 12 })))), subjects.length === 0 ? /* @__PURE__ */ import_react2.default.createElement(
      EmptyState,
      {
        title: "\u4ECE\u4E00\u53EA\u4F60\u771F\u6B63\u60F3\u4E70\u7684\u80A1\u7968\u5F00\u59CB",
        text: "\u6BCF\u53EA\u80A1\u7968\u4E00\u5F20 100 \u95EE\u7684\u5377\u5B50\u3002\u5148\u4E0D\u7528\u60F3\u4E70\u591A\u5C11\uFF0C\u5148\u628A\u95EE\u9898\u95EE\u5B8C\u3002",
        action: "\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u6807\u7684",
        onAction: () => runtime2.openModal("add")
      }
    ) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, sprintSubject ? /* @__PURE__ */ import_react2.default.createElement("section", { className: "bw-sprint" }, /* @__PURE__ */ import_react2.default.createElement(Ring, { value: Math.min(10, sprintToday) * 10, size: 40, label: `${Math.min(10, sprintToday)}/10` }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sprint-copy" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-kicker" }, "\u4ECA\u65E5\u51B2\u523A"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sprint-title" }, sprintSubject.name, " \xB7 ", sprintProgress?.isFull ? "\u6EE1\u767E\uFF0C\u53BB\u51B3\u7B56" : sprintQuestion ? `\u63A5\u7740\u7B2C ${sprintQuestion.index} \u95EE` : "\u7EE7\u7EED\u7814\u7A76", /* @__PURE__ */ import_react2.default.createElement("span", null, sprintProgress?.isFull ? " 100 / 100" : ` \u8FD8\u5269 ${sprintProgress?.remaining ?? 0} \u95EE`)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sprint-sub" }, sprintSection ? `${sprintSection.name} ${sprintProgress?.sections[sprintQuestion.section].answered}/10` : "10 \u4E2A\u7EF4\u5EA6\u5168\u90E8\u5B8C\u6210", " \xB7 \u7EA6 8 \u5206\u949F \xB7 \u4ECA\u5929\u5DF2\u7B54 ", sprintToday, " \u95EE")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sprint-right" }, /* @__PURE__ */ import_react2.default.createElement(Dots, { on: sprintToday, total: 10, large: true }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-ghost", onClick: cycleSubject }, "\u6362\u4E00\u53EA"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: openSprint }, sprintProgress?.isFull ? "\u53BB\u51B3\u7B56" : "\u7EE7\u7EED\u7B54\u9898", /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "arrow", size: 13 })))) : null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-head" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-title" }, "\u5168\u90E8\u6807\u7684"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-count" }, filtered.length)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rows" }, filtered.map((item) => /* @__PURE__ */ import_react2.default.createElement(LibraryRow, { key: item.id, subject: item, active: item.id === subject?.id, runtime: runtime2, settings }))), tasks.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("section", { className: "bw-next" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-head", style: { marginTop: 0 } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-title" }, "\u63A5\u4E0B\u6765"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-list-count" }, "\u6309\u4F60\u7684\u8282\u594F")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-next-list" }, tasks.map(({ subject: item, progress: p, status: s }) => {
      const qid = nextUnanswered(item, "q00");
      const q = qid ? QUESTION_BY_ID[qid] : null;
      const flags = redFlagsOf(item);
      const copy = p.isFull ? `\u6EE1\u767E${flags.length ? ` \xB7 \u89E3\u91CA ${flags.length} \u4E2A\u7EA2\u6807` : ""} \xB7 \u53BB\u51B3\u7B56` : q ? `\u4E0B\u4E00\u6279 10 \u95EE \xB7 \u7EA6 8 \u5206\u949F` : "\u7EE7\u7EED\u7814\u7A76";
      return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-next-row", key: item.id }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-when-mini" }, s.id === "new" ? "\u5F00\u59CB" : p.isFull ? "\u51B3\u7B56\u524D" : "\u4ECA\u5929"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-next-copy" }, /* @__PURE__ */ import_react2.default.createElement("b", null, item.name), /* @__PURE__ */ import_react2.default.createElement("span", null, copy)), /* @__PURE__ */ import_react2.default.createElement(
        "button",
        {
          type: "button",
          className: "bw-btn bw-btn-line",
          onClick: () => p.isFull ? runtime2.openDesk("gate", item.id) : runtime2.openDesk("question", item.id)
        },
        p.isFull ? "\u53BB\u51B3\u7B56" : "\u7EE7\u7EED"
      ));
    }))) : null, subjects.length <= 1 ? /* @__PURE__ */ import_react2.default.createElement("section", { className: "bw-onboard" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-onboard-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-onboard-title" }, "\u7B2C\u4E00\u6B21\u7528\u767E\u95EE"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-onboard-steps" }, /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("b", null, "1"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6BCF\u5929 10 \u95EE"), /* @__PURE__ */ import_react2.default.createElement("em", null, "\u4E0D\u8981\u6C42\u4E00\u6B21\u7B54\u5B8C")), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("b", null, "2"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u7B54\u6EE1 100"), /* @__PURE__ */ import_react2.default.createElement("em", null, "\u4E0D\u786E\u5B9A\u4E5F\u7B97\u5224\u65AD")), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("b", null, "3"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u89E3\u91CA\u7EA2\u6807"), /* @__PURE__ */ import_react2.default.createElement("em", null, "\u7EA2\u6807\u4E0D\u662F\u5426\u51B3\u7968")), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("b", null, "4"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u5199\u51B3\u7B56\u5361"), /* @__PURE__ */ import_react2.default.createElement("em", null, "\u8BB0\u5F55\uFF0C\u4E0D\u4E0B\u5355")))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-onboard-quote" }, /* @__PURE__ */ import_react2.default.createElement("p", null, "\u201C\u4E0D\u662F\u6240\u6709\u80A1\u7968\u90FD\u503C\u5F97\u4F60\u95EE\u5B8C 100 \u4E2A\u95EE\u9898\u3002\u95EE\u4E0D\u5B8C\uFF0C\u672C\u8EAB\u5C31\u662F\u7B54\u6848\u3002\u201D"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u767E\u95EE \xB7 \u539F\u5219"))) : null)), /* @__PURE__ */ import_react2.default.createElement("aside", { className: "bw-rail" }, /* @__PURE__ */ import_react2.default.createElement(WeekCard, { store }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-title" }, "\u6700\u8FD1\u51B3\u7B56 ", /* @__PURE__ */ import_react2.default.createElement("span", null, recent ? "1 \u4EFD" : "0 \u4EFD")), recent ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-decision-mini" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-av" }, recent.name.slice(0, 1)), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("b", null, recent.name), /* @__PURE__ */ import_react2.default.createElement("span", null, formatDate(recent.decision.recordedAt), " \xB7 \u4E70\u5165\u51B3\u7B56"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-decision-lines" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-decision-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E70\u5165\u4EF7\u4E0A\u9650"), /* @__PURE__ */ import_react2.default.createElement("b", null, "\xA5 ", recent.decision.maxPrice || "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-decision-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4ED3\u4F4D"), /* @__PURE__ */ import_react2.default.createElement("b", null, recent.decision.positionPct || 0, "%")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-decision-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u72B6\u6001"), /* @__PURE__ */ import_react2.default.createElement("b", null, "\u5DF2\u8BB0\u5F55"))), /* @__PURE__ */ import_react2.default.createElement("a", { className: "bw-rail-link", href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.openDesk("gate", recent.id);
    } }, "\u67E5\u770B\u51B3\u7B56\u5361", /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "upRight", size: 10 }))) : /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: "8px 0 0", fontSize: 10, lineHeight: 1.55, color: "var(--muted)" } }, "\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002\u6EE1\u767E\u540E\uFF0C\u8FD9\u91CC\u4F1A\u51FA\u73B0\u4F60\u7684\u7B2C\u4E00\u5F20\u51B3\u7B56\u5361\u3002")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-title" }, "\u95EE\u9898\u5E93 ", /* @__PURE__ */ import_react2.default.createElement("span", null, "100")), /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: "4px 0 8px", fontSize: 9.5, lineHeight: 1.5, color: "var(--muted)" } }, "10 \u4E2A\u7EF4\u5EA6 \xD7 10 \u95EE\u3002\u987A\u5E8F\u53EF\u4EE5\u8DF3\uFF0C\u4F46\u6EE1\u767E\u624D\u89E3\u9501\u51B3\u7B56\u5361\u3002"), /* @__PURE__ */ import_react2.default.createElement(MiniGrid, { subject }), /* @__PURE__ */ import_react2.default.createElement("a", { className: "bw-rail-link", href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.openModal("bank");
    } }, "\u67E5\u770B 100 \u95EE", /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "upRight", size: 10 }))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-title" }, "\u6EE1\u767E\u89C4\u5219 ", /* @__PURE__ */ import_react2.default.createElement("span", null, "3 \u6761")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rules" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rule" }, /* @__PURE__ */ import_react2.default.createElement("i", null, "1"), "100/100 \u5DF2\u7B54\uFF0C\u4E0D\u9002\u7528\u6700\u591A 10 \u9898"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rule" }, /* @__PURE__ */ import_react2.default.createElement("i", null, "2"), "\u7EA2\u6807\u5FC5\u987B\u5199\u89E3\u91CA\uFF0C\u4E0D\u80FD\u8DF3\u8FC7"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rule" }, /* @__PURE__ */ import_react2.default.createElement("i", null, "3"), "\u51B3\u7B56\u5361\u5B8C\u6574\uFF0C\u51B7\u9759\u671F ", store.settings.cooldownHours, "h"))), /* @__PURE__ */ import_react2.default.createElement(SyncNote, { state, runtime: runtime2 })));
  }
  function AnswerEditor({ runtime: runtime2, qid, question, answer: answer2 }) {
    const [note, setNote] = (0, import_react2.useState)(answer2?.note ?? "");
    const [evidence, setEvidence] = (0, import_react2.useState)(answer2?.evidence ?? "");
    (0, import_react2.useEffect)(() => {
      setNote(answer2?.note ?? "");
      setEvidence(answer2?.evidence ?? "");
    }, [qid]);
    const changeNote = (value) => {
      setNote(value);
      runtime2.setAnswer(qid, { note: value });
    };
    const changeEvidence = (value) => {
      setEvidence(value);
      runtime2.setAnswer(qid, { evidence: value });
    };
    return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-note-wrap" }, /* @__PURE__ */ import_react2.default.createElement(
      "textarea",
      {
        className: "bw-note",
        spellCheck: false,
        value: note,
        placeholder: question.requiresNote ? "\u8FD9\u9898\u8981\u5199\u4F9D\u636E\u624D\u7B97\u5B8C\u6210\u3002\u5199\u4E0B\u5224\u65AD\u3001\u6570\u5B57\u6216\u4F60\u8FD8\u9700\u8981\u6838\u5B9E\u7684\u4E1C\u897F\u2026" : "\u4E00\u53E5\u8BDD\u8BB0\u4E0B\u5224\u65AD\u4E5F\u53EF\u4EE5\uFF1B\u6709\u6570\u5B57\u3001\u6765\u6E90\u66F4\u597D\u2026",
        onChange: (event) => changeNote(event.target.value)
      }
    ), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-note-meta" }, [...note].length, " \u5B57")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-evidence" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "link", size: 12 }), /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        className: "bw-evidence-input",
        value: evidence,
        placeholder: "\u6765\u6E90 / \u9875\u7801 / \u94FE\u63A5\uFF08\u53EF\u9009\uFF09",
        onChange: (event) => changeEvidence(event.target.value)
      }
    ), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-conf" }, "\u7F6E\u4FE1\u5EA6", CONFIDENCE.map((item) => /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        key: item.id,
        className: cx("bw-conf-chip", answer2?.confidence === item.id && "on"),
        onClick: () => runtime2.setAnswer(qid, { confidence: item.id })
      },
      item.label
    )))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-ai-line", onClick: () => runtime2.askDSH(qid) }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "spark", size: 12 }), "\u8BA9 DSH \u5E2E\u6211\u67E5\u8FD9\u4E00\u95EE", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u53EA\u751F\u6210\u63D0\u95EE\uFF0C\u4E0D\u66FF\u4F60\u4F5C\u7B54")));
  }
  function QuestionView({ runtime: runtime2, state, subject }) {
    const [query, setQuery] = (0, import_react2.useState)("");
    const qid = state.questionId && QUESTION_BY_ID[state.questionId] ? state.questionId : currentQuestionId(subject, null);
    const question = QUESTION_BY_ID[qid] ?? QUESTIONS[0];
    const answer2 = subject?.answers?.[question.id];
    const progress = progressOf(subject);
    const section = SECTIONS[question.section];
    const flags = redFlagsOf(subject);
    const nextId = nextUnanswered(subject, question.id);
    const currentIndex = question.index;
    const go = (id) => runtime2.openQuestion(id);
    const goNext = () => {
      const next = nextUnanswered(subject, question.id);
      if (next) {
        go(next);
        return;
      }
      if (progress.isFull) {
        runtime2.openDesk("gate");
        return;
      }
      const gate = gateOf(subject, state.store.settings);
      runtime2.toast(gate.blockers[0] ?? "\u8FD8\u6709\u6761\u4EF6\u6CA1\u6EE1\u8DB3\uFF0C\u5148\u53BB\u6EE1\u767E\u51B3\u7B56\u770B\u770B\u3002", "info");
    };
    const goPrev = () => {
      const previous = QUESTIONS[(currentIndex - 2 + TOTAL) % TOTAL];
      go(previous.id);
    };
    (0, import_react2.useEffect)(() => {
      const onKey = (event) => {
        if (event.defaultPrevented) return;
        const target = event.target;
        const typing = target instanceof HTMLElement && target.closest('input,textarea,select,[contenteditable="true"]');
        if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
          event.preventDefault();
          goNext();
          return;
        }
        if (typing) return;
        if (["1", "2", "3", "4"].includes(event.key)) {
          const verdict = VERDICTS[Number(event.key) - 1];
          runtime2.setAnswer(question.id, { verdict: verdict.id });
          return;
        }
        if (event.key === "j" || event.key === "ArrowRight") goNext();
        if (event.key === "k" || event.key === "ArrowLeft") goPrev();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [question.id, subject, progress.answered, progress.requiredMissing.length]);
    const jumpFilter = (kind) => {
      if (kind === "flag") {
        const flag = flags[0];
        if (flag) go(flag.question.id);
        else runtime2.toast("\u8FD8\u6CA1\u6709\u7EA2\u6807\u3002", "info");
        return;
      }
      if (kind === "unsure") {
        const id2 = nextUnanswered(subject, "q00", "unsure");
        if (id2) go(id2);
        else runtime2.toast("\u8FD8\u6CA1\u6709\u201C\u4E0D\u786E\u5B9A\u201D\u7684\u9898\u3002", "info");
        return;
      }
      const id = nextUnanswered(subject, question.id, "all");
      if (id) go(id);
      else runtime2.toast("100 \u95EE\u90FD\u5DF2\u7ECF\u6709\u5224\u65AD\u4E86\u3002", "info");
    };
    const onSearch = (event) => {
      if (event.key !== "Enter") return;
      const trimmed = query.trim();
      if (trimmed === "") return;
      const found = QUESTIONS.find((item) => item.text.includes(trimmed) || item.why.includes(trimmed));
      if (found) {
        go(found.id);
        setQuery("");
      } else {
        runtime2.toast("\u6CA1\u6709\u627E\u5230\u5305\u542B\u8FD9\u51E0\u4E2A\u5B57\u7684\u95EE\u9898\u3002", "info");
      }
    };
    const verdictButtons = VERDICTS.map((verdict) => /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        key: verdict.id,
        className: cx("bw-verdict", answer2?.verdict === verdict.id && "on"),
        "aria-pressed": answer2?.verdict === verdict.id,
        onClick: () => runtime2.setAnswer(question.id, { verdict: verdict.id })
      },
      verdict.label,
      " ",
      /* @__PURE__ */ import_react2.default.createElement("kbd", null, verdict.key)
    ));
    return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(StockHeader, { runtime: runtime2, subject, view: "question", progress }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-panel-body" }, /* @__PURE__ */ import_react2.default.createElement("aside", { className: "bw-sections" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-search" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "search", size: 13 }), /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        className: "bw-search-input",
        value: query,
        placeholder: "\u641C\u7D22\u95EE\u9898\uFF0C\u56DE\u8F66\u8DF3\u8F6C",
        onChange: (event) => setQuery(event.target.value),
        onKeyDown: onSearch
      }
    )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sections-label" }, "10 \u4E2A\u7EF4\u5EA6"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sec-list" }, SECTIONS.map((item, index) => {
      const sectionProgress = progress.sections[index];
      const active = index === question.section;
      return /* @__PURE__ */ import_react2.default.createElement(
        "button",
        {
          type: "button",
          key: item.id,
          className: cx("bw-sec", active && "active"),
          onClick: () => {
            const first = QUESTIONS.find((candidate) => candidate.section === index && !answerComplete(candidate, subject.answers?.[candidate.id])) ?? QUESTIONS.find((candidate) => candidate.section === index);
            if (first) go(first.id);
          }
        },
        /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-num" }, String(index + 1).padStart(2, "0")),
        /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-nm" }, item.name),
        /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ct" }, sectionProgress.answered, "/10"),
        /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-bar" }, /* @__PURE__ */ import_react2.default.createElement("i", { style: { "--w": `${sectionProgress.answered * 10}%` } })),
        sectionProgress.flags > 0 ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-flag" }) : null
      );
    })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sec-filters" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-chip red", onClick: () => jumpFilter("flag") }, "\u7EA2\u6807 ", progress.flags), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-chip amber", onClick: () => jumpFilter("unsure") }, "\u4E0D\u786E\u5B9A ", progress.unsure), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-chip gray", onClick: () => jumpFilter("unanswered") }, "\u672A\u7B54 ", progress.remaining), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-toggle" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-toggle-dot" }), "\u7B54\u9519\u53EF\u4EE5\u6539\uFF0C\u5224\u65AD\u6BD4\u901F\u5EA6\u91CD\u8981"))), /* @__PURE__ */ import_react2.default.createElement("main", { className: "bw-qpane" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-qtop" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-qkicker" }, "\u7B2C ", currentIndex, " \u95EE"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip blue" }, section.name), question.badAnswer ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip red" }, "\u7EA2\u6807\u9898") : null, question.requiresNote ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip amber" }, "\u9700\u5199\u4F9D\u636E") : null, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-qnav" }, currentIndex, " / ", TOTAL, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": "\u4E0A\u4E00\u9898", onClick: goPrev }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "left", size: 12 })), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": "\u4E0B\u4E00\u9898", onClick: goNext }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "right", size: 12 })))), /* @__PURE__ */ import_react2.default.createElement("h2", { className: "bw-qtext" }, question.text), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-why" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u4E3A\u4EC0\u4E48\u95EE\u8FD9\u4E2A"), /* @__PURE__ */ import_react2.default.createElement("p", null, question.why)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-answer-label" }, "\u4F60\u7684\u5224\u65AD ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u5FEB\u6377\u952E 1\u20134")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-verdicts" }, verdictButtons), /* @__PURE__ */ import_react2.default.createElement(AnswerEditor, { runtime: runtime2, qid: question.id, question, answer: answer2 }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-qfoot" }, state.error ? /* @__PURE__ */ import_react2.default.createElement(SyncNote, { state, runtime: runtime2, compact: true }) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-saved" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-dot" }), state.saving ? "\u4FDD\u5B58\u4E2D\u2026" : `\u5DF2\u81EA\u52A8\u4FDD\u5B58${answer2?.updatedAt ? ` \xB7 ${formatTime(answer2.updatedAt)}` : ""}`), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn-skip", onClick: goNext }, "\u8DF3\u8FC7"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary bw-btn-next", onClick: goNext }, nextId ? "\u4FDD\u5B58\u5E76\u4E0B\u4E00\u9898" : progress.isFull ? "\u53BB\u6EE1\u767E\u51B3\u7B56" : "\u68C0\u67E5\u672A\u7B54", /* @__PURE__ */ import_react2.default.createElement("kbd", null, "\u2318\u21B5")))), /* @__PURE__ */ import_react2.default.createElement("aside", { className: "bw-maprail" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-map-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-map-head" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "100 \u95EE\u5730\u56FE"), /* @__PURE__ */ import_react2.default.createElement("span", null, progress.answered, " / ", TOTAL)), /* @__PURE__ */ import_react2.default.createElement(MapGrid, { subject, currentId: question.id, onPick: go }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-legend" }, /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "bw-cell ev" }), "\u6709\u636E"), /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "bw-cell ans" }), "\u5DF2\u7B54"), /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "bw-cell draft" }), "\u5F85\u8865"), /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "bw-cell flag" }), "\u7EA2\u6807"), /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "bw-cell na" }), "\u4E0D\u9002\u7528")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-map-progress" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u8DDD\u6EE1\u767E ", progress.remaining, " \u95EE"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-track" }, /* @__PURE__ */ import_react2.default.createElement("i", { style: { width: `${progress.answered}%` } })))), flags.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-head" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "alert", size: 12 }), "\u7EA2\u6807 ", flags.length, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6EE1\u767E\u524D\u9700\u89E3\u91CA")), flags.slice(0, 2).map((flag) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-row", key: flag.question.id, onClick: () => runtime2.openModal("flag", { qid: flag.question.id }) }, /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("b", null, flag.question.id.toUpperCase()), " ", flag.question.text, " \u2014 \u7B54\u300C", verdictLabel(flag.answer?.verdict), "\u300D"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-go" }, flag.explained ? "\u5DF2\u89E3\u91CA" : "\u53BB\u89E3\u91CA")))) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-tip-card" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u76EE\u524D\u6CA1\u6709\u7EA2\u6807"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u89E6\u53D1\u7EA2\u6807\u65F6\uFF0C\u8FD9\u91CC\u4F1A\u51FA\u73B0\u9700\u8981\u4F60\u89E3\u91CA\u7684\u9898\u3002")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-tip-card" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u6309\u6BCF\u5929 10 \u95EE\uFF0C\u7EA6 ", Math.max(1, Math.ceil(progress.remaining / 10)), " \u5929\u6EE1\u767E"), /* @__PURE__ */ import_react2.default.createElement("p", null, progress.remaining > 0 ? `\u4ECA\u5929\u8FD8\u5DEE ${Math.max(0, 10 - countToday(subject))} \u95EE\u3002\u7B54\u4E0D\u5B8C\u4E5F\u6CA1\u5173\u7CFB\uFF0C\u5224\u65AD\u53EF\u4EE5\u6539\u3002` : "100 \u95EE\u90FD\u7B54\u5B8C\u4E86\uFF0C\u53BB\u5904\u7406\u7EA2\u6807\u548C\u51B3\u7B56\u5361\u3002"), /* @__PURE__ */ import_react2.default.createElement(Dots, { on: countToday(subject), total: 10 })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-quote-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-qm" }, "\u201C"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u95EE\u95EE\u9898\u4E0D\u662F\u4E3A\u4E86\u627E\u4E70\u5165\u7406\u7531\uFF0C\u800C\u662F\u4E3A\u4E86\u627E\u5230\u4E0D\u4E70\u7684\u7406\u7531\u3002"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u767E\u95EE \xB7 \u539F\u5219")))));
  }
  function LockedGate({ runtime: runtime2, subject, gate }) {
    const progress = gate.progress;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-locked" }, /* @__PURE__ */ import_react2.default.createElement("h3", null, "\u51B3\u7B56\u5361\u8FD8\u6CA1\u89E3\u9501"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u6EE1\u767E\u4E0D\u662F\u70B9\u4E00\u4E0B\u6309\u94AE\uFF0C\u662F 100 \u4E2A\u5224\u65AD\u90FD\u7559\u4E0B\u75D5\u8FF9\u3002\u73B0\u5728\u6253\u5F00\u8FD9\u6247\u95E8\u7684\u6761\u4EF6\uFF1A"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-lock-list" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-lock-row", progress.answered === TOTAL && "done") }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ic" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: progress.answered === TOTAL ? "check" : "clock", size: 10 })), "100/100 \u5DF2\u7B54 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-v" }, progress.answered, " / ", TOTAL)), /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-lock-row", progress.requiredMissing.length === 0 && "done") }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ic" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: progress.requiredMissing.length === 0 ? "check" : "clock", size: 10 })), "\u5FC5\u5199\u9898\u6709\u4F9D\u636E ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-v" }, progress.requiredMissing.length === 0 ? "\u5DF2\u9F50" : `\u8FD8\u5DEE ${progress.requiredMissing.length}`)), /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-lock-row", progress.na <= MAX_NA && "done") }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ic" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: progress.na <= MAX_NA ? "check" : "alert", size: 10 })), "\u201C\u4E0D\u9002\u7528\u201D\u4E0D\u8D85\u8FC7 ", MAX_NA, " \u9898 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-v" }, progress.na, " \u9898")), /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-lock-row", gate.unexplained === 0 && "done") }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ic" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: gate.unexplained === 0 ? "check" : "alert", size: 10 })), "\u7EA2\u6807\u89E3\u91CA ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-v" }, gate.unexplained === 0 ? "\u5DF2\u6E05" : `\u8FD8\u5DEE ${gate.unexplained}`))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", style: { marginTop: 14 }, onClick: () => runtime2.openDesk("question", subject.id) }, "\u7EE7\u7EED\u7B54\u9898", /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "arrow", size: 13 })));
  }
  function FinalChecks({ decision, onToggle }) {
    const checks = Array.isArray(decision?.finalChecks) ? decision.finalChecks : [false, false, false];
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-last-checks" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-lc-head" }, "\u843D\u7B14\u524D\uFF0C\u6700\u540E\u4E09\u95EE ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E0D\u91CD\u590D\u8BA1\u5165 100 \u95EE")), FINAL_CHECKS.map((text2, index) => /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        key: text2,
        className: cx("bw-check-row", checks[index] && "on"),
        onClick: () => onToggle(index)
      },
      /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-check-box" }, checks[index] ? "\u2713" : ""),
      /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-check-text" }, text2)
    )));
  }
  function GateChecklist({ gate }) {
    const cooldownValue = gate.cooldown.passed ? "\u5DF2\u6EE1" : gate.cooldown.remainingMs === null ? "\u672A\u5F00\u59CB" : formatDuration(gate.cooldown.remainingMs);
    const rows = [
      { label: "100/100 \u5DF2\u7B54", value: `${gate.progress.answered} / ${TOTAL}`, ok: gate.progress.answered === TOTAL, warn: gate.progress.answered < TOTAL },
      { label: "\u51B3\u7B56\u5361", value: `${gate.fields} / 5`, ok: gate.fields === 5, warn: gate.fields < 5 },
      { label: "\u7EA2\u6807\u89E3\u91CA", value: `${gate.flags.length - gate.unexplained} / ${gate.flags.length}`, ok: gate.unexplained === 0, warn: gate.unexplained > 0 },
      { label: `\u51B7\u9759\u671F ${gate.cooldown.hours}h`, value: cooldownValue, ok: gate.cooldown.passed, warn: !gate.cooldown.passed },
      { label: "\u6700\u540E\u4E09\u95EE", value: `${gate.checks} / 3`, ok: gate.checks === 3, warn: gate.checks < 3 }
    ];
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-checklist" }, rows.map((row) => /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-check", row.ok ? "ok" : row.warn ? "warn" : "wait"), key: row.label }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-ic" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: row.ok ? "check" : row.warn ? "alert" : "clock", size: 10 })), /* @__PURE__ */ import_react2.default.createElement("b", null, row.label), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-v" }, row.value))));
  }
  function GateRail({ runtime: runtime2, subject, gate }) {
    const decision = subject.decision ?? {};
    return /* @__PURE__ */ import_react2.default.createElement("aside", { className: "bw-gate-rail" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-card-title" }, "\u51B3\u7B56\u95F8\u95E8 ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u53EA\u5DEE\u6700\u540E\u4E00\u9053")), /* @__PURE__ */ import_react2.default.createElement(GateChecklist, { gate }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-divider" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-card-title", style: { fontSize: 10 } }, "\u51B3\u7B56\u5361 ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u8BB0\u5F55\uFF0C\u4E0D\u4E0B\u5355")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-card-preview", style: { marginTop: 7 } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-name" }, subject.name, " ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stamp" }, "\u5F85\u786E\u8BA4"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E70\u5165\u4EF7\u4E0A\u9650"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.maxPrice ? `\xA5 ${decision.maxPrice}` : "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4ED3\u4F4D"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.positionPct || 0, "%")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u5356\u51FA\u6761\u4EF6"), /* @__PURE__ */ import_react2.default.createElement("b", null, Array.isArray(decision.sellRules) ? decision.sellRules.filter(Boolean).length : 0, " \u6761")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E00\u53E5\u8BDD\u903B\u8F91"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.thesis ? decision.thesis.slice(0, 12) + (decision.thesis.length > 12 ? "\u2026" : "") : "\u2014"))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary bw-gate-cta", disabled: !gate.canRecord, onClick: () => runtime2.record() }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: gate.canRecord ? "check" : "lock", size: 13 }), "\u8BB0\u5F55\u4E70\u5165\u51B3\u7B56"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-hint" }, gate.canRecord ? "\u6761\u4EF6\u90FD\u9F50\u4E86\uFF0C\u53EF\u4EE5\u843D\u7B14\u3002" : gate.blockers[0] ?? "\u8FD8\u6709\u6761\u4EF6\u672A\u6EE1\u8DB3\u3002"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-gate-abandon", onClick: () => runtime2.abandon() }, "\u653E\u5F03\u8FD9\u6B21\u4E70\u5165")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-explain" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u7EA2\u6807\u4E0D\u662F\u5426\u51B3\u7968"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u5B83\u53EA\u8981\u6C42\u4F60\u5728\u4E70\u4E4B\u524D\uFF0C\u4EB2\u53E3\u89E3\u91CA\u4E00\u6B21\u3002\u89E3\u91CA\u4F1A\u5199\u8FDB\u51B3\u7B56\u5361\uFF0C\u65B9\u4FBF\u4EE5\u540E\u590D\u76D8\u65F6\u5BF9\u7167\u3002")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cool-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-rail-title" }, "\u51B7\u9759\u671F ", /* @__PURE__ */ import_react2.default.createElement("span", null, gate.cooldown.hours, " \u5C0F\u65F6")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cool-time" }, gate.cooldown.passed ? `\u5DF2\u6EE1 \xB7 ${gate.cooldown.dueAt ? `${formatDateTime(gate.cooldown.dueAt)} \u540E\u53EF\u51B3\u7B56` : "\u53EF\u51B3\u7B56"}` : gate.cooldown.remainingMs === null ? "\u6EE1\u767E\u540E\u5F00\u59CB\u8BA1\u65F6" : `\u8FD8\u5269 ${formatDuration(gate.cooldown.remainingMs)}`), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cool-track" }, /* @__PURE__ */ import_react2.default.createElement("i", { style: { width: gate.cooldown.passed ? "100%" : "8%" } })), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u9694\u4E00\u665A\u518D\u51B3\u5B9A\u3002\u6025\u7684\u90A3\u4E00\u4E0B\uFF0C\u901A\u5E38\u4E0D\u662F\u673A\u4F1A\u3002")));
  }
  function GateView({ runtime: runtime2, state, subject }) {
    const gate = gateOf(subject, state.store.settings);
    if (gate.isRecorded || gate.isAbandoned || subject?.decision?.status === "recorded" || subject?.decision?.status === "abandoned") {
      return /* @__PURE__ */ import_react2.default.createElement(RecordedView, { runtime: runtime2, state, subject, gate });
    }
    const decision = subject.decision ?? {};
    const setField = (field, value) => runtime2.setDecisionField(field, value);
    const worstImpact = Number(decision.positionPct) > 0 ? (Number(decision.positionPct) * 0.5).toFixed(1) : "0.0";
    const sells = Array.isArray(decision.sellRules) ? decision.sellRules : ["", "", ""];
    const checks = Array.isArray(decision.finalChecks) ? decision.finalChecks : [false, false, false];
    return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(StockHeader, { runtime: runtime2, subject, view: "gate", progress: gate.progress }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-panel-body" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate" }, /* @__PURE__ */ import_react2.default.createElement("main", { className: "bw-gate-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-kicker" }, "\u7B2C 10 \u7EF4\u5EA6 \xB7 \u51B3\u7B56"), /* @__PURE__ */ import_react2.default.createElement("h2", { className: "bw-gate-title" }, gate.progress.isFull ? "\u6700\u540E\u4E00\u6B65" : "\u6EE1\u767E\u4E4B\u524D"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-sub" }, gate.progress.isFull ? "100 \u4E2A\u56DE\u7B54\u5DF2\u7ECF\u9F50\u4E86\u3002\u628A\u5B83\u4EEC\u6536\u675F\u6210\u4E00\u5F20\u4F60\u80FD\u6267\u884C\u7684\u51B3\u7B56\u5361\u3002" : "\u51B3\u7B56\u5361\u4F1A\u5728\u6EE1\u767E\u540E\u51FA\u73B0\u3002\u73B0\u5728\u5148\u628A\u8FD8\u6CA1\u7B54\u7684\u3001\u8FD8\u6CA1\u5199\u4F9D\u636E\u7684\u8865\u4E0A\u3002"), !gate.progress.isFull ? /* @__PURE__ */ import_react2.default.createElement(LockedGate, { runtime: runtime2, subject, gate }) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, gate.flags.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block-head" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "alert", size: 13 }), gate.unexplained > 0 ? `${gate.unexplained} \u4E2A\u7EA2\u6807\u95EE\u9898\u8FD8\u6CA1\u6709\u89E3\u91CA` : "\u7EA2\u6807\u90FD\u5DF2\u89E3\u91CA", /* @__PURE__ */ import_react2.default.createElement("span", null, gate.unexplained > 0 ? "\u89E3\u91CA\u540E\uFF0C\u51B3\u7B56\u5361\u624D\u80FD\u63D0\u4EA4" : "\u53EF\u4EE5\u7EE7\u7EED\u843D\u7B14")), gate.flags.map((flag) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block-row", key: flag.question.id, onClick: () => runtime2.openModal("flag", { qid: flag.question.id }) }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-q" }, /* @__PURE__ */ import_react2.default.createElement("b", null, flag.question.id.toUpperCase()), " ", flag.question.text, " \u2014 \u4F60\u7B54\u4E86\u300C", verdictLabel(flag.answer?.verdict), "\u300D"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-act" }, flag.explained ? "\u5DF2\u89E3\u91CA" : "\u5199\u89E3\u91CA")))) : null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-form" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u4E00\u53E5\u8BDD\u903B\u8F91 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u8BF4\u4E0D\u6E05\u5C31\u4E0D\u4E70")), /* @__PURE__ */ import_react2.default.createElement("textarea", { className: "bw-textarea", spellCheck: false, value: decision.thesis ?? "", placeholder: "\u7528\u4E00\u53E5\u8BDD\u5199\u4E0B\uFF1A\u4F60\u8D5A\u7684\u662F\u4EC0\u4E48\u94B1\uFF0C\u4E3A\u4EC0\u4E48\u4E0D\u8D4C\u53E6\u4E00\u4EF6\u4E8B\u3002", onChange: (event) => setField("thesis", event.target.value) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-grid2" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u4E70\u5165\u4EF7\u4E0A\u9650 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-affix" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-pre" }, "\xA5"), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", value: decision.maxPrice ?? "", placeholder: "0.00", onChange: (event) => setField("maxPrice", event.target.value) }), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-post" }, "\u5143")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-helper" }, "\u8D85\u8FC7\u8FD9\u4E2A\u4EF7\uFF0C\u5C31\u4E0D\u4E70\u3002\u5B83\u662F\u7EAA\u5F8B\uFF0C\u4E0D\u662F\u9884\u6D4B\u3002")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u4ED3\u4F4D\u4E0E\u6700\u574F\u60C5\u51B5 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-slider" }, /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-range", type: "range", min: "0", max: "30", step: "1", value: Number(decision.positionPct) || 0, onChange: (event) => setField("positionPct", Number(event.target.value)) }), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-val" }, Number(decision.positionPct) || 0, "%")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-helper" }, "\u6700\u574F\u60C5\u51B5 -50% \u2192 \u603B\u8D44\u4EA7 ", /* @__PURE__ */ import_react2.default.createElement("b", null, "-", worstImpact, "%")), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", style: { height: 31, marginTop: 5, fontSize: 10.5 }, value: decision.worstCase ?? "", placeholder: "\u628A\u6700\u574F\u60C5\u51B5\u5199\u8FDB\u51B3\u7B56\u5361\u2026", onChange: (event) => setField("worstCase", event.target.value) }))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u5356\u51FA\u6761\u4EF6 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E09\u79CD\u60C5\u51B5\uFF0C\u5404\u5199\u4E00\u6761")), [0, 1, 2].map((index) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sell-row", key: index }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, index + 1), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", value: sells[index] ?? "", placeholder: index === 0 ? "\u57FA\u672C\u9762\u6076\u5316\uFF1A\u2026" : index === 1 ? "\u4F30\u503C\u8FC7\u9AD8\uFF1A\u2026" : "\u6709\u66F4\u597D\u7684\u673A\u4F1A\uFF1A\u2026", onChange: (event) => runtime2.setSellRule(index, event.target.value) })))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u53CD\u65B9\u89C2\u70B9 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B"), /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6700\u6709\u529B\u7684\u53CD\u5BF9\u610F\u89C1")), /* @__PURE__ */ import_react2.default.createElement("textarea", { className: "bw-textarea", spellCheck: false, value: decision.counterView ?? "", placeholder: "\u5982\u679C\u4F60\u662F\u591A\u5934\u6700\u6015\u7684\u90A3\u7BC7\u62A5\u544A\uFF0C\u4F1A\u600E\u4E48\u5199\uFF1F", onChange: (event) => setField("counterView", event.target.value) }))), /* @__PURE__ */ import_react2.default.createElement(FinalChecks, { decision, onToggle: runtime2.toggleFinalCheck }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-foot" }, "\u53EA\u8BB0\u5F55\u51B3\u7B56\uFF0C\u4E0D\u4F1A\u8FDE\u63A5\u5238\u5546\u4E0B\u5355\u3002\u767E\u95EE\u4E0D\u6784\u6210\u6295\u8D44\u5EFA\u8BAE\u3002", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-links" }, /* @__PURE__ */ import_react2.default.createElement("a", { href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.openModal("bank");
    } }, "\u67E5\u770B 100 \u95EE\u5E95\u7A3F"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.exportSubject();
    } }, "\u5BFC\u51FA\u51B3\u7B56\u5361"))))), /* @__PURE__ */ import_react2.default.createElement(GateRail, { runtime: runtime2, subject, gate }))));
  }
  function RecordedView({ runtime: runtime2, state, subject, gate }) {
    const decision = subject.decision ?? {};
    const recorded = subject.decision?.status === "recorded";
    const flags = redFlagsOf(subject);
    const sells = Array.isArray(decision.sellRules) ? decision.sellRules : [];
    return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(StockHeader, { runtime: runtime2, subject, view: "gate", progress: progressOf(subject) }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-panel-body" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate" }, /* @__PURE__ */ import_react2.default.createElement("main", { className: "bw-gate-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-kicker" }, recorded ? "\u51B3\u7B56\u5DF2\u8BB0\u5F55" : "\u8FD9\u6B21\u653E\u5F03", " \xB7 ", formatDate(decision.recordedAt ?? subject.updatedAt)), /* @__PURE__ */ import_react2.default.createElement("h2", { className: "bw-gate-title" }, recorded ? "\u8FD9\u5F20\u5361\u5199\u5B8C\u4E86" : "\u4F60\u6CA1\u6709\u4E0B\u624B"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-sub" }, recorded ? "\u5B83\u53EA\u5728\u672C\u673A\u3002\u4E0B\u6B21\u590D\u76D8\u65F6\uFF0C\u56DE\u6765\u5BF9\u7167\u8FD9\u5F20\u5361\u3002" : "\u653E\u5F03\u4E5F\u662F\u4E00\u6B21\u51B3\u7B56\u3002\u5E95\u7A3F\u8FD8\u5728\uFF0C\u60F3\u91CD\u65B0\u770B\u7684\u65F6\u5019\u968F\u65F6\u56DE\u6765\u3002"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-record" }, /* @__PURE__ */ import_react2.default.createElement("h4", null, subject.name, " ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E00\u53E5\u8BDD\u903B\u8F91"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.thesis || "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E70\u5165\u4EF7\u4E0A\u9650"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.maxPrice ? `\xA5 ${decision.maxPrice}` : "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4ED3\u4F4D"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.positionPct || 0, "%")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6700\u574F\u60C5\u51B5"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.worstCase || "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u53CD\u65B9\u89C2\u70B9"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.counterView || "\u2014"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-form", style: { marginTop: 12 } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u5356\u51FA\u6761\u4EF6"), sells.map((rule, index) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-sell-row", key: index }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-n" }, index + 1), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-record", style: { flex: 1, marginTop: 0, padding: "7px 10px" } }, /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: 0 } }, rule || "\u2014")))))), flags.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block", style: { marginTop: 12 } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block-head" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "alert", size: 13 }), "\u7EA2\u6807\u89E3\u91CA", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u590D\u76D8\u65F6\u5BF9\u7167")), flags.map((flag) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-block-row", key: flag.question.id }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-q" }, /* @__PURE__ */ import_react2.default.createElement("b", null, flag.question.id.toUpperCase()), " ", flag.question.text), /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-act" }, flag.explanation || "\u672A\u89E3\u91CA")))) : null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-foot" }, "\u53EA\u8BB0\u5F55\u51B3\u7B56\uFF0C\u4E0D\u4F1A\u8FDE\u63A5\u5238\u5546\u4E0B\u5355\u3002\u767E\u95EE\u4E0D\u6784\u6210\u6295\u8D44\u5EFA\u8BAE\u3002", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-links" }, /* @__PURE__ */ import_react2.default.createElement("a", { href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.exportSubject();
    } }, "\u5BFC\u51FA\u51B3\u7B56\u5361"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "#", onClick: (event) => {
      event.preventDefault();
      runtime2.reopen();
    } }, "\u91CD\u65B0\u7814\u7A76")))), /* @__PURE__ */ import_react2.default.createElement("aside", { className: "bw-gate-rail" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-card-title" }, recorded ? "\u51B3\u7B56\u5361" : "\u5DF2\u653E\u5F03", " ", /* @__PURE__ */ import_react2.default.createElement("span", null, recorded ? "\u5DF2\u8BB0\u5F55" : "\u5E95\u7A3F\u4FDD\u7559")), /* @__PURE__ */ import_react2.default.createElement(GateChecklist, { gate }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-gate-divider" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-card-preview" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-name" }, subject.name, " ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-stamp" }, recorded ? "\u5DF2\u8BB0\u5F55" : "\u5DF2\u653E\u5F03"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4E70\u5165\u4EF7\u4E0A\u9650"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.maxPrice ? `\xA5 ${decision.maxPrice}` : "\u2014")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4ED3\u4F4D"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.positionPct || 0, "%")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-cp-line" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u8BB0\u5F55\u65F6\u95F4"), /* @__PURE__ */ import_react2.default.createElement("b", null, decision.recordedAt ? formatDate(decision.recordedAt) : "\u2014"))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line bw-gate-cta", onClick: () => runtime2.setView("library") }, "\u8FD4\u56DE\u5DE5\u4F5C\u53F0"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-gate-abandon", onClick: () => runtime2.reopen() }, "\u91CD\u65B0\u7814\u7A76\u8FD9\u53EA\u80A1\u7968")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-flag-explain" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u590D\u76D8\u65F6\u770B\u4EC0\u4E48"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u5148\u770B\u7EA2\u6807\u6709\u6CA1\u6709\u771F\u7684\u53D1\u751F\uFF0C\u518D\u770B\u5356\u51FA\u6761\u4EF6\u6709\u6CA1\u6709\u88AB\u89E6\u53D1\u3002\u4E0D\u8981\u53EA\u770B\u80A1\u4EF7\u3002"))))));
  }
  function Popover({ runtime: runtime2, state }) {
    const subject = runtime2.activeSubject();
    const qid = state.questionId && QUESTION_BY_ID[state.questionId] ? state.questionId : subject ? currentQuestionId(subject, null) : null;
    const question = qid ? QUESTION_BY_ID[qid] : null;
    const answer2 = subject && qid ? subject.answers?.[qid] : null;
    const progress = subject ? progressOf(subject) : null;
    const section = question ? SECTIONS[question.section] : null;
    const today = subject ? countToday(subject) : 0;
    const [note, setNote] = (0, import_react2.useState)(answer2?.note ?? "");
    (0, import_react2.useEffect)(() => {
      setNote(answer2?.note ?? "");
    }, [qid]);
    const anchor = state.anchor;
    const [viewport, setViewport] = (0, import_react2.useState)(() => ({
      width: typeof window === "undefined" ? 1280 : window.innerWidth,
      height: typeof window === "undefined" ? 800 : window.innerHeight
    }));
    (0, import_react2.useEffect)(() => {
      const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, []);
    const width = Math.min(408, viewport.width - 24);
    const left = clamp(anchor ? anchor.left - 60 : (viewport.width - width) / 2, 12, Math.max(12, viewport.width - width - 12));
    const bottom = anchor ? Math.max(12, viewport.height - anchor.top + 8) : 90;
    const caret = anchor ? clamp(anchor.left + anchor.width / 2 - left, 18, width - 18) : 52;
    const style = { left, bottom, "--bw-caret": `${caret}px` };
    const advance = () => {
      if (!subject) return;
      const next = nextUnanswered(subject, qid);
      if (next) {
        runtime2.setQuestion(next);
        return;
      }
      if (progress?.isFull) runtime2.openDesk("gate", subject.id);
      else runtime2.toast("\u8FD8\u6709\u9898\u53EA\u9009\u4E86\u5224\u65AD\u3001\u6CA1\u5199\u4F9D\u636E\u3002\u5C55\u5F00\u7814\u7A76\u53F0\u8865\u5B8C\u3002", "info");
    };
    const changeNote = (value) => {
      setNote(value);
      if (qid) runtime2.setAnswer(qid, { note: value });
    };
    return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-backdrop", onClick: () => runtime2.closePopover() }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-popover", style, role: "dialog", "aria-label": "\u767E\u95EE\u5FEB\u6377\u7B54\u9898" }, !subject ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-head" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-brand-mark" }, "\u767E"), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-name" }, "\u767E\u95EE"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-sub" }, "\u8FD8\u6CA1\u6709\u7814\u7A76\u5BF9\u8C61")), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-close", "aria-label": "\u5173\u95ED", onClick: () => runtime2.closePopover() }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "close", size: 13 }))), /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: "12px 0 0", fontSize: 11.5, lineHeight: 1.65, color: "var(--muted)" } }, "\u5148\u6DFB\u52A0\u4E00\u53EA\u4F60\u771F\u6B63\u60F3\u4E70\u7684\u80A1\u7968\u3002100 \u95EE\u53EF\u4EE5\u6162\u6162\u7B54\uFF0C\u4F46\u4E70\u4E4B\u524D\u8981\u7B54\u5B8C\u3002"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-foot" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-pop-today" }, "\u4ECE\u4E00\u53EA\u80A1\u7968\u5F00\u59CB"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-open", onClick: () => {
      runtime2.closePopover();
      runtime2.openDesk("library");
      runtime2.openModal("add");
    } }, "\u6253\u5F00\u7814\u7A76\u53F0 \u2197"))) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-head" }, /* @__PURE__ */ import_react2.default.createElement(Ring, { value: progress.answered, size: 38, full: progress.isFull }), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-name" }, subject.name), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-sub" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-code" }, subject.code), /* @__PURE__ */ import_react2.default.createElement("span", { style: { fontSize: 9, color: "var(--faint)" } }, "\u4ECA\u5929 +", today))), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-close", "aria-label": "\u5173\u95ED", onClick: () => runtime2.closePopover() }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "close", size: 13 }))), question ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-kicker" }, section.name, " \xB7 \u7B2C ", question.index, " \u95EE", question.badAnswer ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip red", style: { height: 17, fontSize: 8 } }, "\u7EA2\u6807") : null, question.requiresNote ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip amber", style: { height: 17, fontSize: 8 } }, "\u9700\u5199\u4F9D\u636E") : null), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-q" }, question.text), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-verdicts" }, VERDICTS.map((verdict) => /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", key: verdict.id, className: cx("bw-pop-verdict", answer2?.verdict === verdict.id && "on"), onClick: () => runtime2.setAnswer(question.id, { verdict: verdict.id }) }, verdict.label))), /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        className: "bw-pop-note",
        value: note,
        placeholder: "\u4E00\u53E5\u8BDD\u8BB0\u4E0B\u4F9D\u636E\u2026",
        onChange: (event) => changeNote(event.target.value),
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            advance();
          }
        }
      }
    ), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-pop-foot" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-pop-today" }, "\u4ECA\u65E5 ", Math.min(10, today), "/10", /* @__PURE__ */ import_react2.default.createElement(Dots, { on: today, total: 10 })), /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-skip", onClick: advance }, "\u8DF3\u8FC7"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-open", onClick: advance }, "\u4E0B\u4E00\u9898"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-pop-open", onClick: () => {
      runtime2.closePopover();
      runtime2.openDesk("question", subject.id);
    } }, "\u5C55\u5F00\u7814\u7A76\u53F0 \u2197"))) : /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: "12px 0 0", fontSize: 11.5, color: "var(--muted)" } }, "100 \u95EE\u5DF2\u7ECF\u7B54\u5B8C\uFF0C\u53BB\u5904\u7406\u7EA2\u6807\u548C\u51B3\u7B56\u5361\u3002"))));
  }
  function Desk({ runtime: runtime2, state }) {
    const subject = runtime2.activeSubject();
    const view = subject ? state.view : "library";
    const progress = subject ? progressOf(subject) : null;
    const gate = subject ? gateOf(subject, state.store.settings) : null;
    (0, import_react2.useEffect)(() => {
      const onKey = (event) => {
        if (event.key !== "Escape") return;
        if (state.modal) {
          runtime2.closeModal();
          return;
        }
        runtime2.closeDesk();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [state.modal]);
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-scrim", onMouseDown: (event) => {
      if (event.target === event.currentTarget) runtime2.closeDesk();
    } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-panel", role: "dialog", "aria-modal": "true", "aria-label": "\u767E\u95EE\u7814\u7A76\u53F0", tabIndex: -1 }, /* @__PURE__ */ import_react2.default.createElement(Topbar, { runtime: runtime2, state, subject, view }), subject?.demo && view !== "gate" ? /* @__PURE__ */ import_react2.default.createElement(DemoBanner, { runtime: runtime2, subject, progress, gate }) : null, !subject ? /* @__PURE__ */ import_react2.default.createElement(
      EmptyState,
      {
        title: "\u8FD8\u6CA1\u6709\u7814\u7A76\u5BF9\u8C61",
        text: "\u4ECE\u4E00\u53EA\u4F60\u771F\u6B63\u60F3\u4E70\u7684\u80A1\u7968\u5F00\u59CB\u3002\u5148\u95EE 100 \u4E2A\u95EE\u9898\uFF0C\u518D\u51B3\u5B9A\u8981\u4E0D\u8981\u4E0B\u624B\u3002",
        action: "\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u6807\u7684",
        onAction: () => runtime2.openModal("add")
      }
    ) : view === "question" ? /* @__PURE__ */ import_react2.default.createElement(QuestionView, { runtime: runtime2, state, subject }) : view === "gate" ? /* @__PURE__ */ import_react2.default.createElement(GateView, { runtime: runtime2, state, subject }) : /* @__PURE__ */ import_react2.default.createElement(Library, { runtime: runtime2, state, subject, progress })));
  }
  function ModalShell({ title, sub, wide = false, onClose, children }) {
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-scrim", onMouseDown: (event) => {
      if (event.target === event.currentTarget) onClose();
    } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-modal", wide && "wide"), role: "dialog", "aria-modal": "true", "aria-label": title }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-title" }, title, sub ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "sub" }, sub) : null, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-modal-close", "aria-label": "\u5173\u95ED", onClick: onClose }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "close", size: 14 }))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-body" }, children)));
  }
  function AddModal({ runtime: runtime2 }) {
    const [code, setCode] = (0, import_react2.useState)("");
    const [name, setName] = (0, import_react2.useState)("");
    const [tags, setTags] = (0, import_react2.useState)("");
    const submit = () => {
      const target = runtime2.addSubject({ code, name, tags: tags.split(/[,，\s]+/).filter(Boolean) });
      if (target) runtime2.closeModal();
    };
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "\u6DFB\u52A0\u7814\u7A76\u5BF9\u8C61", sub: "\u5148\u6709\u6807\u7684\uFF0C\u518D\u5F00\u59CB 100 \u95EE", onClose: () => runtime2.closeModal() }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u80A1\u7968\u4EE3\u7801 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B")), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", value: code, inputMode: "numeric", maxLength: 6, placeholder: "6 \u4F4D A \u80A1\u4EE3\u7801\uFF0C\u5982 601899", onChange: (event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6)) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u540D\u79F0 ", /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-req" }, "\u5FC5\u586B")), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", value: name, placeholder: "\u5982 \u7D2B\u91D1\u77FF\u4E1A", onChange: (event) => setName(event.target.value) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u6807\u7B7E ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u53EF\u9009\uFF0C\u7528\u9017\u53F7\u5206\u9694")), /* @__PURE__ */ import_react2.default.createElement("input", { className: "bw-input", value: tags, placeholder: "\u9EC4\u91D1, \u94DC, \u6709\u8272", onChange: (event) => setTags(event.target.value) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.closeModal() }, "\u53D6\u6D88"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: submit }, "\u521B\u5EFA\u5E76\u4ECE\u7B2C 1 \u95EE\u5F00\u59CB")));
  }
  function SettingsModal({ runtime: runtime2, state }) {
    const subject = runtime2.activeSubject();
    const demo = state.store.subjects.find((item) => item.demo);
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "\u767E\u95EE\u8BBE\u7F6E", sub: "\u672C\u5730\u4F18\u5148", onClose: () => runtime2.closeModal() }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u51B7\u9759\u671F ", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u6EE1\u767E\u540E\uFF0C\u9694\u591A\u4E45\u624D\u80FD\u8BB0\u5F55\u51B3\u7B56")), /* @__PURE__ */ import_react2.default.createElement("select", { className: "bw-input", value: state.store.settings.cooldownHours, onChange: (event) => runtime2.setCooldown(Number(event.target.value)) }, /* @__PURE__ */ import_react2.default.createElement("option", { value: 0 }, "0 \u5C0F\u65F6 \xB7 \u6EE1\u767E\u5373\u53EF\u51B3\u7B56"), /* @__PURE__ */ import_react2.default.createElement("option", { value: 12 }, "12 \u5C0F\u65F6"), /* @__PURE__ */ import_react2.default.createElement("option", { value: 24 }, "24 \u5C0F\u65F6 \xB7 \u9694\u4E00\u665A"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions", style: { marginTop: 14 } }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.exportAll() }, "\u5BFC\u51FA\u5168\u90E8 JSON"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.exportSubject(), disabled: !subject }, "\u5BFC\u51FA\u5F53\u524D\u51B3\u7B56\u5361")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.reloadFromHost() }, "\u4ECE\u5BBF\u4E3B\u6863\u6848\u91CD\u65B0\u8F7D\u5165"), demo ? /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", style: { color: "var(--red)" }, onClick: () => runtime2.openModal("delete", { id: demo.id }) }, "\u5220\u9664\u793A\u4F8B\u6863\u6848") : null), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-storage" }, /* @__PURE__ */ import_react2.default.createElement("b", null, "\u5B58\u50A8"), /* @__PURE__ */ import_react2.default.createElement("br", null), "\u6570\u636E\u53EA\u5728\u672C\u673A\u3002\u5BBF\u4E3B\u6863\u6848\uFF1A", state.storagePath ?? "\u672A\u8FDE\u63A5\uFF08\u6D4F\u89C8\u5668\u7F13\u5B58\uFF09", /* @__PURE__ */ import_react2.default.createElement("br", null), "\u6D4F\u89C8\u5668\u7F13\u5B58\uFF1AlocalStorage \xB7 dsh-baiwen:store", /* @__PURE__ */ import_react2.default.createElement("br", null), "\u63D2\u4EF6\u4E0D\u4F1A\u4E0B\u5355\uFF0C\u4E5F\u4E0D\u4F1A\u4E0A\u4F20\u4EFB\u4F55\u5185\u5BB9\u3002"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: () => runtime2.closeModal() }, "\u5B8C\u6210")));
  }
  function BankModal({ runtime: runtime2, state }) {
    const [query, setQuery] = (0, import_react2.useState)("");
    const subject = runtime2.activeSubject();
    const matches = query.trim() === "" ? QUESTIONS : QUESTIONS.filter((item) => item.text.includes(query.trim()) || item.why.includes(query.trim()) || SECTIONS[item.section].name.includes(query.trim()));
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "100 \u95EE\u9898\u5E93", sub: `${matches.length} / ${TOTAL} \u9898 \xB7 10 \u4E2A\u7EF4\u5EA6`, wide: true, onClose: () => runtime2.closeModal() }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-search-wide" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "search", size: 13 }), /* @__PURE__ */ import_react2.default.createElement("input", { value: query, placeholder: "\u641C\u95EE\u9898\u3001\u5173\u952E\u8BCD\u6216\u7EF4\u5EA6", onChange: (event) => setQuery(event.target.value) })), /* @__PURE__ */ import_react2.default.createElement("div", { style: { maxHeight: "52vh", overflow: "auto", marginTop: 10 } }, SECTIONS.map((section, index) => {
      const items = matches.filter((item) => item.section === index);
      if (items.length === 0) return null;
      return /* @__PURE__ */ import_react2.default.createElement("div", { key: section.id }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-bank-head" }, /* @__PURE__ */ import_react2.default.createElement("b", null, String(index + 1).padStart(2, "0"), " ", section.name), /* @__PURE__ */ import_react2.default.createElement("span", { style: { fontSize: 9, color: "var(--faint)" } }, section.description)), items.map((item) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-bank-row", key: item.id, onClick: () => {
        if (!subject) {
          runtime2.toast("\u5148\u9009\u4E00\u4E2A\u7814\u7A76\u5BF9\u8C61\u3002", "info");
          return;
        }
        runtime2.openQuestion(item.id);
        runtime2.closeModal();
      } }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-idx" }, String(item.index).padStart(3, "0")), /* @__PURE__ */ import_react2.default.createElement("span", { style: { flex: 1, minWidth: 0 } }, item.text, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-why" }, item.why)), item.badAnswer ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip red bw-badge" }, "\u7EA2\u6807") : item.requiresNote ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-chip amber bw-badge" }, "\u9700\u5199\u4F9D\u636E") : null)));
    })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: () => runtime2.closeModal() }, "\u5173\u95ED")));
  }
  function DecisionsModal({ runtime: runtime2, state }) {
    const decisions = state.store.subjects.filter((item) => item.decision?.status === "recorded" || item.decision?.status === "abandoned");
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "\u51B3\u7B56\u8BB0\u5F55", sub: `${decisions.length} \u4EFD`, onClose: () => runtime2.closeModal() }, decisions.length === 0 ? /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: "4px 0 0", fontSize: 11, lineHeight: 1.6, color: "var(--muted)" } }, "\u8FD8\u6CA1\u6709\u51B3\u7B56\u8BB0\u5F55\u3002\u6EE1\u767E\u540E\u8BB0\u5F55\u7684\u7B2C\u4E00\u5F20\u5361\uFF0C\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002") : /* @__PURE__ */ import_react2.default.createElement("div", { style: { marginTop: 4 } }, decisions.map((item) => /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-bank-row", key: item.id, onClick: () => {
      runtime2.openDesk("gate", item.id);
      runtime2.closeModal();
    } }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-idx" }, item.code), /* @__PURE__ */ import_react2.default.createElement("span", { style: { flex: 1 } }, item.name, /* @__PURE__ */ import_react2.default.createElement("span", { className: "bw-why" }, item.decision?.status === "recorded" ? "\u5DF2\u8BB0\u5F55" : "\u5DF2\u653E\u5F03", " \xB7 ", formatDate(item.decision?.recordedAt ?? item.updatedAt), " \xB7 \xA5", item.decision?.maxPrice || "\u2014", " \xB7 ", item.decision?.positionPct || 0, "%")), /* @__PURE__ */ import_react2.default.createElement(Icon, { name: "right", size: 12 })))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: () => runtime2.closeModal() }, "\u5173\u95ED")));
  }
  function FlagModal({ runtime: runtime2, state }) {
    const qid = state.modal?.payload?.qid;
    const subject = runtime2.activeSubject();
    const question = qid ? QUESTION_BY_ID[qid] : null;
    const answer2 = qid ? subject?.answers?.[qid] : null;
    const [text2, setText] = (0, import_react2.useState)(answer2?.flagNote ?? "");
    if (!question || !subject) return null;
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "\u89E3\u91CA\u8FD9\u4E2A\u7EA2\u6807", sub: question.id.toUpperCase(), onClose: () => runtime2.closeModal() }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u95EE\u9898"), /* @__PURE__ */ import_react2.default.createElement("div", { style: { fontSize: 12, lineHeight: 1.6, color: "var(--ink)" } }, question.text)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u4F60\u7684\u56DE\u7B54"), /* @__PURE__ */ import_react2.default.createElement("div", { style: { fontSize: 11, lineHeight: 1.6, color: "var(--red)" } }, "\u300C", verdictLabel(answer2?.verdict), "\u300D"), answer2?.note ? /* @__PURE__ */ import_react2.default.createElement("div", { style: { marginTop: 4, fontSize: 10.5, lineHeight: 1.55, color: "var(--muted)" } }, answer2.note) : null), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-field-label" }, "\u4E3A\u4EC0\u4E48\u4ECD\u7136\u53EF\u4EE5\u7EE7\u7EED\uFF1F", /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4F1A\u5199\u8FDB\u51B3\u7B56\u5361")), /* @__PURE__ */ import_react2.default.createElement("textarea", { className: "bw-textarea", value: text2, placeholder: "\u4F8B\u5982\uFF1A\u5E94\u6536\u589E\u901F\u6765\u81EA\u5E76\u8868\u7684\u8D38\u6613\u4E1A\u52A1\uFF0C\u5254\u9664\u540E\u4E0E\u8425\u6536\u5339\u914D\uFF1B\u5DF2\u6838\u5BF9\u73B0\u91D1\u6D41\u3002\u6216\u8005\uFF1A\u6211\u65E0\u6CD5\u89E3\u91CA\uFF0C\u9009\u62E9\u653E\u5F03\u3002", onChange: (event) => setText(event.target.value) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.closeModal() }, "\u53D6\u6D88"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", onClick: () => {
      runtime2.setFlagNote(qid, text2);
      runtime2.closeModal();
    } }, "\u4FDD\u5B58\u89E3\u91CA")));
  }
  function DeleteModal({ runtime: runtime2, state }) {
    const id = state.modal?.payload?.id;
    const subject = state.store.subjects.find((item) => item.id === id);
    if (!subject) return null;
    return /* @__PURE__ */ import_react2.default.createElement(ModalShell, { title: "\u5220\u9664\u8FD9\u4E2A\u6807\u7684\uFF1F", sub: "\u4E0D\u53EF\u6062\u590D", onClose: () => runtime2.closeModal() }, /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: 0, fontSize: 11.5, lineHeight: 1.65, color: "var(--muted)" } }, "\u4F1A\u5220\u9664 ", /* @__PURE__ */ import_react2.default.createElement("b", { style: { color: "var(--ink)" } }, subject.name, "\uFF08", subject.code, "\uFF09"), " \u7684\u5168\u90E8\u7B54\u6848\u3001\u7EA2\u6807\u89E3\u91CA\u548C\u51B3\u7B56\u5361\u3002\u5E95\u7A3F\u4E0D\u4F1A\u4FDD\u7559\u3002"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "bw-modal-actions" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "spacer" }), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-line", onClick: () => runtime2.closeModal() }, "\u53D6\u6D88"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "bw-btn bw-btn-primary", style: { background: "var(--red)" }, onClick: () => {
      runtime2.deleteSubject(subject.id);
      runtime2.closeModal();
    } }, "\u786E\u8BA4\u5220\u9664")));
  }
  function ModalHost({ runtime: runtime2, state }) {
    const modal = state.modal;
    if (!modal) return null;
    if (modal.name === "add") return /* @__PURE__ */ import_react2.default.createElement(AddModal, { runtime: runtime2 });
    if (modal.name === "settings") return /* @__PURE__ */ import_react2.default.createElement(SettingsModal, { runtime: runtime2, state });
    if (modal.name === "bank") return /* @__PURE__ */ import_react2.default.createElement(BankModal, { runtime: runtime2, state });
    if (modal.name === "decisions") return /* @__PURE__ */ import_react2.default.createElement(DecisionsModal, { runtime: runtime2, state });
    if (modal.name === "flag") return /* @__PURE__ */ import_react2.default.createElement(FlagModal, { runtime: runtime2, state });
    if (modal.name === "delete") return /* @__PURE__ */ import_react2.default.createElement(DeleteModal, { runtime: runtime2, state });
    return null;
  }
  function Toast({ toast }) {
    if (!toast) return null;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: cx("bw-toast", toast.tone) }, toast.message);
  }

  // src/ui/app.jsx
  function useRuntime(runtime2) {
    return import_react3.default.useSyncExternalStore(runtime2.subscribe, runtime2.getSnapshot, runtime2.getSnapshot);
  }
  function App({ runtime: runtime2 }) {
    const state = useRuntime(runtime2);
    if (!state.ready) return null;
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "bw-scope" }, state.deskOpen ? /* @__PURE__ */ import_react3.default.createElement(Desk, { runtime: runtime2, state }) : null, state.popoverOpen ? /* @__PURE__ */ import_react3.default.createElement(Popover, { runtime: runtime2, state }) : null, state.modal ? /* @__PURE__ */ import_react3.default.createElement(ModalHost, { runtime: runtime2, state }) : null, /* @__PURE__ */ import_react3.default.createElement(Toast, { toast: state.toast }));
  }
  function Chip({ runtime: runtime2 }) {
    const state = useRuntime(runtime2);
    const subject = runtime2.activeSubject();
    const progress = subject ? progressOf(subject) : null;
    const percentage = progress ? Math.round(progress.answered / TOTAL * 100) : 0;
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "bw-chip-scope" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: cx("bw-entry", state.popoverOpen && "open"),
        "aria-expanded": state.popoverOpen,
        "aria-haspopup": "dialog",
        title: subject ? `\u767E\u95EE \xB7 ${subject.name} ${progress.answered}/${TOTAL}` : "\u767E\u95EE \xB7 \u8FD8\u6CA1\u6DFB\u52A0\u6807\u7684",
        onClick: (event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          runtime2.togglePopover({ left: rect.left, top: rect.top, width: rect.width, height: rect.height });
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "bw-entry-ring", style: { "--p": percentage } }),
      /* @__PURE__ */ import_react3.default.createElement("b", null, "\u767E\u95EE"),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "n" }, progress ? `${progress.answered}/${TOTAL}` : "+")
    ));
  }

  // src/ui/styles.js
  var STYLES = `
/* \u767E\u95EE \xB7 plugin styles. Scoped under .bw-scope (desk/popover) and
   .bw-chip-scope (composer entry). Host theme tokens are preferred; the
   literals are fallbacks for the standalone demo. */

.bw-scope,
.bw-chip-scope {
  --ink: var(--dsw-alias-label-primary, #1b2029);
  --ink-2: color-mix(in srgb, var(--ink) 84%, transparent);
  --muted: var(--dsw-alias-label-secondary, #6f7683);
  --faint: color-mix(in srgb, var(--ink) 52%, transparent);
  --line: var(--dsw-alias-border-l1, #e9ecf1);
  --line-2: color-mix(in srgb, var(--line) 72%, transparent);
  --soft: color-mix(in srgb, var(--ink) 5%, transparent);
  --soft-2: color-mix(in srgb, var(--ink) 3%, transparent);
  --accent: var(--dsw-static-deepseek-450, #3566e8);
  --accent-2: color-mix(in srgb, var(--accent) 82%, var(--ink));
  --accent-soft: color-mix(in srgb, var(--accent) 11%, transparent);
  --accent-line: color-mix(in srgb, var(--accent) 30%, transparent);
  --green: var(--dsw-alias-state-success-primary, #23795b);
  --green-soft: color-mix(in srgb, var(--green) 11%, transparent);
  --red: var(--dsw-alias-state-error-primary, #bd4136);
  --red-soft: color-mix(in srgb, var(--red) 10%, transparent);
  --amber: var(--dsw-alias-state-warn-primary, #8f610c);
  --amber-soft: color-mix(in srgb, var(--amber) 12%, transparent);
  --violet: #6555c8;
  --violet-soft: color-mix(in srgb, var(--violet) 10%, transparent);
  --surface: var(--dsw-alias-bg-layer-1, #fff);
  --surface-2: color-mix(in srgb, var(--ink) 4%, var(--surface));
  --surface-3: color-mix(in srgb, var(--ink) 7%, var(--surface));
  --mono: ui-monospace, "SFMono-Regular", "SF Mono", Menlo, Consolas, monospace;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.bw-scope *,
.bw-chip-scope * { box-sizing: border-box; }
.bw-scope { position: fixed; inset: 0; z-index: 60; }
.bw-scrim {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(10, 14, 20, 0.44);
  animation: bw-fade 160ms ease-out;
}
@keyframes bw-fade { from { opacity: 0 } to { opacity: 1 } }
.bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
  background: var(--surface);
  color: var(--ink);
}
@media (prefers-reduced-motion: reduce) {
  .bw-scrim { animation: none; }
}
/* ---------- panel shell ---------- */
.bw-panel {
  position: relative;
  width: 1240px;
  height: 880px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 22px;
  background: #fff;
  box-shadow:
    0 60px 130px -60px rgba(16, 26, 44, 0.62),
    0 18px 40px -26px rgba(16, 26, 44, 0.28),
    0 0 0 1px rgba(16, 26, 44, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
.bw-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

/* ---------- top bar ---------- */
.bw-topbar {
  flex: 0 0 58px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
}
.bw-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  flex: 0 0 auto;
}
.bw-brand-mark {
  position: relative;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #1b2029;
  color: #fff;
  font-size: 14px;
  font-weight: 650;
  letter-spacing: 0;
}
.bw-brand-mark::after {
  content: "";
  position: absolute;
  top: -2.5px;
  right: -2.5px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d95a43;
  box-shadow: 0 0 0 2px #fff;
}
.bw-brand-name {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0.01em;
}
.bw-brand-sep {
  width: 1px;
  height: 18px;
  background: var(--line);
  margin: 0 2px;
}
.bw-crumbs {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: #99a0ac;
  min-width: 0;
}
.bw-crumbs .bw-here { color: #4d5563; }
.bw-crumbs .bw-slash { color: #c4c9d2; }
.bw-topbar-spacer { flex: 1 1 auto; }
.bw-topbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
}
.bw-today-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 9px;
  border: 1px solid var(--accent-line);
  border-radius: 999px;
  background: #f5f8ff;
  color: #3157c8;
  font-size: 11px;
  font-weight: 550;
  white-space: nowrap;
}
.bw-today-chip .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.bw-today-chip.green {
  border-color: #cfe8dd;
  background: #f2faf6;
  color: #23795b;
}
.bw-today-chip.green .bw-dot { background: #2f8a68; }
.bw-icon-btn {
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #7d8491;
  cursor: pointer;
}
.bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-icon-btn svg { width: 16px; height: 16px; }
.bw-btn-add {
  height: 30px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 11px;
  border: 1px solid #dfe3ea;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 11.5px;
  font-weight: 550;
  cursor: pointer;
}
.bw-btn-add svg { width: 13px; height: 13px; }
.bw-btn-add:hover { border-color: #cfd5df; background: #fbfcfe; }

/* ---------- left nav (library) ---------- */
.bw-nav {
  flex: 0 0 200px;
  display: flex;
  flex-direction: column;
  padding: 14px 10px 12px;
  border-right: 1px solid var(--line);
  background: #fafbfc;
}
.bw-nav-label {
  padding: 0 10px 7px;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.13em;
  color: #a6acb7;
}
.bw-nav-item {
  position: relative;
  height: 35px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 10px;
  border-radius: 9px;
  color: #5d6572;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}
.bw-nav-item svg { width: 15px; height: 15px; color: #8b93a0; }
.bw-nav-item .bw-n {
  margin-left: auto;
  font-size: 10.5px;
  color: #a2a8b3;
  font-variant-numeric: tabular-nums;
}
.bw-nav-item:hover { background: #f2f4f8; }
.bw-nav-item.active {
  background: var(--accent-soft);
  color: #2a4fae;
  font-weight: 600;
}
.bw-nav-item.active::before {
  content: "";
  position: absolute;
  left: -10px;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--accent);
}
.bw-nav-item.active svg { color: #3e63c9; }
.bw-nav-item.active .bw-n { color: #4d6cc0; }
.bw-nav-gap { flex: 1 1 auto; }
.bw-nav-card {
  margin: 12px 2px 0;
  padding: 11px 11px 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fff;
}
.bw-nav-card-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 650;
  color: #3d4552;
}
.bw-nav-card-title span {
  font-size: 9.5px;
  font-weight: 500;
  color: #9aa1ad;
}
.bw-nav-card p {
  margin: 4px 0 9px;
  font-size: 10px;
  line-height: 1.45;
  color: #8b93a0;
}
.bw-mini-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 2px;
  margin-bottom: 9px;
}
.bw-mini-grid i {
  display: block;
  aspect-ratio: 1;
  border-radius: 1.5px;
  background: #e3e7ee;
}
.bw-mini-grid i.on { background: #aebff4; }
.bw-mini-grid i.deep { background: #3566e8; }
.bw-mini-grid i.warm { background: #d7a64b; }
.bw-nav-card a {
  color: #3157c8;
  font-size: 10.5px;
  text-decoration: none;
  font-weight: 550;
}
.bw-nav-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 10px 0;
  font-size: 9.5px;
  color: #a0a6b1;
}
.bw-nav-foot .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #3b9a74;
}

/* ---------- library main ---------- */
.bw-lib {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
}
.bw-lib-main {
  flex: 1 1 auto;
  min-width: 0;
  padding: 25px 28px 20px;
  display: flex;
  flex-direction: column;
}
.bw-lib-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.bw-h1 {
  margin: 0;
  font-size: 22px;
  line-height: 1.2;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1a1f28;
}
.bw-sub {
  margin-top: 6px;
  font-size: 11.5px;
  color: #8a919d;
}
.bw-lib-head-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}
.bw-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 9px;
  background: #f5f6f9;
}
.bw-tab {
  height: 26px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border-radius: 7px;
  color: #7c8390;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
}
.bw-tab b {
  font-size: 9.5px;
  font-weight: 600;
  color: #a4aab5;
}
.bw-tab.active {
  background: #fff;
  color: #2b3340;
  box-shadow: 0 1px 2px rgba(20, 30, 50, 0.06);
}
.bw-tab.active b { color: #5a6270; }
.bw-sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #8b929e;
}
.bw-sort svg { width: 12px; height: 12px; }

/* sprint */
.bw-sprint {
  margin-top: 18px;
  flex: 0 0 100px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 18px;
  border: 1px solid #dfe7fb;
  border-radius: 14px;
  background:
    radial-gradient(420px 130px at 82% 20%, rgba(77, 115, 230, 0.1), transparent 70%),
    linear-gradient(102deg, #f4f7ff 0%, #fbfcff 62%, #fff 100%);
  overflow: hidden;
}
.bw-sprint-copy { min-width: 0; }
.bw-kicker {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #6d86c8;
}
.bw-sprint-title {
  margin-top: 4px;
  font-size: 14.5px;
  font-weight: 650;
  color: #202b45;
  letter-spacing: -0.01em;
}
.bw-sprint-title span { color: #8d96a7; font-weight: 500; }
.bw-sprint-sub {
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #7f8a9c;
}
.bw-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.bw-dots i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #dbe2f4;
}
.bw-dots i.on { background: #4d73e6; }
.bw-dots.large { gap: 5px; }
.bw-dots.large i { width: 6px; height: 6px; }
.bw-sprint-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 1px solid transparent;
  border-radius: 9px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.bw-btn svg { width: 13px; height: 13px; }
.bw-btn-primary {
  height: 34px;
  padding: 0 13px;
  background: var(--accent);
  color: #fff;
  box-shadow: 0 6px 16px -8px rgba(53, 102, 232, 0.7);
}
.bw-btn-primary:hover { background: var(--accent-2); }
.bw-btn-ghost {
  height: 34px;
  padding: 0 10px;
  border-color: transparent;
  background: transparent;
  color: #6f7683;
}
.bw-btn-ghost:hover { background: rgba(255, 255, 255, 0.7); }
.bw-btn-soft {
  height: 30px;
  padding: 0 10px;
  border-color: var(--accent-line);
  background: #f5f8ff;
  color: #3157c8;
}
.bw-btn-line {
  height: 30px;
  padding: 0 10px;
  border-color: #e1e5ec;
  background: #fff;
  color: #535b68;
}
.bw-btn-line:hover { border-color: #cdd4df; background: #fbfcfe; }

/* list */
.bw-list-head {
  margin-top: 19px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-list-title {
  font-size: 11.5px;
  font-weight: 650;
  color: #4a5260;
}
.bw-list-count {
  font-size: 10.5px;
  color: #a0a6b1;
}
.bw-list-head .bw-sort { margin-left: auto; }
.bw-rows { margin-top: 9px; display: flex; flex-direction: column; gap: 9px; }
.bw-row {
  flex: 0 0 82px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 13px;
  border: 1px solid #eaedf2;
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(20, 30, 50, 0.02);
}
.bw-row.current {
  border-color: #d9e4ff;
  box-shadow: inset 0 0 0 0.5px rgba(53, 102, 232, 0.18);
}
.bw-row-id { min-width: 0; flex: 0 0 174px; }
.bw-row-name {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
  font-weight: 650;
  color: #232935;
  letter-spacing: -0.01em;
}
.bw-code {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 5px;
  border-radius: 4px;
  background: #f4f5f8;
  color: #7c8492;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.01em;
}
.bw-tags { display: flex; gap: 4px; margin-top: 6px; flex-wrap: wrap; }
.bw-tag {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 5px;
  border-radius: 4px;
  background: #f6f7f9;
  color: #7b8290;
  font-size: 9.5px;
  white-space: nowrap;
}
.bw-row-mid {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bw-row-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #8e96a2;
}
.bw-row-meta b { font-weight: 550; color: #667082; }
.bw-strip {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
}
.bw-strip i {
  display: block;
  width: 4px;
  height: 100%;
  border-radius: 2px;
  background: #edf0f5;
  position: relative;
  overflow: hidden;
}
.bw-strip i::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--h, 0%);
  border-radius: 2px;
  background: #a9bcf3;
}
.bw-row.current .bw-strip i::after { background: #5e82e9; }
.bw-row.full .bw-strip i::after { background: #5aa88a; }
.bw-row-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 9px;
}
.bw-when { font-size: 9.5px; color: #a3a9b4; text-align: right; line-height: 1.5; }
.bw-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  font-size: 9.5px;
  font-weight: 550;
  white-space: nowrap;
}
.bw-chip.blue { background: #eef3ff; color: #3557b7; }
.bw-chip.green { background: #eaf5f0; color: #23795b; }
.bw-chip.ink { background: #1b2029; color: #fff; }
.bw-chip.gray { background: #f3f4f7; color: #7b8290; }
.bw-chip.red { background: var(--red-soft); color: var(--red); }
.bw-chip.amber { background: var(--amber-soft); color: var(--amber); }
.bw-chip.violet { background: var(--violet-soft); color: var(--violet); }

/* right rail */
.bw-rail {
  flex: 0 0 264px;
  border-left: 1px solid var(--line);
  padding: 22px 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  background: #fcfcfd;
}
.bw-rail-card {
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #fff;
  padding: 13px;
}
.bw-rail-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 650;
  color: #4c5461;
}
.bw-rail-title span { font-size: 9.5px; font-weight: 500; color: #a0a6b1; }
.bw-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 11px;
}
.bw-metric b {
  display: block;
  font-size: 19px;
  line-height: 1.1;
  font-weight: 650;
  letter-spacing: -0.03em;
  color: #222935;
  font-variant-numeric: tabular-nums;
}
.bw-metric span {
  display: block;
  margin-top: 3px;
  font-size: 9px;
  color: #9aa1ad;
}
.bw-week {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 44px;
  margin-top: 12px;
}
.bw-week i {
  flex: 1 1 0;
  height: var(--h, 20%);
  border-radius: 3px 3px 2px 2px;
  background: #e9eefb;
}
.bw-week i.on { background: #aebff3; }
.bw-week i.today { background: #4d73e6; }
.bw-week-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 8.5px;
  color: #9aa1ad;
}
.bw-decision-mini {
  margin-top: 9px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-decision-mini .bw-av {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: #eef3ff;
  color: #3157c8;
  font-size: 10px;
  font-weight: 650;
}
.bw-decision-mini b {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: #343b47;
}
.bw-decision-mini span {
  display: block;
  margin-top: 1px;
  font-size: 9.5px;
  color: #9aa1ad;
}
.bw-decision-lines { margin-top: 9px; display: flex; flex-direction: column; gap: 4px; }
.bw-decision-line {
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  color: #8b929e;
}
.bw-decision-line b { font-weight: 550; color: #4f5865; font-variant-numeric: tabular-nums; }
.bw-rail-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-top: 9px;
  color: #3157c8;
  font-size: 10px;
  font-weight: 550;
  text-decoration: none;
}
.bw-rail-link svg { width: 10px; height: 10px; }
.bw-rail-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 6px;
  font-size: 9px;
  color: #a3a9b4;
}
.bw-rail-foot .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #3b9a74;
}
.bw-rail-foot span:last-child { margin-left: auto; }

/* ---------- rings ---------- */
.bw-ring {
  --p: 0;
  --size: 46px;
  --stroke: 4px;
  --ring: #3566e8;
  position: relative;
  flex: 0 0 auto;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: conic-gradient(from -90deg, var(--ring) calc(var(--p) * 1%), #edf0f5 0);
  display: grid;
  place-items: center;
}
.bw-ring::before {
  content: "";
  position: absolute;
  inset: var(--stroke);
  border-radius: 50%;
  background: #fff;
}
.bw-ring > span {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 1px;
  font-size: calc(var(--size) * 0.29);
  font-weight: 650;
  color: #2a313d;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.bw-ring > span i {
  font-style: normal;
  font-size: calc(var(--size) * 0.19);
  font-weight: 500;
  color: #9aa1ad;
}
.bw-ring.full { --ring: #2f8a68; }
.bw-ring.full > span { color: #23795b; }

/* ---------- stock header (question/gate) ---------- */
.bw-stock-head {
  flex: 0 0 96px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 26px;
  border-bottom: 1px solid var(--line);
}
.bw-back {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border: 1px solid #e6e9ef;
  border-radius: 8px;
  background: #fff;
  color: #737b88;
  cursor: pointer;
}
.bw-back svg { width: 15px; height: 15px; }
.bw-stock-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 21px;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1b2029;
}
.bw-stock-sub {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 5px;
}
.bw-stock-head-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
}
.bw-answered {
  text-align: right;
}
.bw-answered b {
  display: block;
  font-size: 10.5px;
  font-weight: 600;
  color: #4f5865;
  font-variant-numeric: tabular-nums;
}
.bw-answered span {
  display: block;
  margin-top: 2px;
  font-size: 9px;
  color: #a0a6b1;
}
.bw-gate-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border: 1px solid #cfe8dd;
  border-radius: 6px;
  background: #f0faf5;
  color: #23795b;
  font-size: 10px;
  font-weight: 600;
}
.bw-gate-badge svg { width: 12px; height: 12px; }

/* ---------- sections nav ---------- */
.bw-sections {
  flex: 0 0 244px;
  display: flex;
  flex-direction: column;
  padding: 14px 12px 12px;
  border-right: 1px solid var(--line);
  background: #fafbfc;
  min-height: 0;
}
.bw-search {
  flex: 0 0 32px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 9px;
  border: 1px solid #e8ebf0;
  border-radius: 8px;
  background: #fff;
  color: #a0a6b1;
  font-size: 10.5px;
}
.bw-search svg { width: 13px; height: 13px; }
.bw-search span { color: #a4aab5; }
.bw-sections-label {
  margin: 13px 8px 6px;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #a6acb7;
}
.bw-sec-list { display: flex; flex-direction: column; gap: 2px; }
.bw-sec {
  position: relative;
  display: grid;
  grid-template-columns: 20px 1fr auto;
  align-items: center;
  gap: 7px;
  padding: 7px 9px 8px;
  border-radius: 9px;
  cursor: pointer;
}
.bw-sec .bw-num {
  font-size: 9px;
  color: #a5abb6;
  font-variant-numeric: tabular-nums;
}
.bw-sec .bw-nm {
  font-size: 12px;
  font-weight: 550;
  color: #525a67;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bw-sec .bw-ct {
  font-size: 9.5px;
  color: #9ba2ae;
  font-variant-numeric: tabular-nums;
}
.bw-sec .bw-bar {
  grid-column: 1 / -1;
  height: 2px;
  margin-top: 2px;
  border-radius: 2px;
  background: #e9edf3;
  overflow: hidden;
}
.bw-sec .bw-bar i {
  display: block;
  height: 100%;
  width: var(--w, 0%);
  border-radius: 2px;
  background: #b3c3ef;
}
.bw-sec.active {
  background: var(--accent-soft);
}
.bw-sec.active::before {
  content: "";
  position: absolute;
  left: -12px;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--accent);
}
.bw-sec.active .bw-num { color: #4d6cc0; }
.bw-sec.active .bw-nm { color: #28479f; font-weight: 650; }
.bw-sec.active .bw-ct { color: #4d6cc0; }
.bw-sec.active .bw-bar i { background: #5e82e9; }
.bw-sec .bw-flag {
  position: absolute;
  right: 7px;
  top: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #d05a4e;
}
.bw-sec.active .bw-flag { top: 7px; }
.bw-sec-filters {
  margin-top: 10px;
  padding: 9px 8px 0;
  border-top: 1px solid #eef0f4;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.bw-sec-filters .bw-chip { height: 20px; font-size: 9px; }
.bw-sec-filters .bw-toggle {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  margin-top: 4px;
  font-size: 9.5px;
  color: #8e96a2;
}
.bw-toggle-dot {
  width: 18px;
  height: 10px;
  border-radius: 999px;
  background: #e4e8ef;
  position: relative;
}
.bw-toggle-dot::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1px #d3d8e1;
}

/* ---------- question pane ---------- */
.bw-qpane {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 22px 30px 16px;
}
.bw-qtop {
  display: flex;
  align-items: center;
  gap: 7px;
}
.bw-qkicker {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.1em;
  color: #3566e8;
}
.bw-qtop .bw-chip { height: 19px; }
.bw-qnav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: #9aa1ad;
  font-variant-numeric: tabular-nums;
}
.bw-qnav button {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 1px solid #e8ebf0;
  border-radius: 6px;
  background: #fff;
  color: #8a919d;
  cursor: pointer;
}
.bw-qnav button svg { width: 12px; height: 12px; }
.bw-qtext {
  margin: 12px 0 0;
  max-width: 600px;
  font-size: 22px;
  line-height: 1.5;
  font-weight: 650;
  letter-spacing: -0.022em;
  color: #1c222c;
}
.bw-why {
  margin-top: 12px;
  max-width: 600px;
  padding: 9px 12px 10px;
  border-left: 2px solid #c8d5f0;
  border-radius: 0 8px 8px 0;
  background: #f7f8fb;
}
.bw-why b {
  display: block;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: #7f8ca8;
}
.bw-why p {
  margin: 4px 0 0;
  font-size: 11.5px;
  line-height: 1.65;
  color: #6d7686;
}
.bw-answer-label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.06em;
  color: #6c7481;
}
.bw-answer-label span {
  margin-left: auto;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0;
  color: #a5abb6;
}
.bw-verdicts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 7px;
  margin-top: 7px;
  max-width: 600px;
}
.bw-verdict {
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #e4e8ef;
  border-radius: 9px;
  background: #fff;
  color: #5c6471;
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}
.bw-verdict kbd {
  font: inherit;
  font-size: 8.5px;
  color: #b1b7c1;
  padding: 1px 4px;
  border-radius: 3px;
  background: #f5f6f8;
}
.bw-verdict.on {
  border-color: #1b2029;
  background: #1b2029;
  color: #fff;
  box-shadow: 0 4px 12px -8px rgba(0, 0, 0, 0.5);
}
.bw-verdict.on kbd { color: rgba(255, 255, 255, 0.62); background: rgba(255, 255, 255, 0.12); }
.bw-note-wrap {
  position: relative;
  margin-top: 9px;
  max-width: 600px;
}
.bw-note {
  min-height: 150px;
  width: 100%;
  padding: 10px 12px 24px;
  border: 1px solid #edf0f4;
  border-radius: 9px;
  background: #f7f8fa;
  color: #343b47;
  font: inherit;
  font-size: 12.5px;
  line-height: 1.75;
  resize: none;
}
.bw-note::placeholder { color: #a7adb8; }
.bw-note-meta {
  position: absolute;
  right: 10px;
  bottom: 7px;
  font-size: 8.5px;
  color: #a8aeb8;
}
.bw-evidence {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  max-width: 600px;
  font-size: 10.5px;
  color: #77808e;
  flex-wrap: wrap;
}
.bw-evidence svg { width: 12px; height: 12px; color: #6f8ed6; flex: 0 0 auto; }
.bw-evidence .bw-ev-text { color: #5f6876; }
.bw-evidence .bw-add {
  color: #3566e8;
  font-weight: 550;
  cursor: pointer;
}
.bw-evidence .bw-conf {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  color: #9aa1ad;
  font-size: 9.5px;
}
.bw-conf-chip {
  height: 19px;
  display: inline-flex;
  align-items: center;
  padding: 0 6px;
  border: 1px solid #e6e9ef;
  border-radius: 5px;
  background: #fff;
  color: #8b929e;
  font-size: 9px;
  font-weight: 550;
}
.bw-conf-chip.on {
  border-color: var(--accent-line);
  background: var(--accent-soft);
  color: #3157c8;
}
.bw-ai-line {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  font-size: 10.5px;
  color: #3566e8;
  font-weight: 550;
}
.bw-ai-line svg { width: 12px; height: 12px; }
.bw-ai-line span {
  color: #a2a8b3;
  font-weight: 400;
}
.bw-qfoot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #eef0f4;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-saved {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 9.5px;
  color: #9aa1ad;
}
.bw-saved .bw-dot { width: 5px; height: 5px; border-radius: 50%; background: #3b9a74; }
.bw-qfoot .bw-spacer { flex: 1 1 auto; }
.bw-btn-skip {
  height: 34px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: #8b929e;
  font-size: 11px;
  font-weight: 550;
  cursor: pointer;
}
.bw-btn-next {
  height: 36px;
  padding: 0 13px;
  gap: 7px;
}
.bw-btn-next kbd {
  font: inherit;
  font-size: 8.5px;
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.78);
}

/* ---------- map rail ---------- */
.bw-maprail {
  flex: 0 0 306px;
  border-left: 1px solid var(--line);
  padding: 17px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fcfcfd;
  min-height: 0;
}
.bw-map-card {
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #fff;
  padding: 12px 13px 11px;
}
.bw-map-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}
.bw-map-head b { font-size: 11.5px; font-weight: 650; color: #454d5a; }
.bw-map-head span {
  font-size: 10.5px;
  font-weight: 600;
  color: #3566e8;
  font-variant-numeric: tabular-nums;
}
.bw-map {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bw-map-row {
  display: grid;
  grid-template-columns: 18px 30px repeat(10, 15px);
  gap: 3px;
  align-items: center;
}
.bw-map-row .bw-idx {
  font-size: 8px;
  color: #b0b6c0;
  font-variant-numeric: tabular-nums;
}
.bw-map-row .bw-nm {
  font-size: 9px;
  color: #7e8694;
  white-space: nowrap;
}
.bw-map-row.current .bw-idx { color: #3566e8; font-weight: 650; }
.bw-map-row.current .bw-nm { color: #3157c8; font-weight: 600; }
.bw-cell {
  width: 15px;
  height: 15px;
  border-radius: 3px;
  background: #e9ecf2;
}
.bw-cell.ev { background: #3f9271; }
.bw-cell.ans { background: #8aa2ec; }
.bw-cell.na { background: #d9b463; }
.bw-cell.flag { background: #cf5a4e; }
.bw-cell.now {
  box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #3566e8;
  position: relative;
  z-index: 1;
}
.bw-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 8px;
  margin-top: 9px;
  padding-top: 8px;
  border-top: 1px solid #f0f2f6;
}
.bw-legend span {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 8.5px;
  color: #8b929e;
}
.bw-legend i { width: 7px; height: 7px; border-radius: 2px; }
.bw-map-progress {
  margin-top: 9px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 9px;
  color: #8f96a2;
}
.bw-map-progress .bw-track {
  flex: 1 1 auto;
  height: 3px;
  border-radius: 2px;
  background: #edf0f5;
  overflow: hidden;
}
.bw-map-progress .bw-track i {
  display: block;
  height: 100%;
  width: 48%;
  border-radius: 2px;
  background: #6e8ce4;
}
.bw-flag-card {
  border: 1px solid #f3d9d4;
  border-radius: 12px;
  background: #fff8f6;
  padding: 11px 12px;
}
.bw-flag-head {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 650;
  color: #b4453a;
}
.bw-flag-head svg { width: 12px; height: 12px; }
.bw-flag-head span {
  margin-left: auto;
  font-size: 8.5px;
  font-weight: 500;
  color: #ad7a72;
}
.bw-flag-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px dashed #f0d7d2;
  font-size: 9.5px;
  line-height: 1.45;
  color: #77534d;
}
.bw-flag-row b { color: #b4453a; font-weight: 600; }
.bw-flag-row .bw-go {
  margin-left: auto;
  flex: 0 0 auto;
  color: #b4453a;
  font-weight: 600;
  cursor: pointer;
}
.bw-tip-card {
  border: 1px solid #e2e8fa;
  border-radius: 12px;
  background: #f5f8ff;
  padding: 11px 12px;
}
.bw-tip-card b { display: block; font-size: 10.5px; font-weight: 650; color: #42578f; }
.bw-tip-card p { margin: 4px 0 0; font-size: 9.5px; line-height: 1.5; color: #7c89a5; }
.bw-tip-card .bw-dots { margin-top: 7px; }

/* ---------- next steps ---------- */
.bw-next { margin-top: 18px; }
.bw-next-list {
  margin-top: 9px;
  padding: 0 13px;
  border: 1px solid #eaedf2;
  border-radius: 12px;
  background: #fff;
}
.bw-next-row {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  border-top: 1px solid #f0f2f6;
}
.bw-next-row:first-child { border-top: 0; }
.bw-when-mini {
  flex: 0 0 38px;
  font-size: 9px;
  color: #a0a6b1;
}
.bw-next-copy { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; gap: 7px; }
.bw-next-copy b { font-size: 11.5px; font-weight: 600; color: #3a424f; }
.bw-next-copy span { font-size: 10px; color: #8e96a2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bw-next-row .bw-btn { flex: 0 0 auto; height: 27px; font-size: 10px; }

.bw-rules { margin-top: 9px; display: flex; flex-direction: column; gap: 7px; }
.bw-rule {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 9.5px;
  line-height: 1.5;
  color: #6d7480;
}
.bw-rule i {
  flex: 0 0 15px;
  width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #f1f4fa;
  color: #6b7fae;
  font-size: 8px;
  font-style: normal;
  font-weight: 650;
}

/* ---------- quote ---------- */
.bw-quote-card {
  margin-top: auto;
  padding: 13px 14px 12px;
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #f8f9fc;
}
.bw-quote-card .bw-qm {
  font-family: Georgia, "Songti SC", serif;
  font-size: 24px;
  line-height: 1;
  color: #c7d1e4;
}
.bw-quote-card p {
  margin: 5px 0 0;
  font-size: 10.5px;
  line-height: 1.65;
  color: #6f7683;
}
.bw-quote-card span {
  display: block;
  margin-top: 7px;
  font-size: 8.5px;
  color: #a0a6b1;
}

/* ---------- gate ---------- */
.bw-gate {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  padding: 22px 26px 18px;
  gap: 24px;
}
.bw-gate-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.bw-gate-kicker {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.1em;
  color: #6d86c8;
}
.bw-gate-title {
  margin: 5px 0 0;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1b2029;
}
.bw-gate-sub {
  margin-top: 6px;
  font-size: 11px;
  line-height: 1.55;
  color: #8a919d;
}
.bw-flag-block {
  margin-top: 13px;
  padding: 11px 13px;
  border: 1px solid #f2d6d1;
  border-radius: 11px;
  background: #fff8f6;
}
.bw-flag-block-head {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 650;
  color: #b4453a;
}
.bw-flag-block-head svg { width: 13px; height: 13px; }
.bw-flag-block-head span {
  margin-left: auto;
  font-size: 9px;
  font-weight: 500;
  color: #ad7a72;
}
.bw-flag-block-row {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 7px;
  font-size: 10px;
  color: #71514b;
}
.bw-flag-block-row b { font-weight: 600; color: #b4453a; }
.bw-flag-block-row .bw-q { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bw-flag-block-row .bw-act {
  margin-left: auto;
  flex: 0 0 auto;
  color: #b4453a;
  font-size: 9.5px;
  font-weight: 600;
  cursor: pointer;
}
.bw-form { margin-top: 13px; display: flex; flex-direction: column; gap: 11px; }
.bw-field { display: flex; flex-direction: column; gap: 5px; }
.bw-field-label {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.05em;
  color: #6b7380;
}
.bw-field-label span { font-size: 9px; font-weight: 400; color: #a2a8b3; letter-spacing: 0; }
.bw-field-label .bw-req { color: #b4453a; font-size: 9px; }
.bw-input {
  height: 36px;
  width: 100%;
  padding: 0 10px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 12px;
}
.bw-input::placeholder { color: #adb3bd; }
.bw-textarea {
  width: 100%;
  min-height: 58px;
  padding: 8px 10px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 11.5px;
  line-height: 1.65;
  resize: none;
}
.bw-textarea::placeholder { color: #adb3bd; }
.bw-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.bw-affix {
  display: flex;
  align-items: center;
  height: 36px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}
.bw-affix .bw-pre {
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 9px;
  border-right: 1px solid #eef0f4;
  background: #f8f9fb;
  color: #8b929e;
  font-size: 11px;
}
.bw-affix .bw-input { height: 100%; border: 0; border-radius: 0; }
.bw-affix .bw-post {
  padding: 0 9px;
  color: #8b929e;
  font-size: 10.5px;
}
.bw-helper {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 9px;
  color: #9ba2ad;
}
.bw-helper b { color: #6f7683; font-weight: 550; }
.bw-slider {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
}
.bw-slider .bw-track {
  flex: 1 1 auto;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(90deg, #3566e8 0 33%, #edf0f5 33% 100%);
  position: relative;
}
.bw-slider .bw-track::after {
  content: "";
  position: absolute;
  top: -4px;
  left: calc(33% - 6px);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #3566e8;
  box-shadow: 0 1px 3px rgba(20, 30, 50, 0.18);
}
.bw-slider .bw-val {
  flex: 0 0 auto;
  width: 46px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  font-size: 13px;
  font-weight: 650;
  color: #2b3340;
  font-variant-numeric: tabular-nums;
}
.bw-sell-row {
  display: flex;
  align-items: center;
  gap: 7px;
}
.bw-sell-row .bw-n {
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border-radius: 5px;
  background: #f2f4f8;
  color: #7e8694;
  font-size: 9px;
  font-weight: 600;
}
.bw-sell-row .bw-input { height: 32px; font-size: 10.5px; }
.bw-gate-rail {
  flex: 0 0 292px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.bw-gate-card {
  border: 1px solid #e8ebf0;
  border-radius: 13px;
  background: #fff;
  padding: 14px;
  box-shadow: 0 8px 26px -22px rgba(20, 30, 50, 0.45);
}
.bw-gate-card-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 650;
  color: #3f4754;
}
.bw-gate-card-title span { font-size: 9px; font-weight: 500; color: #9aa1ad; }
.bw-checklist { margin-top: 11px; display: flex; flex-direction: column; gap: 9px; }
.bw-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #5f6876;
}
.bw-check .bw-ic {
  width: 17px;
  height: 17px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  flex: 0 0 auto;
}
.bw-check .bw-ic svg { width: 10px; height: 10px; }
.bw-check.ok .bw-ic { background: #e8f5ee; color: #23795b; }
.bw-check.warn .bw-ic { background: #fff3dd; color: #a06a00; }
.bw-check.wait .bw-ic { background: #f1f3f7; color: #8e96a2; }
.bw-check b { font-weight: 550; }
.bw-check .bw-v { margin-left: auto; font-size: 9.5px; color: #9aa1ad; font-variant-numeric: tabular-nums; }
.bw-check.warn .bw-v { color: #a06a00; font-weight: 600; }
.bw-gate-divider { height: 1px; background: #eef0f4; margin: 12px 0 11px; }
.bw-card-preview {
  position: relative;
  padding: 11px 12px 12px;
  border: 1px dashed #d8dee8;
  border-radius: 10px;
  background: #fcfcfd;
  overflow: hidden;
}
.bw-card-preview .bw-cp-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 650;
  color: #343b47;
}
.bw-card-preview .bw-cp-line {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  font-size: 9.5px;
  color: #8b929e;
}
.bw-card-preview .bw-cp-line b { color: #4f5865; font-weight: 550; text-align: right; }
.bw-stamp {
  position: absolute;
  right: 9px;
  top: 9px;
  padding: 2px 5px;
  border: 1px solid #d7a29b;
  border-radius: 3px;
  color: #b4453a;
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.08em;
  transform: rotate(-6deg);
  opacity: 0.8;
}
.bw-gate-cta {
  margin-top: 12px;
  width: 100%;
  height: 38px;
  font-size: 11.5px;
}
.bw-gate-cta[disabled] {
  background: #f1f3f7;
  color: #a5abb6;
  box-shadow: none;
  cursor: not-allowed;
}
.bw-gate-hint {
  margin-top: 7px;
  text-align: center;
  font-size: 9px;
  color: #b4453a;
}
.bw-gate-abandon {
  margin-top: 10px;
  text-align: center;
  font-size: 10px;
  color: #8b929e;
  cursor: pointer;
}
.bw-gate-note {
  margin-top: auto;
  font-size: 8.5px;
  line-height: 1.5;
  color: #a6acb7;
}
.bw-last-checks {
  margin-top: 13px;
  padding: 10px 12px 11px;
  border: 1px solid #e8ebf0;
  border-radius: 10px;
  background: #fbfcfd;
}
.bw-lc-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 650;
  color: #4a5260;
}
.bw-lc-head span {
  margin-left: auto;
  font-size: 8.5px;
  font-weight: 400;
  color: #a0a6b1;
}
.bw-lc-row {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
  font-size: 10px;
  color: #5f6876;
}
.bw-lc-box {
  width: 13px;
  height: 13px;
  display: grid;
  place-items: center;
  border-radius: 3px;
  background: #23795b;
  color: #fff;
  font-size: 8px;
  flex: 0 0 auto;
}
.bw-gate-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #eef0f4;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 8.5px;
  color: #a3a9b4;
}
.bw-gate-foot .bw-links { margin-left: auto; display: flex; gap: 10px; }
.bw-gate-foot .bw-links a { color: #6d7fa8; text-decoration: none; font-size: 9px; }
.bw-cool-card {
  margin-top: auto;
  border: 1px solid #e6ebf6;
  border-radius: 12px;
  background: #f8faff;
  padding: 12px 13px;
}
.bw-cool-card .bw-rail-title { color: #4a5a7d; }
.bw-cool-time {
  margin-top: 7px;
  font-size: 10.5px;
  font-weight: 600;
  color: #3f5a92;
}
.bw-cool-track {
  height: 3px;
  margin-top: 7px;
  border-radius: 2px;
  background: #e4eafa;
  overflow: hidden;
}
.bw-cool-track i { display: block; height: 100%; border-radius: 2px; background: #6d8ce4; }
.bw-cool-card p {
  margin: 7px 0 0;
  font-size: 9px;
  line-height: 1.55;
  color: #7d89a1;
}
.bw-flag-explain {
  border: 1px solid #f3ded9;
  border-radius: 12px;
  background: #fffaf8;
  padding: 11px 12px;
}
.bw-flag-explain b { display: block; font-size: 10px; font-weight: 650; color: #9a4a40; }
.bw-flag-explain p { margin: 4px 0 0; font-size: 9px; line-height: 1.55; color: #8d6a64; }
.bw-gate-seal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 10px;
  color: #23795b;
}
.bw-gate-seal .bw-seal {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border: 1px solid #bcdccf;
  border-radius: 6px;
  background: #f3faf6;
  color: #23795b;
  font-size: 8px;
  font-weight: 650;
  line-height: 1.05;
  text-align: center;
  letter-spacing: 0.02em;
}

/* ---------- composer entry chip ---------- */
.bw-chip-scope {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  height: 24px;
}
.bw-entry {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px 0 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  color: var(--muted);
  font: inherit;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 120ms ease, background 120ms ease, color 120ms ease;
}
.bw-entry:hover,
.bw-entry.open {
  border-color: var(--accent-line);
  background: var(--accent-soft);
  color: var(--accent);
}
.bw-entry:focus-visible { outline: 2px solid var(--accent-line); outline-offset: 2px; }
.bw-entry-ring {
  --p: 0;
  position: relative;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: conic-gradient(from -90deg, var(--accent) calc(var(--p) * 1%), var(--surface-3) 0);
  flex: 0 0 auto;
}
.bw-entry-ring::before {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  background: var(--surface);
}
.bw-entry b { font-weight: 600; color: inherit; }
.bw-entry .n { font-size: 9px; color: var(--faint); font-variant-numeric: tabular-nums; }

/* ---------- anchored quick card ---------- */
.bw-popover {
  position: fixed;
  z-index: 61;
  width: 408px;
  max-width: calc(100vw - 24px);
  padding: 13px 14px 12px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 26px 70px -24px rgba(8, 14, 26, 0.55), 0 2px 8px rgba(8, 14, 26, 0.08);
  animation: bw-pop-in 140ms ease-out;
}
@keyframes bw-pop-in { from { opacity: 0; transform: translateY(5px) scale(.99) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) { .bw-popover { animation: none; } }
.bw-popover::after {
  content: "";
  position: absolute;
  left: var(--bw-caret, 52px);
  bottom: -6px;
  width: 10px;
  height: 10px;
  transform: rotate(45deg);
  background: var(--surface);
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.bw-pop-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: transparent;
}
.bw-pop-head { display: flex; align-items: center; gap: 9px; }
.bw-pop-name { font-size: 13px; font-weight: 650; color: var(--ink); letter-spacing: -0.01em; }
.bw-pop-sub { margin-top: 3px; display: flex; align-items: center; gap: 5px; }
.bw-pop-close {
  margin-left: auto;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--faint);
  cursor: pointer;
}
.bw-pop-close:hover { background: var(--soft); color: var(--ink); }
.bw-pop-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.bw-pop-q {
  margin: 7px 0 0;
  font-size: 13.5px;
  line-height: 1.55;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ink);
}
.bw-pop-verdicts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  margin-top: 10px;
}
.bw-pop-verdict {
  height: 29px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--surface-2);
  color: var(--muted);
  font: inherit;
  font-size: 10.5px;
  font-weight: 550;
  cursor: pointer;
}
.bw-pop-verdict:hover { border-color: var(--accent-line); color: var(--accent); }
.bw-pop-verdict.on {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
}
.bw-pop-note {
  width: 100%;
  height: 32px;
  margin-top: 7px;
  padding: 0 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--surface-2);
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
  outline: none;
}
.bw-pop-note::placeholder { color: var(--faint); }
.bw-pop-note:focus { border-color: var(--accent-line); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-pop-foot {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--line-2);
}
.bw-pop-today { display: flex; align-items: center; gap: 5px; font-size: 8.5px; color: var(--faint); }
.bw-pop-today .bw-dots i { width: 4px; height: 4px; }
.bw-pop-foot .spacer { flex: 1 1 auto; }
.bw-pop-skip { border: 0; background: transparent; color: var(--muted); font: inherit; font-size: 9.5px; cursor: pointer; }
.bw-pop-open { border: 0; background: transparent; color: var(--accent); font: inherit; font-size: 9.5px; font-weight: 600; cursor: pointer; }

/* ---------- modal / toast / empty ---------- */
.bw-modal-scrim {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(10, 14, 20, 0.46);
}
.bw-modal {
  width: min(560px, calc(100vw - 36px));
  max-height: min(78vh, 720px);
  overflow: auto;
  padding: 18px 20px 16px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 30px 80px -26px rgba(8, 14, 26, 0.55);
}
.bw-modal.wide { width: min(760px, calc(100vw - 36px)); }
.bw-modal-title { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 650; color: var(--ink); }
.bw-modal-title .sub { font-size: 10px; font-weight: 400; color: var(--faint); }
.bw-modal-close {
  margin-left: auto; width: 26px; height: 26px; display: grid; place-items: center;
  border: 0; border-radius: 6px; background: transparent; color: var(--faint); cursor: pointer;
}
.bw-modal-close:hover { background: var(--soft); color: var(--ink); }
.bw-modal-body { margin-top: 12px; }
.bw-modal-actions { display: flex; align-items: center; gap: 8px; margin-top: 16px; }
.bw-modal-actions .spacer { flex: 1 1 auto; }
.bw-modal .bw-field { margin-top: 10px; }
.bw-modal .bw-input, .bw-modal .bw-textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--ink);
  font: inherit;
  font-size: 12px;
  outline: none;
}
.bw-modal .bw-input { height: 36px; padding: 0 10px; }
.bw-modal .bw-textarea { min-height: 78px; padding: 9px 10px; line-height: 1.6; resize: vertical; }
.bw-modal .bw-input:focus, .bw-modal .bw-textarea:focus { border-color: var(--accent-line); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-toast {
  position: fixed;
  left: 50%;
  bottom: 28px;
  z-index: 80;
  transform: translateX(-50%);
  max-width: min(560px, calc(100vw - 40px));
  padding: 9px 13px;
  border-radius: 9px;
  background: var(--ink);
  color: var(--surface);
  font-size: 11px;
  line-height: 1.45;
  box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.5);
  animation: bw-toast-in 160ms ease-out;
}
.bw-toast.error { background: var(--red); color: #fff; }
.bw-toast.info { background: color-mix(in srgb, var(--ink) 88%, var(--accent)); color: var(--surface); }
@keyframes bw-toast-in { from { opacity: 0; transform: translate(-50%, 6px) } to { opacity: 1; transform: translate(-50%, 0) } }
.bw-empty {
  flex: 1 1 auto;
  display: grid;
  place-items: center;
  padding: 40px;
  text-align: center;
}
.bw-empty .mark {
  width: 54px; height: 54px; display: grid; place-items: center;
  margin: 0 auto 14px; border-radius: 16px;
  background: var(--surface-2); color: var(--accent);
}
.bw-empty h3 { margin: 0; font-size: 16px; font-weight: 650; color: var(--ink); }
.bw-empty p { margin: 7px 0 0; font-size: 11.5px; line-height: 1.6; color: var(--muted); }
.bw-empty .bw-btn { margin-top: 15px; }
.bw-sync {
  display: flex; align-items: center; gap: 6px; padding: 7px 10px;
  border: 1px solid var(--line); border-radius: 8px; background: var(--surface-2);
  font-size: 9.5px; line-height: 1.4; color: var(--muted);
}
.bw-sync.error { border-color: color-mix(in srgb, var(--red) 35%, transparent); background: var(--red-soft); color: var(--red); }
.bw-sync .act { margin-left: auto; color: var(--accent); font-weight: 600; cursor: pointer; white-space: nowrap; }
.bw-demo-note {
  display: flex; align-items: center; gap: 7px; margin: 0 26px;
  padding: 8px 10px; border: 1px solid var(--amber-soft); border-radius: 8px;
  background: var(--amber-soft); color: var(--amber); font-size: 9.5px; line-height: 1.4;
}
.bw-demo-note b { font-weight: 650; }
.bw-demo-note .act { margin-left: auto; color: var(--accent); font-weight: 600; cursor: pointer; }

/* menu */
.bw-menu-wrap { position: relative; }
.bw-menu {
  position: absolute; right: 0; top: calc(100% + 4px); z-index: 5;
  min-width: 150px; padding: 4px; border: 1px solid var(--line); border-radius: 9px;
  background: var(--surface); box-shadow: 0 12px 30px -14px rgba(0, 0, 0, 0.45);
}
.bw-menu button {
  display: flex; align-items: center; width: 100%; height: 28px; padding: 0 8px;
  border: 0; border-radius: 6px; background: transparent; color: var(--ink);
  font: inherit; font-size: 11px; text-align: left; cursor: pointer;
}
.bw-menu button:hover { background: var(--soft); }
.bw-menu button.danger { color: var(--red); }

/* question bank list */
.bw-bank-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 8px 6px;
  border-top: 1px solid var(--line-2); font-size: 11px; line-height: 1.5; color: var(--ink);
  cursor: pointer;
}
.bw-bank-row:hover { background: var(--soft); }
.bw-bank-row .idx { flex: 0 0 26px; font-size: 9px; color: var(--faint); font-variant-numeric: tabular-nums; }
.bw-bank-row .why { display: block; margin-top: 2px; font-size: 9.5px; color: var(--muted); }
.bw-bank-row .badge { margin-left: auto; flex: 0 0 auto; }
.bw-bank-head { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.bw-bank-head b { font-size: 10px; color: var(--muted); letter-spacing: 0.06em; }
.bw-search-wide {
  display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 9px;
  border: 1px solid var(--line); border-radius: 8px; background: var(--surface-2);
}
.bw-search-wide input {
  flex: 1 1 auto; border: 0; background: transparent; color: var(--ink);
  font: inherit; font-size: 11px; outline: none;
}
.bw-search-wide input::placeholder { color: var(--faint); }

/* read-only recorded card */
.bw-record {
  margin-top: 12px; padding: 14px; border: 1px dashed color-mix(in srgb, var(--green) 45%, var(--line));
  border-radius: 12px; background: var(--green-soft);
}
.bw-record h4 { margin: 0 0 7px; font-size: 12px; color: var(--green); }
.bw-record p { margin: 5px 0 0; font-size: 11px; line-height: 1.6; color: var(--ink); }


/* ---------- token overrides over the shell ---------- */
.bw-scope .bw-panel { background: var(--surface); }
.bw-scope .bw-topbar { background: var(--surface); }
.bw-scope .bw-rail,
.bw-scope .bw-sections,
.bw-scope .bw-maprail { background: var(--surface-2); }
.bw-scope .bw-row,
.bw-scope .bw-rail-card,
.bw-scope .bw-map-card,
.bw-scope .bw-nav-card,
.bw-scope .bw-gate-card,
.bw-scope .bw-card-preview,
.bw-scope .bw-last-checks,
.bw-scope .bw-quote-card,
.bw-scope .bw-flag-explain,
.bw-scope .bw-cool-card,
.bw-scope .bw-next-list,
.bw-scope .bw-flag-block { background: var(--surface); }
.bw-scope .bw-rail-card,
.bw-scope .bw-map-card,
.bw-scope .bw-nav-card,
.bw-scope .bw-gate-card,
.bw-scope .bw-card-preview,
.bw-scope .bw-last-checks,
.bw-scope .bw-quote-card,
.bw-scope .bw-flag-explain,
.bw-scope .bw-cool-card,
.bw-scope .bw-next-list,
.bw-scope .bw-flag-block { border-color: var(--line); }
.bw-scope .bw-h1,
.bw-scope .bw-stock-name,
.bw-scope .bw-qtext,
.bw-scope .bw-gate-title,
.bw-scope .bw-row-name,
.bw-scope .bw-rail-title,
.bw-scope .bw-list-title,
.bw-scope .bw-qkicker,
.bw-scope .bw-map-head b,
.bw-scope .bw-nav-card-title,
.bw-scope .bw-gate-card-title,
.bw-scope .bw-card-preview .bw-cp-name { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-muted,
.bw-scope .bw-row-meta,
.bw-scope .bw-why p,
.bw-scope .bw-note-meta,
.bw-scope .bw-saved,
.bw-scope .bw-map-row .bw-nm,
.bw-scope .bw-legend span,
.bw-scope .bw-field-label { color: var(--muted); }
.bw-scope .bw-code,
.bw-scope .bw-tag { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-chip.blue { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-chip.green { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-chip.red { background: var(--red-soft); color: var(--red); }
.bw-scope .bw-chip.amber { background: var(--amber-soft); color: var(--amber); }
.bw-scope .bw-chip.violet { background: var(--violet-soft); color: var(--violet); }
.bw-scope .bw-chip.gray { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-chip.ink { background: var(--ink); color: var(--surface); }
.bw-scope .bw-verdict { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-verdict.on { background: var(--ink); border-color: var(--ink); color: var(--surface); }
.bw-scope .bw-note { background: var(--surface-2); border-color: var(--line-2); color: var(--ink); }
.bw-scope .bw-evidence .bw-conf-chip { background: var(--surface); border-color: var(--line); }
.bw-scope .bw-conf-chip.on { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-ring::before { background: var(--surface); }
.bw-scope .bw-ring { background: conic-gradient(from -90deg, var(--ring, var(--accent)) calc(var(--p) * 1%), var(--surface-3) 0); }
.bw-scope .bw-ring.full { --ring: var(--green); }
.bw-scope .bw-ring.full > span { color: var(--green); }
.bw-scope .bw-ring > span { color: var(--ink); }
.bw-scope .bw-cell { background: var(--surface-3); }
.bw-scope .bw-cell.ev { background: var(--green); }
.bw-scope .bw-cell.ans { background: color-mix(in srgb, var(--accent) 55%, var(--surface)); }
.bw-scope .bw-cell.na { background: var(--amber); }
.bw-scope .bw-cell.flag { background: var(--red); }
.bw-scope .bw-sprint {
  background:
    radial-gradient(420px 130px at 82% 20%, var(--accent-soft), transparent 70%),
    linear-gradient(102deg, var(--accent-soft) 0%, var(--surface) 62%, var(--surface) 100%);
  border-color: var(--accent-line);
}
.bw-scope .bw-topbar,
.bw-scope .bw-stock-head,
.bw-scope .bw-qfoot,
.bw-scope .bw-sections,
.bw-scope .bw-maprail,
.bw-scope .bw-rail,
.bw-scope .bw-nav { border-color: var(--line); }
.bw-scope .bw-row { border-color: var(--line); }
.bw-scope .bw-row.current { border-color: var(--accent-line); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-input,
.bw-scope .bw-textarea { background: var(--surface); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-input::placeholder,
.bw-scope .bw-textarea::placeholder { color: var(--faint); }
.bw-scope .bw-affix { background: var(--surface); border-color: var(--line); }
.bw-scope .bw-affix .bw-pre { background: var(--surface-2); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-slider .bw-track { background: linear-gradient(90deg, var(--accent) 0 33%, var(--surface-3) 33% 100%); }
.bw-scope .bw-slider .bw-val { background: var(--surface); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-sell-row .bw-n { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-stamp { color: var(--red); border-color: color-mix(in srgb, var(--red) 45%, transparent); }
.bw-scope .bw-flag-block,
.bw-scope .bw-flag-card { background: var(--red-soft); border-color: color-mix(in srgb, var(--red) 26%, transparent); }
.bw-scope .bw-flag-block-head,
.bw-scope .bw-flag-head,
.bw-scope .bw-flag-block-row b,
.bw-scope .bw-flag-row b { color: var(--red); }
.bw-scope .bw-flag-block-row,
.bw-scope .bw-flag-row { color: var(--muted); }
.bw-scope .bw-tip-card { background: var(--accent-soft); border-color: var(--accent-line); }
.bw-scope .bw-tip-card b { color: var(--accent); }
.bw-scope .bw-tip-card p { color: var(--muted); }
.bw-scope .bw-quote-card { background: var(--surface-2); }
.bw-scope .bw-quote-card p { color: var(--muted); }
.bw-scope .bw-cool-card { background: var(--surface-2); }
.bw-scope .bw-cool-card .bw-cool-track { background: var(--surface-3); }
.bw-scope .bw-gate-badge { background: var(--green-soft); border-color: color-mix(in srgb, var(--green) 30%, transparent); color: var(--green); }
.bw-scope .bw-next-list .bw-next-row { border-color: var(--line-2); }
.bw-scope .bw-nav-item.active { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-sec.active { background: var(--accent-soft); }
.bw-scope .bw-sec.active .bw-nm { color: var(--accent); }
.bw-scope .bw-tab.active { background: var(--surface); color: var(--ink); }

.bw-scope .bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
}
.bw-scope .bw-nav { background: var(--surface-2); border-color: var(--line); }
.bw-scope .bw-nav-item { color: var(--muted); }
.bw-scope .bw-nav-item .bw-n { color: var(--faint); }
.bw-scope .bw-sec .bw-nm { color: var(--ink-2); }
.bw-scope .bw-sec .bw-num,
.bw-scope .bw-sec .bw-ct { color: var(--faint); }
.bw-scope .bw-why { background: var(--surface-2); border-left-color: var(--accent-line); }
.bw-scope .bw-why b { color: var(--muted); }
.bw-scope .bw-qkicker { color: var(--accent); }
.bw-scope .bw-row-name,
.bw-scope .bw-stock-name,
.bw-scope .bw-h1 { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-row-meta,
.bw-scope .bw-when,
.bw-scope .bw-list-count { color: var(--muted); }
.bw-scope .bw-gate-card-title span,
.bw-scope .bw-rail-title span { color: var(--faint); }
.bw-scope .bw-gate-badge { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-field-label span,
.bw-scope .bw-helper { color: var(--faint); }
.bw-scope .bw-gate-foot { border-color: var(--line-2); color: var(--faint); }
.bw-scope .bw-gate-note { color: var(--faint); }
.bw-scope .bw-nav-foot { color: var(--faint); }
.bw-scope .bw-row .bw-strip i { background: var(--surface-3); }
.bw-scope .bw-row .bw-strip i::after { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-row.full .bw-strip i::after { background: color-mix(in srgb, var(--green) 65%, var(--surface)); }
.bw-scope .bw-sec .bw-bar { background: var(--surface-3); }
.bw-scope .bw-sec .bw-bar i { background: color-mix(in srgb, var(--accent) 48%, var(--surface)); }
.bw-scope .bw-sec.active .bw-bar i { background: var(--accent); }
.bw-scope .bw-map-progress .bw-track { background: var(--surface-3); }
.bw-scope .bw-week i { background: var(--surface-3); }
.bw-scope .bw-week i.on { background: color-mix(in srgb, var(--accent) 38%, var(--surface)); }
.bw-scope .bw-week i.today { background: var(--accent); }
.bw-scope .bw-decision-mini .bw-av { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip { border-color: var(--accent-line); background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip.green { border-color: color-mix(in srgb, var(--green) 28%, transparent); background: var(--green-soft); color: var(--green); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-brand-mark { background: var(--ink); color: var(--surface); }
.bw-scope .bw-btn-primary { background: var(--accent); color: #fff; }
.bw-scope .bw-btn-primary:hover { background: var(--accent-2); }
.bw-scope .bw-btn-soft { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-btn-line { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-icon-btn { color: var(--muted); }
.bw-scope .bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-scope .bw-back { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-search { background: var(--surface); border-color: var(--line); color: var(--faint); }
.bw-scope .bw-search span { color: var(--faint); }
.bw-scope .bw-toggle-dot { background: var(--surface-3); }
.bw-scope .bw-toggle-dot::after { background: var(--surface); }
.bw-scope .bw-stamp { background: transparent; }
.bw-scope .bw-gate-abandon { color: var(--muted); }
.bw-scope .bw-gate-hint { color: var(--red); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-gate-cta[disabled] .bw-lock { color: var(--faint); }
export const STYLES = 
.bw-scope .bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
}
.bw-scope .bw-nav { background: var(--surface-2); border-color: var(--line); }
.bw-scope .bw-nav-item { color: var(--muted); }
.bw-scope .bw-nav-item .bw-n { color: var(--faint); }
.bw-scope .bw-sec .bw-nm { color: var(--ink-2); }
.bw-scope .bw-sec .bw-num,
.bw-scope .bw-sec .bw-ct { color: var(--faint); }
.bw-scope .bw-why { background: var(--surface-2); border-left-color: var(--accent-line); }
.bw-scope .bw-why b { color: var(--muted); }
.bw-scope .bw-qkicker { color: var(--accent); }
.bw-scope .bw-row-name,
.bw-scope .bw-stock-name,
.bw-scope .bw-h1 { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-row-meta,
.bw-scope .bw-when,
.bw-scope .bw-list-count { color: var(--muted); }
.bw-scope .bw-gate-card-title span,
.bw-scope .bw-rail-title span { color: var(--faint); }
.bw-scope .bw-gate-badge { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-field-label span,
.bw-scope .bw-helper { color: var(--faint); }
.bw-scope .bw-gate-foot { border-color: var(--line-2); color: var(--faint); }
.bw-scope .bw-gate-note { color: var(--faint); }
.bw-scope .bw-nav-foot { color: var(--faint); }
.bw-scope .bw-row .bw-strip i { background: var(--surface-3); }
.bw-scope .bw-row .bw-strip i::after { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-row.full .bw-strip i::after { background: color-mix(in srgb, var(--green) 65%, var(--surface)); }
.bw-scope .bw-sec .bw-bar { background: var(--surface-3); }
.bw-scope .bw-sec .bw-bar i { background: color-mix(in srgb, var(--accent) 48%, var(--surface)); }
.bw-scope .bw-sec.active .bw-bar i { background: var(--accent); }
.bw-scope .bw-map-progress .bw-track { background: var(--surface-3); }
.bw-scope .bw-week i { background: var(--surface-3); }
.bw-scope .bw-week i.on { background: color-mix(in srgb, var(--accent) 38%, var(--surface)); }
.bw-scope .bw-week i.today { background: var(--accent); }
.bw-scope .bw-decision-mini .bw-av { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip { border-color: var(--accent-line); background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip.green { border-color: color-mix(in srgb, var(--green) 28%, transparent); background: var(--green-soft); color: var(--green); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-brand-mark { background: var(--ink); color: var(--surface); }
.bw-scope .bw-btn-primary { background: var(--accent); color: #fff; }
.bw-scope .bw-btn-primary:hover { background: var(--accent-2); }
.bw-scope .bw-btn-soft { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-btn-line { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-icon-btn { color: var(--muted); }
.bw-scope .bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-scope .bw-back { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-search { background: var(--surface); border-color: var(--line); color: var(--faint); }
.bw-scope .bw-search span { color: var(--faint); }
.bw-scope .bw-toggle-dot { background: var(--surface-3); }
.bw-scope .bw-toggle-dot::after { background: var(--surface); }
.bw-scope .bw-stamp { background: transparent; }
.bw-scope .bw-gate-abandon { color: var(--muted); }
.bw-scope .bw-gate-hint { color: var(--red); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-gate-cta[disabled] .bw-lock { color: var(--faint); }

/* ---------- functional bits ---------- */
.bw-scope { pointer-events: none; }
.bw-scrim, .bw-popover, .bw-pop-backdrop, .bw-modal-scrim { pointer-events: auto; }
.bw-toast { pointer-events: none; }
.bw-panel { outline: none; }
.bw-scope button { font: inherit; }
.bw-scope .bw-nav-item,
.bw-scope .bw-tab,
.bw-scope .bw-sec,
.bw-scope .bw-row,
.bw-scope .bw-flag-row,
.bw-scope .bw-map-row .bw-cell { cursor: pointer; }
.bw-scope .bw-nav-item { border: 0; background: transparent; width: 100%; text-align: left; }
.bw-scope .bw-tab { border: 0; background: transparent; }
.bw-scope .bw-sec { border: 0; background: transparent; width: 100%; text-align: left; }
.bw-scope .bw-sec.active { background: var(--accent-soft); }
.bw-scope .bw-sec:hover:not(.active) { background: var(--soft); }
.bw-scope .bw-row { cursor: pointer; }
.bw-scope .bw-row:hover { border-color: color-mix(in srgb, var(--ink) 18%, var(--line)); }
.bw-scope .bw-row .bw-btn { cursor: pointer; }
.bw-scope .bw-map-row .bw-cell { border: 0; padding: 0; }
.bw-scope .bw-cell.draft {
  background: color-mix(in srgb, var(--accent) 26%, var(--surface));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 58%, transparent);
}
.bw-scope .bw-evidence-input {
  min-width: 120px;
  flex: 1 1 180px;
  height: 24px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
  outline: none;
}
.bw-scope .bw-evidence-input::placeholder { color: var(--faint); }
.bw-scope .bw-evidence-input:focus { border-color: var(--accent-line); background: var(--surface); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-scope .bw-gate-locked {
  margin-top: 16px; padding: 16px; border: 1px solid var(--line); border-radius: 12px;
  background: var(--surface-2);
}
.bw-scope .bw-gate-locked h3 { margin: 0; font-size: 13px; color: var(--ink); }
.bw-scope .bw-gate-locked p { margin: 6px 0 0; font-size: 10.5px; line-height: 1.6; color: var(--muted); }
.bw-scope .bw-gate-locked .bw-lock-list { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.bw-scope .bw-lock-row { display: flex; align-items: center; gap: 7px; font-size: 10.5px; color: var(--muted); }
.bw-scope .bw-lock-row .ic { width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-3); color: var(--faint); }
.bw-scope .bw-lock-row.done .ic { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-lock-row.warn .ic { background: var(--amber-soft); color: var(--amber); }
.bw-scope .bw-lock-row .v { margin-left: auto; color: var(--faint); font-size: 9.5px; }
.bw-scope .bw-check-row {
  display: flex; align-items: flex-start; gap: 8px; margin-top: 7px;
  font-size: 10.5px; line-height: 1.5; color: var(--ink); cursor: pointer;
}
.bw-scope .bw-check-box {
  flex: 0 0 15px; width: 15px; height: 15px; margin-top: 1px;
  display: grid; place-items: center; border: 1px solid var(--line); border-radius: 4px;
  background: var(--surface); color: transparent; font-size: 9px;
}
.bw-scope .bw-check-row.on .bw-check-box { background: var(--green); border-color: var(--green); color: #fff; }
.bw-scope .bw-check-row.on .bw-check-text { color: var(--muted); }
.bw-scope .bw-range { width: 100%; accent-color: var(--accent); }
.bw-scope .bw-storage {
  margin-top: 10px; padding: 9px 10px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--surface-2); color: var(--muted); font-size: 9.5px; line-height: 1.5;
  word-break: break-all;
}
.bw-scope .bw-menu-wrap .bw-menu { pointer-events: auto; }
.bw-scope .bw-demo-note + .bw-panel-body { min-height: 0; }
.bw-scope .bw-sprint .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-sec-filters .bw-chip { cursor: pointer; }
.bw-scope .bw-flag-row .bw-go { cursor: pointer; }
.bw-scope .bw-flag-block-row .bw-act { cursor: pointer; }
.bw-scope .bw-bank-row:hover { background: var(--soft); }
.bw-scope .bw-bank-row .bw-idx { color: var(--faint); }
.bw-scope .bw-modal .bw-bank-row { color: var(--ink); }
.bw-scope .bw-field-label { color: var(--muted); }
.bw-scope .bw-modal .bw-field-label { color: var(--muted); }
.bw-scope .bw-search-wide { border-color: var(--line); background: var(--surface-2); }
.bw-scope .bw-search-wide input { color: var(--ink); }
.bw-scope .bw-search-wide input::placeholder { color: var(--faint); }
.bw-scope .bw-record { background: var(--green-soft); border-color: color-mix(in srgb, var(--green) 38%, var(--line)); }
.bw-scope .bw-record h4 { color: var(--green); }
.bw-scope .bw-record p { color: var(--ink); }

/* ---------- first-run onboarding ---------- */
.bw-onboard {
  display: grid;
  grid-template-columns: 1fr 260px;
  gap: 12px;
  margin-top: 18px;
}
.bw-onboard-card {
  padding: 14px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}
.bw-onboard-title {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--muted);
}
.bw-onboard-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 12px;
}
.bw-onboard-steps > div {
  display: grid;
  grid-template-columns: 18px 1fr;
  grid-template-rows: auto auto;
  gap: 2px 7px;
  align-items: center;
}
.bw-onboard-steps b {
  grid-row: 1 / 3;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 8px;
  font-weight: 650;
}
.bw-onboard-steps span { font-size: 10.5px; font-weight: 600; color: var(--ink); }
.bw-onboard-steps em { font-style: normal; font-size: 8.5px; color: var(--faint); }
.bw-onboard-quote {
  padding: 14px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-2);
}
.bw-onboard-quote p { margin: 0; font-size: 10.5px; line-height: 1.65; color: var(--muted); }
.bw-onboard-quote span { display: block; margin-top: 8px; font-size: 8.5px; color: var(--faint); }
@media (max-width: 1100px) {
  .bw-onboard { grid-template-columns: 1fr; }
  .bw-onboard-quote { display: none; }
}

/* ---------- button resets for text actions ---------- */
.bw-scope .bw-ai-line { border: 0; background: transparent; padding: 0; cursor: pointer; }
.bw-scope .bw-sec-filters .bw-chip { border: 0; font: inherit; cursor: pointer; }
.bw-scope .bw-gate-abandon { border: 0; background: transparent; padding: 0; font: inherit; cursor: pointer; }
.bw-scope .bw-check-row { border: 0; background: transparent; padding: 0; width: 100%; text-align: left; font: inherit; }
.bw-scope .bw-conf-chip { font: inherit; cursor: pointer; }
.bw-scope .bw-btn-skip { font: inherit; }
.bw-scope .bw-gate-main { overflow-y: auto; min-height: 0; padding-right: 6px; }
.bw-scope .bw-gate-rail { overflow-y: auto; min-height: 0; }
.bw-scope .bw-gate-main::-webkit-scrollbar,
.bw-scope .bw-gate-rail::-webkit-scrollbar,
.bw-scope .bw-lib-main::-webkit-scrollbar,
.bw-scope .bw-qpane::-webkit-scrollbar { width: 6px; height: 6px; }
.bw-scope .bw-gate-main::-webkit-scrollbar-thumb,
.bw-scope .bw-gate-rail::-webkit-scrollbar-thumb,
.bw-scope .bw-lib-main::-webkit-scrollbar-thumb,
.bw-scope .bw-qpane::-webkit-scrollbar-thumb { background: var(--surface-3); border-radius: 3px; }

.bw-scope .bw-record .bw-cp-line { display: block; margin-top: 7px; }
.bw-scope .bw-record .bw-cp-line span { display: block; font-size: 8.5px; color: var(--muted); }
.bw-scope .bw-record .bw-cp-line b {
  display: block;
  margin-top: 2px;
  text-align: left;
  font-size: 11px;
  line-height: 1.6;
  font-weight: 500;
  color: var(--ink);
}

/* The demo banner costs ~30px; compact the gate so the final checks still
   land above the fold on an 880px desk. */
.bw-scope .bw-gate { padding: 15px 26px 13px; }
.bw-scope .bw-gate-title { font-size: 22px; }
.bw-scope .bw-gate-sub { margin-top: 4px; }
.bw-scope .bw-form { gap: 8px; margin-top: 10px; }
.bw-scope .bw-field { gap: 4px; }
.bw-scope .bw-textarea { min-height: 46px; }
.bw-scope .bw-sell-row .bw-input { height: 29px; }
.bw-scope .bw-last-checks { margin-top: 10px; padding: 8px 12px 9px; }
.bw-scope .bw-lc-row, .bw-scope .bw-check-row { margin-top: 5px; }
.bw-scope .bw-gate-foot { padding-top: 9px; }
.bw-scope .bw-gate-locked { margin-top: 12px; }

/* dark-mode contrast fixes for the literal mock surfaces */
.bw-scope .bw-sprint-title { color: var(--ink); }
.bw-scope .bw-sprint-title span { color: var(--muted); }
.bw-scope .bw-sprint-sub { color: var(--muted); }
.bw-scope .bw-kicker { color: var(--accent); }
.bw-scope .bw-mini-grid i { background: var(--surface-3); }
.bw-scope .bw-mini-grid i.on { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-mini-grid i.deep { background: var(--accent); }
.bw-scope .bw-mini-grid i.warm { background: var(--amber); }
.bw-scope .bw-today-chip { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-btn-add { background: var(--surface-2); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-btn-add:hover { background: var(--soft); }
.bw-scope .bw-qnav button { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-tabs .bw-tab.active { background: var(--surface-2); color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,.25); }
.bw-scope .bw-tabs .bw-tab.active b { color: var(--muted); }
.bw-scope .bw-nav-card a,
.bw-scope .bw-rail-link { color: var(--accent); }
.bw-scope .bw-sort { color: var(--muted); }
.bw-scope .bw-metric b { color: var(--ink); }
.bw-scope .bw-metric span { color: var(--faint); }
.bw-scope .bw-week-labels { color: var(--faint); }
.bw-scope .bw-nav-card p,
.bw-scope .bw-rail-card p { color: var(--muted); }

.bw-scope .bw-tabs { background: var(--surface-2); }
.bw-scope .bw-tab { color: var(--muted); }
.bw-scope .bw-tabs .bw-tab.active { background: var(--surface-3); color: var(--ink); }
.bw-scope .bw-tabs .bw-tab.active b { color: var(--muted); }
.bw-scope .bw-search-input {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
}
.bw-scope .bw-search-input::placeholder { color: var(--faint); }
`;
  function installStyles(doc = typeof document === "undefined" ? null : document) {
    if (!doc) return () => {
    };
    const existing = doc.getElementById("dsh-baiwen-styles");
    if (existing) return () => {
    };
    const style = doc.createElement("style");
    style.id = "dsh-baiwen-styles";
    style.textContent = STYLES;
    doc.head.appendChild(style);
    return () => style.remove();
  }

  // src/demo.jsx
  installStyles();
  var storage = {
    get: () => globalThis.localStorage?.getItem("dsh-baiwen:demo-store") ?? null,
    set: (value) => globalThis.localStorage?.setItem("dsh-baiwen:demo-store", value),
    remove: () => globalThis.localStorage?.removeItem("dsh-baiwen:demo-store")
  };
  var runtime = createRuntime({
    storage,
    transport: {
      get: async () => null,
      post: async (store) => ({ ok: true, store })
    }
  });
  (0, import_client.createRoot)(document.getElementById("demo-overlay")).render(/* @__PURE__ */ import_react4.default.createElement(App, { runtime }));
  (0, import_client.createRoot)(document.getElementById("demo-chip")).render(/* @__PURE__ */ import_react4.default.createElement(Chip, { runtime }));
  runtime.boot().then(() => {
    setTimeout(() => runtime.openDesk("library"), 120);
  });
  window.__dshBaiwenDemo = runtime;
  window.baiwenOpen = () => runtime.openDesk("library");
  window.baiwenReset = () => {
    storage.remove();
    window.location.reload();
  };
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
